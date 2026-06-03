## 2024-06-03 - [Fast Path String Normalization]
**Learning:** Chained string `.replace()` calls with regexes incur significant overhead when executed repeatedly in a hot path, even for normal text that doesn't match the patterns.
**Action:** Use quick heuristics like `.indexOf()` to detect if transformations are needed and provide an early return fast-path for the common case, bypassing expensive operations.
