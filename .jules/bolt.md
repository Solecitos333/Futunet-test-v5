## 2024-05-05 - [Optimize normalizeSpecs]
**Learning:** Found chained array operations `.map().filter().slice()` in a hot path (`normalizeSpecs`) which allocates unnecessary intermediate arrays and processes all items even when only 6 are needed.
**Action:** Replaced chained array iterations with a single-pass `for...of` loop with an early break condition `if (result.length === 6) break;`.
