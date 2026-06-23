## 2024-06-23 - Avoid Chained Array Iterations in Hot Paths
**Learning:** Chained array methods like `.map().filter().slice()` or `.map().filter()` allocate multiple intermediate arrays and iterate over the data multiple times, which creates unnecessary GC pressure and CPU overhead in hot paths (like processing large supplier feeds).
**Action:** Replace these chains with single-pass `for...of` loops (or standard `for` loops when index is needed) to eliminate intermediate allocations and allow early termination.
