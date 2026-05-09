## 2024-05-24 - Array Iteration Bottleneck in Supplier Inventory Hot Path
**Learning:** Chained array iterations (`.map().filter().forEach()`, `.map().filter().slice()`) in `normalizeGallery`, `normalizeSpecs`, and `buildSupplierProducts` created significant overhead due to intermediate array allocations in the `supplier_inventory.js` data processing loop.
**Action:** Replace functional array iteration chains with single-pass `for...of` loops in performance-critical hot paths, ensuring the semantics of preserving empty arrays or conditionally pushing are exactly replicated.
