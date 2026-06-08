## 2024-05-24 - [Avoid chained array allocations in hot paths]
**Learning:** Chained array methods like .flatMap().map().filter() create multiple intermediate arrays which causes unnecessary CPU overhead and garbage collection in hot paths like buildSupplierProducts.
**Action:** Replace chained array iterations with a single-pass standard for loop (especially when index access is needed) to eliminate intermediate array allocations.
