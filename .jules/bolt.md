## 2024-06-06 - [document.createElement Bottleneck]
**Learning:** Using `document.createElement` for HTML escaping in a hot loop (like rendering product catalogs) causes severe performance bottlenecks due to unnecessary DOM tree modifications.
**Action:** Use regex-based string replacements for HTML escaping instead, ensuring falsy values like `0` and `false` are explicitly handled by checking for `null`/`undefined` before casting to strings.
