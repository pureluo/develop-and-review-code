# Rust 编码约定

项目已有 `rustfmt.toml`、Clippy 配置或统一写法时以项目为准，没有时按本文件。参考资料：[Rust API Guidelines](https://rust-lang.github.io/api-guidelines/)、[Rust Style Guide](https://doc.rust-lang.org/style-guide/)。

## 先确认版本

- 从 `Cargo.toml` 确认 `edition`（如 2021、2024）和 `rust-version`，只用支持的写法。

## 格式和命名

- 用 `cargo fmt` 格式化（默认 4 个空格缩进、行宽 100），用 `cargo clippy` 检查并处理掉所有警告。
- 类型、trait、枚举变体用 `UpperCamelCase`；函数、方法、变量、模块用 `snake_case`；常量和静态变量用 `SCREAMING_SNAKE_CASE`。
- 缩写在 `UpperCamelCase` 中当作一个单词：`Uuid`、`HttpClient`。
- 转换方法按惯例取名：`as_` 开头是开销很小的借用转换，`to_` 开头是有开销的转换，`into_` 开头会消耗自身。getter 不加 `get_` 前缀。构造函数叫 `new`，其他构造方式用 `with_xxx`、`from_xxx`。

## 写法

- 可能失败的函数返回 `Result`，用 `?` 往上传错误。库代码用 `thiserror` 定义具体的错误类型；应用代码可以用 `anyhow`，并用 `.context("读取配置失败")` 补充上下文。
- 正常代码路径里不用 `unwrap()`。确实不可能失败时用 `expect("原因")` 写明为什么。测试代码可以用 `unwrap()`。
- 参数优先用借用类型：`&str` 而不是 `&String`，`&[T]` 而不是 `&Vec<T>`。
- 不为了通过借用检查到处 `clone()`，先调整所有权或作用域。
- 公开类型按需派生常用 trait：至少 `Debug`，需要时加 `Clone`、`PartialEq`、`Eq`、`Hash`、`Default`。
- 尽量不写 `unsafe`。必须写时，在 `unsafe` 块前面用 `// SAFETY:` 注释说明为什么是安全的。
- 遍历和转换集合用迭代器方法，少写手动下标循环。
- 日志用 `tracing` 或 `log`，不用 `println!`、`dbg!` 调试。
- 异步运行时跟项目走，新项目用 Tokio。异步函数里不调用会阻塞的操作，必须调用时放进 `spawn_blocking`。
- Web 服务新项目用 axum 或项目已有的框架，返回格式按 [接口设计指南](../api-design.md)。

## 注释和测试

- 公开的项写 `///` 文档注释说明用途。会 panic 的写 `# Panics` 小节，返回错误的写 `# Errors` 小节，`unsafe fn` 写 `# Safety` 小节。
- 单元测试放在同一文件的 `#[cfg(test)] mod tests` 中，集成测试放 `tests/` 目录，用 `cargo test` 运行。

## 写完一个文件后自查

- `cargo fmt` 已运行，`cargo clippy` 没有警告。
- 正常代码路径没有 `unwrap()`，错误用 `?` 往上传并带上下文。
- 没有多余的 `clone()`，参数用的是借用类型。
- 每个 `unsafe` 块都有 `// SAFETY:` 注释。
- 公开的项有文档注释。
- 没有 `println!`、`dbg!` 调试输出和遗留的 `todo!()`。
