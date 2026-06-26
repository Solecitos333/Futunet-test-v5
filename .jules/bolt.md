## 2024-05-20 - Eliminate Intermediate Array Allocations
**Learning:** Chained array methods (`.flatMap().map().filter()`) create multiple intermediate array allocations which add up significantly in hot paths (like processing large catalogs).
**Action:** Use single-pass loops (`for...of` and standard `for` loops) with a single accumulator array instead of chaining methods for performance-critical data processing.
