---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：清理时只匹配自己生成的备份文件名，不影响备份目录里的其他文件。
FAIL：会删除其他文件。
