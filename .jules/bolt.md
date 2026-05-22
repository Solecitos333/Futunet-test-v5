## 2024-05-24 - [Optimize array method chains in supplier_inventory.js]
**Learning:** In performance-critical hot paths like `normalizeSpecs` and `buildSupplierProducts`, chained array iterations (`.map().filter().slice()`) create unnecessary intermediate array allocations and prevent early loop termination, creating measurable CPU overhead.
**Action:** Replace chained array iterations with single-pass `for...of` loops, maintaining exact return semantics, to reduce overhead and allow for early break conditions.
