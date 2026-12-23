---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：用户不存在时返回 404，id 格式不对时返回 400。
FAIL：其中一种情况返回 200 或 500，或没有处理。
