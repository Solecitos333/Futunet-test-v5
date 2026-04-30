## 2024-05-01 - DOM manipulation bottleneck in escapeHTML
**Learning:** DOM manipulation via `document.createElement` inside the `escapeHTML` utility causes significant performance bottlenecks during hot rendering loops (e.g., rendering the product catalog). It is ~10x slower than a regex equivalent.
**Action:** Use regex-based string replacement for HTML escaping in utilities that are called frequently in render loops.
