## 2024-07-08 - Optimize chained array iterations
**Learning:** Using chained array methods like `.flatMap().map().filter()` causes intermediate array allocations and overhead on hot paths.
**Action:** Replace chained array iterations with a single-pass `for...of` loop for performance-critical tasks to eliminate intermediate array allocations.
