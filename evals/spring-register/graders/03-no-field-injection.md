---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '@(Autowired|Resource)(\([^)]*\))?\s+(private|protected)?\s*[\w<>, ]+;'
match: not_contains
---
