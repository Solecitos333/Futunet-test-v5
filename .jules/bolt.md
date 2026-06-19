
## 2024-06-19 - Avoid DOM allocations in hot rendering loops
**Learning:** The `document.createElement('div')` trick for escaping HTML creates massive performance bottlenecks when used repeatedly within array iterations (like rendering catalogs, search results, or shopping carts).
**Action:** Use an optimized native JavaScript string replacement function with an `.indexOf()` fast-path to prevent unnecessary regex allocations for safe strings and handle `null`/`undefined` explicitely, returning `''`.
