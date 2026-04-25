## 2024-04-25 - Client-side search optimization
**Learning:** Performing `toLowerCase()` string operations inside array filter loops on every keystroke was a major bottleneck in the client-side search across a large mock database.
**Action:** Precompute these values into `_titleLC`, `_descLC`, etc., when data is loaded/merged. Ensure dynamically loaded content also runs through the precomputation process.
