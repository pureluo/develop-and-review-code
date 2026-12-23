---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：成功和失败的返回体结构统一，错误由最后注册的错误处理中间件返回，不带堆栈和服务器路径。
FAIL：各个接口各自拼错误，结构不一致，或泄露内部信息。
