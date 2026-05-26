## 2024-05-26 - [Optimize Chained Array Iterations]
**Learning:** In performance-critical hot paths like `supplier_inventory.js`, chained array methods (`.map().filter().forEach()`, `.map().filter().slice()`, `.flatMap().map().filter()`) cause multiple intermediate array allocations and unnecessary full iterations.
**Action:** Replace these chains with single-pass `for...of` or standard `for` loops to reduce memory overhead and enable early break conditions (e.g., stopping after 6 specs are collected).
