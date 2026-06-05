
## 2024-05-24 - Eliminate chained array iterations in hot paths
**Learning:** Chained array iterations (like `.map().filter().slice()`) cause unnecessary intermediate array allocations and prevent early loop termination, creating hidden performance bottlenecks in hot paths like `buildSupplierProducts` or `normalizeSpecs`.
**Action:** Replace array method chains with single-pass `for...of` or standard `for` loops in performance-critical sections to reduce CPU overhead, save memory allocations, and enable early breaking conditions.
