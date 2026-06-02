## 2024-05-24 - [Optimize Array Iterations in Hot Paths]
**Learning:** Chained array iterations (`.map().filter().slice()`) in hot rendering loops create intermediate array allocations that increase GC pressure. In this codebase, `normalizeSpecs` limits specs to 6, enabling early termination with a single loop.
**Action:** Replace chained iterations with single-pass `for...of` or standard `for` loops (when index is needed) to avoid intermediate arrays and allow early breaks.
