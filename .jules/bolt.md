## 2026-06-14 - Optimize Chained Array Iterations in Hot Paths
**Learning:** Chained array methods (`.map().filter().forEach()`) create multiple intermediate arrays which causes unnecessary CPU overhead and memory allocation during the supplier product generation hot path. Array slicing also prevents early loop termination.
**Action:** Replace chained array iterations with single-pass `for...of` or standard `for` loops in performance-critical data transformation loops to prevent intermediate allocations and allow early termination (e.g., breaking after collecting the maximum needed items).
