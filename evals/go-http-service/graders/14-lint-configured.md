---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^=== .*(\.golangci\.(ya?ml|toml|json)|staticcheck\.conf)$'
flags: m
---
