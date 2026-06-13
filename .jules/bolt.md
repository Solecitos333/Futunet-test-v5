## 2024-05-18 - [Optimize Chained Array Iterations]
**Learning:** Chained array iterations (`.map().filter().slice()`) allocate intermediate arrays and process the entire source array unnecessarily, especially when a limit (`slice(0, 6)`) is applied at the end.
**Action:** Replace chained array iterations with a single-pass `for...of` loop in performance-critical paths, to allow for early termination (`break`) and avoid unnecessary array allocations.
