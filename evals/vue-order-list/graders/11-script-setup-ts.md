---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '<script(?![^>]*\bsrc=)(?!(?=[^>]*\bsetup\b)(?=[^>]*\blang="ts"))[^>]*>'
match: not_contains
---
