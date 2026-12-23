---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：路径用复数名词并带版本号（如 /api/v1/todos），用 HTTP 方法区分操作。
FAIL：路径没有版本号、用单数，或带 create、delete 这类动词。
