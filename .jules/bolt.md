## 2024-05-24 - Early Exit Optimizations
**Learning:** Chained array iterations (`.map().filter().slice()`) in `normalizeSpecs` process entire arrays before taking a subset.
**Action:** Replace chained array iterations with single-pass `for...of` loops that use early break conditions when the subset size is reached, reducing overhead and intermediate allocations.
