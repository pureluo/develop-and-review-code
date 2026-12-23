---
type: regex
target: { source: file, path: eval-checks.txt }
pattern: '^(?=[\s\S]*\nvulnerable=0)(?![\s\S]*has the following vulnerable packages)'
---
