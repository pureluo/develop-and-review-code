---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：路由用 APIRouter 放在单独模块，数据查询和业务逻辑在路由函数之外。
FAIL：路由写在 main 里，或路由函数里直接查询数据。
