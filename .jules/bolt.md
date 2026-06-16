## 2024-05-18 - Avoid chained iterations in hot paths
**Learning:** Chained array iterations (.flatMap().map().filter()) in performance hot paths like buildSupplierProducts cause unnecessary intermediate array allocations and CPU overhead.
**Action:** Replace chained iterations with single-pass for...of loops, using traditional for loops where the original index is required.
