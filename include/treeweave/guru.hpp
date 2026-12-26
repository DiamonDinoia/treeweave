#ifndef TREEWEAVE_GURU_HPP
#define TREEWEAVE_GURU_HPP

/// \file treeweave/guru.hpp
/// \brief The guru interface: the batch pipeline as public, caller-driven
///        stages — caller-owned scratch, caller-driven fusion, no per-call
///        allocation. Named after FFTW's guru interface, the established
///        precedent for an expert API exposing the planner/executor internals.
///
/// The public `Function` batch evaluators fuse the stages (classify ->
/// histogram -> scan -> scatter -> per-leaf SIMD eval -> gather back) into one
/// call. That composition is right for most uses, but a caller that fits
/// several Functions over sub-ranges of one domain (e.g. a hard function
/// partitioned into regimes — the standard treeweave methodology: split at the
/// singularities/asymptotes, subtract the singular part so each piece fits a
/// polynomial, evaluate the piecewise part per regime, then add the
/// analytically-known part back) re-pays the crossing costs: a range-partition
/// sweep plus per-range scatter, a separate post-processing sweep, fresh
/// allocations every call. The pieces here re-expose the stages so such
/// callers can:
///
///   * classify each point once into one combined key
///     (`key = range_base + f.leaf_id(x)` for the regime's fit — the
///     classification machinery is the public `Function` interface:
///     `leaf_id`/`leaf_ids`, `has_fast_quantize()`, `num_leaves()`,
///     `out_of_domain_id()`; `LaneQuantizer` is the SIMD lane-level twin of
///     `leaf_id`, so the combined key folds branchlessly in registers),
///   * run ONE counting sort over those keys, on caller-owned buffers that
///     persist across calls (`exclusive_scan` + `scatter` when the histogram
///     is fused into the classify sweep, otherwise the one-shot
///     `counting_sort`),
///   * evaluate each packed run straight through polyfit's SIMD kernel and
///     fuse their own elementwise post-processing while the run's data is
///     still in registers (`eval_leaf_aos` / `eval_leaf_soa` on the runs of
///     `for_each_run`, `fill_out_of_domain` on the out-of-domain bucket),
///     then `gather` back through `rank`,
///   * do the same run-level fusion on sorted input with zero scratch
///     (`for_each_sorted_run`: sorted input needs no counting sort at all).
///
/// Preconditions mirror the library's: ids and ranks are `std::uint32_t`,
/// so a tile stays below 2^32 points. Classification semantics are identical
/// to the public paths point-for-point. A point is out-of-domain (OOD) when
/// the fit cannot evaluate it — below `lower`, above `upper`, or NaN/±Inf;
/// classification maps it to the sentinel id `f.out_of_domain_id()`
/// (== `num_leaves()`), via the positive-logic gate that keeps the closed
/// upper endpoint in-domain.
///
/// Thread safety: everything here is reentrant and stateless; the buffers
/// are caller arguments. The usual rule applies — disjoint output slices and
/// disjoint scratch per thread.
///
/// Combined-key rules, in one place:
///
///   * Keys are fit-local ids with the fit's OWN sentinel FIRST folded, then
///     offset per regime: `key = (id == f.out_of_domain_id()) ? my_ood_bucket
///     : (range_base + id)`. The fold compares against the fit's own sentinel
///     — never against an offset number. Lay the per-regime spaces
///     back-to-back without holes; the aggregated OOD bucket comes last.
///   * After the sort, `rank[i]` holds the packed slot of point i — the
///     INVERSE permutation, which the writeback consumes directly:
///     `out[i] = packed_out[rank[i]]` per output component (`gather`),
///     unconditionally — every slot belongs to exactly one bin, so OOD
///     buckets too. (`eval_scatter_sorted` in `<treeweave/eval_scatter.hpp>`
///     records the opposite, FORWARD permutation: its `perm[k]` is the
///     original index of packed slot k.)
///   * Tile at what keeps the per-point scratch (keys 4 B + rank 4 B +
///     packed in and out streams) L2-resident; on a 2 MiB L2 host the
///     valley is 2^14 points for a 4-output fit (sweep
///     {16384, 32768, 65536} when the layout differs).
///   * Contract violations (key >= counts.size() into `scatter`, the OOD
///     sentinel into `eval_leaf_*`) are assert-guarded: they fail cleanly in
///     Debug and undefined in NDEBUG — build Debug/ASan when wiring a new
///     caller.
///   * Classification is SIMD when `f.has_fast_quantize()` (`leaf_id` /
///     `leaf_ids`, and any tables fused from the fit's quantize view) and
///     per-point tree descent otherwise; the ids are identical either way,
///     only the cost moves. ARM/NEON, wasm, and x86 below AVX2 run the
///     same semantics entirely through the public scalar machinery.

