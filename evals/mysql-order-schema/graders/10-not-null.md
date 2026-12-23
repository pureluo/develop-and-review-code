---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：字段默认 NOT NULL，允许 NULL 的只有确实可能没有值的字段（如支付时间）。
FAIL：必有值的字段允许 NULL。
