---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^=== .*/[a-z][^/\n]*\.vue$'
flags: m
match: not_contains
---
