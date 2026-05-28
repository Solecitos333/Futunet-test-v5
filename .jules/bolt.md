## 2024-05-14 - Replace Array Method Chains with loops
**Learning:** Chaining array methods like `.map().filter().forEach()` creates intermediate array allocations which wastes memory and processing time.
**Action:** In performance critical loops (hot paths) like data normalizers and parsers, replace array chaining with simple `for...of` loops that eliminate redundant looping.
