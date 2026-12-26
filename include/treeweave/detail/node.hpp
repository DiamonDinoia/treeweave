#ifndef TREEWEAVE_DETAIL_NODE_HPP
#define TREEWEAVE_DETAIL_NODE_HPP

#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <limits>
#include <stdexcept>
#include <type_traits>
#include <vector>

#include <polyfit/polyfit.hpp>

#include <treeweave/detail/compiler_macros.hpp>
#include <treeweave/detail/eval_policy.hpp>
#include <treeweave/detail/numerics.hpp>
#include <treeweave/detail/tol_kind.hpp>
#include <treeweave/detail/value.hpp>

namespace treeweave::detail {

/// Tree node: child link, leaf-id slot and split coordinate, so one descent
/// step loads one cache line. `first_child_idx == kLeafSentinel` marks a leaf;
/// `poly_eval_id` indexes the per-Function polyfits table on a leaf; the same
/// slot is the split axis on an interior node.
template <class Func, std::size_t Degree, EvalPolicy Policy = EvalPolicy::Balanced>
class Node {
  public:
    using input_type     = std::remove_cvref_t<poly_eval::fitInput_t<Func>>;
    using output_type    = poly_eval::fitOutput_t<Func>;
    using value_type     = poly_eval::detail::value_type_or_t<input_type>;
    using poly_eval_type = poly_eval_type_for<Func, Degree, Policy>;

    static constexpr std::size_t input_dim  = value_dim_v<input_type>;
    static constexpr std::size_t output_dim = value_dim_v<output_type>;

    static constexpr std::uint32_t kLeafSentinel = std::numeric_limits<std::uint32_t>::max();

    Node() = default;

