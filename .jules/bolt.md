
## 2024-05-24 - Optimize chained array iterations in supplier inventory hot paths
**Learning:** Chained array iterations like `.flatMap().map().filter()`, `.map().filter().forEach()`, and `.map().filter().slice()` create intermediate array allocations that add CPU overhead and memory pressure, especially in hot paths like `buildSupplierProducts` when parsing large supplier feeds.
**Action:** Replace these chains with single-pass `for...of` or standard `for` loops to eliminate intermediate arrays, permit early break conditions (e.g., limiting specs to 6), and improve execution efficiency. Preserve the exact original logic and type checks when refactoring.
