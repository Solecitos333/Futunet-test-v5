## 2024-05-24 - Array Chain Optimization in Supplier Inventory
**Learning:** In performance hot paths like data feed parsing (`buildSupplierProducts` and normalizers), chaining `.map().filter().slice()` causes unnecessary intermediate array allocations, slowing down processing of large inventory feeds.
**Action:** Replace chained array functions with single-pass `for...of` loops, maintaining semantics while terminating early when possible.
