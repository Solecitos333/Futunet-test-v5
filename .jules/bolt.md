## 2024-06-07 - [String Normalization & Array Iteration Hot Paths]
**Learning:** Executing long chains of regex `.replace()` calls on normal text and chaining `.flatMap().map().filter()` or `.map().filter().slice()` array methods create significant CPU and memory overhead during bulk catalog processing.
**Action:** Used `indexOf()` for quick heuristic early returns in string normalizations, and refactored chained array iterations into single-pass `for` / `for...of` loops, enabling early break conditions and eliminating intermediate array allocations.
