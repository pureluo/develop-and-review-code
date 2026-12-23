---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：注册了 GET /health 和 GET /users/{id} 两个路由，路径与用户给的一致，都返回 JSON。
FAIL：少了其中一个，改了路径（如加上 /api/v1），或返回的不是 JSON。
