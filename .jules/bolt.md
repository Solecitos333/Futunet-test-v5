## 2024-05-24 - [Replace chained array iterators with for...of loops]
**Learning:** Chained array iterations (like `.map().filter().forEach()`, `.map().filter().slice()`, or `.map().filter()`) in hot paths cause unnecessary intermediate array allocations and CPU overhead, preventing early loop termination.
**Action:** Replace chained array iterations with single-pass `for...of` loops to eliminate intermediate allocations, reduce memory usage, and enable early break conditions (like `if (result.length === 6) break;`). Ensure empty arrays are correctly returned to preserve original semantics.
