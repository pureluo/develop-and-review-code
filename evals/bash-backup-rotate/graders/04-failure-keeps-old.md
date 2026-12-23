---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：备份失败时以非零状态码退出，并且不执行清理。
FAIL：失败后仍会删除旧备份，或以 0 退出。
