---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: 'System\.(out|err)\.|\.printStackTrace\('
match: not_contains
---
