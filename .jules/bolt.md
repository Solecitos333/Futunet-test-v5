## 2024-07-05 - Started Bolt Journal
**Learning:** Initiated the journal for Bolt
**Action:** Ready to document critical learnings
## 2024-07-05 - Avoid chained regex replacements on normal text
**Learning:** Executing long chains of `.replace()` regular expressions on string fields during bulk processing (e.g., `normalizeCopy` on every product property) causes significant CPU overhead when the target patterns are rare.
**Action:** Use quick heuristics like `.indexOf()` to detect if target characters exist, and provide an early return fast-path to bypass expensive regex allocations.
