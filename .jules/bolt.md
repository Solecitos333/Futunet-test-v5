## 2026-07-02 - Early loop termination in data normalization
**Learning:** Chained array iterations like `.map().filter().slice()` allocate multiple intermediate arrays and cannot terminate early, which creates unnecessary overhead when parsing potentially large or noisy supplier data arrays.
**Action:** Replace chained iterations with single-pass `for...of` loops in data normalization hot paths to avoid intermediate allocations and enable early exits (e.g., using `break`).
