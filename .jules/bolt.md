## 2024-07-05 - Optimize Chained Array Iterations
**Learning:** Using `.map().filter().slice(0, 6)` in data normalization paths (like `normalizeSpecs`) causes unnecessary iterations and intermediate array allocations, especially when the source array is large and we only need the first few valid items.
**Action:** Replace chained array iterations with single-pass `for...of` loops to allow for early break conditions and eliminate intermediate array allocations.
