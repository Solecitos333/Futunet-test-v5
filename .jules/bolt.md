
## 2026-06-30 - Array Iteration and Early Termination
**Learning:** In proyecto_github_pages/js/supplier_inventory.js, normalizeSpecs restricts output to 6 items. Chaining .map().filter().slice() processes the entire array before truncating.
**Action:** Use single-pass for...of loops for bounded array extractions to eliminate intermediate allocations and allow early break conditions.
