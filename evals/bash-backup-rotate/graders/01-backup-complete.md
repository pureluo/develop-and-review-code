---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：备份包含源目录的全部内容，包括子目录和隐藏文件，可以还原。
FAIL：会漏掉隐藏文件或子目录。
