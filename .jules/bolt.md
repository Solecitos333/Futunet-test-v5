
## 2024-05-29 - Optimize chained array iterations in supplier_inventory.js
**Learning:** In hot paths like `buildSupplierProducts`, `normalizeSpecs`, and `normalizeGallery`, chained array iterations (`.map().filter().forEach()`, etc.) create unnecessary intermediate array allocations and prevent early loop termination, resulting in suboptimal CPU overhead.
**Action:** Replace chained iterations with single-pass `for...of` loops, maintaining early `break` conditions where applicable, to eliminate intermediate allocations and boost iteration performance on large datasets.