#include <algorithm>
#include <array>
#include <cassert>
#include <concepts>
#include <cstddef>
#include <cstdint>
#include <ranges>
#include <span>
#include <type_traits>

#include <xsimd/xsimd.hpp>

#include <treeweave/detail/quantize.hpp>
#include <treeweave/treeweave.hpp>

namespace treeweave::guru {

namespace gdetail {
/// Matching-element contiguous ranges: vector, array, span — anything whose
/// data() is a `T*` for the same T. Pointer callers wrap `std::span{p, n}`.
template <class R, class S>
concept same_element_ranges =
    std::ranges::contiguous_range<R> && std::ranges::contiguous_range<S> &&
    std::same_as<std::ranges::range_value_t<R>, std::ranges::range_value_t<S>>;
} // namespace gdetail

// ---------------------------------------------------------------------------
// Counting sort over caller-supplied u32 keys
// ---------------------------------------------------------------------------

/// Zero `counts`, then count keys: `counts[b]` becomes the number of keys
/// equal to b. First third of the counting sort; a caller whose classify
/// sweep already touches every key fuses the count there instead.
inline auto histogram(std::span<const std::uint32_t> keys, std::span<std::uint32_t> counts) -> void {
    std::ranges::fill(counts, 0u);
    for (const std::uint32_t key : keys) {
        assert(key < counts.size() && "guru::histogram: key out of range");
        ++counts[key];
    }
}

/// In-place exclusive scan (implicit init 0 — the only correct start offset):
/// `counts[b]` becomes the start offset of bin b (Reinecke). After a `scatter`
/// consumes the starts as cursors, `counts[b]` holds the one-past-end of bin b
/// — the array `for_each_run` reads.
inline auto exclusive_scan(std::span<std::uint32_t> counts) -> void {
    // Written out rather than std::exclusive_scan: matches the bin-sort
    // kernel in detail/quantize.hpp, and emits no std-algorithm symbol.
    std::uint32_t acc = 0;
    for (std::uint32_t &c : counts) {
        const std::uint32_t v = c;
        c                     = acc;
        acc += v;
    }
}

/// Place each `in[i]` at `packed[counts[keys[i]]++]` and record the packed
/// slot `rank[i]` (the INVERSE permutation — `gather` consumes it directly).
/// `counts` must hold bin start offsets (output of `exclusive_scan`) and is
/// consumed into ending offsets. Stable within a bin (the sweep walks i in
/// order), so per-bin runs keep input order. The name is the literature's
/// (the counting sort's placement pass); unlike `thrust::scatter`, the
/// destination map is computed from `keys` + `counts`, not caller-supplied.
template <std::ranges::contiguous_range In, std::ranges::contiguous_range Packed>
    requires gdetail::same_element_ranges<In, Packed>
auto scatter(std::span<const std::uint32_t> keys, In &&in, Packed &&packed, std::span<std::uint32_t> counts,
             std::span<std::uint32_t> rank) -> void {
    const std::size_t n = keys.size();
    assert(std::ranges::size(in) >= n && std::ranges::size(packed) >= n && rank.size() >= n);
    const auto *ip = std::ranges::data(in);
    auto       *pp = std::ranges::data(packed);
    for (std::size_t i = 0; i < n; ++i) {
        assert(keys[i] < counts.size() && "guru::scatter: key out of range");
        const std::uint32_t dst = counts[keys[i]]++;
        rank[i]                 = dst;
        pp[dst]                 = ip[i];
    }
}

/// One-shot convenience: `histogram` -> `exclusive_scan` -> `scatter`. On
/// return `counts[b]` is the ending offset of bin b (feed to `for_each_run`),
/// `packed` is the bin-ordered input, and `rank[i]` holds the packed slot of
/// point i.
template <std::ranges::contiguous_range In, std::ranges::contiguous_range Packed>
    requires gdetail::same_element_ranges<In, Packed>
auto counting_sort(std::span<const std::uint32_t> keys, In &&in, Packed &&packed, std::span<std::uint32_t> counts,
                   std::span<std::uint32_t> rank) -> void {
    histogram(keys, counts);
    exclusive_scan(counts);
    scatter(keys, std::forward<In>(in), std::forward<Packed>(packed), counts, rank);
}

/// `out[i] = packed[rank[i]]` — the writeback that restores caller order
/// (`thrust::gather`-exact semantics: `rank` is the map into `packed`). Owns
/// the software prefetch of `packed[rank[i + 32]]` (the batch pipeline's
/// `Function::kLookahead` distance), worthwhile on gathered reads. Call once
/// per output component on SoA layouts.
template <std::ranges::contiguous_range Packed, std::ranges::contiguous_range Out>
    requires gdetail::same_element_ranges<Packed, Out>
auto gather(std::span<const std::uint32_t> rank, Packed &&packed, Out &&out) -> void {
    const std::size_t n = rank.size();
    assert(std::ranges::size(out) >= n);
    constexpr std::size_t lookahead = detail::kLookahead;
    const auto *src = std::ranges::data(packed);
    auto       *dst = std::ranges::data(out);
    for (std::size_t i = 0; i < n; ++i) {
        assert(rank[i] < std::ranges::size(packed) && "guru::gather: rank value out of range");
        if (i + lookahead < n)
            detail::prefetch<0>(src + rank[i + lookahead]);
        dst[i] = src[rank[i]];
    }
}

/// `fn(id, begin, count)` once per non-empty bin, ascending id order —
/// the same callback shape as `for_each_sorted_run`. `ends[b]` is bin b's
/// one-past-end, i.e. a post-`scatter` `counts` array; `ends` must be
/// non-decreasing (a raw histogram that skipped `exclusive_scan` + `scatter`
/// is not a valid input).
template <class Fn>
auto for_each_run(std::span<const std::uint32_t> ends, Fn &&fn) -> void {
    std::uint32_t beg = 0;
    for (std::uint32_t b = 0; b < ends.size(); ++b) {
        const std::uint32_t end = ends[b];
        assert(end >= beg && "guru::for_each_run: ends must be non-decreasing (post-scatter counts)");
        if (end > beg)
            fn(b, static_cast<std::size_t>(beg), static_cast<std::size_t>(end - beg));
        beg = std::max(beg, end);
    }
}

// ---------------------------------------------------------------------------
// Lane-level classification: the SIMD twin of Function::leaf_id
// ---------------------------------------------------------------------------

/// One 1D fit's leaf-table quantize with its constants hoisted into
/// registers. `ids(x)` and `in_domain(x)` classify a batch of points lane
/// for lane identical to `Function::leaf_id`, so a caller fusing several
/// regimes folds the lanes with `xsimd::select` while they are still in
/// registers — branchless whatever a compiler makes of the scalar ternary.
/// Precondition `supports(f)`: one subtree with a live leaf table (assert-
/// guarded in the constructor). xsimd only: every ISA xsimd targets runs it.
template <class T, class Arch = xsimd::default_arch>
class LaneQuantizer {
  public:
    using batch_type    = xsimd::batch<T, Arch>;
    using mask_type     = typename batch_type::batch_bool_type;
    using id_type       = xsimd::as_integer_t<T>; // lane-matched: int32 for float, int64 for double
    using id_batch_type = xsimd::batch<id_type, Arch>;

