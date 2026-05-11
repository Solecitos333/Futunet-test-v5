
## 2024-05-11 - [Optimize HTML Escaping]
**Learning:** Using `document.createElement` for escaping HTML strings causes significant performance bottlenecks in hot rendering loops, but replacing it with a regex approach requires explicit handling of falsy values like `0` and `false` to avoid dropping valid inputs by strictly checking for `null`/`undefined`.
**Action:** Replace DOM-based string escaping in hot loops with efficient regex replacements, and explicitly cast variables to strings while allowing intentional falsy values to pass through correctly.
