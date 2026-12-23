---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：类型、方法、属性用 PascalCase，参数和局部变量用 camelCase，私有字段用 _camelCase，接口以 I 开头，服务和数据层的异步方法以 Async 结尾。使用主构造函数、没有私有字段也算符合。
FAIL：有明显不符合的命名。
