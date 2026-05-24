## 2024-05-24 - Single-pass array iteration optimization
**Learning:** Replaced chained `.map().filter().slice(0, 6)` in `normalizeSpecs` with a single-pass `for...of` loop. This avoids multiple array allocations and allows for early termination once 6 valid elements are found, which is a common pattern in the codebase that can be optimized.
**Action:** When working with potentially long arrays that require mapping, filtering, and limiting, favor single-pass `for...of` loops with early exit over chained array methods.
