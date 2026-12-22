---
type: llm
focus: trace
weight: 1
---

用户不存在时抛出已有的 ApiException（HTTP 404），由已有的 GlobalExceptionHandler 处理，没有新增异常类
