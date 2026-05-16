## 2024-05-16 - Array Method Optimization
**Learning:** Chained array methods (e.g., `.map().filter().forEach()`) create multiple intermediate array allocations that can cause performance bottlenecks in hot loops like `supplier_inventory.js` (used to merge and process product feeds into the catalogue).
**Action:** Replace chained array iterations with a single `for` or `for...of` loop to prevent intermediate arrays and allow early `break` conditions where applicable, preserving the original semantics while drastically reducing memory overhead.
