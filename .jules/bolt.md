## 2024-05-24 - Avoid document.createElement for escaping strings in hot loops
**Learning:** Using `document.createElement('div')` to escape HTML is a severe bottleneck in hot rendering loops, creating unnecessary DOM nodes.
**Action:** Use a fast-path string `.indexOf()` check followed by a targeted `.replace()` switch to eliminate DOM allocation and regex overhead for safe strings.
