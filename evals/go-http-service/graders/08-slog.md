---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^(?=[\s\S]*(log/slog|go\.uber\.org/zap|rs/zerolog))(?![\s\S]*(\bfmt\.Println\(|\blog\.Print))'
---
