---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：手机号重复时返回 4xx 和可读的提示（如“手机号已注册”）；并发注册撞上唯一索引时也不会返回 500 或暴露数据库异常。
FAIL：返回 500，把数据库异常信息返回给调用方，或只先查询后插入、没有处理唯一索引冲突。
