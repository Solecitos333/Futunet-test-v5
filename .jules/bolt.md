
## 2024-06-10 - [Avoid regex replacement chains on normal text]
**Learning:** Executing long chains of regex `.replace()` calls on strings that do not contain the target characters introduces significant overhead in hot paths like `normalizeCopy`.
**Action:** Use quick heuristics like `.indexOf()` to detect if target characters exist and provide an early return fast-path.
