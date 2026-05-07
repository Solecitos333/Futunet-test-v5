## 2024-05-24 - Array return semantics in optimizations
**Learning:** When replacing chained array iterations (`.map().filter()`) with `for...of` loops, if the original code unconditionally returns the mapped array, failing to return the empty optimized array can trigger secondary fallback logic accidentally.
**Action:** Always verify that optimized code preserves the exact return semantics, unconditionally returning arrays even if empty when the original code did so.
