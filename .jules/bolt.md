## 2026-06-29 - Array Iteration Hot Path Optimization
**Learning:** Chained array iterations like `.flatMap().map().filter()` create intermediate arrays and cause CPU overhead. In `buildSupplierProducts`, standard `for` loops with an index counter are needed to efficiently preserve access to the index required by `normalizeSupplierProduct`.
**Action:** Replace chained array methods with single-pass `for` loops in performance-critical paths to eliminate intermediate array allocations.
