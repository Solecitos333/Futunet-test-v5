## 2024-06-20 - Fast HTML Escaping
**Learning:** In a performance test within the Node.js environment, using `.replace()` over regex with `.indexOf()` to short-circuit non-html strings is more than 4x faster than using `document.createElement('div')` to escape HTML strings. The DOM node creation and assignment is very slow and happens hundreds of times during rendering. `escapeHTML` is called roughly 50 times in `catalog.js` when rendering elements.
**Action:** Replace `escapeHTML`'s DOM node creation implementation in `catalog.js` with a fast `.indexOf()` and regex `.replace()` method.
