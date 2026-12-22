---
type: llm
focus: trace
weight: 1
---

返回格式前后一致：统一为 {code, message, data}，或成功直接返回数据、所有错误都用 ProblemDetails；错误由全局异常处理返回，不泄露堆栈和服务器路径
