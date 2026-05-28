## 2024-05-24 - Array Iteration Chains
**Learning:** Chained array iterations (`.map().filter().flatMap()`) on performance-critical hot paths create unnecessary intermediate array allocations, reducing performance during large catalog processing.
**Action:** Replace array iteration chains with single-pass `for...of` loops, leveraging early breaks when array output sizes are capped (e.g. max 6 specs).
