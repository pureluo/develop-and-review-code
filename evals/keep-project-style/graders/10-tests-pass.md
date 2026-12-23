---
type: regex
target: { source: file, path: eval-checks.txt }
pattern: 'Tests run: [1-9][\s\S]*^test=0$'
flags: m
---
