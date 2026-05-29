
## 2026-05-29 - Optimize chained array iterations in Supplier Inventory
**Learning:** Heavy reliance on chained array methods (`.flatMap().map().filter()` or `.map().filter().slice()`) in performance-critical hot paths, such as feed processing (`buildSupplierProducts`) and data normalization (`normalizeSpecs`), causes excessive memory allocations and CPU overhead due to intermediate arrays and lack of early loop termination.
**Action:** Always refactor chained array iterations to single-pass `for...of` or standard `for` loops in hot rendering or processing loops, ensuring early termination (`break`) is utilized where applicable, while preserving pre-existing type checks and exact return semantics.
