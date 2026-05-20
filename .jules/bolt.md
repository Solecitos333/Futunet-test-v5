## 2024-05-20 - Early Break Array Iteration
**Learning:** Chained array iterations (like `.map().filter().slice()`) evaluate the entire array before slicing. In hot paths processing large external arrays (e.g. `normalizeSpecs` with 1000 items), this creates unnecessary overhead.
**Action:** Replace `.map().filter().slice(0, N)` chains with a single-pass `for...of` loop and an early `break` when N items are collected. Always ensure the optimized loop preserves the exact return semantics (e.g. returning an array even if empty) to prevent accidentally triggering secondary fallback logic.
