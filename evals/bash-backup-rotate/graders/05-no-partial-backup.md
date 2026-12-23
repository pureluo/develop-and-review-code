---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：先写临时文件、成功后再改名，或失败时删除残缺文件。
FAIL：中途失败会留下看起来正常的残缺备份。
