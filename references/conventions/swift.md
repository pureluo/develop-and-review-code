# Swift 编码约定

适用于 iOS、macOS 应用和 Swift 包。项目已有 SwiftLint、swift-format 配置或统一写法时以项目为准，没有时按 [Swift API 设计指南](https://www.swift.org/documentation/api-design-guidelines/)。

## 先确认版本

- 从 Xcode 工程或 `Package.swift` 确认 Swift 版本和最低支持的系统版本，只用支持的 API。调用更高版本系统才有的 API 时用 `if #available` 判断。

## 格式和命名

- 4 个空格缩进，与 Xcode 默认一致。需要持续维护的新项目用 SwiftLint 检查；如果用 swift-format 格式化，在 `.swift-format` 中把缩进设为 4 个空格，它默认是 2 个。
- 类型和协议用 `UpperCamelCase`，其余都用 `lowerCamelCase`。缩写整体大写或整体小写：`userID`、`URLSession`、`htmlString`。
- 名字在调用处读起来要通顺：`remove(at: index)`、`move(from: a, to: b)`。参数标签用来让调用处更清楚，不重复类型名。
- 布尔属性读起来像判断：`isEmpty`、`hasPermission`。表示能力的协议用 `able`、`ible` 结尾：`Equatable`。

## 写法

- 默认用 `let`，需要修改时才用 `var`。默认用 `struct`，需要引用语义或继承时才用 `class`，不打算被继承的类加 `final`。
- 可选值用 `if let`、`guard let`、`??` 解包，不用 `!` 强制解包，也不用 `try!`。
- 条件不满足就退出的地方用 `guard`，减少嵌套。
- 错误用 `throws` 抛出、`do` / `catch` 处理，自定义错误类型遵循 `Error` 协议，常写成枚举。
- 异步用 `async` / `await`。更新界面的代码在 `@MainActor` 上执行。
- 闭包被对象持有时用 `[weak self]` 捕获，避免循环引用。
- 访问控制从严：只在本类型使用的成员标 `private`，对外提供的才不加限制或标 `public`。
- 按协议把实现拆到扩展中，用 `// MARK: -` 分组。
- 日志用 `Logger`（OSLog），不在提交的代码里留 `print`。
- SwiftUI 视图保持小而专一，业务逻辑放在模型或 ViewModel 中。状态用 `@State`、`@Binding`，可观察对象在 iOS 17 及以上用 `@Observable`，更低版本用 `ObservableObject`。

## 注释和测试

- 公共 API 写 `///` 文档注释。
- 测试框架跟项目走：XCTest，或 Xcode 16 及以上的 Swift Testing。

## 写完一个文件后自查

- 没有 `!` 强制解包、`try!` 和 `print` 调试输出。
- 命名符合上面的规则，调用处读起来通顺。
- 被对象持有的闭包用了 `[weak self]`，界面更新在主线程。
- 公共 API 有文档注释。
- SwiftLint 或 swift-format 已运行；都没有时，手工确认是 4 空格缩进。
