## 2024-06-15 - Replace chained array methods with loops
**Learning:** Chained array methods (like `.flatMap().map().filter()` or `.map().filter().slice()`) create intermediate array allocations that can cause performance bottlenecks in hot paths.
**Action:** Replace them with single-pass `for...of` or standard `for` loops to reduce CPU overhead and eliminate intermediate array allocations, ensuring the same return semantics.
