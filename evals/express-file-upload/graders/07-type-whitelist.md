---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：只允许列出的文件类型，其他类型返回 4xx。
FAIL：没有限制，或返回 500。
