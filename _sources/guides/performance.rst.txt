Performance
===========

Batch over scalar
-----------------

The batch entry points (``treeweave_batch`` / ``treeweave_sorted`` /
``treeweave_transposed`` in C; calling the fitted object with an array in the
bindings) amortize leaf lookup and vectorize the polynomial evaluation across
points. Prefer them to a scalar loop for anything beyond a handful of points.

C++ has one exception. The compiler inlines a scalar loop over a 1D fit, and the
batch sorts unsorted points first, so the loop can be as fast as the batch.
Sorted points are faster in the ``sorted`` path.

This matters most in MATLAB/Octave, where single-point eval carries an extra
per-call overhead from the mwrap binding layer, not from treeweave; see
:doc:`/known-issues`. The batch path amortises that overhead to ~zero.

The sorted fast path
~~~~~~~~~~~~~~~~~~~~~~

The general batch path first bin-sorts the inputs by leaf so each leaf's
points are contiguous, runs one vectorized Horner stream per leaf, then permutes
the results back to the caller's order. When the inputs are *already* ascending,
that sort and permute-back are pure overhead. The ``sorted`` path skips both and
streams straight through the leaves, ~3-4x faster on a presorted 1-D batch.

Common cases where inputs are ascending for free: regular grids, ``linspace``,
quadrature nodes, time series, and parameter sweeps.

The caller promises ``x[i] <= x[i+1]``; treeweave does not verify the promise, so
unsorted input yields wrong values. Use the plain batch path when the order is
unknown. It sorts internally and is always correct. Both paths NaN-fill
out-of-domain points.

The leaf-table fast path
------------------------

Each lookup starts with a SIMD quantize and one load from a table of
``uint32_t`` entries: one ``vcvttpd2qq`` (or scalar ``vcvttsd2si``) per point.
Use ``D_k`` for the largest number of halvings of axis ``k``. When the sum of
all ``D_k`` is from 1 to 16, the table has ``2^(D_1 + D_2 + ...)`` entries and
each entry is a leaf. In 1D the batch path then sorts points with SIMD.

A tree with more halvings gets a coarser table, with at most four entries per
tree node. An entry then names a leaf or an interior node, and the lookup
descends from that node for each point. The table is never larger than 256 KiB.

``Function::print_stats()`` reports ``Leaf table: live (N entries, K KiB)`` for
a table of leaves and ``Leaf table: descent-only`` for a coarser one. Run it
before forcing more refinement.

Memory and degree
-----------------

- Tightening ``tol``, raising ``max_depth`` / ``max_memory_mib``, or enabling
  ``allow_max_depth_leaves`` all increase the leaf count and therefore memory.
- The default leaf degree is 6 coefficients per axis in 1D and 7 in 2D and
  3D. A 1D single-point evaluation is then 6 FMAs: 5 Horner steps and 1 for
  the domain map. A sweep of degrees 4 to 16 on x86-64-v3, x86-64-v4 and
  Apple M2 found the same fastest degree on each ISA: 5 in 1D, 5 in 2D and 6
  in 3D. Those degrees use more memory, and in 2D and 3D more than the auto
  budget at tight ``tol``. The defaults trade some speed for memory.
  Override it (C++ ``fit<N>``) only with measurements in hand.
- Oscillatory or rapidly-varying functions can use a *lot* of memory. Fit one
  period of a periodic function.

Multi-threading
---------------

A fitted object is immutable. Chunk the inputs and call the eval path from
multiple threads, one disjoint output slice each. treeweave never parallelizes
internally, which is what makes that contract safe.

Cross-language throughput and latency
--------------------------------------

Landau density benchmarked from all 7 bindings against native recomputation.
Bars: Mevals/s (log scale); labels: within-language speedup.
Every language runs on the same CI runner and calls the same build. Each bar is
the fastest of 10 passes. The ``benchmark-showcase`` workflow regenerates these
charts.

Throughput, Mevals/s, higher is better
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/throughput_multi.svg
   :alt: Landau density batch throughput
   :width: 100%

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/throughput_sorted.svg
   :alt: Landau density sorted-batch throughput
   :width: 100%

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/throughput_single.svg
   :alt: Landau density single-eval throughput
   :width: 100%

Latency, ns/eval, lower is better
~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/latency_multi.svg
   :alt: Landau density batch latency
   :width: 100%

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/latency_sorted.svg
   :alt: Landau density sorted-batch latency
   :width: 100%

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/latency_single.svg
   :alt: Landau density single-eval latency
   :width: 100%

Batch vs sorted batch
~~~~~~~~~~~~~~~~~~~~~~~

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/sorted_vs_unsorted_throughput.svg
   :alt: treeweave batch vs sorted batch throughput
   :width: 100%

.. image:: https://raw.githubusercontent.com/DiamonDinoia/treeweave/benchmark-results/sorted_vs_unsorted_latency.svg
   :alt: treeweave batch vs sorted batch latency
   :width: 100%
