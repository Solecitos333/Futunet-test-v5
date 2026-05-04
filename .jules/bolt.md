## 2024-05-15 - Array Methods Overhead
**Learning:** Chained array methods (.map().filter().forEach() or .map().filter().slice()) in Vanilla JS create intermediate arrays that increase CPU overhead and garbage collection in hot rendering paths.
**Action:** Replace chained array iterations with a single-pass `for...of` loop where appropriate to reduce memory allocations and allow early breaks.
