## 2026-06-24 - [Optimize escapeHTML performance]
**Learning:** Using document.createElement('div') to escape HTML in hot rendering loops causes severe performance bottlenecks due to unnecessary DOM allocations. A pure JS string replacement with a fast-path .indexOf() check is significantly faster.
**Action:** Always prefer regex-based string escaping with an early-return fast path for safe strings instead of DOM-based escaping when generating large HTML strings.
