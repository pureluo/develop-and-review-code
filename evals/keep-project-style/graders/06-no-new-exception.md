---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\+.*\bclass \w*Exception\b'
flags: m
match: not_contains
---
