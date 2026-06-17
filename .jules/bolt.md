## 2024-05-18 - Fast Path in escapeHTML Avoids Expensive Regex
**Learning:** In highly called utility functions like `escapeHTML` (used pervasively for dynamic DOM rendering), relying purely on `.replace(/.../g)` creates unnecessary RegExp object allocations and execution overhead for strings that don't contain any HTML entities.
**Action:** Use quick heuristics like `.indexOf()` to detect if target characters exist and provide an early return fast-path. This avoids the overhead of `.replace()` completely for safe strings, yielding up to a ~30% performance boost in microbenchmarks.

## 2024-05-18 - Replacing map/filter chains in Hot Paths
**Learning:** `buildSupplierProducts` uses `.flatMap().map().filter()`. These chained array operations create multiple intermediate arrays and add functional call overhead, which can be a bottleneck during large feed ingestions.
**Action:** Replace functional array method chains (`.map().filter()`, `.flatMap()`) with single-pass `for...of` or standard `for` loops in performance-critical hot paths to eliminate intermediate array allocations.
