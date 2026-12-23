---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：标题为空或过长时返回 4xx，并说明是哪个字段的问题。
FAIL：没有校验其中一种，或返回 500。
