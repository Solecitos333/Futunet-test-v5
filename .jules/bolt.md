## 2024-05-24 - Array Iteration Performance in Supplier Integration
**Learning:** Chained array iterations (`.flatMap().map().filter()`) when building supplier products create measurable overhead due to intermediate array allocations, especially when dealing with potentially large supplier data feeds in memory.
**Action:** Replace functional array iteration chains with single-pass `for` loops in performance-critical data integration paths to eliminate intermediate array overhead and improve CPU efficiency.