    template <class F>
        requires(F::input_dim == 1 && std::same_as<typename F::value_type, T>)
    [[nodiscard]] static auto supports(const F &f) -> bool {
        return f.get_subtrees().size() == 1 && f.has_fast_quantize();
    }

    template <class F>
        requires(F::input_dim == 1 && std::same_as<typename F::value_type, T>)
    explicit LaneQuantizer(const F &f) : LaneQuantizer(f.get_subtrees().front().quantize_view()) {
        assert(supports(f) && "guru::LaneQuantizer: the fit needs one subtree with a live leaf table");
    }

    explicit LaneQuantizer(const detail::QuantizeView<T, 1> &v)
        : table_(v.table), lo_(v.lower[0]), hi_(v.upper[0]), inv_(v.inv_span_bins[0]),
          last_(static_cast<T>((std::size_t{1} << v.bits[0]) - 1)) {}

    /// `lower <= x <= upper` per lane; NaN and ±Inf fail (positive logic).
    [[nodiscard]] auto in_domain(batch_type x) const noexcept -> mask_type { return (x >= lo_) & (x <= hi_); }

    /// Leaf id per lane. An out-of-domain lane reads a clamped, valid table
    /// entry — mask it with `in_domain`.
    [[nodiscard]] auto ids(batch_type x) const noexcept -> id_batch_type {
        const batch_type q =
            xsimd::min(xsimd::select(in_domain(x), xsimd::floor((x - lo_) * inv_), batch_type(T{0})), last_);
        // q is integral and non-negative, so the truncating cast is exact.
        const id_batch_type qi = xsimd::batch_cast<id_type>(q);
        return id_batch_type::gather(table_, qi);
    }

