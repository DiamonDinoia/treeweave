window.BENCHMARK_DATA = {
  "lastUpdate": 1798473294335,
  "repoUrl": "https://github.com/DiamonDinoia/treeweave",
  "entries": {
    "canopy batch eval": [
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": false,
          "id": "ab1b3716c613424280baf320680076661386ef3e",
          "message": "docs: unified callable + inferring fit; add the Fortran wrapper\n\nTop-level and bindings READMEs now show the called-object surface (point\nor batch, sorted=/transposed= flags) and that fit infers dim & out_dim, so\nthe common call is fit(f, a, b, tol). Add the Fortran wrapper to the\nbindings list, fix a stale Julia example (eval_multi -> b(...)), correct\nthe mechanism note (the opaque pointer is `context`, not `data`), and wire\nCANOPY_BUILD_FORTRAN / fortran_canopy into the CMake examples. Add\nbindings/fortran/README.md to the Doxyfile INPUT.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-05T11:07:39-04:00",
          "tree_id": "a24f8591c75e1995680d05d31cb735ad392017e3",
          "url": "https://github.com/DiamonDinoia/canopy/commit/ab1b3716c613424280baf320680076661386ef3e"
        },
        "date": 1780677219892,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000649947222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00418461399013149; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00108439825,
            "unit": "s/batch",
            "extra": "MdAPE=0.00294488583947772; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002069823,
            "unit": "s/batch",
            "extra": "MdAPE=0.0207140480674144; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001115416125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00947186360972252; batch=65536 pts/call"
          }
        ]
      }
    ],
    "treeweave batch eval": [
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "a4d35c56213c40ae55cd9c7637822f9ea2dc1e6e",
          "message": "treeweave: fast N-D function approximation\n\ntreeweave builds piecewise low-order-polynomial surrogates of expensive\nsmooth functions and evaluates them with runtime-dispatched SIMD. It ships\na header-only C++ core plus a C ABI and Python / Julia / Fortran / MATLAB\nbindings.\n\nThis project began as a clean-break rewrite of baobzi by Robert Blackwell\n(https://github.com/flatironinstitute/baobzi); the approximation approach\nand several design ideas originate there. See NOTICE for attribution.\n\nCo-Authored-By: Robert Blackwell <rblackwell@flatironinstitute.org>\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-08T17:21:24-04:00",
          "tree_id": "4efc02f6776089a91553f49f19fbe6718941a081",
          "url": "https://github.com/DiamonDinoia/canopy/commit/a4d35c56213c40ae55cd9c7637822f9ea2dc1e6e"
        },
        "date": 1780953755338,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000712311777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00490638991744568; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00172878644444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00672690002331275; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00286582255555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00430721601682984; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0016560854,
            "unit": "s/batch",
            "extra": "MdAPE=0.0128049906810706; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "eab944140e13c9e3e00b63e4a81834ff24fb522f",
          "message": "treeweave: fast N-D function approximation\n\ntreeweave builds piecewise low-order-polynomial surrogates of expensive\nsmooth functions and evaluates them with runtime-dispatched SIMD. It ships\na header-only C++ core plus a C ABI and Python / Julia / Fortran / MATLAB\nbindings.\n\nThis project began as a clean-break rewrite of baobzi by Robert Blackwell\n(https://github.com/flatironinstitute/baobzi); the approximation approach\nand several design ideas originate there. See NOTICE for attribution.\n\nCo-Authored-By: Robert Blackwell <rblackwell@flatironinstitute.org>\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-08T17:53:49-04:00",
          "tree_id": "5e5900b6511d64f87ac7f64a60055b1267d9a6fe",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/eab944140e13c9e3e00b63e4a81834ff24fb522f"
        },
        "date": 1780955674402,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000650762,
            "unit": "s/batch",
            "extra": "MdAPE=0.00415679901958186; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00108068533333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0056608673071928; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0020292182,
            "unit": "s/batch",
            "extra": "MdAPE=0.00493453244771734; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0010160432,
            "unit": "s/batch",
            "extra": "MdAPE=0.00189834269123009; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "48184ab1004d7ed055d70e8f1875fa5bf9f0fe30",
          "message": "treeweave: fast N-D function approximation\n\ntreeweave builds piecewise low-order-polynomial surrogates of expensive\nsmooth functions and evaluates them with runtime-dispatched SIMD. It ships\na header-only C++ core plus a C ABI and Python / Julia / Fortran / MATLAB\nbindings.\n\nThis project began as a clean-break rewrite of baobzi by Robert Blackwell\n(https://github.com/flatironinstitute/baobzi); the approximation approach\nand several design ideas originate there. See NOTICE for attribution.\n\nCo-Authored-By: Robert Blackwell <rblackwell@flatironinstitute.org>\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T11:05:37-04:00",
          "tree_id": "046e2aaa630bc1068fe2b9718e72b8b577eee304",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/48184ab1004d7ed055d70e8f1875fa5bf9f0fe30"
        },
        "date": 1781018007984,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0005126097,
            "unit": "s/batch",
            "extra": "MdAPE=0.00216776864330367; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000899529666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00422741979793321; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.001617328,
            "unit": "s/batch",
            "extra": "MdAPE=0.00814746137601525; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000818308125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00167984436475904; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "95f0f0a3fa2b0bb1be50745caed8c4cfb45bc59f",
          "message": "treeweave: fast N-D function approximation\n\ntreeweave builds piecewise low-order-polynomial surrogates of expensive\nsmooth functions and evaluates them with runtime-dispatched SIMD. It ships\na header-only C++ core plus a C ABI and Python / Julia / Fortran / MATLAB\nbindings.\n\nThis project began as a clean-break rewrite of baobzi by Robert Blackwell\n(https://github.com/flatironinstitute/baobzi); the approximation approach\nand several design ideas originate there. See NOTICE for attribution.\n\nCo-Authored-By: Robert Blackwell <rblackwell@flatironinstitute.org>\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T11:27:53-04:00",
          "tree_id": "f7753539699d5b50c8266ecbaf540e3fe670b20b",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/95f0f0a3fa2b0bb1be50745caed8c4cfb45bc59f"
        },
        "date": 1781019008750,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.001128675125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00121797431229831; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001112223,
            "unit": "s/batch",
            "extra": "MdAPE=0.0184375733813773; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0020144536,
            "unit": "s/batch",
            "extra": "MdAPE=0.00116988903299858; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00103253288888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00141707991878138; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "bbc611287a3982a834dd11f8852a16a3b0c38e60",
          "message": "treeweave: fast N-D function approximation\n\ntreeweave builds piecewise low-order-polynomial surrogates of expensive\nsmooth functions and evaluates them with runtime-dispatched SIMD. It ships\na header-only C++ core plus a C ABI and Python / Julia / Fortran / MATLAB\nbindings.\n\nThis project began as a clean-break rewrite of baobzi by Robert Blackwell\n(https://github.com/flatironinstitute/baobzi); the approximation approach\nand several design ideas originate there. See NOTICE for attribution.\n\nCo-Authored-By: Robert Blackwell <rblackwell@flatironinstitute.org>\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T12:11:40-04:00",
          "tree_id": "a5a5b74ab1004d7fc1692a5b7ac488691b074d9a",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/bbc611287a3982a834dd11f8852a16a3b0c38e60"
        },
        "date": 1781021600890,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000667472,
            "unit": "s/batch",
            "extra": "MdAPE=0.00531994708105163; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00110294644444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00430665554068018; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002030468,
            "unit": "s/batch",
            "extra": "MdAPE=0.00649438558455041; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00102595711111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00177995336071298; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "1a01b6852c3110e739e083b5e4d5083e90272749",
          "message": "treeweave: fast N-D function approximation\n\ntreeweave builds piecewise low-order-polynomial surrogates of expensive\nsmooth functions and evaluates them with runtime-dispatched SIMD. It ships\na header-only C++ core plus a C ABI and Python / Julia / Fortran / MATLAB\nbindings.\n\nThis project began as a clean-break rewrite of baobzi by Robert Blackwell\n(https://github.com/flatironinstitute/baobzi); the approximation approach\nand several design ideas originate there. See NOTICE for attribution.\n\nCo-Authored-By: Robert Blackwell <rblackwell@flatironinstitute.org>\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T13:02:12-04:00",
          "tree_id": "31e15fef4b165ee48ae126bc7c8ce1040ed9da30",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/1a01b6852c3110e739e083b5e4d5083e90272749"
        },
        "date": 1781024653282,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006626087,
            "unit": "s/batch",
            "extra": "MdAPE=0.00495634781339666; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00109827866666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00214732230698192; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002008289625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00135205785106963; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001020998875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00170306288136908; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": false,
          "id": "873530a1038947a0a9cf9191197477f44b75cc07",
          "message": "ci: TestPyPI dev publishing, Julia prebuilt smoke test, docs box-art font\n\n- testpypi.yml: every push to the default branch builds the full wheel\n  matrix + sdist and publishes to TestPyPI via OIDC trusted publishing.\n  Versioned X.Y.Z.devN (N = commits since last v* tag) so each commit is a\n  unique, non-colliding upload. set_dev_version.py pins the wheel version\n  since CMake's numeric project(VERSION) can't carry a .devN suffix.\n\n- julia-smoke.yml: workflow_dispatch job exercising the Julia distribution\n  path (deps/build.jl downloads the prebuilt libtreeweave_c from a Release,\n  dlopens it, runs Pkg.test) across all five shipped platforms — the path\n  bindings.yml never covers (it only tests the in-repo sibling build).\n\n- docs: force JetBrains Mono (full cell-width box-drawing glyphs) on code\n  blocks via _static/custom.css so the ASCII-art diagrams stay aligned in\n  the browser instead of drifting under per-glyph font fallback.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T16:37:45-04:00",
          "tree_id": "7cb2a898429e826660a4b09debb43b76651cddff",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/873530a1038947a0a9cf9191197477f44b75cc07"
        },
        "date": 1781037719851,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000663313625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00614162799563558; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001775850875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00618751996065562; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002637635,
            "unit": "s/batch",
            "extra": "MdAPE=0.00189344476364592; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00148927955555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00315012662399097; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "fda39ee89fdec884009b35af1689eae31eb9d438",
          "message": "ci: pin cibuildwheel to v3.4.1 (no bare @v3 tag exists)\n\npypa/cibuildwheel publishes v3.4.1 / v3.4 etc. but no moving @v3 major tag,\nso @v3 fails to resolve. Fixes the just-broken TestPyPI run and the same\nlatent bug in wheels.yml (tag-only, so never previously exercised).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T16:43:26-04:00",
          "tree_id": "c8a9941837916c56b9a04084c0ccfeec0f1b6b80",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/fda39ee89fdec884009b35af1689eae31eb9d438"
        },
        "date": 1781038000100,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000659387111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00944310245727987; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001643080375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00411849573608322; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00263143355555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00107141249381009; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00149765575,
            "unit": "s/batch",
            "extra": "MdAPE=0.00357015969902413; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "bfbfe471a032ba6912a810e2cdc02e64a935c18a",
          "message": "cmake: map armv* arch names to -mtune=generic\n\ngcc rejects -mtune=armv8-a (an -march= arch name, not a CPU name), so\naarch64 builds fail at the nanobind step with \"unknown value 'armv8-a'\nfor '-mtune'\". Extend the x86-64-v* tune fallback to also cover armv*\nbaselines, deriving -mtune=generic for them.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T17:02:41-04:00",
          "tree_id": "f1e6e1ccbed1a5b9f7c7c6e0f6d0e7f3f93a522f",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/bfbfe471a032ba6912a810e2cdc02e64a935c18a"
        },
        "date": 1781039069122,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000668546333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00326506839001317; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00111672355555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00903438524808362; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00203896725,
            "unit": "s/batch",
            "extra": "MdAPE=0.00633203930038972; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001033656875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00438323289225915; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "94fc442859550cf45c6a8bca7242a339e4ba44bb",
          "message": "treeweave: generalize C-ABI runtime SIMD dispatch to ARM and RISC-V\n\nThe C-ABI runtime ISA dispatcher (TREEWEAVE_C_MULTIARCH) was x86-only:\ncmake gated the multi-variant fan-out behind an x86 regex and\narch_dispatch.cpp hardcoded an x86 xsimd::arch_list. On ARM/RISC-V the\nbuild silently fell back to a single compile-time variant.\n\nMake the dispatch path family-portable, mirroring DiamonDinoia/simdrng:\n\n- New include/treeweave/detail/dispatch_arch.hpp selects the dispatch\n  arch_list at compile time from xsimd::best_arch's inheritance:\n  x86 -> {avx512bw, fma3<avx2>, sse4_2, sse2}; aarch64 -> {neon64};\n  riscv64 -> {rvv128}. arch_dispatch.cpp now includes it instead of a\n  hardcoded list; the xsimd::dispatch / available_architectures().has /\n  TREEWEAVE_FORCE_ARCH machinery is unchanged and generic over the list.\n\n- treeweave_c_dispatch.cmake drives the per-variant OBJECT-library fan-out\n  for any multi-arch family, not just x86: x86 keeps its 4-level ladder,\n  non-Apple aarch64 builds a single neon64 variant (-march=armv8-a),\n  riscv64 a single rvv variant (-march=rv64gcv, best-effort/untested).\n  Apple aarch64 / MSVC / unknown stay single-arch.\n\n- SVE deliberately excluded: xsimd's sve<N> bakes width at compile time\n  but the runtime has(sve<N>) probe only checks the presence bit, so a\n  fixed-width SVE variant would mis-run on mismatched-width hardware.\n\nCI/build wiring: new multiarch-arm preset; ubuntu-24.04-arm multiarch\nsmoke job; TREEWEAVE_C_MULTIARCH=ON on the linux-aarch64 wheels/release\nrows. Docs: new guides/dispatch.rst + how-treeweave-works update.\n\nVerified on x86: all five FORCE_ARCH variants + test_c_abi pass.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T17:17:09-04:00",
          "tree_id": "c1ae01f7973302ef70b13bcb983a6373fb01bd61",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/94fc442859550cf45c6a8bca7242a339e4ba44bb"
        },
        "date": 1781039947186,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000664544111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00245629145523468; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00163574722222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00487724733028858; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00263694433333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.002088758202491; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001501324,
            "unit": "s/batch",
            "extra": "MdAPE=0.00252802251501363; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "d3d456366536bac292867c32109b4b01ff95a34b",
          "message": "style: clang-format + gersemi the dispatch sources\n\nApply the pinned clang-format (18.1.8) and gersemi (0.27.1) formatting\nthe CI Lint & format job enforces on whole files. No semantic change.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T17:21:14-04:00",
          "tree_id": "4a37c3249303395a6bb5d3b92dcf51db98fb6549",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/d3d456366536bac292867c32109b4b01ff95a34b"
        },
        "date": 1781040197592,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000666082666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00884537873230285; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001117429875,
            "unit": "s/batch",
            "extra": "MdAPE=0.0049443566474733; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00201518825,
            "unit": "s/batch",
            "extra": "MdAPE=0.00152344627062207; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0010295961,
            "unit": "s/batch",
            "extra": "MdAPE=0.00130216834778519; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "870148f0a0ee05066181cd9c433a0d74b2828241",
          "message": "style: gersemi the -mtune if() condition\n\ngersemi 0.27.1 reflows the multi-clause if() onto separate lines once\nthe OR makes it exceed the line budget. Latent since the -mtune commit\n(its CI lint was cancelled by concurrency). No semantic change.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T17:22:58-04:00",
          "tree_id": "6e8fe8d1fc5886b6aacc7273392ee3eb4e5ad87b",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/870148f0a0ee05066181cd9c433a0d74b2828241"
        },
        "date": 1781040241762,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000661064666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00195299648390177; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00110158977777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00826540690076879; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002030495,
            "unit": "s/batch",
            "extra": "MdAPE=0.00794381313703233; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001029819375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00522410993592663; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "cbc7e1e8cc59dfbcd79eee063c581d399961cf91",
          "message": "fix: build the C ABI single-arch on MSVC even when MULTIARCH=ON\n\nThe new family-driven fan-out fired on any x86 target, including MSVC\n(AMD64 matches the x86 regex). But the per-variant flags are GCC/Clang\n`-march=`/`-mtune=` spellings cl.exe does not accept, so the flag probe\nfailed and configure aborted with FATAL_ERROR — breaking the Windows\nwheel (cmake-args carry TREEWEAVE_C_MULTIARCH=ON). The code comment\nalready claimed MSVC falls through to single-arch; enforce it with a\n`NOT MSVC` guard on the multi-arch family gate, matching the documented\nintent. No effect on the GCC/Clang x86 ladder or the aarch64/riscv paths.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-09T17:30:31-04:00",
          "tree_id": "abf9c9a99d8016d97661ae967a02b66971962e1a",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/cbc7e1e8cc59dfbcd79eee063c581d399961cf91"
        },
        "date": 1781040752721,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000666867,
            "unit": "s/batch",
            "extra": "MdAPE=0.0131938989612312; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00170207488888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.0330741488750267; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00263716725,
            "unit": "s/batch",
            "extra": "MdAPE=0.00278810267564313; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00150485375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00517091458468628; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "16e5232f8bb09505c529577e131e5f87996f7957",
          "message": "analysis: scope static analysis to the library, fix all warnings, enforce -Werror\n\nStatic analysis should target treeweave's own code, not the test suite or\nfetched third-party sources. Clear CMAKE_CXX_CLANG_TIDY / CMAKE_CXX_CPPCHECK for\nthe tests/ subdirectory (deterministic RNG seeds, C arrays driving the C ABI,\nand mutable instrumentation globals are legitimate test idioms) and around the\ndependency fetch in treeweave_deps.cmake (Catch2/poet/polyfit are not ours to\nlint).\n\nWith the noise gone, fix every remaining library warning:\n  - treeweave.cpp: trailing return types; <cstddef>/<treeweave/treeweave.hpp>\n    direct includes; NOLINT the deliberate noexcept-boundary empty catch.\n  - arch_single.cpp: direct includes for treeweave_func_t / options.\n  - dispatch_variant.cpp.in: NOLINT the c_binding/arch_degree_table includes\n    used only in the explicit-instantiation declaration.\n  - c_binding_detail.hpp: value-initialize the callback output buffer.\n  - function.hpp: rule-of-5 on Buf (delete moves); [[nodiscard]] leaf_id_of;\n    std::ranges::all_of in has_fast_quantize.\n  - polytree.hpp: default-member-init for max_depth_; auto for the cast;\n    NOLINT the const-correctness FP on a value mutated only in the ND branch.\n  - tol_kind.hpp: TolKind base type std::uint8_t.\n  - .clang-tidy: ignore the xsimd umbrella for include-cleaner;\n    AllowSoleDefaultDtor so a virtual-dtor-only interface (IEval) is fine.\n\nThen enforce it: WarningsAsErrors '*' for clang-tidy and --error-exitcode=1 for\ncppcheck, so the Static Analysis CI job fails on any future regression instead\nof silently accumulating warnings.\n\nVerified: clean clang analysis build with PCH disabled (the superset that\nanalyzes every header) is warning-free under -Werror, and all 62 tests pass.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T11:08:37-04:00",
          "tree_id": "115b66928e15c669239d3052a518f01dd6c71f39",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/16e5232f8bb09505c529577e131e5f87996f7957"
        },
        "date": 1781104257886,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006661803,
            "unit": "s/batch",
            "extra": "MdAPE=0.00511637435263059; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001276386375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00808663682548839; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00201792044444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00231107846103874; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00103551044444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.0026577199454579; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "de03a69e1292c99835e0d4ebe3933869929e7bc1",
          "message": "bench: add CodSpeed (Google Benchmark, simulation mode) CI\n\nAdds deterministic, instruction-count perf gating via CodSpeed.io's\n`simulation` mode (free for OSS, OIDC — no token), complementing the\nexisting nanobench → gh-pages wall-time dashboard (bench.yml stays as-is).\n\nCodSpeed C++ supports only Google Benchmark, so the new bench\n(examples/c++/treeweave_codspeed_bench.cpp) is the Google Benchmark twin\nof treeweave_ci_bench: same four batch-eval cases, names, seeds, and\nN = 1<<16, so the two dashboards line up. Google Benchmark is fetched\nfrom CodSpeedHQ/codspeed-cpp (v2.4.0, SOURCE_SUBDIR google_benchmark)\nbehind the new TREEWEAVE_BUILD_CODSPEED option; their compat layer swaps\nin the instrumented runtime when CODSPEED_MODE is set.\n\nThe `codspeed` preset builds RelWithDebInfo at the x86-64-v3 (AVX2)\nbaseline — simulation runs under Valgrind/Cachegrind, which handles AVX2\nbut not AVX-512 (same constraint as the valgrind preset). codspeed.yml\nbuilds + runs the bench under CodSpeedHQ/action@v4 on push/PR; uploading\na report needs the repo connected at app.codspeed.io (one-time\nGitHub-App install), until then it is still a build+run smoke test.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T12:20:23-04:00",
          "tree_id": "d0060698b63b2b5bff4a793a157d8d1dc618f173",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/de03a69e1292c99835e0d4ebe3933869929e7bc1"
        },
        "date": 1781108508699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00066355825,
            "unit": "s/batch",
            "extra": "MdAPE=0.00180469215767273; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001084565125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00363170660611257; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002016042875,
            "unit": "s/batch",
            "extra": "MdAPE=0.000272637958931536; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001029631375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00390468607423289; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "77d7edd8276c7d40766366f15baccd4048733e52",
          "message": "ci: make CodSpeed upload non-blocking until repo is connected\n\nThe CodSpeed action builds + runs the bench under Valgrind simulation\n(measuring all four cases) and then uploads. Until the repo is connected\nat app.codspeed.io (a one-time GitHub-App install the maintainer must\nauthorize), the upload 401s (\"Repository not found\") and the action\nexits 1, turning the job red on every push/PR.\n\nMark the run step continue-on-error so the build+run smoke test reports\ngreen in the meantime. Remove this once the app is connected to restore\ninstruction-count perf gating.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T12:39:07-04:00",
          "tree_id": "e8ba3afe1fd6c44b7d159189ee1e60b1cfcc998a",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/77d7edd8276c7d40766366f15baccd4048733e52"
        },
        "date": 1781109677870,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00066041875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00267948007291839; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00110513188888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00532978512970755; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002026479125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00362017673727824; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001029628625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00130277091362452; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "f69b9e5836fae9280d75ac92c22507af94747a47",
          "message": "analysis: suppress opinionated cppcheck style checks (noExplicitConstructor, useStlAlgorithm)\n\nCI's cppcheck (Ubuntu 24.04) is newer than the version used for the\nlocal -Werror analysis verification and enables two `style` checks the\nolder one did not, both of which conflict with this library's design:\n\n  - noExplicitConstructor on detail::Value's single-arg constructors,\n    which are intentionally implicit (scalar/array/pointer construction\n    is ergonomic and used throughout the eval pipeline; making them\n    explicit would be an API/behaviour change).\n  - useStlAlgorithm on six hot-path raw loops (value/function/polytree).\n    Rewriting them as std::accumulate/all_of/copy in a SIMD library\n    obscures intent for no measured gain and risks codegen regressions.\n\nSuppress both at the cppcheck invocation, matching the existing NOLINT\npattern for clang-tidy checks the project rejects. shadowFunction stays\nenabled (a real smell — fixed by renaming in the previous commit). No\ncodepath changes, so no asm/perf impact.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T12:53:16-04:00",
          "tree_id": "c2f369f097727405c11e0b3bf5e00fccdeae01c1",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/f69b9e5836fae9280d75ac92c22507af94747a47"
        },
        "date": 1781110448313,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00066242625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00172614319969394; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001102894875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00961076644460974; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002013699,
            "unit": "s/batch",
            "extra": "MdAPE=0.00182180716962894; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00102908044444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00673998799837607; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "a9ba2049003c6c08a8196dbe8d06c66b77132887",
          "message": "analysis: const-qualify C-ABI eval locals (cppcheck constVariable*)\n\nCI's cppcheck (2.13.0) flags two more checks in the C-ABI eval shims\nthat the local-verification version did not:\n\n  - constVariablePointer: the `impl` pointer in the eval/batch/sorted/\n    transposed shims is only dereferenced for const IEval methods →\n    `const auto *impl`.\n  - constVariable: the small `x[]` input arrays in the by-value scalar\n    eval_{1,2,3}d entry points are passed to a `const`-pointer parameter\n    and never mutated → `const`.\n\nBoth are pure const-correctness on locals (compile-time qualifiers, no\ncodegen/asm change). Verified the whole C-ABI library is now cppcheck-\nclean by running cppcheck 2.13.0 (same version CI installs on Ubuntu\n24.04) in a container over the analysis compile DB.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T13:05:29-04:00",
          "tree_id": "319b35a66bf41f7324b32d51ab3cdae6fc346b43",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/a9ba2049003c6c08a8196dbe8d06c66b77132887"
        },
        "date": 1781111307315,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000660229777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00286032501816969; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001096705875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00911378900093026; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00202788811111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00190104264220985; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00102981011111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00260443964144065; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "3d354d6eb4d553e7b967ed20fe623ee7cc2204e0",
          "message": "ci: restore CodSpeed perf gating now that the repo is connected\n\nThe treeweave repo is now connected at app.codspeed.io, so the upload\nsucceeds (OIDC auth). Drop the temporary continue-on-error so a failed\nrun / regression once again fails the job.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T14:28:22-04:00",
          "tree_id": "307c5d7568c0aec4a9df8fd491ec63f957b5feaa",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/3d354d6eb4d553e7b967ed20fe623ee7cc2204e0"
        },
        "date": 1781116158913,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000662080555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.0049131542271374; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00107860744444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00533592334431226; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00204362275,
            "unit": "s/batch",
            "extra": "MdAPE=0.0144128115154793; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001031050625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00408407171916857; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "83511e2c056a659b6d193e95cc1c8e27566f6dcc",
          "message": "chore: -Werror static analysis, clang-format 22, BSD relicense, docs, CodSpeed, macOS runner modernization\n\nConsolidates the post-rename hardening effort into a single commit:\n\n- Static analysis: finish the -Werror clang-tidy 22 pass (library-only\n  scope, WarningsAsErrors='*'), plus cppcheck-version-skew fixes\n  (shadowFunction renames, constVariable const-qualification, and\n  suppression of opinionated style checks noExplicitConstructor /\n  useStlAlgorithm).\n- clang-format: bump to clang-format 22 in pre-commit and CI; reformat.\n- License: relicense Apache-2.0 -> BSD-3-Clause.\n- Docs: add function-approximation background from Barnett's FWAM7 talk.\n- CI: add CodSpeed (Google Benchmark, simulation mode) with perf gating.\n- CI: modernize macOS runners (macos-13 -> macos-15-intel) across\n  release, wheels, testpypi, and julia-smoke; free GitHub-hosted\n  runners only (arm64 stays macos-14).\n- Julia release prep: align the Julia README repo URL with\n  DiamonDinoia/treeweave so Pkg.add(url=...) and the build.jl default\n  download repo agree; deps.jl stays untracked/gitignored.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T14:49:17-04:00",
          "tree_id": "9d063b6003ac914f1112e93d71198349f42dfb2c",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/83511e2c056a659b6d193e95cc1c8e27566f6dcc"
        },
        "date": 1781117482118,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000657131,
            "unit": "s/batch",
            "extra": "MdAPE=0.00363252893078259; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001722436,
            "unit": "s/batch",
            "extra": "MdAPE=0.0297377336902127; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00268155025,
            "unit": "s/batch",
            "extra": "MdAPE=0.0136347989318634; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00148062855555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00243819782370832; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "9c5719e719eff57054a96d0e8f376941a131603c",
          "message": "ci+build: expand compiler matrix, NaN/Inf-safe fast-math, doc + macOS fixes\n\n- ci.yml: broaden to finufft-level coverage — gcc-11/12, clang-16/17,\n  macos-15, gcc-on-macOS, and a Windows clang-cl row.\n- treeweave_toolchain.cmake: GCC-on-Apple-Silicon uses -mcpu=native\n  (GCC rejects apple-m1); add NaN/Inf-preserving fast-math (finufft's\n  curated subset, probed, no -ffinite-math-only) behind TREEWEAVE_FAST_MATH.\n- CMakePresets.json: ci-windows-clang (ClangCL toolset).\n- README: correct the domain limitation (best-effort outside [x0, x1),\n  no OOB access, no accuracy guarantee).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T15:18:33-04:00",
          "tree_id": "591a73e3b4d5841a444701cb26b8e275875e29f9",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/9c5719e719eff57054a96d0e8f376941a131603c"
        },
        "date": 1781119183487,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000656488666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00422978656285571; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00165253425,
            "unit": "s/batch",
            "extra": "MdAPE=0.00502399784210588; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002725585,
            "unit": "s/batch",
            "extra": "MdAPE=0.00914188127541105; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00154751644444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00210038620567255; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "1903d5cd405ba078235359094018ccd7795b17b5",
          "message": "treeweave: fast N-dimensional function approximation\n\ntreeweave fits a scalar function of 1-N real variables once, then evaluates the\napproximation many times, very fast. It adaptively partitions the domain into a\nk-d tree of axis-aligned panels and fits a low-order polynomial on each\n(Chebyshev-sampled, stored in the monomial basis, evaluated by tensor-product\nHorner), refining only where the local error exceeds the requested tolerance.\nThe fit is the slow phase; evaluation is a branch-light descent plus an FMA-bound\nHorner kernel, batched via a counting sort by leaf.\n\nHighlights:\n- Header-only C++20 core (include/treeweave) plus a stable C ABI (libtreeweave_c)\n  with runtime SIMD dispatch (SSE->AVX-512, NEON) via xsimd, so one binary runs\n  across a whole CPU family.\n- Bindings for Python (nanobind), Julia, Fortran, and MATLAB/Octave, all layered\n  on the C ABI.\n- Built on polyfit (the per-panel fit) and POET (compile-time unrolling); the\n  fit/eval pipeline is original. Inspired by Robert Blackwell's baobzi; shares no\n  code with it.\n- CMake build with presets; broad compiler/OS CI matrix, static analysis\n  (clang-tidy + cppcheck under -Werror), sanitizers, Valgrind, coverage, CodSpeed\n  perf gating, and Sphinx/Doxygen docs.\n\nBSD-3-Clause. See docs/how-treeweave-works.md for the design and the math.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T15:32:24-04:00",
          "tree_id": "c92a3c08aa4809fb3312e5cbc0d6c51278042794",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/1903d5cd405ba078235359094018ccd7795b17b5"
        },
        "date": 1781120010768,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000661783111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00139882258308458; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00111628444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.0164364604603683; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0020194955,
            "unit": "s/batch",
            "extra": "MdAPE=0.00293785766522292; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00102540233333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00277185483786014; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "6172e6510fb0de34a220de02b9bddd95e59f2964",
          "message": "treeweave: fast N-dimensional function approximation\n\ntreeweave fits a scalar function of 1-N real variables once, then evaluates the\napproximation many times, very fast. It adaptively partitions the domain into a\nk-d tree of axis-aligned panels and fits a low-order polynomial on each\n(Chebyshev-sampled, stored in the monomial basis, evaluated by tensor-product\nHorner), refining only where the local error exceeds the requested tolerance.\nThe fit is the slow phase; evaluation is a branch-light descent plus an FMA-bound\nHorner kernel, batched via a counting sort by leaf.\n\nHighlights:\n- Header-only C++20 core (include/treeweave) plus a stable C ABI (libtreeweave_c)\n  with runtime SIMD dispatch (SSE->AVX-512, NEON) via xsimd, so one binary runs\n  across a whole CPU family.\n- Bindings for Python (nanobind), Julia, Fortran, and MATLAB/Octave, all layered\n  on the C ABI.\n- Built on polyfit (the per-panel fit) and POET (compile-time unrolling); the\n  fit/eval pipeline is original. Inspired by Robert Blackwell's baobzi; shares no\n  code with it.\n- CMake build with presets; broad compiler/OS CI matrix, static analysis\n  (clang-tidy + cppcheck under -Werror), sanitizers, Valgrind, coverage, CodSpeed\n  perf gating, and Sphinx/Doxygen docs.\n\nBSD-3-Clause. See docs/how-treeweave-works.md for the design and the math.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T15:53:29-04:00",
          "tree_id": "fd8587e394d9987d57ebc4407d4b25b6b18a6ed5",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/6172e6510fb0de34a220de02b9bddd95e59f2964"
        },
        "date": 1781121267038,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000659695111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00589805042526699; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001626530375,
            "unit": "s/batch",
            "extra": "MdAPE=0.009843618407308; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00265504988888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.0010606560977818; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0015061931,
            "unit": "s/batch",
            "extra": "MdAPE=0.00393913829958185; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "fb95a5829d1e7ff7a7e2fc16c875ab538e1885ed",
          "message": "treeweave: fast N-dimensional function approximation\n\ntreeweave fits a scalar function of 1-N real variables once, then evaluates the\napproximation many times, very fast. It adaptively partitions the domain into a\nk-d tree of axis-aligned panels and fits a low-order polynomial on each\n(Chebyshev-sampled, stored in the monomial basis, evaluated by tensor-product\nHorner), refining only where the local error exceeds the requested tolerance.\nThe fit is the slow phase; evaluation is a branch-light descent plus an FMA-bound\nHorner kernel, batched via a counting sort by leaf.\n\nHighlights:\n- Header-only C++20 core (include/treeweave) plus a stable C ABI (libtreeweave_c)\n  with runtime SIMD dispatch (SSE->AVX-512, NEON) via xsimd, so one binary runs\n  across a whole CPU family.\n- Bindings for Python (nanobind), Julia, Fortran, and MATLAB/Octave, all layered\n  on the C ABI.\n- Built on polyfit (the per-panel fit) and POET (compile-time unrolling); the\n  fit/eval pipeline is original. Inspired by Robert Blackwell's baobzi; shares no\n  code with it.\n- CMake build with presets; broad compiler/OS CI matrix, static analysis\n  (clang-tidy + cppcheck under -Werror), sanitizers, Valgrind, coverage, CodSpeed\n  perf gating, and Sphinx/Doxygen docs.\n\nBSD-3-Clause. See docs/how-treeweave-works.md for the design and the math.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T16:12:04-04:00",
          "tree_id": "3ffd5ded660484646bf2360538f763248e4d266e",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/fb95a5829d1e7ff7a7e2fc16c875ab538e1885ed"
        },
        "date": 1781122460741,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000656459444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00287639031948938; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001657544125,
            "unit": "s/batch",
            "extra": "MdAPE=0.0029544348432458; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00265403,
            "unit": "s/batch",
            "extra": "MdAPE=0.00225542685534589; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00149673522222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00259725548037209; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "af763a154f2dd9334c5b3719b44585bfc41d6e50",
          "message": "treeweave: fast N-dimensional function approximation\n\ntreeweave fits a scalar function of 1-N real variables once, then evaluates the\napproximation many times, very fast. It adaptively partitions the domain into a\nk-d tree of axis-aligned panels and fits a low-order polynomial on each\n(Chebyshev-sampled, stored in the monomial basis, evaluated by tensor-product\nHorner), refining only where the local error exceeds the requested tolerance.\nThe fit is the slow phase; evaluation is a branch-light descent plus an FMA-bound\nHorner kernel, batched via a counting sort by leaf.\n\nHighlights:\n- Header-only C++20 core (include/treeweave) plus a stable C ABI (libtreeweave_c)\n  with runtime SIMD dispatch (SSE->AVX-512, NEON) via xsimd, so one binary runs\n  across a whole CPU family.\n- Bindings for Python (nanobind), Julia, Fortran, and MATLAB/Octave, all layered\n  on the C ABI.\n- Built on polyfit (the per-panel fit) and POET (compile-time unrolling); the\n  fit/eval pipeline is original. Inspired by Robert Blackwell's baobzi; shares no\n  code with it.\n- CMake build with presets; broad compiler/OS CI matrix, static analysis\n  (clang-tidy + cppcheck under -Werror), sanitizers, Valgrind, coverage, CodSpeed\n  perf gating, and Sphinx/Doxygen docs.\n\nBSD-3-Clause. See docs/how-treeweave-works.md for the design and the math.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T16:20:50-04:00",
          "tree_id": "dc046e26cc73c631c596233a6cdc91598786ed1c",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/af763a154f2dd9334c5b3719b44585bfc41d6e50"
        },
        "date": 1781122954979,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00065548675,
            "unit": "s/batch",
            "extra": "MdAPE=0.00538585301161996; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00161710077777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00258059031804333; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002658647875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00490908255158845; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001485254625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00537878513526452; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "72e08dc0ed3b2bb9e7357b6a660039926029eb0e",
          "message": "treeweave: fast N-dimensional function approximation\n\ntreeweave fits a scalar function of 1-N real variables once, then evaluates the\napproximation many times, very fast. It adaptively partitions the domain into a\nk-d tree of axis-aligned panels and fits a low-order polynomial on each\n(Chebyshev-sampled, stored in the monomial basis, evaluated by tensor-product\nHorner), refining only where the local error exceeds the requested tolerance.\nThe fit is the slow phase; evaluation is a branch-light descent plus an FMA-bound\nHorner kernel, batched via a counting sort by leaf.\n\nHighlights:\n- Header-only C++20 core (include/treeweave) plus a stable C ABI (libtreeweave_c)\n  with runtime SIMD dispatch (SSE->AVX-512, NEON) via xsimd, so one binary runs\n  across a whole CPU family.\n- Bindings for Python (nanobind), Julia, Fortran, and MATLAB/Octave, all layered\n  on the C ABI.\n- Built on polyfit (the per-panel fit) and POET (compile-time unrolling); the\n  fit/eval pipeline is original. Inspired by Robert Blackwell's baobzi; shares no\n  code with it.\n- CMake build with presets; broad compiler/OS CI matrix, static analysis\n  (clang-tidy + cppcheck under -Werror), sanitizers, Valgrind, coverage, CodSpeed\n  perf gating, and Sphinx/Doxygen docs.\n\nBSD-3-Clause. See docs/how-treeweave-works.md for the design and the math.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T16:31:39-04:00",
          "tree_id": "f59551e169fbee6b6db048625d147453cb22dde7",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/72e08dc0ed3b2bb9e7357b6a660039926029eb0e"
        },
        "date": 1781123539453,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000662746888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00146882160798296; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001139029,
            "unit": "s/batch",
            "extra": "MdAPE=0.0336385267229743; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002011812875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00209646673347925; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001031018125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00122964084844121; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "1db5b6800107e94fb30c82c4fb928409a89e449f",
          "message": "treeweave: fast N-dimensional function approximation\n\ntreeweave fits a scalar function of 1-N real variables once, then evaluates the\napproximation many times, very fast. It adaptively partitions the domain into a\nk-d tree of axis-aligned panels and fits a low-order polynomial on each\n(Chebyshev-sampled, stored in the monomial basis, evaluated by tensor-product\nHorner), refining only where the local error exceeds the requested tolerance.\nThe fit is the slow phase; evaluation is a branch-light descent plus an FMA-bound\nHorner kernel, batched via a counting sort by leaf.\n\nHighlights:\n- Header-only C++20 core (include/treeweave) plus a stable C ABI (libtreeweave_c)\n  with runtime SIMD dispatch (SSE->AVX-512, NEON) via xsimd, so one binary runs\n  across a whole CPU family.\n- Bindings for Python (nanobind), Julia, Fortran, and MATLAB/Octave, all layered\n  on the C ABI.\n- Built on polyfit (the per-panel fit) and POET (compile-time unrolling); the\n  fit/eval pipeline is original. Inspired by Robert Blackwell's baobzi; shares no\n  code with it.\n- CMake build with presets; broad compiler/OS CI matrix, static analysis\n  (clang-tidy + cppcheck under -Werror), sanitizers, Valgrind, coverage, CodSpeed\n  perf gating, and Sphinx/Doxygen docs.\n\nBSD-3-Clause. See docs/how-treeweave-works.md for the design and the math.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T16:42:23-04:00",
          "tree_id": "17c8fd5e597a00c77e020c5181c07521dbb00460",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/1db5b6800107e94fb30c82c4fb928409a89e449f"
        },
        "date": 1781124255710,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006648782,
            "unit": "s/batch",
            "extra": "MdAPE=0.00105105358804116; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00109812677777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.0143755377535171; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00201581588888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00159969684248693; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00102598175,
            "unit": "s/batch",
            "extra": "MdAPE=0.00249862080704342; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "284bd8a343f05ea12d42eb7a4d820ba6b6ed8b05",
          "message": "treeweave: public-header hygiene (version macros, noexcept, MSVC inline, NULL docs)\n\n- Version surface: TREEWEAVE_VERSION_{MAJOR,MINOR,PATCH}/_VERSION/_STRING\n  C macros in treeweave.h and inline constexpr version_{major,minor,patch}\n  in treeweave.hpp (all 0, mirroring project(VERSION 0.0.0)).\n- Legacy shim include/treeweave.hpp now pulls the public\n  <treeweave/treeweave.hpp> (a superset) instead of the detail impl header.\n- noexcept on the two allocation-free members: Function::memory_usage() and\n  the scalar operator()(const input_type&). The batch operator() allocates\n  and stays potentially-throwing.\n- compiler_macros.hpp: add an _MSC_VER branch mapping ALWAYS_INLINE to\n  __forceinline (FLATTEN stays empty); purely additive.\n- IWYU: treeweave.hpp directly includes detail/tol_kind.hpp (TolKind is used\n  in options).\n- treeweave.h: document C-ABI NULL-handle behavior per the actual code in\n  src/capi/treeweave.cpp -- eval/batch/sorted/transposed/eval_Nd and\n  memory_usage/print_stats/free are NULL-safe; dtype/input_dim/output_dim\n  dereference the handle unguarded and are documented \"must not be NULL\".\n- AUDIT.md: record applied items and the deferred follow-ups (iostream/\n  sstream removal, explicit Value conversions, c_binding_detail .inc rename).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T19:05:23-04:00",
          "tree_id": "54a91f1f660f8961285a485a5bc8813fd1bb0bbd",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/284bd8a343f05ea12d42eb7a4d820ba6b6ed8b05"
        },
        "date": 1781132773216,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000666980666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.0107986669127363; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00181038,
            "unit": "s/batch",
            "extra": "MdAPE=0.0135254865676912; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00266369366666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.0047874558463615; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00151762822222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00540610857466723; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "959407058b9451523a3cc53c74972ca3f7a87ad6",
          "message": "ci: fix pre-existing CI failures (shfmt, MATLAB link, module scan, install-smoke libm)\n\nFour failures inherited from 4671fa6, all now green locally:\n\n- Lint & format (shfmt): reformat .github/scripts/smoke_find_package.sh and\n  bindings/parity/run_parity.sh to spaces per the pinned shfmt hook + .editorconfig.\n- MATLAB bindings: bindings/matlab/CMakeLists.txt mixed keyword/plain\n  target_link_libraries on treeweave_mex_matlab (matlab_add_mex links the MATLAB\n  libs with the plain signature; our line used PRIVATE). Use the plain form, as\n  the adjacent comment already prescribes. Verified: configure + MEX build pass.\n- llvm-16 Debug/Release: clang-scan-deps-16 (system) rejected the PCH produced by\n  setup-cpp's clang (\"PCH file built from a different branch\"). treeweave uses no\n  C++20 modules, so disable the module dependency scan\n  (CMAKE_CXX_SCAN_FOR_MODULES OFF) in the toolchain — removes the scan and the clash.\n- install-smoke find_package consumer: main.c uses libm (exp) but linked only\n  treeweave::treeweave_c; modern ld --as-needed needs explicit libm. Add\n  find_library(MATH_LIBRARY m) linkage. (Latent: the job is skipped on the\n  workflow_run trigger, so it first surfaced on a push.)\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T19:29:06-04:00",
          "tree_id": "205710693bac8292d1726e8ba1ab3885c0da22bc",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/959407058b9451523a3cc53c74972ca3f7a87ad6"
        },
        "date": 1781134191595,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000535915555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00120830593850779; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001059591,
            "unit": "s/batch",
            "extra": "MdAPE=0.00360561355220056; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00184179166666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00255457155630911; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00100489211111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00632977899162297; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "d04633db360d0e97c94d6eada20f35c138ab7d94",
          "message": "ci: green up Lint (clang-format macro, gersemi) and MATLAB licensing fallback\n\nSurfaced once the earlier lint hooks / build steps went green:\n\n- clang-format (pinned clang-format==22): the new TREEWEAVE_VERSION macro's\n  line-continuation was unformatted. Make it a single line (117 < 120 col limit).\n- gersemi==0.27.1 (full-files): two pre-existing files were not gersemi-formatted\n  (treeweave_c_api.cmake, treeweave_install.cmake) -- masked until now because\n  bash -e stopped the lint step at shfmt/clang-format. Reformat (cosmetic only).\n- MATLAB: the CMake link fix made configure + MEX build pass; the test then hit\n  \"MathWorks Licensing Error 1\". setup-matlab@v3 hosted licensing isn't reliably\n  granted to bare `matlab -batch`. Keep the build as the hard gate; mark the\n  license-gated suite continue-on-error and rely on the Octave job (identical\n  matlab_treeweave test) as the blocking runtime gate.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-10T20:11:40-04:00",
          "tree_id": "48cc54c59636c472904008a61c25532c5b581dcf",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/d04633db360d0e97c94d6eada20f35c138ab7d94"
        },
        "date": 1781136739034,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000663694111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00327251003808396; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00128990066666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00285108632150592; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00202319022222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.000916396632711391; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001027934,
            "unit": "s/batch",
            "extra": "MdAPE=0.00359819345065628; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "6f40b7926a5ef4388da0bd905d397d3525ec6679",
          "message": "ci+docs: green up Lint (clang-format, gersemi), MATLAB licensing fallback, MyST xref\n\nSurfaced once the earlier lint hooks / build steps went green:\n\n- clang-format (pinned clang-format==22): the new TREEWEAVE_VERSION macro's\n  line-continuation was unformatted. Make it a single line (117 < 120 col limit).\n- gersemi==0.27.1 (full-files): two pre-existing files were not gersemi-formatted\n  (treeweave_c_api.cmake, treeweave_install.cmake) -- masked until now because\n  bash -e stopped the lint step at shfmt/clang-format. Reformat (cosmetic only).\n- MATLAB: the CMake link fix made configure + MEX build pass; the test then hit\n  \"MathWorks Licensing Error 1\". setup-matlab@v3 hosted licensing isn't reliably\n  granted to bare `matlab -batch`. Keep the build as the hard gate; mark the\n  license-gated suite continue-on-error and rely on the Octave job (identical\n  matlab_treeweave test) as the blocking runtime gate.\n- docs: set myst_heading_anchors=3 so in-page `[text](#slug)` links resolve\n  (fixes the \"background-and-further-reading\" xref). `sphinx -W` now builds clean.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-11T10:16:41-04:00",
          "tree_id": "49954a138a8b03ca36afafe5c49e08ef27818a84",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/6f40b7926a5ef4388da0bd905d397d3525ec6679"
        },
        "date": 1781187520330,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00065987425,
            "unit": "s/batch",
            "extra": "MdAPE=0.0027468723246678; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00108875133333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00622968240688305; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00201759722222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00314422151583362; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001030117,
            "unit": "s/batch",
            "extra": "MdAPE=0.00114980779650744; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "0579da91b5fdbb7ad91412a5588eff8c1c0a0f84",
          "message": "docs: define batch/sorted eval routes; document from-source + from-release installs\n\n- README + Python/Julia/MATLAB guides: the eval-route comments said only\n  \"1-D ascending fast path\" / \"batch\", which define nothing. Spell them out:\n  batch = many points in one call, any order; sorted = a batch the caller\n  promises is non-decreasing (x[i] <= x[i+1]), 1-D only, ~3-4x faster.\n- install.rst / Julia guide: every language now shows BOTH a from-source path\n  (works today, what CI exercises) and a from-release path (prebuilt). Added an\n  honest note that no v* release is published yet, so the release paths (PyPI,\n  Julia Pkg.add prebuilt download, C/Fortran release archives) are not live —\n  Julia's documented Pkg.add fell straight through to download_prebuilt() and\n  could not succeed without a release. Documented the Julia/Python from-source\n  builds (sibling build dir / LIBTREEWEAVE_C; pip install ./bindings/python).\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-11T10:50:43-04:00",
          "tree_id": "9e7c0dc7c8baaa4727dcef11f825ee6b11278d52",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/0579da91b5fdbb7ad91412a5588eff8c1c0a0f84"
        },
        "date": 1781189748239,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000661779666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00227171404280142; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00111204311111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00870813370590526; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002027937875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00650344978706699; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00103123966666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00685236003676305; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "d9fadc76c5e6adcd31626366c94abdf5d81bb090",
          "message": "ci: gated one-click release automation (mirror simdref)\n\nReplace the three tag-triggered release workflows with a manual, fully\ngated release button modeled on DiamonDinoia/simdref:\n\n- scripts/bump_version.py + check_version_sync.py keep the 4 hand-synced\n  version files (CMakeLists, treeweave.h, treeweave.hpp, Julia Project.toml)\n  in lockstep; the wheel version follows CMakeLists via scikit-build-core.\n- bump-version.yml: dispatchable version bump + commit to main.\n- release.yml: orchestrator. preflight (version sync + tag/PyPI guards +\n  green ci/bindings/install-smoke/testpypi on HEAD) -> reusable C-ABI +\n  wheel/sdist builders -> smoke against real artifacts (Python/C/C++/\n  Fortran/Julia/Octave; MATLAB best-effort) -> atomic publish-and-tag with\n  rollback -> GitHub Release from CHANGELOG slice -> post-publish Julia\n  prebuilt-download verify. v<version> tag is created only after publish.\n- _build-c-abi.yml + wheels.yml: reusable workflow_call builders.\n- pypi.yml: deleted (draft publisher; publishing now lives in release.yml).\n- CHANGELOG.md: Keep a Changelog format with [0.0.0] section.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-11T11:28:52-04:00",
          "tree_id": "e16efd7fb1a570a7f1de1e249c10be60b750e295",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/d9fadc76c5e6adcd31626366c94abdf5d81bb090"
        },
        "date": 1781191878962,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00054067675,
            "unit": "s/batch",
            "extra": "MdAPE=0.00631754413465958; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00107380325,
            "unit": "s/batch",
            "extra": "MdAPE=0.00288393635890388; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00184628575,
            "unit": "s/batch",
            "extra": "MdAPE=0.0010120470329353; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001017781,
            "unit": "s/batch",
            "extra": "MdAPE=0.00278688481518332; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "977b8dde8b58c02e7829a09ee5cc1d62d4f744e5",
          "message": "ci: gated one-click release automation (mirror simdref)\n\nReplace the three tag-triggered release workflows with a manual, fully\ngated release button modeled on DiamonDinoia/simdref:\n\n- scripts/bump_version.py + check_version_sync.py keep the 4 hand-synced\n  version files (CMakeLists, treeweave.h, treeweave.hpp, Julia Project.toml)\n  in lockstep; the wheel version follows CMakeLists via scikit-build-core.\n- bump-version.yml: dispatchable version bump + commit to main.\n- release.yml: orchestrator. preflight (version sync + tag/PyPI guards +\n  green ci/bindings/install-smoke/testpypi on HEAD) -> reusable C-ABI +\n  wheel/sdist builders -> smoke against real artifacts (Python/C/C++/\n  Fortran/Julia/Octave; MATLAB best-effort) -> atomic publish-and-tag with\n  rollback -> GitHub Release from CHANGELOG slice -> post-publish Julia\n  prebuilt-download verify. v<version> tag is created only after publish.\n- _build-c-abi.yml + wheels.yml: reusable workflow_call builders.\n- pypi.yml: deleted (draft publisher; publishing now lives in release.yml).\n- CHANGELOG.md: Keep a Changelog format with [0.0.0] section.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-11T12:29:36-04:00",
          "tree_id": "edc857f9b3cbd6fc704f2a41b0ed13da9c2b6a4c",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/977b8dde8b58c02e7829a09ee5cc1d62d4f744e5"
        },
        "date": 1781195491744,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000664590875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00403475615750553; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00108967977777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00488665984181249; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002023712875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00306561408005072; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00102565555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.000964147330755774; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "58d9dee91824e78785746eb2aca94018970e85f2",
          "message": "treeweave 0.0.0 — adaptive N-dimensional polynomial-tree function approximation\n\nHeader-only C++ API (treeweave::treeweave), a relocatable C ABI\n(libtreeweave_c, find_package(treeweave)), and Python, Julia, Fortran,\nMATLAB, and Octave bindings. x86-64 builds dispatch SSE4.2 / AVX2 / AVX-512\nat runtime; aarch64 uses the NEON baseline.\n\nCI covers Linux/macOS/Windows on x86-64 + aarch64, the language-wrapper test\nsuites, install-recipe smoke tests (find_package, FetchContent, pip), and a\nTestPyPI dry-run on every push to main.\n\nRelease is a gated, human-dispatched one-click workflow (mirrors\nDiamonDinoia/simdref): scripts/bump_version.py + check_version_sync.py keep\nthe four hand-synced version files in lockstep, and release.yml builds the\nC-ABI tarballs + wheels + sdist, smoke-tests them against the real artifacts,\nthen publishes to PyPI and pushes the v<version> tag only after every gate is\ngreen (with tag rollback on publish failure). Relocatable tarballs install to\nlib/ so find_package works on Debian/Ubuntu as well as RHEL.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-11T12:47:55-04:00",
          "tree_id": "942f55aea9eb521a6822403ee4e085a2f0978afa",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/58d9dee91824e78785746eb2aca94018970e85f2"
        },
        "date": 1781196601419,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000665303,
            "unit": "s/batch",
            "extra": "MdAPE=0.00442922828441104; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001103488,
            "unit": "s/batch",
            "extra": "MdAPE=0.011520242388613; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0020179335,
            "unit": "s/batch",
            "extra": "MdAPE=0.00187691465051924; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00103016966666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00194922897734532; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "74eebaa04b580781afb8c29897e8b24aad6f6f0d",
          "message": "treeweave 0.0.0 — adaptive N-dimensional polynomial-tree function approximation\n\nHeader-only C++ API (treeweave::treeweave), a relocatable C ABI\n(libtreeweave_c, find_package(treeweave)), and Python, Julia, Fortran,\nMATLAB, and Octave bindings. x86-64 builds dispatch SSE4.2 / AVX2 / AVX-512\nat runtime; aarch64 uses the NEON baseline.\n\nCI covers Linux/macOS/Windows on x86-64 + aarch64, the language-wrapper test\nsuites, install-recipe smoke tests (find_package, FetchContent, pip), and a\nTestPyPI dry-run on every push to main.\n\nRelease is a gated, human-dispatched one-click workflow (mirrors\nDiamonDinoia/simdref): scripts/bump_version.py + check_version_sync.py keep\nthe four hand-synced version files in lockstep, and release.yml builds the\nC-ABI tarballs + wheels + sdist, smoke-tests them against the real artifacts,\nthen publishes to PyPI and pushes the v<version> tag only after every gate is\ngreen (with tag rollback on publish failure). Relocatable tarballs install to\nlib/ so find_package works on Debian/Ubuntu as well as RHEL.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-11T13:36:26-04:00",
          "tree_id": "bb61a303c46b26c6c5afac8957e1ef8db96a26be",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/74eebaa04b580781afb8c29897e8b24aad6f6f0d"
        },
        "date": 1781199548564,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000661753375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00703034467121209; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00163010133333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00730743411901401; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00265526177777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00176055841712462; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00200497355555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00988574495955539; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "f9e738eea77c21b27f279b708e76d689f9755478",
          "message": "treeweave 0.0.0 — adaptive N-dimensional polynomial-tree function approximation\n\nHeader-only C++ API (treeweave::treeweave), a relocatable C ABI\n(libtreeweave_c, find_package(treeweave)), and Python, Julia, Fortran,\nMATLAB, and Octave bindings. x86-64 builds dispatch SSE4.2 / AVX2 / AVX-512\nat runtime; aarch64 uses the NEON baseline.\n\nCI covers Linux/macOS/Windows on x86-64 + aarch64, the language-wrapper test\nsuites, install-recipe smoke tests (find_package, FetchContent, pip), and a\nTestPyPI dry-run on every push to main.\n\nRelease is a gated, human-dispatched one-click workflow (mirrors\nDiamonDinoia/simdref): scripts/bump_version.py + check_version_sync.py keep\nthe four hand-synced version files in lockstep, and release.yml builds the\nC-ABI tarballs + wheels + sdist, smoke-tests them against the real artifacts,\nthen publishes to PyPI and pushes the v<version> tag only after every gate is\ngreen (with tag rollback on publish failure). Relocatable tarballs install to\nlib/ so find_package works on Debian/Ubuntu as well as RHEL.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-11T14:51:01-04:00",
          "tree_id": "2d0a07269386c983fe0c84e4d4959a9bb21af5c5",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/f9e738eea77c21b27f279b708e76d689f9755478"
        },
        "date": 1781204094942,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000660475,
            "unit": "s/batch",
            "extra": "MdAPE=0.00305007865812482; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.0016490481,
            "unit": "s/batch",
            "extra": "MdAPE=0.0031324478681552; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00266181411111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00332581676400903; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00149097077777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00341596104549278; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "815ea758b89dad660056b22ec4d8e376c5814e95",
          "message": "treeweave 0.0.0 — adaptive N-dimensional polynomial-tree function approximation\n\nHeader-only C++ API (treeweave::treeweave), a relocatable C ABI\n(libtreeweave_c, find_package(treeweave)), and Python, Julia, Fortran,\nMATLAB, and Octave bindings. x86-64 builds dispatch SSE4.2 / AVX2 / AVX-512\nat runtime; aarch64 uses the NEON baseline.\n\nCI covers Linux/macOS/Windows on x86-64 + aarch64, the language-wrapper test\nsuites, install-recipe smoke tests (find_package, FetchContent, pip), and a\nTestPyPI dry-run on every push to main.\n\nRelease is a gated, human-dispatched one-click workflow (mirrors\nDiamonDinoia/simdref): scripts/bump_version.py + check_version_sync.py keep\nthe four hand-synced version files in lockstep, and release.yml builds the\nC-ABI tarballs + wheels + sdist, smoke-tests them against the real artifacts,\nthen publishes to PyPI and pushes the v<version> tag only after every gate is\ngreen (with tag rollback on publish failure). Relocatable tarballs install to\nlib/ so find_package works on Debian/Ubuntu as well as RHEL.\n\nThis tree includes a full cross-surface hardening pass and a cross-language\nbenchmark:\n- Unified out-of-domain contract — a finite x > b returns NaN on every eval\n  path (scalar, batch, sorted, leaf-table, descent), implemented branchlessly\n  (positive-logic SIMD domain mask + unsigned-min clamp), with no f64\n  throughput regression.\n- Fixes for float->int cast UB on non-finite inputs and the aarch64\n  fcvtzs(NaN)=0 mis-classification; C-ABI NULL-safety; Julia GC.@preserve and\n  max_memory_mib default; by-value Fortran eval interfaces; mwrap stub prefix\n  bz_ -> tw_.\n- Build/CI hardening: CPM bootstrap fixed on reconfigure, xsimd SHA-pinned,\n  GitHub Actions SHA-pinned, workflow permissions scoped.\n- lgamma benchmark on [3, 50) comparing the native log-gamma against treeweave\n  in C, C++, Fortran, Python, Julia, and MATLAB/Octave (max relative error,\n  throughput, speedup).\n\nVerified: C++/C-ABI release 74/74 and ASan/UBSan 64/64; Python, Julia,\nFortran, and Octave bindings green; all six lgamma benches at ~1e-10 max\nrelative error.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-12T11:11:48-04:00",
          "tree_id": "1d10c6c806647dc1b0ed39c8b0b2ee60ae5b3b3f",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/815ea758b89dad660056b22ec4d8e376c5814e95"
        },
        "date": 1781277683807,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000668458125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00391733858650226; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00122425822222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.0145280042193105; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00217106577777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00171148723881548; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00112831588888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.0045094317524455; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "70f62d38ea7e766b2444ce1c2cc700cb8926a41b",
          "message": "treeweave 0.0.0 — adaptive N-dimensional polynomial-tree function approximation\n\nHeader-only C++ API (treeweave::treeweave), a relocatable C ABI\n(libtreeweave_c, find_package(treeweave)), and Python, Julia, Fortran,\nMATLAB, and Octave bindings. x86-64 builds dispatch SSE4.2 / AVX2 / AVX-512\nat runtime; aarch64 uses the NEON baseline.\n\nCI covers Linux/macOS/Windows on x86-64 + aarch64, the language-wrapper test\nsuites, install-recipe smoke tests (find_package, FetchContent, pip), and a\nTestPyPI dry-run on every push to main.\n\nRelease is a gated, human-dispatched one-click workflow (mirrors\nDiamonDinoia/simdref): scripts/bump_version.py + check_version_sync.py keep\nthe four hand-synced version files in lockstep, and release.yml builds the\nC-ABI tarballs + wheels + sdist, smoke-tests them against the real artifacts,\nthen publishes to PyPI and pushes the v<version> tag only after every gate is\ngreen (with tag rollback on publish failure). Relocatable tarballs install to\nlib/ so find_package works on Debian/Ubuntu as well as RHEL.\n\nThis tree includes a full cross-surface hardening pass and a cross-language\nbenchmark:\n- Unified out-of-domain contract — a finite x > b returns NaN on every eval\n  path (scalar, batch, sorted, leaf-table, descent), implemented branchlessly\n  (positive-logic SIMD domain mask + unsigned-min clamp), with no f64\n  throughput regression.\n- Fixes for float->int cast UB on non-finite inputs and the aarch64\n  fcvtzs(NaN)=0 mis-classification; C-ABI NULL-safety; Julia GC.@preserve and\n  max_memory_mib default; by-value Fortran eval interfaces; mwrap stub prefix\n  bz_ -> tw_.\n- Build/CI hardening: CPM bootstrap fixed on reconfigure, xsimd SHA-pinned,\n  GitHub Actions SHA-pinned, workflow permissions scoped.\n- lgamma benchmark on [3, 50) comparing the native log-gamma against treeweave\n  in C, C++, Fortran, Python, Julia, and MATLAB/Octave (max relative error,\n  throughput, speedup).\n\nVerified: C++/C-ABI release 74/74 and ASan/UBSan 64/64; Python, Julia,\nFortran, and Octave bindings green; all six lgamma benches at ~1e-10 max\nrelative error.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-12T12:01:51-04:00",
          "tree_id": "96843ba7e9ebaad5100bee761bb44bd8d782c977",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/70f62d38ea7e766b2444ce1c2cc700cb8926a41b"
        },
        "date": 1781280161286,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000659788,
            "unit": "s/batch",
            "extra": "MdAPE=0.00520605042057785; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001925263625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00443558449711628; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0028392981,
            "unit": "s/batch",
            "extra": "MdAPE=0.00223330111091463; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00170777311111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00334577155157178; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "963c3f591db58f715bf045b78217a064b7057984",
          "message": "Add cross-language lgamma benchmark showcase (speedup charts)\n\nExtend the six lgamma benchmarks (C, C++, Fortran, Python, Julia,\nOctave) to time three eval modes — single-eval (scalar), multi-eval\n(unsorted batch), and sorted-eval (1-D ascending fast path) — and to\nemit a per-language YAML document when TREEWEAVE_BENCH_YAML names a\npath. Prose stdout and ctest behavior are unchanged (the var is never\nset under ctest).\n\nAdd a zero-copy + out= in-place evaluation API to the Python and Julia\nbindings: results are written directly into a caller-supplied buffer,\ndropping the intermediate std::vector/copy. MATLAB/Octave deliberately\ndoes not offer out= (copy-on-write makes caller-owned writes unsafe);\nthis is documented.\n\nAdd scripts/generate_benchmark_plot.py (matplotlib -> three SVG speedup\ncharts from the YAML files, styled after poet) and\n.github/workflows/benchmark-showcase.yml (a per-language CI matrix whose\naggregate job force-pushes the charts to an orphaned benchmark-results\nbranch). Embed the three charts in README.md and docs/guides/performance.rst\nvia raw.githubusercontent.com URLs.\n\nNote: the embedded chart URLs resolve only after the first\nbenchmark-showcase run creates the benchmark-results branch.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-12T15:34:53-04:00",
          "tree_id": "d851940d359081bcb752e7ae4951cd3b85f52527",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/963c3f591db58f715bf045b78217a064b7057984"
        },
        "date": 1781293968280,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000682834125,
            "unit": "s/batch",
            "extra": "MdAPE=0.0229930083989702; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00193059766666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00588693705490061; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00283170988888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00140894535899534; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001692679,
            "unit": "s/batch",
            "extra": "MdAPE=0.00385052060103055; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "cc8cc6f00661b81061217d09970cb53621daa916",
          "message": "Benchmark showcase (zeta) + JS/TS binding + version API\n\nReplace the cross-language benchmark's lgamma target with a dependency-free\nRiemann-zeta partial sum zeta_N(s) = sum_{k=1..N} k^-s (N=1e6) fit on [2, 10]:\na genuinely expensive function (N pow()s per eval), so a fitted polynomial eval\nbeats recomputing the sum decisively in every mode — including scalar. zeta is\nnow the quick-start example in all seven languages. lgamma and its bench-only\ndeps (scipy, pyyaml, SpecialFunctions, @stdlib/gammaln) are removed.\n\n- Charts: horizontal grouped Mevals/s bars (treeweave vs native, log x,\n  languages on y). README embeds the three throughput charts\n  (single/multi/sorted); the perf guide adds latency + sorted-vs-unsorted.\n- JS/TS binding (bindings/js): N-API addon + WASM, TS layer, node:test suite\n  (9/9), zeta example. CMake TREEWEAVE_BUILD_JS + bindings-js / bindings-js-wasm\n  presets; bindings.yml gains a `js` job (native + WASM).\n- Version API: generated <treeweave_version.h> (single source of truth =\n  project(VERSION)), runtime treeweave_version()/_string(), C++\n  treeweave::version_*, TREEWEAVE_VERSION_AT_LEAST macro.\n- benchmark-showcase.yml: zeta benches, fixed julia/octave legs, `js` leg.\n- GitHub Actions referenced by tag, not commit SHA.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-12T17:27:00-04:00",
          "tree_id": "feedce2614b69b10f35cb3e821c654845078e93b",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/cc8cc6f00661b81061217d09970cb53621daa916"
        },
        "date": 1781299682293,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006706152,
            "unit": "s/batch",
            "extra": "MdAPE=0.00780521216879591; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001943212375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00538760190818233; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00283853944444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00624470809647054; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001569795,
            "unit": "s/batch",
            "extra": "MdAPE=0.0251693158427711; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "3dba58456acf1acc126d597580c5d307b939bb1c",
          "message": "Benchmark showcase (zeta) + JS/TS binding + version API\n\nReplace the cross-language benchmark's lgamma target with a dependency-free\nRiemann-zeta partial sum zeta_N(s) = sum_{k=1..N} k^-s (N=1e6) fit on [2, 10]:\na genuinely expensive function (N pow()s per eval), so a fitted polynomial eval\nbeats recomputing the sum decisively in every mode — including scalar. zeta is\nnow the quick-start example in all seven languages. lgamma and its bench-only\ndeps (scipy, pyyaml, SpecialFunctions, @stdlib/gammaln) are removed.\n\n- Charts: horizontal grouped Mevals/s bars (treeweave vs native, log x,\n  languages on y); bars are labelled with the within-language speedup (native =\n  1x baseline, treeweave = Nx) and the throughput chart marks the 1 Meval/s\n  line. README embeds the three throughput charts (single/multi/sorted); the\n  perf guide adds latency + sorted-vs-unsorted.\n- JS/TS binding (bindings/js): N-API addon + WASM, TS layer, node:test suite\n  (9/9), zeta example. CMake TREEWEAVE_BUILD_JS + bindings-js / bindings-js-wasm\n  presets; bindings.yml gains a `js` job (native + WASM).\n- Version API (poet-style): <treeweave_version.h> is generated from\n  include/treeweave_version.h.in + the tracked VERSION file (single source of\n  truth) by cmake/treeweave_generate_version.cmake, and committed in the\n  include/ tree so every build path that adds include/ finds it (no separate\n  generated-include dir to propagate) — regenerated at configure and guarded by\n  a pre-commit hook. Runtime treeweave_version()/_string(), C++\n  treeweave::version_*, TREEWEAVE_VERSION_AT_LEAST + TREEWEAVE_VERSION_FULL.\n- benchmark-showcase.yml: zeta benches, fixed julia/octave legs, `js` leg.\n- GitHub Actions referenced by tag, not commit SHA.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-15T14:16:02-04:00",
          "tree_id": "af283b840632c7af7a6a3fe5fb5e23f6e626f768",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/3dba58456acf1acc126d597580c5d307b939bb1c"
        },
        "date": 1781547521916,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000518948375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00261332868366673; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00111204322222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00713135599914718; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00173515911111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00339310454898566; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000890997,
            "unit": "s/batch",
            "extra": "MdAPE=0.00535110867946027; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "7d4ca71651c8d1893d78388f6ebfbf9e3a1e7153",
          "message": "Benchmark showcase (zeta) + JS/TS binding + version API\n\nReplace the cross-language benchmark's lgamma target with a dependency-free\nRiemann-zeta partial sum zeta_N(s) = sum_{k=1..N} k^-s (N=1e6) fit on [2, 10]:\na genuinely expensive function (N pow()s per eval), so a fitted polynomial eval\nbeats recomputing the sum decisively in every mode — including scalar. zeta is\nnow the quick-start example in all seven languages. lgamma and its bench-only\ndeps (scipy, pyyaml, SpecialFunctions, @stdlib/gammaln) are removed.\n\n- Charts: horizontal grouped Mevals/s bars (treeweave vs native, log x,\n  languages on y); bars are labelled with the within-language speedup (native =\n  1x baseline, treeweave = Nx) and the throughput chart marks the 1 Meval/s\n  line. README embeds the three throughput charts (single/multi/sorted); the\n  perf guide adds latency + sorted-vs-unsorted.\n- JS/TS binding (bindings/js): N-API addon + WASM, TS layer, node:test suite\n  (9/9), zeta example. CMake TREEWEAVE_BUILD_JS + bindings-js / bindings-js-wasm\n  presets; bindings.yml gains a `js` job (native + WASM).\n- Version API (poet-style): <treeweave_version.h> is generated from\n  include/treeweave_version.h.in + the tracked VERSION file (single source of\n  truth) by cmake/treeweave_generate_version.cmake, and committed in the\n  include/ tree so every build path that adds include/ finds it (no separate\n  generated-include dir to propagate) — regenerated at configure and guarded by\n  a pre-commit hook. Runtime treeweave_version()/_string(), C++\n  treeweave::version_*, TREEWEAVE_VERSION_AT_LEAST + TREEWEAVE_VERSION_FULL.\n- benchmark-showcase.yml: zeta benches, fixed julia/octave legs, `js` leg.\n- GitHub Actions referenced by tag, not commit SHA.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-15T14:32:09-04:00",
          "tree_id": "821acf500e1cabcba2aa72fd7d3ce6f6720f4508",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/7d4ca71651c8d1893d78388f6ebfbf9e3a1e7153"
        },
        "date": 1781548393905,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00052175425,
            "unit": "s/batch",
            "extra": "MdAPE=0.00245934903809946; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000945255888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00776289701920749; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00176293966666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00061444127856183; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00090061325,
            "unit": "s/batch",
            "extra": "MdAPE=0.00160645282389823; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "efe889e8a4d592ee89429bf30b069ed1c8077d1e",
          "message": "Benchmark showcase (zeta) + JS/TS binding + version API\n\nReplace the cross-language benchmark's lgamma target with a dependency-free\nRiemann-zeta partial sum zeta_N(s) = sum_{k=1..N} k^-s (N=1e6) fit on [2, 10]:\na genuinely expensive function (N pow()s per eval), so a fitted polynomial eval\nbeats recomputing the sum decisively in every mode — including scalar. zeta is\nnow the quick-start example in all seven languages. lgamma and its bench-only\ndeps (scipy, pyyaml, SpecialFunctions, @stdlib/gammaln) are removed.\n\n- Charts: horizontal grouped Mevals/s bars (treeweave vs native, log x,\n  languages on y); bars are labelled with the within-language speedup (native =\n  1x baseline, treeweave = Nx) and the throughput chart marks the 1 Meval/s\n  line. README embeds the three throughput charts (single/multi/sorted); the\n  perf guide adds latency + sorted-vs-unsorted.\n- JS/TS binding (bindings/js): N-API addon + WASM, TS layer, node:test suite\n  (9/9), zeta example. CMake TREEWEAVE_BUILD_JS + bindings-js / bindings-js-wasm\n  presets; bindings.yml gains a `js` job (native + WASM).\n- Version API (poet-style): <treeweave_version.h> is generated from\n  include/treeweave_version.h.in + the tracked VERSION file (single source of\n  truth) by cmake/treeweave_generate_version.cmake, and committed in the\n  include/ tree so every build path that adds include/ finds it (no separate\n  generated-include dir to propagate) — regenerated at configure and guarded by\n  a pre-commit hook. Runtime treeweave_version()/_string(), C++\n  treeweave::version_*, TREEWEAVE_VERSION_AT_LEAST + TREEWEAVE_VERSION_FULL.\n- benchmark-showcase.yml: zeta benches, fixed julia/octave legs, `js` leg.\n- GitHub Actions referenced by tag, not commit SHA.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-15T14:37:40-04:00",
          "tree_id": "8a7653c19906bda0b430bf0cf34478e74259531f",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/efe889e8a4d592ee89429bf30b069ed1c8077d1e"
        },
        "date": 1781548824785,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006977999,
            "unit": "s/batch",
            "extra": "MdAPE=0.0137110857165471; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00122209133333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0170562887210525; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0021773705,
            "unit": "s/batch",
            "extra": "MdAPE=0.00326475955422115; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00112918133333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00220408071491503; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "3d40f03d6221a65542a11af2e26e8916962b2b2b",
          "message": "Pre-release polish: clean release version, per-language CI, README badges\n\nPrepare the treeweave 0.0.0 release.\n\n- Version: add TREEWEAVE_RELEASE_VERSION override to\n  treeweave_generate_version.cmake so release builds bake a clean \"0.0.0\" into\n  shipped C/C++ headers despite being built before the tag; the C-ABI build\n  passes it. Everyday dev builds keep -dev.N.\n- Benches: name the fitted object `fn` consistently across the Python, Julia,\n  JS, MATLAB, and Fortran zeta benches.\n- Docs: document the mwrap single-point eval overhead as a known limitation\n  (docs/known-issues.md, linked from performance.rst; mirrored in the MATLAB\n  binding README).\n- CI: split bindings.yml into per-language workflows (python/julia/fortran/\n  octave/js/matlab.yml) so each binding earns its own status badge; release.yml\n  preflight now gates on the per-language set (matlab best-effort, not gated).\n- README: FINUFFT-style badge row (core + per-binding) and a Supported bindings\n  table with status badges + example links.\n- Post-release: add release-install.yml validating pip-from-PyPI and the C-ABI\n  tarball find_package path from a published release.\n- Accuracy: CHANGELOG and docs/index.rst now list the JS/TS wrapper.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-15T15:13:07-04:00",
          "tree_id": "8f4b426833843163e10ecaa5af93af63ad40f084",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/3d40f03d6221a65542a11af2e26e8916962b2b2b"
        },
        "date": 1781550966105,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000671419625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00272957789295035; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001961317125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00351616702814809; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0028341205,
            "unit": "s/batch",
            "extra": "MdAPE=0.00150890287043855; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001705435125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00207271507370029; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "2069f00302b571021062ce8b33c219032c18f335",
          "message": "Pre-release polish: clean release version, per-language CI, README badges\n\nPrepare the treeweave 0.0.0 release.\n\n- Version: add TREEWEAVE_RELEASE_VERSION override to\n  treeweave_generate_version.cmake so release builds bake a clean \"0.0.0\" into\n  shipped C/C++ headers despite being built before the tag; the C-ABI build\n  passes it. Everyday dev builds keep -dev.N.\n- Benches: name the fitted object `fn` consistently across the Python, Julia,\n  JS, MATLAB, and Fortran zeta benches.\n- Examples/docs: use the Riemann-zeta function (not Runge) as the illustrative\n  fit example in docs/index.rst, docs/guides/cpp.rst, and examples/c++/simple1d.cpp,\n  matching the benchmark story; the snippets are self-contained (include <cmath>,\n  define zeta) so they compile and run on copy-paste. The Runge-phenomenon prose\n  in how-treeweave-works.md and the internal perf benchmarks are unchanged.\n- Docs: document the mwrap single-point eval overhead as a known limitation\n  (docs/known-issues.md, linked from performance.rst; mirrored in the MATLAB\n  binding README).\n- CI: split bindings.yml into per-language workflows (python/julia/fortran/\n  octave/js/matlab.yml) so each binding earns its own status badge; release.yml\n  preflight now gates on the per-language set (matlab best-effort, not gated).\n- README: FINUFFT-style badge row (core + per-binding) and a Supported bindings\n  table with status badges + example links.\n- Post-release: add release-install.yml validating pip-from-PyPI and the C-ABI\n  tarball find_package path from a published release.\n- Accuracy: CHANGELOG and docs/index.rst now list the JS/TS wrapper.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-15T15:26:38-04:00",
          "tree_id": "e27cf0523fb55998d177fb0d26b16136c15f8fca",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/2069f00302b571021062ce8b33c219032c18f335"
        },
        "date": 1781551688939,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000672713444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00453625506295602; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00135404166666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.026056946246855; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00220173111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00979284386389286; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0011388755,
            "unit": "s/batch",
            "extra": "MdAPE=0.00750808768195318; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "committer": {
            "email": "mbarbone@flatironinstitute.org",
            "name": "Marco Barbone",
            "username": "DiamonDinoia"
          },
          "distinct": true,
          "id": "de033dcaa41cd08a0c84d381db58c2925406374f",
          "message": "Pre-release polish: clean release version, per-language CI, README badges\n\nPrepare the treeweave 0.0.0 release.\n\n- Version tooling: efe889e made the root VERSION file the single source of\n  truth (CMakeLists project() reads it via a variable), which silently broke\n  every consumer that still regex-matched a literal `project(treeweave VERSION\n  X.Y.Z)` or read the pre-refactor header layout. Repoint them at VERSION:\n    * bindings/python/pyproject.toml — scikit-build-core regex provider now\n      reads ../../VERSION (the release wheel build had no version source).\n    * scripts/check_version_sync.py — canonical = VERSION; validates the\n      committed generated treeweave_version.h + Julia Project.toml + JS\n      package.json (drops the obsolete treeweave.h/.hpp literal checks).\n    * scripts/bump_version.py — writes VERSION + the generated header macros +\n      Julia + JS; no longer edits CMakeLists/treeweave.h/.hpp.\n- Release version: add TREEWEAVE_RELEASE_VERSION override to\n  treeweave_generate_version.cmake so release builds bake a clean \"0.0.0\" into\n  shipped C/C++ headers despite being built before the tag; the C-ABI build\n  passes it. Everyday dev builds keep -dev.N.\n- Benches: name the fitted object `fn` consistently across the Python, Julia,\n  JS, MATLAB, and Fortran zeta benches.\n- Examples/docs: use the Riemann-zeta function (not Runge) as the illustrative\n  fit example in docs/index.rst, docs/guides/cpp.rst, and examples/c++/simple1d.cpp;\n  the snippets are self-contained (include <cmath>, define zeta) so they compile\n  and run on copy-paste. The Runge-phenomenon prose and internal perf benchmarks\n  are unchanged.\n- Docs: document the mwrap single-point eval overhead as a known limitation\n  (docs/known-issues.md, linked from performance.rst; mirrored in the MATLAB\n  binding README).\n- CI: split bindings.yml into per-language workflows (python/julia/fortran/\n  octave/js/matlab.yml) so each binding earns its own status badge; release.yml\n  preflight now gates on the per-language set (matlab best-effort, not gated).\n- README: FINUFFT-style badge row (core + per-binding) and a Supported bindings\n  table with status badges + example links.\n- Post-release: add release-install.yml validating pip-from-PyPI and the C-ABI\n  tarball find_package path from a published release.\n- Accuracy: CHANGELOG and docs/index.rst now list the JS/TS wrapper.\n\nCo-Authored-By: Claude Opus 4.8 <noreply@anthropic.com>",
          "timestamp": "2026-06-15T16:13:57-04:00",
          "tree_id": "f56b6836124f23b7aed37f71bb9785f389f3a99a",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/de033dcaa41cd08a0c84d381db58c2925406374f"
        },
        "date": 1781554554645,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000664483,
            "unit": "s/batch",
            "extra": "MdAPE=0.0016440748737424; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001240078375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00875057280938265; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00217163844444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00339485052816132; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00113278111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.0029429081717226; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "430086d9fb48bbeaf903ac17615eba50db95bfdc",
          "message": "CI: gate TestPyPI publish on green CI, publish the tested commit\n\nRe-trigger the TestPyPI staging publish off the CI workflow's successful\ncompletion instead of a raw push to main, so only commits that pass CI are\npublished ('pushed only if it works'). Pin every checkout to\nworkflow_run.head_sha — the exact commit CI validated — since workflow_run\notherwise defaults to default-branch HEAD.\n\nThis also fixes the perpetually skipped/cancelled 'pip install (TestPyPI)'\nsmoke: bursts of main pushes used to cancel in-flight TestPyPI runs, and a\ncancelled run fired the downstream workflow_run with conclusion!='success',\nskipping the smoke. Now exactly one green commit's CI drives one publish.\n\nCo-Authored-By: Claude Opus 4.8 (1M context) <noreply@anthropic.com>",
          "timestamp": "2026-06-17T19:11:05Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/430086d9fb48bbeaf903ac17615eba50db95bfdc"
        },
        "date": 1782130307436,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000516073222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00430803015653534; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00111274555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00721113716327958; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00173145555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00180593625396697; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000888609444444445,
            "unit": "s/batch",
            "extra": "MdAPE=0.0020428054444574; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "DiamonDinoia@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e7f75710972c7ac29508962c47029edcebec6b7d",
          "message": "perf(polytree): vectorize the leaf-table quantize (f32 gather + f64 narrow cast)\n\n1D leaf-table batch eval — two profile-guided wins on the quantize:\n\n- f32: floor -> truncate -> clamp -> vpgatherdd of leaf_table_ in one shot,\n  replacing the per-lane dependent scalar loads. CodSpeed: +12.3% on the\n  deep-leaf case; xsimd emulates the gather where no hardware gather exists.\n- f64: narrow the quantize cast to int32 (vcvttpd2dq, lat 1c) in place of the\n  int64 vcvttpd2qq (lat 4c) the profile fingered as ~43% of the kernel; keep\n  scalar table loads (a vpgatherdd over a spilled table regressed large-leaf).\n  +3-8% wall locally, no regression on the new deep-leaf guard cases.\n\nnarrow_trunc_to_u32 is x86 AVX2/AVX-512 only and stays declared (portable\n#else stub) on ARM/SSE2 so the discarded if-constexpr decltype compiles there.",
          "timestamp": "2026-06-26T15:30:46Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/e7f75710972c7ac29508962c47029edcebec6b7d"
        },
        "date": 1782731266075,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000553436777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00496233507978461; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000941023875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00271680640491165; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000694310777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00613716917677785; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00112733988888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00736296031533274; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00188473388888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00202054678778225; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00404267825,
            "unit": "s/batch",
            "extra": "MdAPE=0.0167627831619271; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.015761373625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00342394946876516; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00102841025,
            "unit": "s/batch",
            "extra": "MdAPE=0.000602397590517838; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "DiamonDinoia@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d9c1c560dca9205a73d1889ccb632ba40699f911",
          "message": "feat: ergonomic complex-valued & scalar-in/vector-out fits (#23) (#24)\n\nSupport the natural spelling for complex-valued fits of a real scalar:\n\n    auto fn = treeweave::fit(g, a, b, tol);   // g: double -> std::complex<double>\n    std::complex<double> z = fn(x);           // scalar in, complex out\n\nBoth asks in #23 are pure boundary adaptors, so the leaf math stays real:\n\n- fit() detects a complex result, or a scalar `double` domain with a\n  vector output (the case the core static_assert rejects), and routes it\n  through a CanonicalFn wrapper: scalar in -> std::array<T,1>,\n  std::complex<T> out -> std::array<T,2>. It returns an AdaptedFunction\n  that restores the user-facing spelling; plain real fits are unchanged.\n- std::complex<T> is layout-compatible with T[2] (and std::array<T,N>\n  with T[N]), so the batch and sorted overloads just reinterpret the\n  output buffer -- no per-point repack. Point eval converts the one\n  returned value. A function() accessor exposes the underlying real\n  Function for introspection.\n\nTests: two Catch2 cases covering fn(x)->complex, complex batch/sorted,\nOOD->NaN through the complex boundary, and scalar-in/array-out.",
          "timestamp": "2026-07-02T20:20:36Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/d9c1c560dca9205a73d1889ccb632ba40699f911"
        },
        "date": 1783334656605,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000706463444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00256606964106837; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.0012164385,
            "unit": "s/batch",
            "extra": "MdAPE=0.00651188237764508; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000588440888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00527203927171336; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00201194875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00559051875253621; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00278813777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.000680765869778473; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.0060588951,
            "unit": "s/batch",
            "extra": "MdAPE=0.00658214892534689; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.015984391375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00507508361017506; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00166083088888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00188187028348211; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "a009698bd8fc07e3f3042404fc3c7f436f52926e",
          "message": "perf(coverage): atomic gcov counters only on threaded TUs\n\nThe coverage build used -fprofile-update=atomic globally. Atomic counter\nupdates are only needed where instrumented code runs under concurrent\nthreads; a single-threaded test never races its own .gcda counters. Under\n-O0 the atomic (lock-prefixed) per-basic-block increment costs ~5x a plain\none, and the whole suite was paying it.\n\nMeasured on the heavy single-threaded [batch] case in test_cpp:\n  atomic 86.0s -> single 17.7s  (~4.9x)\n\nMake non-atomic the default and apply atomic per-target only to the TUs\nthat spin threads: test_threadsafe, test_c, and the shared C-ABI dispatch\nobjects test_c drives concurrently. Coverage counts stay accurate there;\neverywhere else the run gets much faster.",
          "timestamp": "2026-07-09T21:16:07Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/a009698bd8fc07e3f3042404fc3c7f436f52926e"
        },
        "date": 1783935269089,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000713690888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00630256309698828; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.00123121777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00209848192067553; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000596567125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00392082941062635; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00192925525,
            "unit": "s/batch",
            "extra": "MdAPE=0.00353419411546938; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002786557,
            "unit": "s/batch",
            "extra": "MdAPE=0.00209369105650123; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.005845198,
            "unit": "s/batch",
            "extra": "MdAPE=0.033569752443146; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.046963657375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00252135066138997; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0016624467,
            "unit": "s/batch",
            "extra": "MdAPE=0.00369602072164579; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.00029408075,
            "unit": "s/batch",
            "extra": "MdAPE=0.0051328155129602; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000577518222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00863997317364311; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000500875444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00413739771278467; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "98c210f922099ac920b2a6df9c4cb0e07f776cb8",
          "message": "Build(deps): Bump the github-actions group with 2 updates (#29)\n\nBumps the github-actions group with 2 updates: [actions/setup-node](https://github.com/actions/setup-node) and [CodSpeedHQ/action](https://github.com/codspeedhq/action).\n\n\nUpdates `actions/setup-node` from 6 to 7\n- [Release notes](https://github.com/actions/setup-node/releases)\n- [Commits](https://github.com/actions/setup-node/compare/v6...v7)\n\nUpdates `CodSpeedHQ/action` from 4.18.2 to 4.18.5\n- [Release notes](https://github.com/codspeedhq/action/releases)\n- [Changelog](https://github.com/CodSpeedHQ/action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/codspeedhq/action/compare/4e969336ab9acd4f6f8d025fdd793292b0835df0...f99becdce5e5d51fd556489ebef684f4ecfd6286)\n\n---\nupdated-dependencies:\n- dependency-name: actions/setup-node\n  dependency-version: '7'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: github-actions\n- dependency-name: CodSpeedHQ/action\n  dependency-version: 4.18.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-15T15:46:53Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/98c210f922099ac920b2a6df9c4cb0e07f776cb8"
        },
        "date": 1784539267910,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000669406625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00401695217589547; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.0010233229,
            "unit": "s/batch",
            "extra": "MdAPE=0.00376073609851781; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000536557111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.0402793645008013; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.0012175352,
            "unit": "s/batch",
            "extra": "MdAPE=0.00266168212805746; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00214524366666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00166751304572379; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.0047215025,
            "unit": "s/batch",
            "extra": "MdAPE=0.0219154649746724; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.044292879375,
            "unit": "s/batch",
            "extra": "MdAPE=0.000781627336358137; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00111407588888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.0024153404888277; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000290789444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.000777640232721087; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000516493444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00216432297157493; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000444458,
            "unit": "s/batch",
            "extra": "MdAPE=0.00627794517644211; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "DiamonDinoia@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "e2e728e91098e8fc9463bf7c10d21d5aaca896a0",
          "message": "ci: validate native node prebuilds on real runners per-PR (#35)\n\n* ci: validate native node prebuilds on real runners per-PR\n\nRuns the release prebuild builder (_build-node-prebuilds.yml) on push/PR so the\nmac/Windows native addon legs are proven continuously, not only at release time\nbehind continue-on-error. Prerequisite to dropping their `optional` flag.\n\n* ci: enforce native prebuilds pre-merge, keep release graceful\n\nAdd fail_on_error input to the prebuild builder: js-prebuilds.yml sets it true\nso every platform (incl. mac-arm64/mac-x64/win32, all proven green on real\nrunners) is required per-PR and a regression fails the PR. The release caller\nleaves it false, preserving the deliberate graceful-degradation path (a\nbest-effort leg hiccup degrades that platform to WASM fallback instead of\nblocking the npm publish / GitHub Release).",
          "timestamp": "2026-07-21T19:31:50Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/e2e728e91098e8fc9463bf7c10d21d5aaca896a0"
        },
        "date": 1785146288423,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000519359222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00265591900557104; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.00082948925,
            "unit": "s/batch",
            "extra": "MdAPE=0.0290879108531055; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000400361,
            "unit": "s/batch",
            "extra": "MdAPE=0.00711704159479089; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.0009996684,
            "unit": "s/batch",
            "extra": "MdAPE=0.00478023236134459; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00174407611111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00449877660674219; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.003920880125,
            "unit": "s/batch",
            "extra": "MdAPE=0.0219049240272167; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.0346960588888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00211041533064847; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000888341555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00171324150512047; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000226742,
            "unit": "s/batch",
            "extra": "MdAPE=0.0028754903288764; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000410243,
            "unit": "s/batch",
            "extra": "MdAPE=0.00482200234658193; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000348299555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00503463778213042; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "806b0431137995e593f21352a83a7f1244dd4ef9",
          "message": "Build(deps): Bump the github-actions group with 2 updates (#37)\n\nBumps the github-actions group with 2 updates: [CodSpeedHQ/action](https://github.com/codspeedhq/action) and [pypa/cibuildwheel](https://github.com/pypa/cibuildwheel).\n\n\nUpdates `CodSpeedHQ/action` from 4.18.5 to 5.0.1\n- [Release notes](https://github.com/codspeedhq/action/releases)\n- [Changelog](https://github.com/CodSpeedHQ/action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/codspeedhq/action/compare/f99becdce5e5d51fd556489ebef684f4ecfd6286...88472375d0a4572cf70a9f1fe3a4e0ab8da1b924)\n\nUpdates `pypa/cibuildwheel` from 4.1.0 to 4.1.1\n- [Release notes](https://github.com/pypa/cibuildwheel/releases)\n- [Changelog](https://github.com/pypa/cibuildwheel/blob/main/docs/changelog.md)\n- [Commits](https://github.com/pypa/cibuildwheel/compare/294735312765b09d24a2fbec22660ce817587d55...4726cd35bb13f7bde50cf2761f2499ac7b3aa32c)\n\n---\nupdated-dependencies:\n- dependency-name: CodSpeedHQ/action\n  dependency-version: 5.0.1\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: github-actions\n- dependency-name: pypa/cibuildwheel\n  dependency-version: 4.1.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-31T18:35:09Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/806b0431137995e593f21352a83a7f1244dd4ef9"
        },
        "date": 1785750759262,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000721142625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00255317431691496; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.00126293455555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00560093984811083; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000604626666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00790691429066798; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00195588575,
            "unit": "s/batch",
            "extra": "MdAPE=0.00286963862345291; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0028027955,
            "unit": "s/batch",
            "extra": "MdAPE=0.00266299247160871; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.006629559625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00693855990930567; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.047051429125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00106687894061341; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00169240977777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00301611484051979; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000293119,
            "unit": "s/batch",
            "extra": "MdAPE=0.00322460253564447; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.00058419075,
            "unit": "s/batch",
            "extra": "MdAPE=0.00226509221764703; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000506033875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00299783887868615; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "d434206eb2f7b065456bad5a354802fa4d919ce8",
          "message": "Build(deps): Bump the github-actions group with 2 updates (#38)\n\nBumps the github-actions group with 2 updates: [CodSpeedHQ/action](https://github.com/codspeedhq/action) and [pypa/gh-action-pypi-publish](https://github.com/pypa/gh-action-pypi-publish).\n\n\nUpdates `CodSpeedHQ/action` from 5.0.1 to 5.0.2\n- [Release notes](https://github.com/codspeedhq/action/releases)\n- [Changelog](https://github.com/CodSpeedHQ/action/blob/main/CHANGELOG.md)\n- [Commits](https://github.com/codspeedhq/action/compare/88472375d0a4572cf70a9f1fe3a4e0ab8da1b924...0ca9cbbf4623b599a6c3ed4fc8a922942705d9f1)\n\nUpdates `pypa/gh-action-pypi-publish` from 1.14.1 to 1.14.2\n- [Release notes](https://github.com/pypa/gh-action-pypi-publish/releases)\n- [Commits](https://github.com/pypa/gh-action-pypi-publish/compare/ba38be9e461d3875417946c167d0b5f3d385a247...dc37677b2e1c63e2034f94d8a5b11f265b73ba33)\n\n---\nupdated-dependencies:\n- dependency-name: CodSpeedHQ/action\n  dependency-version: 5.0.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: pypa/gh-action-pypi-publish\n  dependency-version: 1.14.2\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-05T14:40:41Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/d434206eb2f7b065456bad5a354802fa4d919ce8"
        },
        "date": 1786348061011,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000672160888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00166158532294445; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.0010147545,
            "unit": "s/batch",
            "extra": "MdAPE=0.00712989722184464; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000505285444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00539696552804114; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00123401488888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.0244476226801813; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00215991011111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00541210542632027; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00473402155555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.0172072176800472; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.044283213375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00115517713163352; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00111410411111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00313497907729611; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.0003219465,
            "unit": "s/batch",
            "extra": "MdAPE=0.0017751792293139; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.0005492848,
            "unit": "s/batch",
            "extra": "MdAPE=0.00455275430959887; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000443517777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00602489986488241; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "8c8b23a9372ae9db01bf53eaa9d02123d7cd5b31",
          "message": "fix(release): build the Windows wheel single-arch\n\nWith TREEWEAVE_C_MULTIARCH=ON the extension faults with an illegal instruction\ninside treeweave_fit on the first call. Probe 31860261379 ran both settings on\none windows-2022 runner: OFF passes, ON fails. Forcing every ladder arch,\nsse2 included, still faults, so runtime ISA selection is not the cause; the\nsame C ABI passes as a DLL, and the wheel static-links it instead.\n\nEvery other Windows artifact in the release already ships single-arch. The\nWindows wheel now runs at the SSE2 baseline until the static-link fault is\nfixed.\n\nAssisted-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-15T02:57:21Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/8c8b23a9372ae9db01bf53eaa9d02123d7cd5b31"
        },
        "date": 1786950096715,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000710519666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00509899349851206; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.0012180555,
            "unit": "s/batch",
            "extra": "MdAPE=0.00995904886497639; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.0005962025,
            "unit": "s/batch",
            "extra": "MdAPE=0.0131174109707902; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001905467875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00270701178662639; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00280997855555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00199775607605092; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.005674193625,
            "unit": "s/batch",
            "extra": "MdAPE=0.0321826758498537; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.0147362135,
            "unit": "s/batch",
            "extra": "MdAPE=0.00206791664090088; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00166816077777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00418144542909879; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.0002883331,
            "unit": "s/batch",
            "extra": "MdAPE=0.00104710769481795; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000563293777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00378611845008017; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.0004963145,
            "unit": "s/batch",
            "extra": "MdAPE=0.00241925859485012; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "e438b4d795cfe40d0c72824b9ffe52842a7a9399",
          "message": "docs(matlab): drop the inferred dim and out_dim from the examples\n\nThe constructor already infers `dim` from `numel(a)` and `out_dim` from a\none-shot probe of the callable, so the first example a MATLAB or Octave user\nreads no longer passes either. Octave gives a bit-identical result for\n`treeweave(zeta, 2, 10, 1e-10)`.\n\nAssisted-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-08-22T11:19:43Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/e438b4d795cfe40d0c72824b9ffe52842a7a9399"
        },
        "date": 1787555054158,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000539832,
            "unit": "s/batch",
            "extra": "MdAPE=0.00378964808067306; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.001001619625,
            "unit": "s/batch",
            "extra": "MdAPE=0.0118654371278778; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000608802555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.0130289747959443; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.0010139522,
            "unit": "s/batch",
            "extra": "MdAPE=0.0213970496060171; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00182358175,
            "unit": "s/batch",
            "extra": "MdAPE=0.0187225520942406; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00296383288888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.0162065469030869; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.015188166,
            "unit": "s/batch",
            "extra": "MdAPE=0.0236421206493927; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0010303922,
            "unit": "s/batch",
            "extra": "MdAPE=0.0057066279633263; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000259142111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00120343607373017; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000393944,
            "unit": "s/batch",
            "extra": "MdAPE=0.00279158485654306; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000376131111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00919674099549694; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "a49ae99164bf161761bcf5d6e9270253d278820f",
          "message": "fix: make the rung gate's self-test build its fixtures under MSVC\n\nMSYS bash rewrites any argument that starts with \"/\", so cl.exe received\nneither /nologo nor the /Fo object path, and every fixture path was POSIX.\nUse the \"-\" option form and keep all fixture paths relative to the work\ndirectory. Report the compiler's own error instead of discarding it.",
          "timestamp": "2026-08-28T15:05:03Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/a49ae99164bf161761bcf5d6e9270253d278820f"
        },
        "date": 1788181664336,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00051060225,
            "unit": "s/batch",
            "extra": "MdAPE=0.00271395334337149; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000773087125,
            "unit": "s/batch",
            "extra": "MdAPE=0.0074168808229975; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000397306555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00598426552572405; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.00074823425,
            "unit": "s/batch",
            "extra": "MdAPE=0.00419839593292767; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.001684580375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00164560363602373; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.0025613594,
            "unit": "s/batch",
            "extra": "MdAPE=0.0217454621346313; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00683199925,
            "unit": "s/batch",
            "extra": "MdAPE=0.00644040169232856; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00084169625,
            "unit": "s/batch",
            "extra": "MdAPE=0.000667253778754863; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000251179666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00161707139824007; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000426955,
            "unit": "s/batch",
            "extra": "MdAPE=0.00379329135225702; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.00036592475,
            "unit": "s/batch",
            "extra": "MdAPE=0.00367747898975269; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "DiamonDinoia@users.noreply.github.com"
          },
          "id": "001f4387878d50a28f188099fb19eef358ca4dcf",
          "message": "Build(deps): Bump matlab-actions/run-command in the github-actions group\n\nBumps the github-actions group with 1 update: [matlab-actions/run-command](https://github.com/matlab-actions/run-command).\n\n\nUpdates `matlab-actions/run-command` from 2 to 3\n- [Release notes](https://github.com/matlab-actions/run-command/releases)\n- [Commits](https://github.com/matlab-actions/run-command/compare/v2...v3)\n\n---\nupdated-dependencies:\n- dependency-name: matlab-actions/run-command\n  dependency-version: '3'\n  dependency-type: direct:production\n  update-type: version-update:semver-major\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-02T13:08:23Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/001f4387878d50a28f188099fb19eef358ca4dcf"
        },
        "date": 1788782270082,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000452418,
            "unit": "s/batch",
            "extra": "MdAPE=0.00282689585260527; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000848619125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00267481394756057; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000517020444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00262173168313449; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000748772625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00235303222219068; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00153994275,
            "unit": "s/batch",
            "extra": "MdAPE=0.000719284700274358; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.0016887227,
            "unit": "s/batch",
            "extra": "MdAPE=0.00217820330020014; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.0050674444,
            "unit": "s/batch",
            "extra": "MdAPE=0.0072160058632176; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000882425222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.000363162285235382; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000239141375,
            "unit": "s/batch",
            "extra": "MdAPE=0.000470131239305779; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000381073125,
            "unit": "s/batch",
            "extra": "MdAPE=0.0017415391591651; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.0003601315,
            "unit": "s/batch",
            "extra": "MdAPE=0.000959458434075925; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "DiamonDinoia@users.noreply.github.com"
          },
          "id": "0ef0779fac066068803bff5551df64e06dec474d",
          "message": "Build(deps): Bump the github-actions group with 2 updates\n\nBumps the github-actions group with 2 updates: [aminya/setup-cpp](https://github.com/aminya/setup-cpp) and [pypa/cibuildwheel](https://github.com/pypa/cibuildwheel).\n\n\nUpdates `aminya/setup-cpp` from 1.8.1 to 1.10.0\n- [Release notes](https://github.com/aminya/setup-cpp/releases)\n- [Commits](https://github.com/aminya/setup-cpp/compare/v1.8.1...v1.10.0)\n\nUpdates `pypa/cibuildwheel` from 4.2.0 to 4.2.1\n- [Release notes](https://github.com/pypa/cibuildwheel/releases)\n- [Changelog](https://github.com/pypa/cibuildwheel/blob/main/docs/changelog.md)\n- [Commits](https://github.com/pypa/cibuildwheel/compare/v4.2.0...v4.2.1)\n\n---\nupdated-dependencies:\n- dependency-name: aminya/setup-cpp\n  dependency-version: 1.10.0\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n- dependency-name: pypa/cibuildwheel\n  dependency-version: 4.2.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-09T13:08:48Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/0ef0779fac066068803bff5551df64e06dec474d"
        },
        "date": 1789387989894,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000512502222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00172867758358346; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000779100333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00629098428588589; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000404832333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0110959626721929; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000738511625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00149149668525307; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.0016872716,
            "unit": "s/batch",
            "extra": "MdAPE=0.00404743910929671; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00258811444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.0376785528843017; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.0068387453,
            "unit": "s/batch",
            "extra": "MdAPE=0.00605796630106217; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000851849555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00569840638076696; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.00025107025,
            "unit": "s/batch",
            "extra": "MdAPE=0.00238448854766802; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000427144375,
            "unit": "s/batch",
            "extra": "MdAPE=0.0036876578746402; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000368540666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.0048287408189718; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "DiamonDinoia@users.noreply.github.com"
          },
          "id": "3e059426a427fb6da2d1650b9a22f8968b88fc11",
          "message": "Build(deps): Bump aminya/setup-cpp in the github-actions group\n\nBumps the github-actions group with 1 update: [aminya/setup-cpp](https://github.com/aminya/setup-cpp).\n\n\nUpdates `aminya/setup-cpp` from 1.10.0 to 1.10.1\n- [Release notes](https://github.com/aminya/setup-cpp/releases)\n- [Commits](https://github.com/aminya/setup-cpp/compare/v1.10.0...v1.10.1)\n\n---\nupdated-dependencies:\n- dependency-name: aminya/setup-cpp\n  dependency-version: 1.10.1\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>",
          "timestamp": "2026-09-16T13:11:07Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/3e059426a427fb6da2d1650b9a22f8968b88fc11"
        },
        "date": 1789993297468,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000660823,
            "unit": "s/batch",
            "extra": "MdAPE=0.00362011308937896; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.00101833777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.0255244624522272; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000518205222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00352551270163411; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000960123444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00323888978141289; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.002086647125,
            "unit": "s/batch",
            "extra": "MdAPE=0.000975135598248444; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.003375269625,
            "unit": "s/batch",
            "extra": "MdAPE=0.0154100907889622; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00784540122222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00396802672174377; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0010545685,
            "unit": "s/batch",
            "extra": "MdAPE=0.00251163526642865; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000322865625,
            "unit": "s/batch",
            "extra": "MdAPE=0.000650853251511608; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.0005487663,
            "unit": "s/batch",
            "extra": "MdAPE=0.00884155568398684; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000473840333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00760869777094228; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "11a2bdaab8db153b742385b7e3a992270c1304c7",
          "message": "chore: drop the Hankel example and Bessel microbench, treeweave-functions owns them\n\nhank105 and imwofx live in treeweave-functions. The core repo keeps the fitter,\nso the H0(1) example, the 1d_bessel_j0 sweep and the comments that named the\ndownstream evaluators go. docs/guides/guru.rst keeps the link to the consumer.\n\nAssisted-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-22T21:09:47Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/11a2bdaab8db153b742385b7e3a992270c1304c7"
        },
        "date": 1790601485947,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0004852525,
            "unit": "s/batch",
            "extra": "MdAPE=0.00335022710094212; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000759910444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.01748663286748; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000362437111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00889653188666236; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000508690375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00306148997423452; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00124696888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00129615380191586; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.0019038698,
            "unit": "s/batch",
            "extra": "MdAPE=0.0127098697500795; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00597879255555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00798616648292151; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0006587113,
            "unit": "s/batch",
            "extra": "MdAPE=0.00547654155002658; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000191015875,
            "unit": "s/batch",
            "extra": "MdAPE=0.000988468521003946; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000302908333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00628816822978964; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000263774375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00236888706484116; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "3576a360bbf2a9968443acaa35b191ceae5cdddd",
          "message": "fix: address review findings on tolerance docs, zero-reference helpers and empty-batch sentinels",
          "timestamp": "2026-10-02T15:16:13Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/3576a360bbf2a9968443acaa35b191ceae5cdddd"
        },
        "date": 1791208878390,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000644865111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00875024029094233; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.00114522833333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0105934190366492; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.0006115595,
            "unit": "s/batch",
            "extra": "MdAPE=0.00216493267897142; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000998124,
            "unit": "s/batch",
            "extra": "MdAPE=0.00241332662462678; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00238692888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00412797093172548; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00484058455555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00548011076006549; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.009115241125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00632990495509325; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0013963445,
            "unit": "s/batch",
            "extra": "MdAPE=0.00511937346700433; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.0002987485,
            "unit": "s/batch",
            "extra": "MdAPE=0.00316735777962968; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000592123333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00452019573691634; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000533202,
            "unit": "s/batch",
            "extra": "MdAPE=0.0157662467908168; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "cbc3ce18a389e5f1aab8f4c00d5bef5ba53fa157",
          "message": "docs: note pinned-version C-ABI tarball URL form\n\nAssisted-by: Hermes Agent <noreply@nousresearch.com>",
          "timestamp": "2026-10-08T20:16:06Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/cbc3ce18a389e5f1aab8f4c00d5bef5ba53fa157"
        },
        "date": 1791816620189,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000636839777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00317568445066291; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.00116142266666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00945418983242959; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000605485,
            "unit": "s/batch",
            "extra": "MdAPE=0.00243537401450953; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001001482,
            "unit": "s/batch",
            "extra": "MdAPE=0.00543764304715821; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00236616822222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00290357005273671; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00469253625,
            "unit": "s/batch",
            "extra": "MdAPE=0.030510242654647; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00913718566666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.0115046486032518; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00138367322222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00215813446085051; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000297028375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00201944980218746; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.0005832306,
            "unit": "s/batch",
            "extra": "MdAPE=0.0106412682759677; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000515906666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00464092194427575; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6388fe281f32804c46bb758cfac794cb28ff2eaf",
          "message": "Build(deps): Bump pypa/cibuildwheel (#59)\n\nBumps the github-actions group with 1 update: [pypa/cibuildwheel](https://github.com/pypa/cibuildwheel).\n\n\nUpdates `pypa/cibuildwheel` from 4.2.1 to 4.3.1\n- [Release notes](https://github.com/pypa/cibuildwheel/releases)\n- [Changelog](https://github.com/pypa/cibuildwheel/blob/main/docs/changelog.md)\n- [Commits](https://github.com/pypa/cibuildwheel/compare/v4.2.1...v4.3.1)\n\n---\nupdated-dependencies:\n- dependency-name: pypa/cibuildwheel\n  dependency-version: 4.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T20:49:58Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/6388fe281f32804c46bb758cfac794cb28ff2eaf"
        },
        "date": 1792413320579,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000648860777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00482509005532782; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.00115841922222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00458694838881181; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000609191111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00497656523516329; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.0010044681,
            "unit": "s/batch",
            "extra": "MdAPE=0.00227245514160295; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00236032966666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00079593151300123; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00445861,
            "unit": "s/batch",
            "extra": "MdAPE=0.013027108371715; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00925621925,
            "unit": "s/batch",
            "extra": "MdAPE=0.00176210005171013; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001395909875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00172342751356031; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.0002970622,
            "unit": "s/batch",
            "extra": "MdAPE=0.00190997343463697; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000585070875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00518315310950526; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000518400125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00656048875645275; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "6388fe281f32804c46bb758cfac794cb28ff2eaf",
          "message": "Build(deps): Bump pypa/cibuildwheel (#59)\n\nBumps the github-actions group with 1 update: [pypa/cibuildwheel](https://github.com/pypa/cibuildwheel).\n\n\nUpdates `pypa/cibuildwheel` from 4.2.1 to 4.3.1\n- [Release notes](https://github.com/pypa/cibuildwheel/releases)\n- [Changelog](https://github.com/pypa/cibuildwheel/blob/main/docs/changelog.md)\n- [Commits](https://github.com/pypa/cibuildwheel/compare/v4.2.1...v4.3.1)\n\n---\nupdated-dependencies:\n- dependency-name: pypa/cibuildwheel\n  dependency-version: 4.3.1\n  dependency-type: direct:production\n  update-type: version-update:semver-minor\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-14T20:49:58Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/6388fe281f32804c46bb758cfac794cb28ff2eaf"
        },
        "date": 1793017877563,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006421094,
            "unit": "s/batch",
            "extra": "MdAPE=0.00364894074272925; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.001132550875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00602970587041446; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000610192888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00367094242913729; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000992648125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00125558551682619; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00236481188888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00167513901921923; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00414413366666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.0187610384507196; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00877991675,
            "unit": "s/batch",
            "extra": "MdAPE=0.00381434489167057; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001383884125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00106849145734671; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000296788333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0033992261321368; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000568763555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00227403828578933; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000514306111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00212920427319562; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "0549e1dce04ae20d46005fcc8cf0d2aee47179aa",
          "message": "Build(deps): Bump the github-actions group with 2 updates (#61)\n\nBumps the github-actions group with 2 updates: [pypa/gh-action-pypi-publish](https://github.com/pypa/gh-action-pypi-publish) and [pypa/cibuildwheel](https://github.com/pypa/cibuildwheel).\n\n\nUpdates `pypa/gh-action-pypi-publish` from 1.14.2 to 1.14.3\n- [Release notes](https://github.com/pypa/gh-action-pypi-publish/releases)\n- [Commits](https://github.com/pypa/gh-action-pypi-publish/compare/v1.14.2...v1.14.3)\n\nUpdates `pypa/cibuildwheel` from 4.3.1 to 4.3.4\n- [Release notes](https://github.com/pypa/cibuildwheel/releases)\n- [Changelog](https://github.com/pypa/cibuildwheel/blob/main/docs/changelog.md)\n- [Commits](https://github.com/pypa/cibuildwheel/compare/v4.3.1...v4.3.4)\n\n---\nupdated-dependencies:\n- dependency-name: pypa/gh-action-pypi-publish\n  dependency-version: 1.14.3\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n- dependency-name: pypa/cibuildwheel\n  dependency-version: 4.3.4\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-28T20:09:24Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/0549e1dce04ae20d46005fcc8cf0d2aee47179aa"
        },
        "date": 1793632024856,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000700387777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00518453789024294; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.001208782,
            "unit": "s/batch",
            "extra": "MdAPE=0.00475636788116026; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000597826222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00193835152039252; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001001148125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00162959107024489; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00237556333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00569030576161221; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00464727833333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0224444691017834; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.009656125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00445727346224129; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00137978755555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.0025502339869803; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000300748777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.0046711788668411; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.00057968825,
            "unit": "s/batch",
            "extra": "MdAPE=0.00708295394596011; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000513361875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00257546666601563; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "dependabot[bot]",
            "username": "dependabot[bot]",
            "email": "49699333+dependabot[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "GitHub",
            "username": "web-flow",
            "email": "noreply@github.com"
          },
          "id": "152830b5ebb8a7d9ccb6578a384343ec427f5e6f",
          "message": "Build(deps): Bump pypa/cibuildwheel (#62)\n\nBumps the github-actions group with 1 update: [pypa/cibuildwheel](https://github.com/pypa/cibuildwheel).\n\n\nUpdates `pypa/cibuildwheel` from 4.3.4 to 4.3.5\n- [Release notes](https://github.com/pypa/cibuildwheel/releases)\n- [Changelog](https://github.com/pypa/cibuildwheel/blob/main/docs/changelog.md)\n- [Commits](https://github.com/pypa/cibuildwheel/compare/v4.3.4...v4.3.5)\n\n---\nupdated-dependencies:\n- dependency-name: pypa/cibuildwheel\n  dependency-version: 4.3.5\n  dependency-type: direct:production\n  update-type: version-update:semver-patch\n  dependency-group: github-actions\n...\n\nSigned-off-by: dependabot[bot] <support@github.com>\nCo-authored-by: dependabot[bot] <49699333+dependabot[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-04T15:20:34Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/152830b5ebb8a7d9ccb6578a384343ec427f5e6f"
        },
        "date": 1794238703416,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006836901,
            "unit": "s/batch",
            "extra": "MdAPE=0.00287095587109555; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.001186419625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00574132494639179; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.0006124445,
            "unit": "s/batch",
            "extra": "MdAPE=0.00530438450919461; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000998077222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00160728568005254; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00235747711111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.0011927604625838; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00457123644444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00488756988188182; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00937763255555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00350868452717832; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0013825828,
            "unit": "s/batch",
            "extra": "MdAPE=0.00355081469201146; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000301039333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00514452490403411; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.0005753242,
            "unit": "s/batch",
            "extra": "MdAPE=0.00486596310377525; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000510143,
            "unit": "s/batch",
            "extra": "MdAPE=0.00130875151517272; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "01c406c78380807b2ccf313308680f6a190b898a",
          "message": "docs: update the README benchmark summary [skip ci]",
          "timestamp": "2026-11-12T19:35:12Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/01c406c78380807b2ccf313308680f6a190b898a"
        },
        "date": 1794513143699,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000565132,
            "unit": "s/batch",
            "extra": "MdAPE=0.00270934431028819; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000955438444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00494329087745575; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.0007201505,
            "unit": "s/batch",
            "extra": "MdAPE=0.00399663607492097; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.0007199304,
            "unit": "s/batch",
            "extra": "MdAPE=0.00965774903091539; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.001963266375,
            "unit": "s/batch",
            "extra": "MdAPE=0.0122171602954677; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.004014084875,
            "unit": "s/batch",
            "extra": "MdAPE=0.0117268610731986; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.011360891,
            "unit": "s/batch",
            "extra": "MdAPE=0.00592286932046929; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001041592125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00830592965038154; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000309252375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00210748796184084; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000543008125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00213529854449574; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000456883875,
            "unit": "s/batch",
            "extra": "MdAPE=0.000609661951071561; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "07f65d8f1c4b2e3e2871ebd834bee020031625d3",
          "message": "docs: update the README benchmark summary [skip ci]",
          "timestamp": "2026-11-16T14:16:55Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/07f65d8f1c4b2e3e2871ebd834bee020031625d3"
        },
        "date": 1794842024007,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000433923222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00599582744402228; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000757891,
            "unit": "s/batch",
            "extra": "MdAPE=0.00367526435516671; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000464938222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00628557424139944; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000581887444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00796348949704059; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00160656188888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00775639698712777; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.001674793,
            "unit": "s/batch",
            "extra": "MdAPE=0.0020784491752839; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.008911069,
            "unit": "s/batch",
            "extra": "MdAPE=0.0220703108173835; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.0008594163,
            "unit": "s/batch",
            "extra": "MdAPE=0.00321775609609309; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000190459888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.0089247876367882; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000295278,
            "unit": "s/batch",
            "extra": "MdAPE=0.0108590717068462; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000277138555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00765929402487762; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "8a065b4aaa7b5a1b4552c4cb8face97c33504abe",
          "message": "feat: add checked_options, guru leaf access and a fit-file tree check\n\nThis squash adds `checked_options` with the tol-floor throw and the double-MiB `clamp`. It adds guru `batch leaf ids` and `batch leaf evaluation`. It adds the `leaf_data` view and `eval_sorted_keyed`, the sorted-batch tile loop. The fit-file loader rejects a bad tree structure.\n\n- e4e84b4 `style: shorten the six comments past the 100-column hook limit`\n- d930f73 `feat: checked_options owns the tol-floor throw and the double-MiB clamp`\n- 59d7664 `feat: guru batch leaf ids and batch leaf evaluation`\n- b003b24 `feat: guru leaf_data view names the polyfit leaf row layout`\n- 847ee07 `feat: guru eval_sorted_keyed, the sorted-batch tile loop`\n- ca165a3 `test: fix checked_options expectations for the v0.0.7 default`\n- 92750cc `fix: reject a bad tree structure in the fit-file loader`",
          "timestamp": "2026-11-21T03:09:49Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/8a065b4aaa7b5a1b4552c4cb8face97c33504abe"
        },
        "date": 1795455699644,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000426784125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00145487119333518; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.0007586491,
            "unit": "s/batch",
            "extra": "MdAPE=0.00226217337100362; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000467134888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00397067702944036; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000577915888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00309719029230129; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00159699975,
            "unit": "s/batch",
            "extra": "MdAPE=0.0120080480457814; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00165163033333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00185054932138216; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00561836133333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0377615413573189; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000842215888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00702752400958334; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000189712222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00321700029796956; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.0002944821,
            "unit": "s/batch",
            "extra": "MdAPE=0.00269023330563975; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.0002737325,
            "unit": "s/batch",
            "extra": "MdAPE=0.000970352470155969; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "committer": {
            "name": "github-actions[bot]",
            "username": "github-actions[bot]",
            "email": "github-actions[bot]@users.noreply.github.com"
          },
          "id": "911f84d76b478ef866b67e30dc4521f4794c844c",
          "message": "docs: update the README benchmark summary [skip ci]",
          "timestamp": "2026-11-30T17:46:00Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/911f84d76b478ef866b67e30dc4521f4794c844c"
        },
        "date": 1796064255624,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.00067665625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00294581655656072; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.001189132,
            "unit": "s/batch",
            "extra": "MdAPE=0.0054710493686445; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.00061495375,
            "unit": "s/batch",
            "extra": "MdAPE=0.00545068833589491; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000999786111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00225396103937839; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00235162333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00188673057595465; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00447124025,
            "unit": "s/batch",
            "extra": "MdAPE=0.0350340482672541; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00994079525,
            "unit": "s/batch",
            "extra": "MdAPE=0.00752982053323744; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00137156755555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00357214323993311; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000274044,
            "unit": "s/batch",
            "extra": "MdAPE=0.00394675784589074; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000522783222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00557256114927517; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000467555125,
            "unit": "s/batch",
            "extra": "MdAPE=0.00514399274231876; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "46dc4f530c0d7f13881a38da6d806edc73f29b4e",
          "message": "Build(deps): Bump aminya/setup-cpp from 1.10.1 to 1.11.0 in the github-actions group\n\nBumps the github-actions group with 1 update: [aminya/setup-cpp](https://github.com/aminya/setup-cpp).\n\nUpdates `aminya/setup-cpp` from 1.10.1 to 1.11.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a href=\"https://github.com/aminya/setup-cpp/releases\">aminya/setup-cpp's releases</a>.</em></p>\n<blockquote>\n<h2>v1.11.0</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>feat: default to LLVM 23 / Mingw 16 by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/503\">aminya/setup-cpp#503</a></li>\n<li>feat: allow apt to upgrade packages if available by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/490\">aminya/setup-cpp#490</a></li>\n<li>test: only test install the min and max versions for LLVM by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/491\">aminya/setup-cpp#491</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a href=\"https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0\">https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/3006fc52cbd7f8c3cfe211a20e77b9c096d0a010\"><code>3006fc5</code></a> chore(release): v1.11.0 [skip test]</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/48ebef598a9f3404bc9bf6025ceed0702077e287\"><code>48ebef5</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/503\">#503</a> from aminya/llvm-default</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/da06da49028c4f7f6619f2fe0211d63e6e61624f\"><code>da06da4</code></a> fix: update actions http client patch</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/13074cc7d2709557d3a6e6de884259dcac8c8d0d\"><code>13074cc</code></a> fix: re-generate bun lock</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/50b4ceeeb3ad0fcca2142e99004f5ac0869189df\"><code>50b4cee</code></a> ci: retire macos 14 in CI</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/92b9ef78d848748b7021131b188016f066f74658\"><code>92b9ef7</code></a> feat: default to LLVM 23 / Mingw 16</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/ada3fd4cf0b173988ffdd584e1482023800541f3\"><code>ada3fd4</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/498\">#498</a> from aminya/renovate/dependencies</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/3c419a2d1dd4b63aebdc7c27524edada44bd7020\"><code>3c419a2</code></a> fix(deps): update dependencies</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/1c5a79f84e02c050e4c8fb6206e743c42c284e51\"><code>1c5a79f</code></a> chore(deps): update dependency turbo to v2.11.4 (<a href=\"https://redirect.github.com/aminya/setup-cpp/issues/496\">#496</a>)</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/c866b35968eec58ad3e617a06222a1060237e4c1\"><code>c866b35</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/497\">#497</a> from aminya/renovate/node-22.x</li>\n<li>Additional commits viewable in <a href=\"https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0\">compare view</a></li>\n</ul>\n</details>\n<br />\n\n[![Dependabot compatibility score](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=aminya/setup-cpp&package-manager=github_actions&previous-version=1.10.1&new-version=1.11.0)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\n\nDependabot will resolve any conflicts with this PR as long as you don't alter it yourself. You can also trigger a rebase manually by commenting `@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits that have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all of the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this group update PR and stop Dependabot creating any more for the specific dependency's major version (unless you unignore this specific dependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this group update PR and stop Dependabot creating any more for the specific dependency's minor version (unless you unignore this specific dependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR and stop Dependabot creating any more for the specific dependency (unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore conditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will remove the ignore condition of the specified dependency and ignore conditions\n\n</details>",
          "timestamp": "2026-12-02T19:24:55Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/46dc4f530c0d7f13881a38da6d806edc73f29b4e"
        },
        "date": 1796669311287,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006711886,
            "unit": "s/batch",
            "extra": "MdAPE=0.00161287017044664; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.0011738425,
            "unit": "s/batch",
            "extra": "MdAPE=0.00472104945078507; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.00060753175,
            "unit": "s/batch",
            "extra": "MdAPE=0.0049577807457174; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.001006558875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00413233343113395; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00235849833333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00117771613275583; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.004410863875,
            "unit": "s/batch",
            "extra": "MdAPE=0.013390446191307; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.010047632625,
            "unit": "s/batch",
            "extra": "MdAPE=0.00600569663254062; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.001382328375,
            "unit": "s/batch",
            "extra": "MdAPE=0.0022591696348459; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.0002748383,
            "unit": "s/batch",
            "extra": "MdAPE=0.00598381792326978; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000548939333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.0275065684704684; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000469862222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00453798889119607; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "46dc4f530c0d7f13881a38da6d806edc73f29b4e",
          "message": "Build(deps): Bump aminya/setup-cpp from 1.10.1 to 1.11.0 in the github-actions group\n\nBumps the github-actions group with 1 update: [aminya/setup-cpp](https://github.com/aminya/setup-cpp).\n\nUpdates `aminya/setup-cpp` from 1.10.1 to 1.11.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a href=\"https://github.com/aminya/setup-cpp/releases\">aminya/setup-cpp's releases</a>.</em></p>\n<blockquote>\n<h2>v1.11.0</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>feat: default to LLVM 23 / Mingw 16 by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/503\">aminya/setup-cpp#503</a></li>\n<li>feat: allow apt to upgrade packages if available by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/490\">aminya/setup-cpp#490</a></li>\n<li>test: only test install the min and max versions for LLVM by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/491\">aminya/setup-cpp#491</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a href=\"https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0\">https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/3006fc52cbd7f8c3cfe211a20e77b9c096d0a010\"><code>3006fc5</code></a> chore(release): v1.11.0 [skip test]</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/48ebef598a9f3404bc9bf6025ceed0702077e287\"><code>48ebef5</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/503\">#503</a> from aminya/llvm-default</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/da06da49028c4f7f6619f2fe0211d63e6e61624f\"><code>da06da4</code></a> fix: update actions http client patch</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/13074cc7d2709557d3a6e6de884259dcac8c8d0d\"><code>13074cc</code></a> fix: re-generate bun lock</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/50b4ceeeb3ad0fcca2142e99004f5ac0869189df\"><code>50b4cee</code></a> ci: retire macos 14 in CI</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/92b9ef78d848748b7021131b188016f066f74658\"><code>92b9ef7</code></a> feat: default to LLVM 23 / Mingw 16</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/ada3fd4cf0b173988ffdd584e1482023800541f3\"><code>ada3fd4</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/498\">#498</a> from aminya/renovate/dependencies</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/3c419a2d1dd4b63aebdc7c27524edada44bd7020\"><code>3c419a2</code></a> fix(deps): update dependencies</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/1c5a79f84e02c050e4c8fb6206e743c42c284e51\"><code>1c5a79f</code></a> chore(deps): update dependency turbo to v2.11.4 (<a href=\"https://redirect.github.com/aminya/setup-cpp/issues/496\">#496</a>)</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/c866b35968eec58ad3e617a06222a1060237e4c1\"><code>c866b35</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/497\">#497</a> from aminya/renovate/node-22.x</li>\n<li>Additional commits viewable in <a href=\"https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0\">compare view</a></li>\n</ul>\n</details>\n<br />\n\n[![Dependabot compatibility score](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=aminya/setup-cpp&package-manager=github_actions&previous-version=1.10.1&new-version=1.11.0)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\n\nDependabot will resolve any conflicts with this PR as long as you don't alter it yourself. You can also trigger a rebase manually by commenting `@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits that have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all of the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this group update PR and stop Dependabot creating any more for the specific dependency's major version (unless you unignore this specific dependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this group update PR and stop Dependabot creating any more for the specific dependency's minor version (unless you unignore this specific dependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR and stop Dependabot creating any more for the specific dependency (unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore conditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will remove the ignore condition of the specified dependency and ignore conditions\n\n</details>",
          "timestamp": "2026-12-02T19:24:55Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/46dc4f530c0d7f13881a38da6d806edc73f29b4e"
        },
        "date": 1797296364841,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000429755,
            "unit": "s/batch",
            "extra": "MdAPE=0.00610667779845072; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000756429777777778,
            "unit": "s/batch",
            "extra": "MdAPE=0.00277183484382643; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.0004568157,
            "unit": "s/batch",
            "extra": "MdAPE=0.00217840035123517; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000568563666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00145386833926839; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00157317625,
            "unit": "s/batch",
            "extra": "MdAPE=0.0084330648598551; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.0016304418,
            "unit": "s/batch",
            "extra": "MdAPE=0.00122005213530623; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.005885348625,
            "unit": "s/batch",
            "extra": "MdAPE=0.0237489601398861; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000842788,
            "unit": "s/batch",
            "extra": "MdAPE=0.00742818193361188; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000190242111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.00165050094106616; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000296700333333333,
            "unit": "s/batch",
            "extra": "MdAPE=0.00486679515285353; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000274616,
            "unit": "s/batch",
            "extra": "MdAPE=0.00267067851032155; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "46dc4f530c0d7f13881a38da6d806edc73f29b4e",
          "message": "Build(deps): Bump aminya/setup-cpp from 1.10.1 to 1.11.0 in the github-actions group\n\nBumps the github-actions group with 1 update: [aminya/setup-cpp](https://github.com/aminya/setup-cpp).\n\nUpdates `aminya/setup-cpp` from 1.10.1 to 1.11.0\n<details>\n<summary>Release notes</summary>\n<p><em>Sourced from <a href=\"https://github.com/aminya/setup-cpp/releases\">aminya/setup-cpp's releases</a>.</em></p>\n<blockquote>\n<h2>v1.11.0</h2>\n<h2>What's Changed</h2>\n<ul>\n<li>feat: default to LLVM 23 / Mingw 16 by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/503\">aminya/setup-cpp#503</a></li>\n<li>feat: allow apt to upgrade packages if available by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/490\">aminya/setup-cpp#490</a></li>\n<li>test: only test install the min and max versions for LLVM by <a href=\"https://github.com/aminya\"><code>@​aminya</code></a> in <a href=\"https://redirect.github.com/aminya/setup-cpp/pull/491\">aminya/setup-cpp#491</a></li>\n</ul>\n<p><strong>Full Changelog</strong>: <a href=\"https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0\">https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0</a></p>\n</blockquote>\n</details>\n<details>\n<summary>Commits</summary>\n<ul>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/3006fc52cbd7f8c3cfe211a20e77b9c096d0a010\"><code>3006fc5</code></a> chore(release): v1.11.0 [skip test]</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/48ebef598a9f3404bc9bf6025ceed0702077e287\"><code>48ebef5</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/503\">#503</a> from aminya/llvm-default</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/da06da49028c4f7f6619f2fe0211d63e6e61624f\"><code>da06da4</code></a> fix: update actions http client patch</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/13074cc7d2709557d3a6e6de884259dcac8c8d0d\"><code>13074cc</code></a> fix: re-generate bun lock</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/50b4ceeeb3ad0fcca2142e99004f5ac0869189df\"><code>50b4cee</code></a> ci: retire macos 14 in CI</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/92b9ef78d848748b7021131b188016f066f74658\"><code>92b9ef7</code></a> feat: default to LLVM 23 / Mingw 16</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/ada3fd4cf0b173988ffdd584e1482023800541f3\"><code>ada3fd4</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/498\">#498</a> from aminya/renovate/dependencies</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/3c419a2d1dd4b63aebdc7c27524edada44bd7020\"><code>3c419a2</code></a> fix(deps): update dependencies</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/1c5a79f84e02c050e4c8fb6206e743c42c284e51\"><code>1c5a79f</code></a> chore(deps): update dependency turbo to v2.11.4 (<a href=\"https://redirect.github.com/aminya/setup-cpp/issues/496\">#496</a>)</li>\n<li><a href=\"https://github.com/aminya/setup-cpp/commit/c866b35968eec58ad3e617a06222a1060237e4c1\"><code>c866b35</code></a> Merge pull request <a href=\"https://redirect.github.com/aminya/setup-cpp/issues/497\">#497</a> from aminya/renovate/node-22.x</li>\n<li>Additional commits viewable in <a href=\"https://github.com/aminya/setup-cpp/compare/v1.10.1...v1.11.0\">compare view</a></li>\n</ul>\n</details>\n<br />\n\n[![Dependabot compatibility score](https://dependabot-badges.githubapp.com/badges/compatibility_score?dependency-name=aminya/setup-cpp&package-manager=github_actions&previous-version=1.10.1&new-version=1.11.0)](https://docs.github.com/en/github/managing-security-vulnerabilities/about-dependabot-security-updates#about-compatibility-scores)\n\nDependabot will resolve any conflicts with this PR as long as you don't alter it yourself. You can also trigger a rebase manually by commenting `@dependabot rebase`.\n\n[//]: # (dependabot-automerge-start)\n[//]: # (dependabot-automerge-end)\n\n---\n\n<details>\n<summary>Dependabot commands and options</summary>\n<br />\n\nYou can trigger Dependabot actions by commenting on this PR:\n- `@dependabot rebase` will rebase this PR\n- `@dependabot recreate` will recreate this PR, overwriting any edits that have been made to it\n- `@dependabot show <dependency name> ignore conditions` will show all of the ignore conditions of the specified dependency\n- `@dependabot ignore <dependency name> major version` will close this group update PR and stop Dependabot creating any more for the specific dependency's major version (unless you unignore this specific dependency's major version or upgrade to it yourself)\n- `@dependabot ignore <dependency name> minor version` will close this group update PR and stop Dependabot creating any more for the specific dependency's minor version (unless you unignore this specific dependency's minor version or upgrade to it yourself)\n- `@dependabot ignore <dependency name>` will close this group update PR and stop Dependabot creating any more for the specific dependency (unless you unignore this specific dependency or upgrade to it yourself)\n- `@dependabot unignore <dependency name>` will remove all of the ignore conditions of the specified dependency\n- `@dependabot unignore <dependency name> <ignore condition>` will remove the ignore condition of the specified dependency and ignore conditions\n\n</details>",
          "timestamp": "2026-12-02T19:24:55Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/46dc4f530c0d7f13881a38da6d806edc73f29b4e"
        },
        "date": 1797863818805,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.000538657222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00208417386435669; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000873798111111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.0103741776005424; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000398942875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00991293000225296; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000560616888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00171593332339353; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.001671458875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00888850225111705; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.003516492625,
            "unit": "s/batch",
            "extra": "MdAPE=0.012299350307354; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.007824466875,
            "unit": "s/batch",
            "extra": "MdAPE=0.00469451440042483; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.000846758888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00306097709610992; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.0002152805,
            "unit": "s/batch",
            "extra": "MdAPE=0.00119468492794781; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000370379,
            "unit": "s/batch",
            "extra": "MdAPE=0.00332281486743787; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000325140888888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00695930178596917; batch=65536 pts/call"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "committer": {
            "name": "Marco Barbone",
            "username": "DiamonDinoia",
            "email": "mbarbone@flatironinstitute.org"
          },
          "id": "c340b18ff6d514eddf5d11c3d91e8c341874bb7d",
          "message": "ci: gate each ISA rung of the Linux multiarch jobs\n\nThe forced runs were diagnostic only (continue-on-error), so a wrong or\nfaulting rung stayed green. The Windows job already gates each rung.\n\nAssisted-by: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-12-26T19:17:32Z",
          "url": "https://github.com/DiamonDinoia/treeweave/commit/c340b18ff6d514eddf5d11c3d91e8c341874bb7d"
        },
        "date": 1798473292944,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "eval/1d/runge/f64",
            "value": 0.0006895805,
            "unit": "s/batch",
            "extra": "MdAPE=0.00799815818794261; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f64",
            "value": 0.000642385,
            "unit": "s/batch",
            "extra": "MdAPE=0.013537997430333; batch=65536 pts/call"
          },
          {
            "name": "eval/1d/runge-deep/f32",
            "value": 0.000610720222222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.0075759547759788; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump/f64",
            "value": 0.000953305555555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00108126928202298; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth/f64",
            "value": 0.00213818188888889,
            "unit": "s/batch",
            "extra": "MdAPE=0.00608393211199858; batch=65536 pts/call"
          },
          {
            "name": "eval/2d/bump-deep/f64",
            "value": 0.00362693211111111,
            "unit": "s/batch",
            "extra": "MdAPE=0.0464582527649104; batch=65536 pts/call"
          },
          {
            "name": "eval/3d/smooth-deep/f64",
            "value": 0.00873915655555556,
            "unit": "s/batch",
            "extra": "MdAPE=0.00437174382410056; batch=65536 pts/call"
          },
          {
            "name": "eval/2d->3d/vector/f64",
            "value": 0.00130426922222222,
            "unit": "s/batch",
            "extra": "MdAPE=0.00060959930249668; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge/f64",
            "value": 0.000260157666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00273191266166278; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f64",
            "value": 0.000477746666666667,
            "unit": "s/batch",
            "extra": "MdAPE=0.00780264047833479; batch=65536 pts/call"
          },
          {
            "name": "eval-scalar/1d/runge-deep/f32",
            "value": 0.000419075444444444,
            "unit": "s/batch",
            "extra": "MdAPE=0.00451992538434414; batch=65536 pts/call"
          }
        ]
      }
    ]
  }
}