## 2024-05-24 - Performance Learnings
**Learning:** Using `for...of` loops instead of chained array methods (`.filter()`, `.forEach()`) in Javascript hot paths provides measurable performance improvements without sacrificing code readability.
**Action:** Prefer `for...of` loops in high-frequency execution paths and iterative logic, especially when filtering arrays or finding elements.
