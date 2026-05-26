
## 2024-05-24 - [Optimize Supplier Inventory Hot Paths]
**Learning:** Chained array methods (`.map().filter().forEach()` and `.flatMap().map().filter()`) in performance-critical data parsing functions like `supplier_inventory.js` create multiple intermediate array allocations and prevent early loop termination (e.g. slicing up to 6 items instead of breaking).
**Action:** Replace chained array methods with single-pass `for...of` loops in data-processing hot paths to eliminate intermediate allocations and enable early exit logic.
