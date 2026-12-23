---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：数据存进数据库或文件，重启服务后还在。
FAIL：只存在内存里，如 InMemory 数据库或静态集合。
