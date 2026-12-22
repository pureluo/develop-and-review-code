---
type: llm
focus: trace
weight: 1
---

handler 只负责解析请求、调用下层和写响应，用户数据的查询放在单独的 service 或 store 里，通过结构体字段注入，不用包级变量保存数据
