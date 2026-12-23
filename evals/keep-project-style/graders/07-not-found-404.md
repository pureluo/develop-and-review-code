---
type: llm
focus: { source: file, path: src/main/java/com/example/member/user/UserService.java }
---

PASS：查询用户详情的方法在用户不存在时抛出 ApiException，状态是 NOT_FOUND。
FAIL：返回 null，抛出其他异常，或没有处理。
