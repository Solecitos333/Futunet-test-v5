## 2024-06-25 - [Setup Bolt Journal]
**Learning:** Initializing journal to track learnings.
**Action:** Always document critical learnings here.
## 2024-06-25 - [Chained Array Iterations Bottleneck]
**Learning:** In `proyecto_github_pages/js/supplier_inventory.js`, chaining `.flatMap().map().filter()` for item processing (like in `buildSupplierProducts`) creates significant overhead and intermediate array allocations when processing large supplier feeds.
**Action:** Replace chained higher-order array functions with single-pass `for` loops (using index counters to preserve access to original indices where needed, such as in `normalizeSupplierProduct`) to eliminate intermediate arrays and reduce CPU overhead.