    [[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto first_child_idx() const noexcept -> std::uint32_t {
        return first_child_idx_;
    }
    [[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto poly_eval_id() const noexcept -> std::uint32_t { return poly_eval_id_; }
    [[nodiscard]] auto                         is_leaf() const -> bool { return first_child_idx_ == kLeafSentinel; }

    auto set_first_child_idx(std::uint32_t v) noexcept -> void { first_child_idx_ = v; }
    auto set_poly_eval_id(std::uint32_t v) noexcept -> void { poly_eval_id_ = v; }
    /// Axis that the two children halve.
    [[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto split_axis() const noexcept -> std::uint32_t { return poly_eval_id_; }
    auto                                       set_split_axis(std::uint32_t d) noexcept -> void { poly_eval_id_ = d; }
    /// Coordinate on the split axis; points above it go to the second child.
    [[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto split_at() const noexcept -> value_type { return split_at_; }
    auto                                       set_split_at(value_type v) noexcept -> void { split_at_ = v; }

    /// Fit this node to the requested tolerance. On success, stores the
    /// poly_eval_id into polyfits and returns 0; on failure, rolls the appended
    /// evaluator back off `polyfits` and returns the axes to halve (`bad_axes`).
    auto fit(const TreeInput &input, const Func &func, const Value<value_type, input_dim> &center,
             const Value<value_type, input_dim> &half_length, std::vector<poly_eval_type> &polyfits) -> std::uint32_t {
        const auto       n_polyfit_before = polyfits.size();
        const input_type lb               = center - half_length;
        const input_type ub               = center + half_length;

        auto rollback_and_fail = [&]() -> std::uint32_t {
            const std::uint32_t axes = bad_axes(polyfits.back(), input.tol);
            while (polyfits.size() != n_polyfit_before)
                polyfits.pop_back();
            return axes;
        };

        const auto &polyfit = polyfits.emplace_back(func, lb, ub);

        // tail_error reads coefficients out of polyfit's 1D `FuncEval` and is
        // not meaningful for the ND / array-output path (which uses
        // `FuncEvalND` with multi-axis coefficient storage). Gate the call so
        // array/ND fits still compile, and fail loudly at runtime if the user
        // asks for a Tail TolKind on an unsupported shape.
        constexpr bool kTailErrorSupported =
            !poly_eval::detail::hasTupleSize_v<input_type> && !poly_eval::detail::hasTupleSize_v<output_type>;
        const bool wants_tail = input.tol_kind == TolKind::RelativeTail || input.tol_kind == TolKind::AbsoluteTail;
        if constexpr (kTailErrorSupported) {
            // With NCOEFFS <= 2 the tail IS the whole polynomial, so
            // RelativeTail can never pass on a nonzero function; use the
            // sampled check, which is the meaningful criterion there.
            const bool low_degree = input.tol_kind == TolKind::RelativeTail && poly_eval_type::NCOEFFS <= 2;
            if (wants_tail && !low_degree) {
                if (tail_error_exceeds_tol(input.tol_kind, input.tol, polyfit))
                    return rollback_and_fail();
            } else if (sample_error_exceeds_tol(kFitSamplesPerDim, low_degree ? TolKind::RelativeMax : input.tol_kind,
                                                input.tol, input.max_abs_f, center, half_length, lb, ub, func,
                                                polyfit)) {
                return rollback_and_fail();
            }
        } else {
            if (wants_tail)
                throw std::runtime_error("Treeweave fit error: TolKind::RelativeTail / AbsoluteTail "
                                         "is only supported for 1D scalar→scalar fits; use a "
                                         "sample-based TolKind for array-valued or ND fits");
            if (sample_error_exceeds_tol(kFitSamplesPerDim, input.tol_kind, input.tol, input.max_abs_f, center,
                                         half_length, lb, ub, func, polyfit))
                return rollback_and_fail();
        }

        poly_eval_id_ = static_cast<std::uint32_t>(n_polyfit_before);
        return 0;
    }

    /// Accept the polynomial as a leaf even though the tolerance check
    /// failed. Used at `max_depth` when `allow_max_depth_leaves` is set.
    void force_fit_as_leaf(const Func &func, const Value<value_type, input_dim> &center,
                           const Value<value_type, input_dim> &half_length, std::vector<poly_eval_type> &polyfits) {
        const input_type lb = center - half_length;
        const input_type ub = center + half_length;
        polyfits.emplace_back(func, lb, ub);
        poly_eval_id_ = static_cast<std::uint32_t>(polyfits.size() - 1);
    }

  private:
    /// Bit mask of the axes to halve after a failed fit. The tail of an axis is
    /// the sum of |c| over its two highest degrees. The worst axis is halved,
    /// and with it each axis within 20 % of it, which saves the fits in
    /// between. When no tail is above `tol` of the polynomial (or one is not
    /// finite), the coefficients do not show where the error comes from: halve
    /// every axis.
    static auto bad_axes([[maybe_unused]] const poly_eval_type &polyfit, [[maybe_unused]] double tol) -> std::uint32_t {
        if constexpr (input_dim == 1) {
            return 1;
        } else {
            const auto                    c = polyfit.coeffsMdspan(); // highest degree first, output last
            std::array<double, input_dim> tail{};
            double                        sum = 0;
            for (std::size_t i = 0; i < c.size(); ++i) {
                const double a = std::abs(static_cast<double>(c.data_handle()[i]));
                std::size_t  r = i / output_dim;
                sum += a;
                for (std::size_t d = input_dim; d-- > 0; r /= c.extent(d))
                    if (r % c.extent(d) < 2)
                        tail[d] += a;
            }
            const double  cut  = std::max(0.8 * std::ranges::max(tail), tol * sum);
            std::uint32_t axes = 0;
            for (std::size_t d = 0; d < input_dim; ++d)
                if (tail[d] > cut)
                    axes |= 1U << d;
            return axes != 0 ? axes : (1U << input_dim) - 1;
        }
    }

    std::uint32_t first_child_idx_ = kLeafSentinel;
    std::uint32_t poly_eval_id_    = kLeafSentinel;
    value_type    split_at_        = 0;
};

// Lock the 16-B node invariant. If this fires, an extra field was added
// or alignment regressed. Descent load-volume depends on 4 nodes per
// cache line.
namespace detail_node_size_check {
struct ScalarFn {
    auto operator()(double) const -> double { return 0.0; }
};
struct Array2Fn {
    auto operator()(std::array<double, 2>) const -> std::array<double, 1> { return {0.0}; }
};
struct Array3Fn {
    auto operator()(std::array<double, 3>) const -> std::array<double, 1> { return {0.0}; }
};
static_assert(sizeof(Node<ScalarFn, 8>) == 16, "slim Node expected to be 16 B (1D)");
static_assert(sizeof(Node<Array2Fn, 8>) == 16, "slim Node expected to be 16 B (2D)");
static_assert(sizeof(Node<Array3Fn, 8>) == 16, "slim Node expected to be 16 B (3D)");
} // namespace detail_node_size_check

} // namespace treeweave::detail

#endif // TREEWEAVE_DETAIL_NODE_HPP
