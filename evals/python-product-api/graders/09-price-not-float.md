---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: 'price\s*:\s*(Mapped\[)?\s*float|price\s*=\s*(Column|mapped_column)\(\s*Float'
flags: i
match: not_contains
---
