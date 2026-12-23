---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\s*var\s+\w+\s*=|(:|<|\bas)\s*any\b|catch\s*(\([^)]*\))?\s*\{\s*\}|console\.log\((?![^\n]*(listen|port|http|启动|监听))'
flags: m
match: not_contains
---
