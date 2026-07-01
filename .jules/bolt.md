## 2026-07-01 - Optimize chained array iterations
**Learning:** Chained array methods like .flatMap().map().filter() create multiple intermediate arrays per operation, leading to unnecessary memory allocations and garbage collection overhead in hot paths.
**Action:** Replace chained array iterations with a single-pass for or for...of loop to eliminate intermediate allocations, keeping in mind to preserve necessary indexes and type checks.
