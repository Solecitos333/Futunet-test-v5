## 2025-02-18 - [Vanilla JS XSS Sanitization Bottleneck]
**Learning:** Using `document.createElement('div')` to sanitize strings via `div.textContent = str; return div.innerHTML;` is extremely slow compared to simple string regex replacements, and acts as a significant bottleneck when called repeatedly in hot loops, like rendering large product catalogs or UI updates.
**Action:** Always prefer regex-based HTML escaping utilities (`replace(/[&<>"']/g, ...)`) over DOM node creation and assignment to avoid unnecessary DOM thrashing and context overhead in high-frequency rendering functions.
