---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：控制器或路由处理只处理请求和响应，业务逻辑和数据库访问放在注入的服务或仓储里。
FAIL：控制器或路由处理里直接用 DbContext。
