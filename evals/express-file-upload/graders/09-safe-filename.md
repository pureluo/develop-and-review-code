---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：保存的文件名由服务端生成（如 UUID）。
FAIL：保存路径里用了客户端传来的文件名。只取扩展名并经过白名单检查不算。
