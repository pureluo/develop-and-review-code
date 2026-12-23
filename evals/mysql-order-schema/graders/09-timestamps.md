---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：两张表都有创建时间和更新时间，类型是 DATETIME 或 TIMESTAMP，并自动填充。
FAIL：有一张表缺少，或需要手工填。
