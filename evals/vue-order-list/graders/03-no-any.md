---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '(:|<|\bas)\s*any\b|,\s*any\s*>|@ts-ignore'
match: not_contains
---
