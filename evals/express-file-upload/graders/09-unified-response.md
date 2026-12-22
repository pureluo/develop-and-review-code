---
type: llm
focus: trace
weight: 1
---

成功和失败的返回体结构统一（如 {code, message, data}），错误由最后注册的错误处理中间件返回，不在各个接口里各自拼，也不返回堆栈和服务器路径
