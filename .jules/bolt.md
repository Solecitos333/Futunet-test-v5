## 2026-04-26 - Precompute Search Keys
**Learning:** Search performance was optimized by precomputing lowercase search keys on `mockDatabase` to avoid redundant `.toLowerCase()` calls.
**Action:** Use precomputed lowercase search keys for static collections that are filtered frequently.
