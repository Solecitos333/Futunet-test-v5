## 2024-05-24 - DOM-based String Escaping Bottleneck
**Learning:** Using `document.createElement` for string escaping (like XSS sanitization) creates a severe performance bottleneck when used inside hot rendering loops (e.g., rendering hundreds of product cards).
**Action:** Always prefer regex-based string replacements for utility functions like `escapeHTML` that run frequently during rendering, as they are significantly faster than DOM manipulation.
