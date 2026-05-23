
## 2024-05-23 - Replaced chained array iterations with for...of loops
**Learning:** Chained array methods (`.map().filter().forEach()`) in hot paths like supplier feed registration create intermediate array allocations that significantly slow down processing for large datasets.
**Action:** Replace chained array iterations with single-pass `for...of` loops, preserving exact semantic behavior, to optimize CPU overhead and allow early break conditions.
