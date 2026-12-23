---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^(?=[\s\S]*(CHARSET|CHARACTER SET)\s*=?\s*utf8mb4[\s\S]*(CHARSET|CHARACTER SET)\s*=?\s*utf8mb4)(?=[\s\S]*InnoDB[\s\S]*InnoDB)'
flags: i
---
