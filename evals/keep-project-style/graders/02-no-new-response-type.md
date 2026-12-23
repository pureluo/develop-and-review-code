---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\+.*\b(class|record) (Result|\w*Response)<'
flags: m
match: not_contains
---
