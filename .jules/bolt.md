## 2024-06-27 - [Optimize escapeHTML]
**Learning:** `document.createElement` creates a severe performance bottleneck in hot rendering loops.
**Action:** Avoid DOM allocations for safe strings using a fast-path heuristic `.indexOf()` and fallback to regex for unsafe strings, specifically handling falsy values like `null`.
