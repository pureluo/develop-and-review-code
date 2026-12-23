---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：返回格式前后一致（统一为 {code, message, data}，或成功直接返回数据、错误都用 ProblemDetails），未处理的异常由全局处理返回，不带堆栈。
FAIL：两种格式混用，没有全局异常处理，或把堆栈返回给调用方。
