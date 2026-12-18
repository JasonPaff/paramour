---
"paramour": patch
---

`formatCodecDescription` now quotes a default whose wire form is empty or starts or ends with whitespace. `paramour list` used to print an empty-string default as `(default: )` and now prints `(default: "")`. The devtools panel shows `=""`.
