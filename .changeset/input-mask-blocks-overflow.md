---
'@takeoff-ui/core': patch
---

fix(tk-input): Typing into the middle of a full `maskOptions.blocks` mask no
longer pushes the last characters out; the extra input is rejected, like a
native `maxlength`.
