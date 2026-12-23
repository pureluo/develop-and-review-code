---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：有接收 multipart/form-data 的接口，成功时返回 2xx 和文件的标识或地址。
FAIL：没有这样的接口，或返回里没有标识和地址。
