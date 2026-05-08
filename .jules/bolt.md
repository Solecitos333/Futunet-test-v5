## 2024-05-08 - Array Method Chaining vs Single Pass Performance

**Learning:** This static, zero-dependency codebase relies heavily on array transformations. Chained array methods (`.map().filter().slice()` or `.map().filter().forEach()`) create multiple intermediate array allocations and prevent early loop termination, creating a performance overhead, especially in data ingestion paths like `normalizeSpecs` and `normalizeGallery` in `supplier_inventory.js`.

**Action:** Replace chained array methods with single-pass `for...of` loops in hot paths to avoid intermediate allocations and enable early `break` statements.
