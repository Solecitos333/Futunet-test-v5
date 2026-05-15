## 2024-05-15 - Array Method Chaining in Hot Paths
**Learning:** Using chained array methods (like `.map().filter().forEach()` or `.map().filter().slice()`) in hot paths like `supplier_inventory.js` leads to unnecessary intermediate array allocations and performance overhead.
**Action:** Replace these chains with single-pass `for...of` loops, maintaining the exact return semantics (e.g. unconditionally returning empty arrays if applicable) and utilizing early break conditions when appropriate.
