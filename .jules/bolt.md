## 2024-05-06 - Optimized array iterations in supplier_inventory.js
**Learning:** Replaced chained array methods (`.map().filter().slice()`, etc.) with single-pass `for...of` loops in `normalizeSpecs` and `normalizeGallery` to prevent unnecessary intermediate array allocations in a highly called function.
**Action:** When working on array parsing functions in vanilla JS files that get called thousands of times on large catalogs, look for chained iterations and rewrite them with `for...of` loops, making sure to perfectly reproduce edge-case handling.
