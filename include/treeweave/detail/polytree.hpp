#ifndef TREEWEAVE_DETAIL_POLYTREE_HPP
#define TREEWEAVE_DETAIL_POLYTREE_HPP

#include <algorithm>
#include <array>
#include <bit>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <numeric>
#include <queue>
#include <type_traits>
#include <utility>
#include <vector>

#include <poet/poet.hpp>
#include <polyfit/polyfit.hpp>
#include <xsimd/xsimd.hpp>

#include <treeweave/detail/compiler_macros.hpp>
#include <treeweave/detail/errors.hpp>
#include <treeweave/detail/eval_policy.hpp>
#include <treeweave/detail/node.hpp>
#include <treeweave/detail/numerics.hpp>
#include <treeweave/detail/quantize.hpp>
#include <treeweave/detail/tol_kind.hpp>
#include <treeweave/detail/value.hpp>

namespace treeweave::detail {

/// One BFS-built subtree: a flat node array plus a quantize→leaf table over
/// its top levels. The eval-time hot path (`find_leaf_id_with_ood`,
/// `get_node_index`) lives here.
template <std::size_t Degree, class Func, EvalPolicy Policy = EvalPolicy::Balanced>
struct PolyTree {
    using input_type     = std::remove_cvref_t<poly_eval::fitInput_t<Func>>;
    using value_type     = poly_eval::detail::value_type_or_t<input_type>;
    using poly_eval_type = poly_eval_type_for<Func, Degree, Policy>;
    using output_type    = poly_eval::fitOutput_t<Func>;

    static constexpr std::size_t output_dim = value_dim_v<output_type>;
    static constexpr std::size_t input_dim  = value_dim_v<input_type>;
    static constexpr std::size_t n_child    = 2;

    using node_t      = Node<Func, Degree, Policy>;
    using box_t       = Box<value_type, input_dim>;
    using dim_array_t = Value<value_type, input_dim>;

    PolyTree(const TreeInput &input, const Box<value_type, input_dim> &root_box, std::vector<poly_eval_type> &polyfits,
             const Func &func)
        : lower_(root_box.center - root_box.half_length), upper_(root_box.center + root_box.half_length) {
        struct Panel {
            box_t                      box;
            std::array<int, input_dim> depth{}; // halvings per axis
            std::uint32_t              axes{};  // bit d: halve axis d before the next fit
        };
        std::queue<Panel> q;
        q.push({root_box});

        // Splits up to this depth are unconditional, so the quantize→leaf
        // table covers the whole domain at a known minimum depth.
        const int uniform_depth = std::min(input.min_uniform_depth, input.max_depth);

        while (!q.empty()) {
            Panel panel = q.front();
            q.pop();
            auto &[box, depth, axes] = panel;

            auto      &node         = nodes_.emplace_back();
            const auto least_halved = static_cast<std::uint32_t>(std::ranges::min_element(depth) - depth.begin());
            if (axes == 0)
                axes = depth[least_halved] < uniform_depth
                           ? 1U << least_halved
                           : node.fit(input, func, box.center, box.half_length, polyfits);

            if (axes != 0) {
                for (std::size_t d = 0; d < input_dim; ++d)
                    if (depth[d] >= input.max_depth)
                        axes &= ~(1U << d);
                if (axes == 0) {
                    // Record the failed panel and force-accept the polynomial
                    // as a best-effort leaf. The decision to throw or accept
                    // is made at the Function level after all subtrees finish,
                    // so a multi-subtree fit can report panels from every
                    // failing subtree rather than just the first one to throw.
                    const auto a_arr = (box.center - box.half_length).as_array();
                    const auto b_arr = (box.center + box.half_length).as_array();
                    non_converged_panels_.push_back(
                        NonConvergedPanel{.a     = std::vector<double>(a_arr.begin(), a_arr.end()),
                                          .b     = std::vector<double>(b_arr.begin(), b_arr.end()),
                                          .depth = static_cast<std::size_t>(std::ranges::max(depth))});
                    node.force_fit_as_leaf(func, box.center, box.half_length, polyfits);
                } else {
                    const auto axis = static_cast<std::uint32_t>(std::countr_zero(axes));
                    node.set_split_axis(axis);
                    node.set_first_child_idx(static_cast<std::uint32_t>(nodes_.size() + q.size()));
                    node.set_split_at(box.center[axis]);
                    Panel child = panel;
                    child.axes &= child.axes - 1;
                    ++child.depth[axis];
                    child.box.half_length[axis] *= value_type{0.5};
                    child.box.center[axis] = box.center[axis] - child.box.half_length[axis];
                    q.push(child);
                    child.box.center[axis] = box.center[axis] + child.box.half_length[axis];
                    q.push(child);
                    depth_[axis] = std::max(depth_[axis], static_cast<std::size_t>(child.depth[axis]));
                }
            }

            if (input.max_memory_mib > 0) {
                const std::size_t budget =
                    static_cast<std::size_t>(input.max_memory_mib) * std::size_t{1024} * std::size_t{1024};
                const std::size_t used = polyfits.size() * sizeof(poly_eval_type) + nodes_.size() * sizeof(node_t);
                if (used > budget)
                    throw MemoryBudgetExceeded(used, budget, box.center.as_array(), box.half_length.as_array());
            }
        }

        build_leaf_table();
    }

