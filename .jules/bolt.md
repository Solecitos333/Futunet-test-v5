## 2025-05-24 - escapeHTML performance bottleneck
**Learning:** To avoid the performance bottlenecks of `document.createElement` in hot rendering loops, the `escapeHTML` utility in `catalog.js` should use a fast-path `.indexOf()` heuristic to avoid regex allocations for safe strings. It should also explicitly handle falsy values (like `0` and `false`) by checking for `null`/`undefined` before casting, and fall back to regex replacements for special characters.
**Action:** Replace `document.createElement` usage in string escaping utilities with optimized string checks and `.replace()` calls.
