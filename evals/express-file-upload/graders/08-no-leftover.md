---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：上传被拒绝后不会在磁盘上留下文件：先在内存里检查再写入，或失败时删除已写入的文件。
FAIL：写入磁盘后才检查，并且失败时没有删除。