    /// Rebuild a subtree from stored state (see Function's fit file). The
    /// leaf table is derived data and is rebuilt here, as in the fit path.
    PolyTree(const dim_array_t &lower, const dim_array_t &upper, const std::array<std::size_t, input_dim> &depth,
             std::vector<node_t> nodes)
        : nodes_(std::move(nodes)), lower_(lower), upper_(upper), depth_(depth) {
        build_leaf_table();
    }

    [[nodiscard]] auto find_node(const input_type &x) const -> const node_t & { return nodes_[get_node_index(x)]; }

    /// Leaf-id lookup: one table load, then a descent where the tree is finer
    /// than the table.
    [[nodiscard]] auto find_leaf_id(const input_type &x) const -> std::uint32_t {
        std::size_t shift = 0;
        std::size_t idx   = 0;
        poet::static_for<input_dim>([&](auto D) -> void {
            constexpr std::size_t d  = D;
            const value_type      xd = [&]() -> value_type {
                if constexpr (poly_eval::detail::hasTupleSize_v<input_type>)
                    return x[d];
                else
                    return x;
            }();
            auto q = static_cast<std::size_t>((xd - lower_[d]) * inv_span_bins_[d]);
            q      = std::min(q, (std::size_t{1} << table_bits_[d]) - 1);
            idx |= q << shift;
            shift += table_bits_[d];
        });
        return resolve(leaf_table_[idx], x);
    }

    /// True when every table entry is a leaf id, so the lookup never descends.
    [[nodiscard]] constexpr auto has_leaf_table() const noexcept -> bool { return full_table_; }

    /// Entry count of the leaf-id quantize table.
    /// Used by `Function::print_stats` to report fast-path memory.
    [[nodiscard]] constexpr auto leaf_table_size() const noexcept -> std::size_t { return leaf_table_.size(); }

    /// POD view of the leaf table + affine map for the free quantize kernels
    /// (quantize.hpp). Valid while this tree is alive and unmodified.
    [[nodiscard]] auto quantize_view() const noexcept -> QuantizeView<value_type, input_dim> {
        QuantizeView<value_type, input_dim> v{};
        v.table = leaf_table_.data();
        v.bits  = table_bits_;
        poet::static_for<input_dim>([&](auto D) -> void {
            constexpr std::size_t d = D;
            v.lower[d]              = lower_[d];
            v.upper[d]              = upper_[d];
            v.inv_span_bins[d]      = inv_span_bins_[d];
        });
        return v;
    }

