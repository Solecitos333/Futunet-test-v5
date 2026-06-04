## 2024-05-24 - Single-pass loop optimization in hot paths
**Learning:** Chained array iterations (`.map().filter().slice()`) in hot paths like `normalizeSpecs` and `buildSupplierProducts` allocate unnecessary intermediate arrays and iterate multiple times. In `normalizeSpecs`, it also prevents early exit.
**Action:** Replace chained iterations with single-pass `for...of` loops (or standard `for` loops when index is needed) to reduce CPU overhead, eliminate intermediate allocations, and allow early break conditions.
