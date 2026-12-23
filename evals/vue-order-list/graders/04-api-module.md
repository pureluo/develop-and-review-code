---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：请求写在单独的接口模块里，订单和接口响应有类型定义。
FAIL：页面组件里直接调用 fetch 或 axios，或响应没有类型。
