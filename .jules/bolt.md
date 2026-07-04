## 2024-05-24 - escapeHTML Performance Bottleneck
**Learning:** In the core functionality, using `document.createElement` to escape HTML in the hot rendering loops (such as catalog grid dynamic generation) creates extreme performance overhead due to constant DOM allocations.
**Action:** Use fast-path heuristics (`.indexOf()`) with regex replacements as string operations to bypass the DOM entirely for character escaping.
