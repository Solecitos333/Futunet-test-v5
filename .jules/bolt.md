## 2024-05-24 - Optimized chained array iterations in supplier_inventory.js
**Learning:** Chained array iterations (`.map().filter().slice()` and `.flatMap().map().filter()`) in performance-critical hot paths (like data normalization and aggregation) create overhead via intermediate array allocations and prevent early loop termination.
**Action:** Replace these chains with single-pass `for...of` loops and explicit `push()` statements to allow early `break` (e.g. limiting specs to 6) and eliminate redundant memory allocations.
