## 2026-06-24 - Chained Array Iterations Overhead
**Learning:** Chained array iterations (e.g. `.map().filter().slice()` and `.flatMap().map().filter()`) create multiple intermediate array allocations that add garbage collection pressure and CPU overhead in hot paths, and prevent early loop termination.
**Action:** Replace these chains with single-pass `for...of` loops (or `for` loops if index access is needed) to eliminate intermediate array allocations and allow breaking early when limits are reached.
