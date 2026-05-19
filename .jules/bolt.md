## 2024-05-19 - Optimize array chained iterations in supplier_inventory.js
**Learning:** Chained array iterations (`.map().filter().slice()`) in performance hot paths like `normalizeSpecs` and `buildSupplierProducts` create unnecessary intermediate array allocations, increasing garbage collection overhead.
**Action:** Replace chained array methods with single-pass `for...of` loops, utilizing early `break` conditions where applicable to skip redundant processing.
