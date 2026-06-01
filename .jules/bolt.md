
## 2024-05-24 - Chained Array Methods in Hot Paths
**Learning:** Chained array methods (like `.map().filter().slice()` or `.map().filter().forEach()`) create multiple intermediate array allocations which can add overhead in performance-critical hot paths or when processing large collections, like parsing supplier feeds in `supplier_inventory.js`.
**Action:** Replace these chained iterations with single-pass `for...of` loops (or standard `for` loops when index access is required) to eliminate intermediate allocations and allow for early break conditions (e.g., stopping after finding a specific number of items, rather than mapping/filtering the entire array before slicing).
