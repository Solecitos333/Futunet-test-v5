## 2024-05-18 - [DOM vs String manipulation in escapeHTML]
**Learning:** Using `document.createElement` in a hot loop utility like `escapeHTML` causes significant performance bottlenecks due to excessive DOM node instantiation and garbage collection compared to simple native string replacements and heuristics.
**Action:** For string normalizations in performance-critical hot paths, avoid executing long chains of regex `.replace()` calls or DOM manipulation. Use quick heuristics like `.indexOf()` to detect if target characters exist and provide an early return fast-path.