    /// Per-lane ids written to `out` (one uint32 per lane). In-domain lanes
    /// only. Scalar table loads, not the `ids` gather: vpgatherqq is slower.
    auto store_ids(batch_type x, std::uint32_t *out) const noexcept -> void {
        const batch_type q = xsimd::min(xsimd::floor((x - lo_) * inv_), last_);
        constexpr std::size_t lanes = batch_type::size;
        alignas(batch_type::arch_type::alignment()) T qd[lanes];
        q.store_aligned(qd);
        for (std::size_t j = 0; j < lanes; ++j) out[j] = table_[static_cast<std::int64_t>(qd[j])];
    }

  private:
    const std::uint32_t *table_;
    batch_type           lo_, hi_, inv_, last_;
};

// ---------------------------------------------------------------------------
// Leaf data view (1D scalar fits)
// ---------------------------------------------------------------------------

/// The leaf data view of a 1D fit: the flat leaf rows behind
/// `Function::leaf_view_of`. One row is
/// [inv_span, sum_endpoints, identity_map, coeff 0, ..., coeff width-1];
/// `map` points at the row head of leaf 0, so one 4-double load covers both
/// map fields and coefficient 0.
template <class T>
struct LeafData {
    const T         *map;    // row head of leaf 0 ([0] = inv_span, [1] = sum_endpoints)
    const T         *coeffs; // coefficient 0 of leaf 0
    std::ptrdiff_t   stride; // doubles from one row head to the next
    std::size_t      width;  // coefficients per row

