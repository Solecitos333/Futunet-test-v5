## 2024-05-24 - Single-pass Iteration for Hot Paths
**Learning:** Chained array methods (`.map().filter().slice()`, `.flatMap().map().filter()`) allocate intermediate arrays and process elements unnecessarily, which becomes a bottleneck in hot paths processing external feeds.
**Action:** Replace chained array iterations with single-pass `for...of` or standard `for` loops in performance-critical areas to enable early termination (e.g. `break` when limit reached) and minimize garbage collection overhead.
