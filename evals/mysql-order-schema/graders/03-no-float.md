---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '\b(FLOAT|DOUBLE)\b'
flags: i
match: not_contains
---
