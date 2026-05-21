## 2024-05-21 - Eliminate Chained Array Methods in Hot Paths
**Learning:** Chained array methods (`.map().filter().forEach()`, `.map().filter().slice()`) in performance-critical areas create unnecessary intermediate array allocations and prevent early loop termination, creating CPU overhead.
**Action:** Replaced chained array methods with single-pass `for...of` or standard `for` loops in `normalizeGallery`, `normalizeSpecs`, and `buildSupplierProducts` to avoid allocations and enable early `break` when the required item count is reached, without changing the behavior or external footprint.
