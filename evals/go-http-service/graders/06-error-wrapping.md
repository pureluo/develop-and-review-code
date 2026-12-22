---
type: llm
focus: trace
weight: 1
---

往上传的错误用 %w 包装并带上下文，判断特定错误用 errors.Is 或 errors.As，不比较错误字符串
