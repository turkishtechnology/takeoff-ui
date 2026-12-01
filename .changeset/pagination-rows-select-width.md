---
'@takeoff-ui/core': patch
---

fix(tk-pagination): The rows-per-page select grows with its longest option, so
four-digit sizes such as `1000` are no longer clipped. Options up to three
digits keep the previous 75px width.
