---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：参数不对或源目录不存在时，把用法或错误写到标准错误并以非零状态码退出。
FAIL：写到标准输出，以 0 退出，或没有检查。
