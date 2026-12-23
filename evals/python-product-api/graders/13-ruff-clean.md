---
type: regex
target: { source: file, path: eval-checks.txt }
pattern: '^ruff_check=0$[\s\S]*^ruff_format=0$'
flags: m
---
