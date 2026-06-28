## 2024-06-28 - Fast HTML Escaping
**Learning:** Using `document.createElement('div')` to escape HTML in hot rendering loops creates a significant DOM allocation bottleneck. A fast-path heuristic `.indexOf()` combined with direct string replacement for invalid sequences eliminates DOM allocation overhead and improves rendering speed for large catalogs.
**Action:** Replace DOM-based HTML escapers with fast-path string replacements, especially for heavily called template literal interpolations in catalog renders.
