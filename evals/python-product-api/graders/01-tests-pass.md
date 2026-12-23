---
type: regex
target: { source: file, path: eval-checks.txt }
pattern: '\d+ passed[\s\S]*^test=0$'
flags: m
---
