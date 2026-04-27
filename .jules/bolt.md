## 2024-04-27 - DOM manipulation bottleneck in Vanilla JS rendering
**Learning:** In vanilla JavaScript applications that render large grids or lists, using DOM operations (like `document.createElement`) within hot utility functions (like `escapeHTML`) causes a significant performance bottleneck due to the overhead of creating and garbage collecting DOM elements.
**Action:** Always prefer regex or string manipulation for string sanitization over DOM-based methods, especially in functions called repeatedly during rendering loops.
