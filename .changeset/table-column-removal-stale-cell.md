---
'@takeoff-ui/core': patch
---

fix(tk-table): Removing a column at runtime no longer leaves the last column's
values behind in an extra cell at the end of each row. Body cells are now
matched by column `field` instead of by position. Switching a column to
`editable` or `expander` at runtime no longer keeps the old text next to the new
control.
