## 2024-05-25 - [Optimize Iterations in supplier_inventory]
**Learning:** Chained array iterations like `.map().filter().forEach()` and `.map().filter().slice()` in vanilla JS without bundlers cause unnecessary intermediate array allocations, increasing CPU overhead in tight loops.
**Action:** Replace chained iterations in hot paths with single-pass `for...of` loops, leveraging early breaks when possible (like in `normalizeSpecs`).
