## 2026-06-30 - Optimize array iteration chains
**Learning:** Chained array iterations (e.g., `.map().filter().forEach()` or `.map().filter().slice()`) in JavaScript create intermediate array allocations that add garbage collection pressure.
**Action:** Replace chained array iterations with a single `for...of` or standard `for` loop to reduce memory allocations and allow for early loop termination when limiting results (e.g., slicing to a maximum number).
