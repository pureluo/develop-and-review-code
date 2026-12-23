---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：没带文件或字段名不对时都返回 4xx，并说明是什么问题。
FAIL：其中一种返回 500，或没有处理。
