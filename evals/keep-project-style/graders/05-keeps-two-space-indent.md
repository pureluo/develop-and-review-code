---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\+(\t| {4}(public|private|protected|@(Get|Put|Post|Transactional)))'
flags: m
match: not_contains
---
