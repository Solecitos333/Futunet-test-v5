## 2024-05-24 - Preserving index access in single-pass loop refactoring
**Learning:** When refactoring chained array iterations (like flatMap/map/filter) into single-pass loops to eliminate intermediate allocations, using standard `for` loops with index counters rather than `for...of` loops is crucial when the inner function relies on the original array index.
**Action:** Use a standard `for` loop with an index counter when refactoring map operations that require the index argument.
