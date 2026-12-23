---
type: regex
target: { source: file, path: eval-checks.txt }
pattern: '(Passed:\s*[1-9]|succeeded:\s*[1-9])[\s\S]*^test=0$'
flags: m
---
