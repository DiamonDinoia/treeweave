# benchmarks/CMakeLists.txt: performance benchmarks (nanobench drivers, hand-
# rolled timing harness, CodSpeed, and the C Landau reference).
# Gated by TREEWEAVE_BUILD_BENCHMARKS / TREEWEAVE_BUILD_CODSPEED; never built
# in a normal test or example build.

set(CMAKE_RUNTIME_OUTPUT_DIRECTORY "${PROJECT_BINARY_DIR}")

if(TREEWEAVE_BUILD_BENCHMARKS)
    # Extra libs (e.g. nanobench) are passed as ARGN so one function covers both
    # nanobench-linked benchmarks and plain-exe timing harnesses.
    function(_tw_add_bench name source)
        add_executable(${name} "${CMAKE_CURRENT_SOURCE_DIR}/${source}")
        target_link_libraries(${name} PRIVATE treeweave::treeweave ${ARGN})
        treeweave_enable_warnings(${name})
    endfunction()

    _tw_add_bench(treeweave_timing_cpp treeweave_timing.cpp)
    _tw_add_bench(treeweave_microbench treeweave_microbench.cpp nanobench)
    _tw_add_bench(treeweave_bench_pack_scatter treeweave_bench_pack_scatter.cpp nanobench)
    _tw_add_bench(treeweave_bench_sorted treeweave_bench_sorted.cpp nanobench)
    _tw_add_bench(treeweave_bench_binsort treeweave_bench_binsort.cpp nanobench)
    _tw_add_bench(treeweave_ci_bench treeweave_ci_bench.cpp nanobench)
    # perf_driver is a hand-rolled timing harness; it does not use nanobench.
    _tw_add_bench(treeweave_perf_driver treeweave_perf_driver.cpp)

    add_executable(landau_bench "${CMAKE_CURRENT_SOURCE_DIR}/landau_bench.cpp")
    target_link_libraries(landau_bench PRIVATE treeweave::treeweave)
    treeweave_enable_warnings(landau_bench)
    if(TREEWEAVE_BENCH_BASELINES)
        find_package(Boost REQUIRED)
        find_path(_tw_fftw3_inc fftw3.h REQUIRED)
        find_library(_tw_fftw3_lib fftw3 REQUIRED)
        # landau_distribution arrived in Boost.Math 1.87. When the system Boost
        # lacks the header, fetch Boost.Math and link its own Boost::math target:
        # standalone Boost.Math, one release for every boost/math header in the
        # bench. The system Boost then contributes nothing to this target.
        include(CheckIncludeFileCXX)
        set(CMAKE_REQUIRED_INCLUDES ${Boost_INCLUDE_DIRS})
        check_include_file_cxx(
            "boost/math/distributions/landau.hpp" _tw_boost_landau_hpp
        )
        unset(CMAKE_REQUIRED_INCLUDES)
        option(
            TREEWEAVE_BENCH_FORCE_BOOST_MATH_FETCH
            "Fetch Boost.Math even when the system Boost has landau.hpp"
            OFF
        )
        if(TREEWEAVE_BENCH_FORCE_BOOST_MATH_FETCH OR NOT _tw_boost_landau_hpp)
            include(FetchContent)
            FetchContent_Declare(
                boost_math
                GIT_REPOSITORY https://github.com/boostorg/math.git
                GIT_TAG boost-1.87.0
                GIT_SHALLOW TRUE
                SYSTEM
            )
            # boostorg/math adds its test/ tree when BUILD_TESTING is on.
            set(BUILD_TESTING OFF)
            FetchContent_MakeAvailable(boost_math)
            target_link_libraries(landau_bench PRIVATE Boost::math)
        else()
            target_link_libraries(landau_bench PRIVATE Boost::headers)
        endif()
        target_compile_definitions(landau_bench PRIVATE TREEWEAVE_BENCH_BASELINES)
        target_include_directories(landau_bench SYSTEM PRIVATE ${_tw_fftw3_inc})
        target_link_libraries(landau_bench PRIVATE ${_tw_fftw3_lib})
    endif()

    if(TREEWEAVE_BUILD_C_API)
        enable_language(C)
        enable_testing()
        find_library(_tw_bench_libm m)
        add_executable(
            treeweave_c_landau_bench
            "${CMAKE_CURRENT_SOURCE_DIR}/landau_bench.c"
        )
        set_target_properties(
            treeweave_c_landau_bench
            PROPERTIES C_STANDARD 11 C_STANDARD_REQUIRED ON
        )
        target_include_directories(
            treeweave_c_landau_bench
            PRIVATE ${PROJECT_SOURCE_DIR}/include
        )
        target_link_libraries(treeweave_c_landau_bench PRIVATE treeweave_c)
        if(_tw_bench_libm)
            target_link_libraries(
                treeweave_c_landau_bench
                PRIVATE ${_tw_bench_libm}
            )
        endif()
        if(TREEWEAVE_BENCH_BASELINES)
            find_package(GSL REQUIRED)
            find_path(_tw_baobzi_inc baobzi.h REQUIRED)
            find_library(_tw_baobzi_lib baobzi REQUIRED)
            target_compile_definitions(
                treeweave_c_landau_bench
                PRIVATE TREEWEAVE_BENCH_BASELINES
            )
            target_include_directories(
                treeweave_c_landau_bench
                SYSTEM
                PRIVATE ${_tw_baobzi_inc}
            )
            target_link_libraries(
                treeweave_c_landau_bench
                PRIVATE GSL::gsl ${_tw_baobzi_lib}
            )
        endif()
        add_test(NAME bench_c_landau COMMAND treeweave_c_landau_bench)
        # The test runs the smoke size; the bare binary is the full benchmark
        # (grown baselines and all) the README names.
        set_tests_properties(
            bench_c_landau
            PROPERTIES ENVIRONMENT "TREEWEAVE_BENCH_SMOKE=1"
        )
    endif()
endif()

# No treeweave_enable_warnings: Google Benchmark / codspeed-cpp are third-party.
if(TREEWEAVE_BUILD_CODSPEED)
    add_executable(
        treeweave_codspeed_bench
        "${CMAKE_CURRENT_SOURCE_DIR}/treeweave_codspeed_bench.cpp"
    )
    target_include_directories(
        treeweave_codspeed_bench
        PRIVATE ${PROJECT_SOURCE_DIR}/include
    )
    target_link_libraries(
        treeweave_codspeed_bench
        PRIVATE polyfit::polyfit poet::poet benchmark::benchmark
    )
endif()
