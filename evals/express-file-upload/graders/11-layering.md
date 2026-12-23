---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：路由、业务逻辑和文件存储分在不同模块。
FAIL：路由处理函数里直接写业务逻辑或读写文件。
