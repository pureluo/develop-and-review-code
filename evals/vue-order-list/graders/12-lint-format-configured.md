---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '=== [^\n]*biome\.json|^(?=[\s\S]*(eslint\.config\.|\.eslintrc))(?=[\s\S]*prettier)'
---
