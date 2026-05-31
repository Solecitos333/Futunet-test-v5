
## 2024-05-20 - [Optimize chained array iterations to single-pass loops]
**Learning:** Chained array iterations (`.map().filter().slice()`, `.flatMap().map().filter()`) on performance-critical hot paths (like `buildSupplierProducts`) create significant GC overhead due to intermediate array allocations in the V8 engine, and prevent early-exit optimizations.
**Action:** Replace multi-pass array method chains with single-pass `for...of` loops in data-processing hot paths to eliminate unnecessary array instantiations and enable early break conditions.
