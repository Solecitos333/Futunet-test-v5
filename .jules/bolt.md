## 2024-05-24 - Avoiding Chained Array Iterations in Hot Paths
**Learning:** Chained array iterations (e.g., `.map().filter()`) in performance-critical hot paths create intermediate array allocations and increase CPU overhead, especially when processing large datasets.
**Action:** Replace chained iterations with a single-pass loop (e.g., `for` or `for...of`) to eliminate intermediate allocations and allow for early exits or conditional pushing directly to the final result array.
