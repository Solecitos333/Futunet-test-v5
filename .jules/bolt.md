## 2026-06-20 - Optimize chained array iterators
**Learning:** The buildSupplierProducts hot path uses multiple chained array allocations (.flatMap, .map, .filter) when normalizing feeds.
**Action:** Replace chained iterators with single-pass for loops to eliminate intermediate allocations and preserve index accessibility.
