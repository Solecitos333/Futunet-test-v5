
## 2026-06-23 - Optimize escapeHTML to avoid DOM bottleneck
**Learning:** document.createElement is a significant bottleneck in hot rendering loops for string escaping, and regex replacements without fast paths cause unnecessary string allocations.
**Action:** For string normalizations in performance-critical paths, explicitly check for null/undefined, and use a fast-path .indexOf() heuristic to avoid regex evaluations for safe strings.
