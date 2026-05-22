## 2024-05-22 - Optimize array chain in buildSupplierProducts
**Learning:** Chained array iterations (`.flatMap().map().filter()`) in hot paths like `buildSupplierProducts` allocate multiple intermediate arrays, creating unnecessary CPU overhead and GC pressure.
**Action:** Replace chained array iterations with a single-pass `for...of` loop to eliminate intermediate array allocations and improve performance in data processing pipelines.