    [[nodiscard]] T inv_span() const noexcept { return map[0]; }
    [[nodiscard]] T sum_endpoints() const noexcept { return map[1]; }
    // Row head behind any coefficient pointer of the same row (the map
    // fields sit 3 doubles before the coefficients, Leaf1D::map_window).
    [[nodiscard]] const T *map_head(const T *row_coeffs) const noexcept { return row_coeffs - 3; }
};

/// The leaf data view of `f`. Precondition: a 1D scalar fit with 2+ leaves
/// (stride is the row distance from leaf 0 to leaf 1).
template <class F>
[[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto leaf_data(const F &f) noexcept -> LeafData<typename F::value_type> {
    static_assert(F::input_dim == 1 && F::output_dim == 1, "leaf_data: 1D scalar fits only");
    const auto l0 = f.leaf_view_of(0);
    const auto l1 = f.leaf_view_of(1);
    return LeafData<typename F::value_type>{l0.map_window(), l0.coeffs, l1.coeffs - l0.coeffs, F::degree};
}

// ---------------------------------------------------------------------------
// Batch leaf ids and batch leaf evaluation (1D scalar double fits)
// ---------------------------------------------------------------------------

/// Batch form of the leaf-id lookup: one id per lane of `x`, the same
/// classification as `Function::leaf_ids` and `LaneQuantizer::ids`.
/// Precondition: every lane is in `f`'s domain and `f` is a multi-leaf 1D
/// scalar double fit with one live leaf-table subtree.
template <class F, class A>
auto leaf_ids(const F &f, xsimd::batch<double, A> x, std::uint32_t *ids) -> void {
    LaneQuantizer<double, A> q(f);
    q.store_ids(x, ids);
}

/// Evaluate leaf `id`'s polynomial at one batch: the affine map, then the
/// highest-first Horner chain (polyfit's storage order). The identity-leaf
/// map (inv_span 0.5, sum_endpoints 0) makes the one map expression
/// bit-exact; polyfit's scalar order maps first, so results differ in the
/// last bits. Precondition: every lane is in `f`'s domain.
template <class F, class A>
[[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto eval_leaf_batch(const F &f, std::uint32_t id,
                                                           xsimd::batch<double, A> x) noexcept
    -> xsimd::batch<double, A> {
    static_assert(F::input_dim == 1 && F::output_dim == 1 && std::is_same_v<typename F::value_type, double>,
                  "eval_leaf_batch: 1D scalar double fits only");
    using batch_t = xsimd::batch<double, A>;
    const auto    lv = f.leaf_view_of(id);
    const auto xm = xsimd::fma(batch_t(2.0), x, -batch_t(lv.sum_endpoints)) * batch_t(lv.inv_span);
    // Horner, highest coefficient first (polyfit's storage order).
    auto acc = batch_t(lv.coeffs[0]);
    for (std::size_t k = 1; k < F::degree; ++k) acc = xsimd::fma(acc, xm, batch_t(lv.coeffs[k]));
    return acc;
}

/// Evaluate one fit at one batch: a one-leaf fit takes the broadcast
/// shortcut (no id lookup), otherwise one id lookup plus one Horner chain
/// per distinct leaf, lanes selected by their scalar ids. Precondition:
/// every lane is in `f`'s domain (the batch entries sanitize and clamp
/// before the call).
template <class F, class A>
[[nodiscard]] TREEWEAVE_ALWAYS_INLINE auto eval_batch(const F &f, xsimd::batch<double, A> x) noexcept
    -> xsimd::batch<double, A> {
    static_assert(F::input_dim == 1 && F::output_dim == 1 && std::is_same_v<typename F::value_type, double>,
                  "eval_batch: 1D scalar double fits only");
    using batch_t = xsimd::batch<double, A>;

    if (f.num_leaves() == 1) {
        return eval_leaf_batch(f, 0, x);
    }
    constexpr std::size_t lanes = batch_t::size;
    std::uint32_t         ids[lanes];
    leaf_ids(f, x, ids);

    batch_t y(0.0);
    for (std::size_t j = 0; j < lanes; ++j) {
        const std::uint32_t id = ids[j];
        std::size_t         t  = 0;
        while (t < j && ids[t] != id) ++t;
        if (t < j) continue;
        const auto acc = eval_leaf_batch(f, id, x);
        // lane mask from the scalar ids: portable, avoids emulated int64 compares
        alignas(A::alignment()) bool mbool[lanes];
        for (std::size_t l = 0; l < lanes; ++l) mbool[l] = (ids[l] == id);
        y = xsimd::select(xsimd::batch_bool<double, A>::load_aligned(mbool), acc, y);
    }
    return y;
}

// ---------------------------------------------------------------------------
// Packed-run leaf evaluation
// ---------------------------------------------------------------------------

/// Evaluate leaf `id` of `f` at `n` points into interleaved AoS output
/// (`out[q * output_dim + d]`). Same canonicalisation as the public tile
/// pipeline: tuple-spelled inputs reinterpret the scalar buffer as
/// `array<T,1>` (layout-compatible); scalar fits call the `Leaf1D` run.
/// `id` must be a real leaf — the `out_of_domain_id()` sentinel has no
/// coefficients (`fill_out_of_domain` owns that bucket).
template <class F, class K = default_kernel_policy>
auto eval_leaf_aos(const F &f, std::uint32_t id, const typename F::value_type *x, typename F::value_type *out,
                   std::size_t n, const K &k = {}) -> void {
    assert(id < f.num_leaves() && "guru::eval_leaf_aos: id must be a leaf, not the out-of-domain sentinel");
    if constexpr (poly_eval::detail::hasTupleSize_v<typename F::input_type>) {
        using CI = typename F::poly_eval_type::CanonicalInput;
        using CO = typename F::poly_eval_type::CanonicalOutput;
        k.run_aos(f.leaf_view_of(id), reinterpret_cast<const CI *>(x), reinterpret_cast<CO *>(out), n);
    } else {
        static_assert(F::output_dim == 1, "scalar-input fits have one output");
        k.run(f.leaf_view_of(id), x, out, n);
    }
}

/// SoA twin: component d of point q lands in `out[d][q]`.
template <class F, class K = default_kernel_policy>
auto eval_leaf_soa(const F &f, std::uint32_t id, const typename F::value_type *x,
                   std::array<typename F::value_type *, F::output_dim> out, std::size_t n, const K &k = {}) -> void
    requires(F::output_dim > 1)
{
    assert(id < f.num_leaves() && "guru::eval_leaf_soa: id must be a leaf, not the out-of-domain sentinel");
    static_assert(poly_eval::detail::hasTupleSize_v<typename F::input_type>,
                  "output_dim > 1 implies a tuple-spelled input");
    using CI = typename F::poly_eval_type::CanonicalInput;
    k.run_soa(f.leaf_view_of(id), reinterpret_cast<const CI *>(x), out, n);
}

/// The out-of-domain bucket's writeback: `n * output_dim` quiet NaNs into
/// interleaved AoS `out` — exactly what the public batch paths write for
/// points classified to `f.out_of_domain_id()`. `Function::sorted` runs on
/// this same definition.
template <class F>
auto fill_out_of_domain(const F &f, typename F::value_type *out, std::size_t n) -> void {
    detail::fill_out_of_domain(f, out, n);
}

/// SoA twin: `n` quiet NaNs into each of the `output_dim` component buffers.
template <class F>
auto fill_out_of_domain(const F &f, std::array<typename F::value_type *, F::output_dim> out, std::size_t n) -> void
    requires(F::output_dim > 1)
{
    detail::fill_out_of_domain(f, out, n);
}

// ---------------------------------------------------------------------------
// Sorted-input run dispatch (1D, zero scratch)
// ---------------------------------------------------------------------------

/// Walk ascending `xs` and call `fn(id, begin, count)` per maximal run of
/// points sharing a leaf id — the same callback shape as `for_each_run`.
/// This is the canonical walk: `Function::sorted` dispatches its kernels
/// through the same implementation, so library and guru callers share one
/// code path. The caller fuses its own per-run post-processing onto the
/// evaluated span while it is still hot:
///
///   for_each_sorted_run(f, xs, n, [&](u32 id, size_t begin, size_t count) {
///       if (id == f.out_of_domain_id()) {
///           fill_out_of_domain(f, out + OUT_DIM * begin, count);
///           return;
///       }
///       eval_leaf_aos(f, id, xs + begin, out + OUT_DIM * begin, count);
///       my_fixup(xs + begin, ..., count);            // fused: no extra sweep
///   });
///
/// Out-of-domain points arrive as `id == f.out_of_domain_id()`: prefix and
/// suffix come as single aggregated calls; an interior NaN comes one point
/// per call. Nothing is written for sentinel ids — the callback owns the
/// fill (`fill_out_of_domain`).
template <class F, class Fn>
auto for_each_sorted_run(const F &f, const typename F::value_type *xs, std::size_t n, Fn &&fn) -> void
    requires(F::input_dim == 1)
{
    static_assert(std::is_arithmetic_v<typename F::value_type>, "guru::for_each_sorted_run: real value types only");
    for_each_sorted_run_1d(f, xs, n, fn);
}

// ---------------------------------------------------------------------------
// Sorted-batch tile evaluation (unsorted input, counting sort inside)
// ---------------------------------------------------------------------------

/// The sorted-batch tile: ~24 B of scratch per point keeps one tile
/// L2-resident.
inline constexpr std::size_t kSortTile = 16384;

namespace gdetail {

template <class T, std::size_t NCH>
struct SortScratch {
    std::vector<std::uint32_t>      keys, rank, counts;
    std::vector<T>                  x;
    std::array<std::vector<T>, NCH> y;
};

template <class T, std::size_t NCH>
auto sort_scratch(std::uint32_t nbins, std::size_t tile) -> SortScratch<T, NCH> & {
    static thread_local SortScratch<T, NCH> s;
    if (s.counts.size() < nbins) s.counts.resize(nbins);
    if (s.keys.size() < tile) {
        s.keys.resize(tile);
        s.rank.resize(tile);
        s.x.resize(tile);
        for (auto &v : s.y) v.resize(tile);
    }
    return s;
}

} // namespace gdetail

/// Unsorted-batch evaluation through the counting sort. Per tile of
/// `kSortTile` points: `classify(xt, tile_out, tile, keys, counts)` fills
/// the key histogram and returns true when it already wrote `tile_out` (a
/// tile-level fast path skips the sort). Otherwise one `on_run(key, x_run, run_out, count)`
/// per sorted run writes the packed tile and `gather` restores input order.
/// Scratch is thread-local and reused.
template <class T, std::size_t NCH, class Classify, class Run>
auto eval_sorted_keyed(const T *xs, std::size_t n, std::uint32_t nbins, Classify &&classify, Run &&on_run,
                       std::array<T *, NCH> out) -> void {
    for (std::size_t off = 0; off < n; off += kSortTile) {
        const std::size_t tile = std::min(kSortTile, n - off);
        const T          *xt   = xs + off;
        std::array<T *, NCH> tile_out{};
        for (std::size_t d = 0; d < NCH; ++d)
            tile_out[d] = out[d] + off;
        auto             &s = gdetail::sort_scratch<T, NCH>(nbins, tile);
        std::span keys{s.keys.data(), tile}, rank{s.rank.data(), tile}, counts{s.counts.data(), nbins};
        if (classify(xt, tile_out, tile, keys.data(), counts.data()))
            continue;
        exclusive_scan(counts);
        scatter(keys, std::span<const T>{xt, tile}, s.x, counts, rank);
        for_each_run(counts, [&](std::uint32_t b, std::size_t begin, std::size_t count) {
            std::array<T *, NCH> run{};
            for (std::size_t d = 0; d < NCH; ++d) run[d] = s.y[d].data() + begin;
            on_run(b, s.x.data() + begin, run, count);
        });
        // One rank load per channel and point; `gather` owns the prefetch.
        for (std::size_t d = 0; d < NCH; ++d)
            gather(rank, std::span{s.y[d].data(), tile}, std::span{tile_out[d], tile});
    }
}

/// `eval_sorted_keyed` with the leaf ids as keys and leaf evaluation as the
/// run: out-of-domain lanes get NaN. Precondition: a 1D scalar fit.
template <class F, class T = typename F::value_type>
auto eval_sorted(const F &f, const T *xs, std::size_t n, T *out) -> void {
    static_assert(F::input_dim == 1 && F::output_dim == 1, "guru::eval_sorted: 1D scalar fits only");
    const std::uint32_t ood = f.out_of_domain_id(), nbins = ood + 1;
    eval_sorted_keyed<T, 1>(
        xs, n, nbins,
        [&](const T *xt, std::array<T *, 1>, std::size_t tile, std::uint32_t *keys, std::uint32_t *counts) {
            f.leaf_ids(xt, keys, tile);
            histogram(std::span<const std::uint32_t>{keys, tile}, std::span{counts, nbins});
            return false;
        },
        [&](std::uint32_t key, const T *x, std::array<T *, 1> run, std::size_t count) {
            if (key == ood)
                fill_out_of_domain(f, run[0], count);
            else
                eval_leaf_aos(f, key, x, run[0], count);
        },
        std::array<T *, 1>{out});
}

} // namespace treeweave::guru

#endif // TREEWEAVE_GURU_HPP
