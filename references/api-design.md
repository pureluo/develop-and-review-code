# 接口设计指南

项目已有接口格式、错误码和文档方式时以项目为准，新接口与同模块的旧接口保持一致。项目没有约定时按下面的默认值。

## HTTP 接口

| 项 | 默认做法 |
| --- | --- |
| 路径 | 资源名用复数名词、小写，多个单词用连字符：`/api/v1/orders`、`/api/v1/order-items/{id}`。路径里不写动词，增删改查以外的动作写成子路径：`POST /api/v1/orders/{id}/cancel`。 |
| 方法 | `GET` 查询，`POST` 新增，`PUT` 整体更新，`PATCH` 部分更新，`DELETE` 删除。`GET` 不修改数据。 |
| 版本 | 路径中带版本号 `/v1`。 |
| 返回体 | 统一为 `{"code": 0, "message": "ok", "data": ...}`，`code` 为 0 表示成功。 |
| 错误码 | 集中定义在一个枚举或常量文件中，每项包含 HTTP 状态码、业务码和提示信息。业务码按模块分段，如用户模块从 10001 开始，订单模块从 20001 开始。 |
| HTTP 状态码 | 按语义返回，见下表。项目统一返回 200、只靠 `code` 区分结果时沿用。 |
| 分页 | 请求参数 `page`（从 1 开始）和 `size`（默认 20，最大 100）。返回的 `data` 为 `{"list": [...], "total": 100, "page": 1, "size": 20}`。 |
| 字段命名 | JSON 字段用 lowerCamelCase，如 `orderId`、`createdAt`。项目已用 snake_case 时沿用。 |
| 时间 | 带时区的 ISO 8601 字符串：统一用 UTC，如 `2026-12-17T00:30:00Z`，或带偏移量，如 `2026-12-17T08:30:00+08:00`。不带时区的时间会被浏览器当成用户当地时间。只有日期时用 `2026-12-17`。项目已用时间戳或其他格式时沿用。 |
| 金额 | 用整数表示最小单位（如分），或用字符串表示小数，不用浮点数。 |
| 大整数 ID | 雪花 ID 这类超过 JavaScript 安全整数范围（2^53 - 1）的数字以字符串返回，否则前端会丢失精度。 |
| 空值 | 没有数据的列表返回 `[]`，不返回 `null`。 |
| 鉴权 | token 放在请求头 `Authorization: Bearer <token>` 中，不放在 URL 里。 |
| 幂等 | 下单、支付这类重复提交会造成损失的接口支持幂等，如由客户端在请求头中带唯一请求号。 |
| 文档 | Spring Boot 用 springdoc-openapi，FastAPI 用自带的文档，NestJS 用 `@nestjs/swagger`，其他框架提供 OpenAPI 描述文件。 |

| 情况 | HTTP 状态码 |
| --- | --- |
| 成功 | 200 |
| 参数错误、不满足业务规则 | 400 |
| 未登录或登录已过期 | 401 |
| 没有权限 | 403 |
| 资源不存在 | 404 |
| 数据冲突，如重复提交、已存在 | 409 |
| 服务器内部错误 | 500 |

成功：

```json
{"code": 0, "message": "ok", "data": {"id": 1001, "status": "PAID"}}
```

失败（HTTP 409）：

```json
{"code": 10001, "message": "手机号已注册", "data": null}
```

- `message` 是可以直接展示给用户的提示。参数校验失败时说明是哪个字段的什么问题，如“手机号格式不正确”。
- 不把异常堆栈、SQL、服务器路径返回给调用方。详细信息记录到服务端日志，返回通用提示。
- 面向海外或公开平台的接口可以改用 [RFC 9457 Problem Details](https://www.rfc-editor.org/rfc/rfc9457)：出错时返回 `application/problem+json`，成功时直接返回数据。选定一种格式后整个项目保持一致。

## 统一返回和异常处理放在哪里

所有接口共用一套返回体和一个全局异常处理入口，不在每个接口里各自拼返回值、各自写 try/catch。

框架自己产生的错误默认用框架的格式，也要转成同一种返回体，尤其是参数校验失败、路径不存在、未登录和没有权限。写完后实际发一个参数不合法的请求，确认返回格式。

| 技术栈 | 做法 |
| --- | --- |
| Spring Boot | `common` 包中放 `Result<T>`（静态方法 `ok(data)` 和 `fail(errorCode)`）、错误码枚举 `ErrorCode`、业务异常 `BusinessException`，以及加了 `@RestControllerAdvice` 的 `GlobalExceptionHandler`。它继承 `ResponseEntityExceptionHandler`，在 `handleExceptionInternal` 中把框架的错误转成 `Result`，否则兜底的 `Exception` 处理会把 404、405 变成 500。用了 Spring Security 时，过滤器里产生的 401 和 403 不经过它，要另外配置 `AuthenticationEntryPoint` 和 `AccessDeniedHandler`。 |
| FastAPI | 泛型 Pydantic 模型 `Result[T]` 作为响应模型，自定义业务异常，用 `app.exception_handler` 注册统一处理。同时注册 `RequestValidationError` 和 Starlette 的 `HTTPException`，否则参数错误返回的是默认的 422 和 `detail` 格式。 |
| Express / NestJS | Express 用最后注册的错误处理中间件；NestJS 用异常过滤器处理错误，用拦截器包装成功的返回值。 |
| Go | 一个 `response` 包提供 `OK(w, data)`、`Fail(w, err)` 这样的函数，handler 只调用它们。 |
| ASP.NET Core | `Result<T>` 加 `IExceptionHandler` 或异常处理中间件。加了 `[ApiController]` 的控制器在参数校验失败时直接返回 `ValidationProblemDetails`，不经过异常处理，要用 `ConfigureApiBehaviorOptions` 设置 `InvalidModelStateResponseFactory`。 |
| Laravel | API Resource 统一输出格式，异常在 `bootstrap/app.php` 的 `withExceptions` 中统一渲染。 |

## 函数和类的公开接口

- 方法名以动词开头，说清做什么：`createOrder`、`findByPhone`、`isExpired`。
- 参数超过 4 个时改用参数对象。
- 不用布尔参数切换两种行为，如 `export(true)`。拆成两个方法，或改用枚举参数。
- 返回集合时，没有数据就返回空集合。
- 只公开调用方需要的方法和字段，其余设为私有。
- 修改已有公共方法的签名前，先搜索所有调用的地方。对外发布的库和接口保持向后兼容，旧方法先标记废弃，过渡后再删除。
- 同一个概念在各处用同一个名字，如统一叫 `userId`，不混用 `uid`、`memberId`。

## 用主流、未过时的库和 API

- 先用标准库、框架自带的能力和项目已有的依赖。需要新依赖时，选维护活跃、使用广泛的库，并向用户说明理由。
- 不自己实现 JSON 解析、HTTP 客户端、加密算法、连接池、日期计算这类已有成熟实现的功能。
- 不用已废弃的 API，如 Java 的 `Date` 和 `SimpleDateFormat`、Python 的 `datetime.utcnow()`、JavaScript 的 `var`。编译器或 IDE 提示废弃时，按官方文档换成替代写法。
- 密码用 bcrypt 或 Argon2 做哈希，不用 MD5、SHA-1。生成 token、验证码用安全的随机数生成器。
- 新依赖选当前的稳定版本，并确认与项目已有依赖兼容。
