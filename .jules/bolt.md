
## 2026-06-25 - Eliminate intermediate array allocations
**Learning:** In vanilla JavaScript processing pipelines, chained array methods like `.flatMap().map().filter()` or `.map().filter().slice()` cause unnecessary intermediate array allocations which can add overhead on large datasets.
**Action:** Replace chains with single-pass `for...of` or standard `for` loops (to preserve index access) and use early break conditions when maximum bounds are known.
