## 2026-06-12 - Replace chained array iterations with single-pass loops
**Learning:** Chained array iterations (`.map().filter().slice()`) create intermediate arrays and iterate multiple times, causing unnecessary memory allocation and CPU overhead in performance-critical paths (e.g., product normalization).
**Action:** Replace these chains with single-pass `for...of` or `for` loops, enabling early termination where possible and eliminating intermediate array allocations.
