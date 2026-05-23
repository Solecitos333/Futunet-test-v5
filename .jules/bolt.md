## 2024-05-23 - Optimizing Chained Array Iterations
**Learning:** In performance hot paths like `buildSupplierProducts` and `normalizeGallery` in Vanilla JS, chaining `.map().filter().forEach()` or `.map().filter().slice()` causes unnecessary allocations of intermediate arrays and prevents early termination.
**Action:** Replace chained iterations with a single `for...of` or `for` loop, especially when early return conditions (like a max length of 6 for specs) apply.
