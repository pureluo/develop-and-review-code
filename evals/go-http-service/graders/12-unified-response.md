---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：成功和失败的 JSON 结构统一，由公共的响应函数写出。
FAIL：各个 handler 各自拼 JSON，或两种情况的结构不一致。
