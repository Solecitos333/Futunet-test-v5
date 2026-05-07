## 2024-05-08 - Optimize chained array iterations
**Learning:** Chained array iterations (`.map().filter().forEach()`) create unnecessary intermediate arrays and overhead. When replacing them with single-pass `for...of` loops, the exact return semantics must be preserved, including returning resulting arrays even if empty, to avoid triggering secondary fallback logic.
**Action:** Apply single-pass `for...of` loops for arrays in hot paths (like inventory normalizations) with early breaks when slicing.
