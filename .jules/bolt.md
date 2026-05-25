
## 2024-05-25 - Eliminate chained array loops in hot paths
**Learning:** Replaced chained array methods (`.map().filter().forEach()`, `.flatMap().map().filter()`, `.map().filter().slice()`) with single-pass `for...of` loops. This prevents intermediate array allocations, enables early exit conditions (like stopping at 6 valid specs), and reduces CPU overhead in hot paths like `buildSupplierProducts`.
**Action:** Always favor single-pass `for...of` loops over chained array methods for complex data transformations inside performance-critical paths, especially when filtering and mapping simultaneously.
