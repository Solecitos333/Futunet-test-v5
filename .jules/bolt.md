## 2024-07-03 - [Early Termination in Chained Array Operations]
**Learning:** In `proyecto_github_pages/js/supplier_inventory.js`, chained array operations (`.map().filter().slice(0, 6)`) on large `specs` arrays process the entire array before truncating it. This is a codebase-specific anti-pattern because mock items can have large spec arrays but the UI only displays the first 6.
**Action:** Replace chained `.map().filter().slice(limit)` with a `for...of` loop that breaks early once the limit is reached to avoid unnecessary processing and intermediate array allocations.
