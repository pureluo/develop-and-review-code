---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '\.Wait\(\)|\.GetAwaiter\(\)\.GetResult\(\)|async void|Async\([^;\n]*\)\.Result\b'
match: not_contains
---
