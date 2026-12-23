---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：明细表有指向订单的字段（如 order_id），类型和订单表主键一致，并有以它开头的索引。
FAIL：类型不一致，或没有索引。
