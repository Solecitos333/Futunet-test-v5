## 2024-06-18 - [Optimize Array Allocations in supplier feeds]
**Learning:** `normalizeSupplierProduct` strictly requires the original item index for fallback ID generation. Using `for...of` when refactoring `items` iteration drops this index or requires `Object.entries()` which negates the allocation optimization.
**Action:** Always use standard `for` loops with an index counter (`for (let i = 0; i < items.length; i++)`) rather than `for...of` when iterating over `items` in `buildSupplierProducts` to efficiently preserve the required index.
