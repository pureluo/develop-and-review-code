# Go 编码约定

项目已有 golangci-lint 配置或统一写法时以项目为准，没有时按本文件。参考资料：[Effective Go](https://go.dev/doc/effective_go)、[Go Code Review Comments](https://go.dev/wiki/CodeReviewComments)。

## 先确认版本

- 从 `go.mod` 的 `go` 指令确认版本，只用该版本支持的写法：泛型需要 1.18，`log/slog` 需要 1.21，`for i := range n` 和标准库路由的方法、路径参数匹配需要 1.22。
- 依赖用 Go modules 管理，改完依赖运行 `go mod tidy`。

## 格式和命名

- 用 `gofmt` 格式化，用 `goimports` 整理导入。Go 统一用 Tab 缩进，没有行宽限制，过长的行按语义换行。需要持续维护的新项目加 golangci-lint 做检查。
- 包名是简短的小写单词，不用下划线和大写字母，也不用 `util`、`common`、`base` 这类看不出内容的名字。
- 导出的名字首字母大写，不导出的小写，都用驼峰，不用下划线。
- 缩写整体大写或整体小写：`userID`、`HTTPServer`、`urlPath`，不写 `UserId`、`HttpServer`。
- 名字不重复包名：写 `order.Service`，不写 `order.OrderService`。getter 不加 `Get`：写 `Owner()`，setter 写 `SetOwner()`。
- 只有一个方法的接口用方法名加 `er`：`Reader`、`Notifier`。
- 作用域越小名字越短，循环变量可以用 `i`、`v`。方法接收者用类型名的一两个字母，同一类型的所有方法保持一致，不用 `this`、`self`。

## 写法

- 错误作为最后一个返回值，调用后马上检查。不用 `_` 丢弃错误。
- 往上传错误时补充上下文：`fmt.Errorf("查询订单 %d: %w", id, err)`。判断错误用 `errors.Is`、`errors.As`，不比较错误字符串。
- 错误信息小写开头，结尾不加标点，因为它常被拼到别的信息里。
- 不用 `panic` 处理普通错误。
- 需要取消或超时控制的函数，第一个参数是 `ctx context.Context`。不把 Context 存进结构体。
- 接口在使用的一方定义，只包含用到的方法。函数参数用接口，返回值用具体类型。
- 每个 goroutine 都要有退出方式：用 Context 或 channel 通知退出，用 `sync.WaitGroup` 或 `errgroup` 等待结束。共享数据用 `sync.Mutex` 保护，或改为通过 channel 传递。
- 打开的资源在检查完错误后立即 `defer` 关闭：`defer f.Close()`。
- 日志用 `log/slog` 或项目已用的 zap、zerolog，不用 `fmt.Println` 调试。
- 少用包级变量，依赖通过结构体字段或参数传入。
- 已知长度的切片用 `make([]T, 0, n)` 预分配。

## Web 服务

- 目录按 [目录布局指南](../layouts.md) 中的 Go 部分。
- 分为 handler、service、repository 三层，handler 只负责解析请求、调用 service、写响应。
- 框架跟项目走，新项目用标准库 `net/http`（1.22 及以上）或 Gin。数据库访问跟项目走，常见的是 `database/sql` 加 sqlx，或 GORM。
- 返回格式按 [接口设计指南](../api-design.md)，在一个响应函数里统一写出，不在每个 handler 里各自拼。

## 注释和测试

- 导出的名字都写文档注释，以名字开头：`// CreateOrder 创建订单并扣减库存。`
- 测试文件命名为 `xxx_test.go`，测试函数为 `TestXxx`。多组输入写成表驱动测试，用 `t.Run` 区分子用例。用标准库 `testing`，项目已用 testify 时沿用。
- 运行 `go vet ./...` 和 `go test ./...`，有并发的代码加 `-race`。

## 写完一个文件后自查

- `gofmt`、`goimports` 已运行，`go vet` 没有报错。
- 没有被丢弃的错误，往上传的错误用 `%w` 包装并带上下文。
- 缩写的大小写正确，没有 `GetXxx` 形式的 getter，名字不重复包名。
- 每个 goroutine 都有退出方式，资源用 `defer` 关闭。
- 导出的名字有文档注释。
- 没有 `fmt.Println` 调试输出，没有用 `panic` 处理普通错误。
