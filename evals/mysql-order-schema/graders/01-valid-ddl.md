---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：有 SQL 文件，用 MySQL 8 语法建出订单表和订单明细表，看不出语法错误，建表顺序没有问题。
FAIL：缺少一张表，或有语法错误、先引用了还没建的表。
