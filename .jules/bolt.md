## 2026-06-16 - Chained Array Methods CPU Bottleneck
**Learning:** Chained array methods like `.map().filter().slice()` allocate intermediate arrays and process full arrays even when slice limits output (e.g. `slice(0,6)`).
**Action:** Use single-pass loops (`for...of`) with early terminations (`break`) for hot path array operations to minimize memory allocation and execution time.
