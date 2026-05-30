
## 2024-05-30 - Replace Chained Array Iterations with Single-Pass Loops
**Learning:** Chained array methods like `.map().filter().slice()` and `.flatMap().map().filter()` create intermediate arrays that cause unnecessary memory allocations and CPU overhead in performance-critical hot paths (like `buildSupplierProducts` during catalog synchronization). Replacing them with single-pass `for...of` loops eliminates these allocations and enables early loop termination.
**Action:** Always prefer single-pass `for` or `for...of` loops over chained array methods for complex data transformations in vanilla JS rendering and parsing hot paths.
