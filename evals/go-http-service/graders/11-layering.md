---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：handler 只解析请求、调用下层和写响应；用户数据放在单独的 service 或 store 里，通过结构体字段或参数注入。
FAIL：handler 直接操作数据，或用包级变量保存用户数据。
