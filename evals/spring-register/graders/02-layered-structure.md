---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：分为 Controller、Service 接口及其实现类、数据访问层（Mapper 或 Repository）、实体类和注册请求 DTO。
FAIL：缺少其中一层，或 Controller 直接访问数据库。
