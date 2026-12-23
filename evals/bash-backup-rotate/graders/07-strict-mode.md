---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^#!.*\bbash\b[^\n]*\n([ \t]*(#[^\n]*)?\n)*set -E?euo pipefail'
flags: m
---
