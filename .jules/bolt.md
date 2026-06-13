## 2026-06-13 - [Optimize escapeHTML to avoid DOM bottleneck]
**Learning:** Using `document.createElement` for escaping HTML in hot rendering loops creates significant performance bottlenecks and memory overhead compared to native regex.
**Action:** For string normalizations in performance-critical paths, use a regex-based approach and explicitly handle falsy values.
