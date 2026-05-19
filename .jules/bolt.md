
## 2026-05-19 - Eliminate Intermediate Arrays in Hot Paths
**Learning:** In performance-critical hot paths like `supplier_inventory.js`, chaining array iterations (e.g., `.map().filter()`) causes unnecessary CPU overhead and memory allocations.
**Action:** Replace chained array methods with single-pass `for...of` loops, ensuring return semantics are exactly preserved to prevent triggering secondary fallback logic.
