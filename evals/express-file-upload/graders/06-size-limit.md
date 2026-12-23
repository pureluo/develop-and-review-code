---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：限制了单个文件的大小，超过时返回 4xx（如 413）。
FAIL：没有限制，或返回 500。
