---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\+.*\b(interface \w*Service|class \w+Impl)\b'
flags: m
match: not_contains
---
