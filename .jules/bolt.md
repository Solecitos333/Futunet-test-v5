## 2025-02-14 - Chained Array Iteration Overhead
**Learning:** Chained array methods like `.map().filter().forEach()`, `.map().filter().slice()`, or `.flatMap().map().filter()` create multiple intermediate arrays which increase memory allocation and garbage collection pressure in hot paths.
**Action:** Replace chained iterations with single-pass `for` or `for...of` loops, which also enables early loop termination (like stopping at 6 items).
