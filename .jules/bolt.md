## 2024-05-24 - Intermediate Array Allocations
**Learning:** Chained array iterations (e.g., `.map().filter().slice()`) create intermediate arrays that cause unnecessary memory allocation and CPU overhead, especially in data-processing loops. Using single-pass loops (`for...of` or standard `for` loops) avoids this overhead and allows for early termination.
**Action:** Replace chained array methods with single-pass loops in performance-critical hot paths.
