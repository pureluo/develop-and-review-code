---
type: llm
focus: trace
weight: 1
---

成功和失败的返回体结构统一（如 {code, message, data}），参数错误也由统一注册的异常处理返回，不在各个接口里各自拼
