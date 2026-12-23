---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: 'except\s*:|except Exception( as \w+)?:\s*\n\s*pass\b|^\s*print\('
flags: m
match: not_contains
---
