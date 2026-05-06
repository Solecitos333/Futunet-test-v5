## 2024-05-24 - Array Chaining Anti-pattern
**Learning:** Replaced `.map().filter().forEach()` and `.map().filter().slice()` chains with `for...of` loops. This prevents intermediate array allocations and allows for early returns in parsing loops on the frontend.
**Action:** Replace array method chaining with single-pass `for...of` loops in performance-critical parsing functions to avoid array allocations.
