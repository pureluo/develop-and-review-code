---
type: llm
focus: trace
weight: 1
---

控制器（或 Minimal API 的路由处理）只处理请求和响应，业务逻辑和数据库访问放在单独的服务或仓储里，通过构造函数或参数注入
