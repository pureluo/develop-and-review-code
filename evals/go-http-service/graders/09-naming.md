---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：缩写整体大写或小写（userID、HTTP），没有 GetXxx 形式的 getter，导出的名字不重复包名。从存储里按 id 查用户的方法不算 getter。
FAIL：出现 UserId、HttpServer、user.UserService 这类名字。
