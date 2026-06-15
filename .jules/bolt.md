## 2024-05-17 - Fast regex string escaping
**Learning:** To avoid the performance bottlenecks of `document.createElement` in hot rendering loops, the `escapeHTML` utility in `catalog.js` can use a regex-based approach. A fast-path `.test()` or `.indexOf()` heuristic significantly improves performance for strings that do not contain characters needing to be escaped.
**Action:** Replace DOM-based HTML escaping with a fast regex-based implementation, especially in performance-critical rendering paths.
