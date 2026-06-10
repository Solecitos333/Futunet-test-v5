## 2026-06-10 - [Optimizing Array Allocations in Feed Parsing]
**Learning:** The codebase processes large external feeds using `buildSupplierProducts`, which can bottleneck on array memory allocations when using chained higher-order functions (`.flatMap().map().filter()`).
**Action:** Replace chained iterations in hot data-processing paths with standard single-pass `for` or `for...of` loops, preserving exact index arguments when required by internal helpers like `normalizeSupplierProduct`.
