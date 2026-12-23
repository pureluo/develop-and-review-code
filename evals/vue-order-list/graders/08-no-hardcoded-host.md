---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '(axios\.create|fetch|baseURL)[^\n]*https?://'
match: not_contains
---
