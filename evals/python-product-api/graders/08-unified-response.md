---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：成功和失败的返回体结构统一，参数错误也由统一注册的异常处理返回。
FAIL：参数错误用的是 FastAPI 默认的 detail 格式而成功用另一种，或在各接口里各自拼。
