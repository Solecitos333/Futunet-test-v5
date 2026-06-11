## 2024-05-20 - [Eliminate intermediate array allocations in hot paths]
**Learning:** In `proyecto_github_pages/js/supplier_inventory.js`, the `buildSupplierProducts` hot path used chained array iterations (`.map().filter()`), which caused unnecessary intermediate array allocations that slow down data normalization for large feeds.
**Action:** Replace `.map().filter()` chains with single-pass `for` loops in data-processing hot paths, specifically using standard `for` loops when indices are required for functions like `normalizeSupplierProduct`.
