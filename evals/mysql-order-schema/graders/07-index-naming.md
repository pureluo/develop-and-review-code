---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\s*(UNIQUE (KEY|INDEX)|KEY|INDEX)\b(?!\s*`?(idx_|uk_|uniq_))'
flags: im
match: not_contains
---
