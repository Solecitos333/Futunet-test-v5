## 2024-05-18 - [Optimized array operations in hot rendering loops]
**Learning:** Chained array iterations (like `.map().filter().forEach()`) create unnecessary intermediate arrays and CPU overhead. This is particularly problematic in hot paths like `buildSupplierProducts` which runs whenever external supplier data is registered.
**Action:** Replace chained array operations with a single-pass `for...of` loop in performance-critical sections to eliminate intermediate allocations and allow early termination (e.g., stopping when 6 specs are found).
