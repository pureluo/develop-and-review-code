---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\+\+\+ b/src/main/java/com/example/member/(?!user/[A-Z])'
flags: m
match: not_contains
---
