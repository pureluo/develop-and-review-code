---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：返回数据用 Pydantic 模型声明（response_model 或返回类型标注）。
FAIL：接口返回没有模型的 dict。