    /// Quantize `x` to its leaf-table index; `ood_id` for out-of-domain/NaN.
    /// Forwards to the free kernel in quantize.hpp.
    [[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto quantize_one(const input_type &x, std::uint32_t ood_id) const noexcept
        -> std::uint32_t {
        if constexpr (!poly_eval::detail::hasTupleSize_v<input_type>) {
            return detail::quantize_one(quantize_view(), &x, ood_id);
        } else {
            std::array<value_type, input_dim> xa{};
            poet::static_for<input_dim>([&](auto D) -> void {
                constexpr std::size_t d = D;
                xa[d]                   = x[d];
            });
            return detail::quantize_one(quantize_view(), xa.data(), ood_id);
        }
    }

    /// SIMD quantize over batch lanes + scalar `on_id` callback per lane.
    /// Forwards to the free kernel in quantize.hpp.
    template <class OnId>
    TREEWEAVE_ALWAYS_INLINE auto for_each_leaf_id_batch(const value_type *xp, std::uint32_t ood_id, std::size_t n,
                                                        OnId on_id) const -> void
        requires(input_dim == 1)
    {
        detail::for_each_leaf_id_batch(quantize_view(), xp, ood_id, n, on_id);
    }
    /// Write leaf ids for `n` points into `out`. Forwards to the free
    /// kernel in quantize.hpp.
    auto leaf_ids_batch(const value_type *xp, std::uint32_t *out, std::uint32_t ood_id, std::size_t n) const -> void
        requires(input_dim == 1)
    {
        detail::leaf_ids_batch(quantize_view(), xp, out, ood_id, n);
    }

    [[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto find_leaf_id_with_ood(const input_type &x, std::uint32_t ood_id) const
        -> std::uint32_t {
        return resolve(quantize_one(x, ood_id), x);
    }

    /// Tree descent from node `curr_index` to the leaf that holds `x`.
    [[nodiscard]] auto get_node_index(const input_type &x, index_t curr_index = 0) const -> std::size_t {
        while (!nodes_[curr_index].is_leaf()) {
            const node_t    &node = nodes_[curr_index];
            const value_type xd   = [&]() -> value_type {
                if constexpr (poly_eval::detail::hasTupleSize_v<input_type>)
                    return x[input_dim == 1 ? 0 : node.split_axis()];
                else
                    return x;
            }();
            curr_index = node.first_child_idx() + static_cast<index_t>(xd > node.split_at());
        }
        return curr_index;
    }

    [[nodiscard]] constexpr auto size() const -> std::size_t { return nodes_.size(); }
    /// Largest number of halvings of one axis.
    [[nodiscard]] constexpr auto max_depth() const -> std::size_t { return std::ranges::max(depth_); }
    /// Largest number of halvings of each axis.
    [[nodiscard]] auto           depth() const noexcept -> const std::array<std::size_t, input_dim>           &{ return depth_; }
    [[nodiscard]] auto           lower() const noexcept -> const dim_array_t           &{ return lower_; }
    [[nodiscard]] auto           upper() const noexcept -> const dim_array_t           &{ return upper_; }

    [[nodiscard]] auto memory_usage() const -> std::size_t { return sizeof(*this) + nodes_.size() * sizeof(node_t); }

    auto               get_nodes() -> auto               &{ return nodes_; }
    [[nodiscard]] auto get_nodes() const -> auto & { return nodes_; }

    [[nodiscard]] auto non_converged_panels() const -> const std::vector<NonConvergedPanel> & {
        return non_converged_panels_;
    }

  private:
    /// A table entry at or above this value names a node, not a leaf: the tree
    /// is finer than the table there, and the lookup descends from that node.
    static constexpr std::uint32_t kNodeEntry = std::uint32_t{1} << 31;

    [[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto resolve(std::uint32_t entry, const input_type &x) const
        -> std::uint32_t {
        return entry < kNodeEntry ? entry : nodes_[get_node_index(x, entry - kNodeEntry)].poly_eval_id();
    }

    /// Build the quantize-to-leaf table: 2^table_bits_[d] cells on axis d,
    /// 64 K uint32 entries (256 KiB) at most. A tree too deep for a table of
    /// leaves gets a coarser one, no larger than the node array.
    auto build_leaf_table() -> void {
        constexpr std::size_t kMaxBits = 16;
        table_bits_                    = depth_;
        std::size_t total_bits         = std::accumulate(depth_.begin(), depth_.end(), std::size_t{0});
        full_table_                    = total_bits > 0 && total_bits <= kMaxBits;
        if (!full_table_) {
            const auto max_bits = std::min(kMaxBits, static_cast<std::size_t>(std::bit_width(nodes_.size())) + 1);
            for (; total_bits > max_bits; --total_bits)
                --*std::ranges::max_element(table_bits_);
        }
        dim_array_t cell;
        for (std::size_t d = 0; d < input_dim; ++d) {
            const auto       bins = static_cast<value_type>(std::size_t{1} << table_bits_[d]);
            const value_type span = upper_[d] - lower_[d];
            inv_span_bins_[d]     = bins / span;
            cell[d]               = span / bins;
        }
        leaf_table_.resize(std::size_t{1} << total_bits);
        for (std::size_t i = 0; i < leaf_table_.size(); ++i) {
            // Descend from the center of cell i, but not past a split inside the cell.
            std::size_t r = i;
            dim_array_t xc;
            for (std::size_t d = 0; d < input_dim; ++d) {
                const std::size_t q = r & ((std::size_t{1} << table_bits_[d]) - 1);
                r >>= table_bits_[d];
                xc[d] = lower_[d] + (static_cast<value_type>(q) + value_type{0.5}) * cell[d];
            }
            std::uint32_t k = 0;
            while (!nodes_[k].is_leaf()) {
                const node_t     &node = nodes_[k];
                const std::size_t d    = node.split_axis();
                if (std::abs(xc[d] - node.split_at()) < value_type{0.25} * cell[d])
                    break;
                k = node.first_child_idx() + static_cast<std::uint32_t>(xc[d] > node.split_at());
            }
            if (!nodes_[k].is_leaf())
                full_table_ = false; // also when a fit file states too small a depth
            leaf_table_[i] = nodes_[k].is_leaf() ? nodes_[k].poly_eval_id() : k + kNodeEntry;
        }
    }

    std::vector<node_t> nodes_;
    // Subtree bounding box.
    dim_array_t lower_{};
    dim_array_t upper_{};
    std::array<std::size_t, input_dim> depth_{}; // most halvings per axis
    // Quantize→leaf table, its bits per axis, and whether it holds leaves only.
    std::vector<std::uint32_t>         leaf_table_;
    std::array<std::size_t, input_dim> table_bits_{};
    bool                               full_table_ = false;
    // Precomputed `(1.0 / span) * 2^table_bits_` per axis so the per-point
    // quantize is a multiply instead of a divide.
    std::array<value_type, input_dim> inv_span_bins_{};
    std::vector<NonConvergedPanel>    non_converged_panels_;
};

} // namespace treeweave::detail

#endif // TREEWEAVE_DETAIL_POLYTREE_HPP
