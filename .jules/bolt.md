
## 2025-06-05 - Optimize supplier inventory normalization
**Learning:** Chained array iterations (`.flatMap().map().filter()`, `.map().filter().slice()`, etc.) are heavily utilized in performance hot paths like data normalization but create unnecessary intermediate allocations and cannot be early-terminated.
**Action:** Replace chained array iterations with single-pass `for...of` or standard `for` loops (if indexes are needed) to optimize CPU usage and allow for early break conditions.
