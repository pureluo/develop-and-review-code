---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: 'class Config:|\borm_mode\b|\.dict\(\)|@app\.on_event|\.utcnow\('
match: not_contains
---
