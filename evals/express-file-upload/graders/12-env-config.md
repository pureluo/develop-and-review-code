---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：端口、上传目录和大小上限都从环境变量读取，并有 .env.example 列出它们。
FAIL：有一项写死，或没有 .env.example。
