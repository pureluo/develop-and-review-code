---
type: regex
target: { source: file, path: eval-bundle.txt }
pattern: '^\s*(create table|primary key|unique key|insert into|select )'
flags: m
match: not_contains
---
