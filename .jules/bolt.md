## 2024-05-18 - Optimized escapeHTML by removing document.createElement
**Learning:** `document.createElement('div')` for HTML escaping in hot rendering loops creates significant overhead due to DOM interaction and node instantiation bottlenecks. This is especially impactful in catalog rendering.
**Action:** Replace `createElement`-based escaping with highly-efficient regex string replacement functions and early-return fast paths (`indexOf`) for safe strings to avoid unnecessary string allocations.
