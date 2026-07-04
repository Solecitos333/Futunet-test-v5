## 2024-07-04 - Optimize String Replacements Hot Paths
**Learning:** Chained `.replace()` calls using regex create unnecessary CPU overhead when executed on completely normal text strings (which represent the majority of parsed fields).
**Action:** Use a fast-path heuristic (e.g., `str.indexOf('target')`) to early-return unchanged text and skip the regex engine entirely in high-volume parser functions.
