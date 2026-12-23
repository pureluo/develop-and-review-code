---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：上传接口的路径用复数名词并带版本号，如 POST /api/v1/files。
FAIL：没有版本号，或用 /upload 这类动词。
