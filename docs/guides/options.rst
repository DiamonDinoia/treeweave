Fit options
===========

Every option here has a default that works. Set one only to override it.

This page documents each option once. The language guides show how to pass
them, in each language's own naming style. C++, Python, Julia and MATLAB spell
it ``tol_kind``, JavaScript spells it ``tolKind``, and C and Fortran use the C
ABI fields.

Common fit options
------------------

These apply to every language binding:

.. list-table::
   :header-rows: 1
   :widths: 24 12 64

   * - Field
     - Default
     - Meaning
   * - ``tol_kind``
     - ``RelativeMax``
     - How treeweave interprets ``tol`` (see :ref:`tolkind`).
   * - ``max_depth``
     - ``0`` (auto)
     - Ceiling on the halvings of each axis. ``0`` = auto, 50; ``< 0`` = the root panel only;
       ``> 0`` = explicit ceiling. Hitting it without converging throws
       ``MaxDepthExceeded`` (unless ``allow_max_depth_leaves``). 50 is far above
       what any non-singular function needs; lower it to fail fast near a
       suspected singularity.
   * - ``max_memory_mib``
     - auto
     - Cap on accumulated leaf storage (MiB). Tri-state: ``0`` (default) =
       auto, a dimension-scaled budget (4 / 32 / 256 MiB for 1D / 2D / 3D);
       ``< 0`` = no cap; ``> 0`` = explicit cap. Crossing it throws
       ``MemoryBudgetExceeded`` carrying used/budget bytes and the offending
       panel.
   * - ``allow_max_depth_leaves``
     - ``false``
     - Keep panels that fail tolerance at ``max_depth`` as best-effort leaves
       (inspect via ``Function::non_converged_panels()``) instead of throwing.
   * - ``min_uniform_depth``
     - ``0``
     - Halve each axis this many times before the tolerance test, driving the
       leaf-table fast path (see :doc:`performance`). ``0`` = tol-based
       refinement only.
   * - ``filename``
     - none
     - Path of a plain-text fit file. If the file exists and its header
       matches the treeweave and polyfit versions, the dtype, dimensions,
       domain, ``tol`` and options, the fit
       loads the file and does not call ``f``. Otherwise the fit runs and
       writes the file. The file keeps only the coefficient digits that
       ``tol`` needs. For ``relative_max`` and the absolute kinds, a load
       moves the fit by at most ``tol * S / 10``, where S is ``max|f|`` (1 for
       absolute kinds). The other kinds keep every digit. The file does not
       identify ``f``: delete it when ``f`` changes. A malformed file or an
       unwritable path makes the fit fail.

The leaf polynomial degree is not a runtime option. In C++ it is a template
parameter, ``treeweave::fit<N>``. The default is 6 coefficients per axis in 1D
and 7 in 2D and 3D. The C ABI and the bindings use the same degrees on every
CPU.

Language-specific options
-------------------------

Some bindings add convenience fields around the shared C ABI:

.. list-table::
   :header-rows: 1
   :widths: 24 24 52

   * - Language
     - Field
     - Meaning
   * - Python, JavaScript
     - ``dim`` / ``out_dim`` or ``outDim``
     - A probe of the callback infers the input/output dimensions; set them
       explicitly when the probe is ambiguous or expensive.
   * - Python, JavaScript
     - ``dtype``
     - Select ``f64``/``float64`` or ``f32``/``float32``.
   * - JavaScript
     - ``backend``
     - ``auto`` chooses native under Node and WASM in browsers; ``native`` and
       ``wasm`` force one backend.
   * - C++
     - degree template parameter
     - ``treeweave::fit<N>`` sets the leaf polynomial degree. Other bindings use
       the C ABI's CPU-selected degree.

.. _tolkind:

``TolKind``
-----------

.. list-table::
   :header-rows: 1
   :widths: 28 72

   * - Kind
     - Meaning
   * - ``RelativeMax`` *(default)*
     - sample-grid max-abs error relative to the largest ``|f|`` sampled over the whole domain
   * - ``AbsoluteMax``
     - sample-grid max-abs absolute error
   * - ``RelativeL2``
     - sample-grid L2 relative error
   * - ``AbsoluteL2``
     - sample-grid L2 absolute error
   * - ``RelativePointwise``
     - sample-grid per-sample relative error: ``|p - f| <= tol * |f|`` at every sample; a zero reference sample converges iff its error is 0, so it fails near zeros of ``f``
   * - ``RelativeTail``
     - 1-D only, relative coefficient-tail estimate
   * - ``AbsoluteTail``
     - 1-D only, absolute coefficient-tail estimate

Switch to an ``Absolute*`` kind when relative accuracy is not meaningful. In the C ABI these are the ``treeweave_tol_kind_t`` enum
values (``TREEWEAVE_RELATIVE_MAX`` …).

.. note:: ``RelativeMax`` measures the error against the largest ``|f|`` seen
   so far. A function whose large values appear only late in the visit order
   can throw ``MaxDepthExceeded``. The throw is correct. The measurements
   showed that the failing panels miss the target even against the final max.
   Use ``AbsoluteMax`` with a known scale of ``f``, or a larger ``max_depth``.
