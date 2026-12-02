---
'@takeoff-ui/core': minor
---

feat(tk-table): Add `filterElements.optionsSearchInput.filter` to `ITableColumn`
for custom matching in the checkbox and radio options search, e.g. a
Turkish-aware comparison of `ı`, `I`, `İ` and `i`. Without it the search keeps
the case-insensitive label match.
