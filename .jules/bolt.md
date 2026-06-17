## 2024-06-17 - Eliminate intermediate array allocations in hot paths
**Learning:** In performance-critical functions like `buildSupplierProducts` that process large supplier feeds, chained array iterations (`.flatMap().map().filter()`) create multiple intermediate arrays per feed, leading to significant memory and CPU overhead.
**Action:** Replace chained higher-order array methods with single-pass `for` or `for...of` loops to accumulate results directly, eliminating intermediate allocations.
