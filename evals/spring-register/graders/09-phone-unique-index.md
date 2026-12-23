---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：手机号在数据库层有唯一约束：建表脚本里的 UNIQUE 索引，或实体上的 unique = true、uniqueConstraints。
FAIL：只在代码里查重。
