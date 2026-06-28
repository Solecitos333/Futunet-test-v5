## 2024-06-28 - Optimize chained array loops with slice limits
**Learning:** Chained array methods like `.map().filter().slice(0, 6)` on `item.specs` force the engine to allocate multiple intermediate arrays and process potentially large lists completely before truncating.
**Action:** Replace these chains with `for...of` loops, maintaining a counter to break early, eliminating redundant iterations and memory overhead.
