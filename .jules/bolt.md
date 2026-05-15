
## 2024-05-24 - Array Chaining Bottleneck in Data Parsing
**Learning:** In heavily executed data normalization paths (like `normalizeSupplierProduct`), chained array operations (e.g., `.map().filter().slice()`) create unnecessary intermediate array allocations, causing noticeable GC and CPU overhead (halving performance).
**Action:** Replace chained `.map().filter()` loops with single-pass `for...of` loops, leveraging early breaks (for slicing) and direct push.
