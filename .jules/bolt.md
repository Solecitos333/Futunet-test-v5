## 2026-06-29 - DOM Allocation in Hot Render Loops
**Learning:** Using `document.createElement` inside utility functions like `escapeHTML` causes significant performance bottlenecks during dynamic UI rendering or search result generation due to excessive DOM node allocation.
**Action:** Always use fast-path `.indexOf()` checks and regex replacements instead of DOM APIs for HTML escaping in performance-critical hot paths.
