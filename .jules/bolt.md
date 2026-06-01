
## 2024-05-18 - Single-pass loop replaces chained iterators
**Learning:** Chained array methods like `.flatMap().map().filter()` allocate multiple intermediate arrays, causing memory pressure during large, synchronous list processing.
**Action:** Replaced functional chains with single-pass `for...of` loops and standard `for` loops on hot paths like dataset merging to eliminate unnecessary intermediate object allocation and improve CPU performance.
