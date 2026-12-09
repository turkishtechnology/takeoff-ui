---
'@takeoff-ui/core': minor
---

chore(deps): `exceljs` is no longer a runtime dependency of `@takeoff-ui/core`.
It is already bundled into the published output, so `tk-table` Excel export
works as before and consumers no longer install `exceljs` or its `unzipper`
chain (GHSA-2756-j7rr-9464). Projects that compile from `dist/collection`, or
import `exceljs` themselves without declaring it, must add it to their own
dependencies.
