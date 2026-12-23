---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '"multer":\s*"[\^~]?1\.'
match: not_contains
---
