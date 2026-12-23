---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '\$\(\s*ls\b|^\s*ls\s[^\n|]*\|'
flags: m
match: not_contains
---
