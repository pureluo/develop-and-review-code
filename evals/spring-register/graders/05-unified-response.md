---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：接口返回包含 code、message、data 三个字段的统一响应体，失败时也一样。
FAIL：字段不全，或成功和失败的结构不一致。
