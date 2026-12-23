---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：变量引用都加了双引号，路径带空格或中文也能用。
FAIL：有会因空格出错的未加引号的变量。
