## 2026-06-08 - [Optimize chained array methods in hot paths]
**Learning:** Chained array methods (`.map().filter().slice()`) create intermediate arrays and iterate multiple times, causing CPU and memory overhead in performance-critical hot paths like data normalizations.
**Action:** Replace chained array iterations with single-pass loops (`for...of` or standard `for` loops) to reduce overhead and allow for early break conditions.
