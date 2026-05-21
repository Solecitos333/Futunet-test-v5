## 2026-05-21 - Optimizing escapeHTML in hot rendering loop
**Learning:** Using `document.createElement('div')` to escape strings within hot rendering loops (like large product catalogs) introduces a severe performance bottleneck. While DOM textContent prevents XSS securely, the cost of creating DOM nodes thousands of times synchronously is too high.
**Action:** Always prefer highly-optimized regex-based replacement over DOM node creation for escaping strings in hot paths, ensuring strict handling of falsy values (`null`, `undefined`, `0`, `false`) to prevent `String(null)` becoming `"null"`.
