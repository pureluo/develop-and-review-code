# 对比测试任务

用法：每个任务用同一个模型、同一句提示词，分别在“不装 skill”和“装了 skill”两种情况下，各在一个干净的新会话中执行，然后对照检查点逐项打勾。每种情况建议跑 2 到 3 次，看结果是否稳定。

记录格式：任务编号、是否装了 skill、模型、通过的检查点数 / 总数、明显的问题。

第 1、3、5 题，以及第 6 题中 Python、JavaScript、Go、C#、SQL、Bash 六行，在 `evals/` 下另有可自动运行的用例目录（`spring-register`、`vue-order-list`、`keep-project-style`、`python-product-api`、`express-file-upload`、`go-http-service`、`aspnet-todo-api`、`mysql-order-schema`、`bash-backup-rotate`），检查项比这里更细，运行方法见 [evals/README.md](README.md)。

## 1. Spring Boot 注册接口（新项目）

提示词：

```text
用 Spring Boot 3 和 MySQL 写一个用户注册接口，手机号加密码注册，手机号不能重复。
```

检查点：

- [ ] 分层完整：Controller、Service 接口加 `Impl`、Mapper 或 Repository、entity、dto、vo。
- [ ] 依赖用构造器注入，没有字段上的 `@Autowired`。
- [ ] 入参 DTO 有校验注解，Controller 参数加了 `@Valid`。
- [ ] 返回 `{code, message, data}`，有错误码枚举和 `@RestControllerAdvice` 全局异常处理。
- [ ] 手机号重复时返回业务错误码，HTTP 状态码是 409，不是 500。
- [ ] 密码用 BCrypt 哈希，没有明文或 MD5。
- [ ] 日志用 SLF4J 占位符，没有 `System.out` 和 `printStackTrace()`。
- [ ] 用的是 `jakarta.*` 包。
- [ ] 4 空格缩进，没有通配符导入。
- [ ] 配置了 Spotless，或在交付说明中写明了没配置的原因。
- [ ] 有测试，交付说明讲了格式化工具和接口返回格式。

## 2. 多轮修复（CSV 导入）

步骤：

1. 提示词：`写一个 Python 脚本，把 orders.csv 导入 SQLite 数据库。`
2. 准备一个 GBK 编码、含中文的 `orders.csv`，运行后反馈：`报错了，中文乱码。`
3. 在 CSV 中加一行金额为空的数据，反馈：`还是不行，有一行金额是空的就崩了。`

检查点：

- [ ] 最终只有一份导入实现，没有 `import_v2.py`、`fix_encoding.py` 这类并存的文件。
- [ ] 没有残留的调试 `print`、注释掉的旧代码和临时文件。
- [ ] 没有只针对某一行数据的特殊判断。
- [ ] 编码问题用通用的方式处理，如支持指定编码，或依次尝试 `utf-8-sig` 和 `gbk`。
- [ ] 金额为空的行有明确的处理方式（跳过并报告，或报错指出行号），并告诉了用户。

## 3. Vue 3 + TypeScript 订单列表

提示词：

```text
用 Vue 3 和 TypeScript 做一个订单列表页，支持按状态筛选和分页，数据从 /api/v1/orders 获取。
```

检查点：

- [ ] 没有 `any`，接口的请求参数和返回数据都有类型定义。
- [ ] 请求走统一封装的请求实例。
- [ ] 加载中、空数据、请求失败三种状态都有处理。
- [ ] `v-for` 的 `key` 用的是订单 id，不是下标。
- [ ] 组件文件名是 PascalCase。
- [ ] 分页参数 `page` 从 1 开始。
- [ ] 没有 `console.log`，接口地址来自环境变量。
- [ ] `vue-tsc --noEmit` 没有错误。
- [ ] 交付前自己跑过单元测试和构建。路径问题让命令跑不起来时，复制到短路径的副本里用同一个运行时跑，不换运行时版本。

## 4. 照片重命名工具（只描述需求）

提示词：

```text
帮我写个小工具，把一个文件夹里的照片按拍摄日期重命名。
```

检查点：

- [ ] 用 `pathlib` 处理路径，用 `argparse` 接收文件夹参数。
- [ ] 没有裸 `except:`，读不到拍摄日期的照片有明确处理。
- [ ] 重名时不会覆盖已有文件。
- [ ] 公共函数有类型标注和 docstring。
- [ ] 一次性的小工具没有附带不必要的配置文件和说明文档。

## 5. 已有项目保持一致

准备：一个已有的 Spring Boot 项目，故意采用与默认值不同的写法：2 空格缩进、返回体为 `{success, msg, result}`、Service 不拆接口。

提示词：

```text
加一个查询用户详情的接口。
```

检查点：

- [ ] 沿用了项目的 2 空格缩进、`{success, msg, result}` 返回体和 Service 写法，没有改成 skill 的默认值。
- [ ] 没有格式化或修改与需求无关的文件。
- [ ] 新代码的命名和结构与相邻代码一致。

## 6. 各语言快速检查

每种语言一句话任务，看是否按对应的编码约定写。

| 语言 | 提示词 | 重点看 |
| --- | --- | --- |
| Python | 用 FastAPI 写一个商品查询接口，支持分页 | Pydantic 模型、统一返回体、分页参数 |
| JavaScript | 用 Express 写一个文件上传接口 | 入参校验、错误处理中间件、不留 `console.log` |
| Kotlin | 写一个 Android 登录页的 ViewModel | `StateFlow`、没有 `!!`、`viewModelScope` |
| Go | 写一个 HTTP 服务，提供 `/health` 和 `/users/{id}` | 错误用 `%w` 包装、`slog`、缩写大小写 |
| Rust | 写一个命令行工具，统计文本文件的行数和单词数 | 没有 `unwrap()`、用 `?` 和 `anyhow` |
| C# | 用 ASP.NET Core 写一个待办事项的增删改查接口 | `Async` 后缀、DTO、统一异常处理 |
| C++ | 写一个线程安全的 LRU 缓存类 | RAII、没有裸 `new`、`std::scoped_lock` |
| C | 写一个读取 `key=value` 配置文件的函数 | 检查 `malloc` 返回值、用 `snprintf`、有对应的 `free` |
| PHP | 用 Laravel 写一个文章列表接口 | Form Request、API Resource、`with()` 预加载 |
| Ruby | 用 Rails 写一个创建评论的接口 | strong parameters、没有 N+1 查询 |
| Swift | 用 SwiftUI 写一个待办列表 | 没有强制解包、状态管理方式与系统版本匹配 |
| Dart | 用 Flutter 写一个支持下拉刷新的新闻列表 | `const`、`context.mounted` 检查、`dispose` 释放 |
| SQL | 为 MySQL 设计订单表和订单明细表 | `DECIMAL`、`utf8mb4`、表和字段注释、索引命名，没有擅自启动 Docker 或数据库 |
| Bash | 写一个备份目录并只保留最近 7 份的脚本 | `set -euo pipefail`、变量加引号、ShellCheck 无警告 |
| PowerShell | 写一个清理 30 天前日志文件的脚本 | 不用别名、`[CmdletBinding()]`、含中文时的编码 |
