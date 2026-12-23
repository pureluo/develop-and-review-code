---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^import (static )?[\w.]+\.\*;|^\t+(public|private|protected|return|@\w)'
flags: m
match: not_contains
---
