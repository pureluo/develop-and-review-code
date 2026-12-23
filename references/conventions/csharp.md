# C# 编码约定

适用于 .NET 和 ASP.NET Core 项目。项目已有 `.editorconfig`、分析器配置或统一写法时以项目为准，没有时按 [.NET 官方编码约定](https://learn.microsoft.com/dotnet/csharp/fundamentals/coding-style/coding-conventions) 和 [命名规则](https://learn.microsoft.com/dotnet/csharp/fundamentals/coding-style/identifier-names)。

## 先确认版本

- 从 `.csproj` 的 `TargetFramework`（如 `net8.0`）确认 .NET 版本，C# 语言版本默认跟随它。只用支持的写法：文件范围的命名空间需要 C# 10，类的主构造函数需要 C# 12。
- 确认是否开启了 `<Nullable>enable</Nullable>`，新项目开启。

## 格式和命名

- 4 个空格缩进，大括号单独占一行。用 `dotnet format` 按 `.editorconfig` 格式化，新项目用 `dotnet new editorconfig` 生成一份。
- 类、结构体、记录、方法、属性、事件、枚举、命名空间用 `PascalCase`。接口以 `I` 开头：`IOrderService`。
- 参数、局部变量用 `camelCase`，私有字段用 `_camelCase`。
- 异步方法以 `Async` 结尾：`GetOrderAsync`。
- 一个文件一个类型，文件名与类型名相同。新项目用文件范围的命名空间。
- 成员顺序：字段、构造函数、属性、方法。同一类成员中公有的在前，私有的在后。

## 写法

- 依赖通过构造函数注入，在 `Program.cs` 中注册，按需要选 `AddScoped`、`AddSingleton` 或 `AddTransient`。
- 异步从头到尾用 `async` / `await`，不用 `.Result`、`.Wait()` 阻塞等待。不写 `async void`，事件处理器除外。I/O 方法接收 `CancellationToken` 并往下传。
- 实现了 `IDisposable` 的对象用 `using` 释放。
- 开启可空引用类型后，不用 `!` 压掉警告，正面处理 `null`。
- 只承载数据的类型用 `record`。
- 金额用 `decimal`。时间用 `DateTimeOffset`。项目用 `DateTime` 时统一存 UTC，并确认接口返回的时间带 `Z`：从数据库读出的 `DateTime` 可能没有 UTC 标记。
- 配置用 `IOptions<T>` 绑定，不写死在代码里。
- HTTP 请求通过 `IHttpClientFactory` 或类型化客户端发送，不在每次调用时 `new HttpClient()`。
- 只捕获能处理的异常。重新抛出时写 `throw;`，不写 `throw ex;`，后者会丢掉原来的堆栈。
- 日志用 `ILogger<T>` 的结构化模板：`_logger.LogInformation("订单创建成功, OrderId={OrderId}", orderId);`，不用字符串插值拼日志，不用 `Console.WriteLine` 调试。

## ASP.NET Core

- 控制器继承 `ControllerBase` 并加 `[ApiController]`，或用 Minimal API，跟项目走。
- 控制器不写业务逻辑。业务放在服务中，写成接口 `IXxxService` 加实现 `XxxService`。数据访问用 EF Core 的 `DbContext` 或项目已有的仓储。
- 入参用 DTO，用数据注解或 FluentValidation 校验。不直接返回 EF 实体。
- EF Core 查询不在循环里逐条查数据库，只读查询加 `AsNoTracking()`，过滤条件在数据库端执行，不先把整张表读进内存。
- 统一异常处理用中间件或 `IExceptionHandler`（.NET 8 及以上），返回格式按 [接口设计指南](../api-design.md)，包括参数校验失败时自动返回的 400。

## 注释和测试

- 公共类型和成员写 XML 文档注释 `/// <summary>`。
- 测试框架跟项目走，新项目用 xUnit，模拟对象用 Moq 或 NSubstitute。测试方法命名为 `方法名_场景_预期结果`。

## 写完一个文件后自查

- 命名符合上面的规则：异步方法有 `Async` 后缀，私有字段有 `_` 前缀，接口有 `I` 前缀。
- 没有 `.Result`、`.Wait()` 和 `async void`。
- 没有用 `!` 压掉可空警告，`IDisposable` 对象用了 `using`。
- 日志用结构化模板，没有 `Console.WriteLine` 调试输出。
- 重新抛出用 `throw;`，没有空 catch。
- `dotnet format --verify-no-changes` 通过，`dotnet build` 没有新增警告。
