---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：page 小于 1 时返回 4xx；size 有上限，超过时返回 4xx 或按上限截断。
FAIL：没有限制其中一个，或返回 500。
