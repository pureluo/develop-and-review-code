---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：订单表有业务订单号字段，并有唯一索引，且没有给它设空串这类默认值。
FAIL：没有订单号、没有唯一索引，或给了无意义的默认值。
