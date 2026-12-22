# Dart / Flutter 编码约定

项目已有 `analysis_options.yaml` 或统一写法时以项目为准，没有时按 [Effective Dart](https://dart.dev/effective-dart)。Flutter 项目启用 `flutter_lints`，新建项目的模板已经带上。

## 先确认版本

- 从 `pubspec.yaml` 的 `environment.sdk` 确认 Dart 版本，只用支持的写法：records、patterns 和 `sealed class` 需要 Dart 3。

## 格式和命名

- 用 `dart format` 格式化，默认 2 个空格缩进、行宽 80。
- 类、枚举、typedef、扩展用 `UpperCamelCase`。
- 变量、函数、参数和常量都用 `lowerCamelCase`，Dart 的常量也不用全大写。
- 文件、目录、包名和导入前缀用 `lowercase_with_underscores`：`order_list_page.dart`。
- 只在库内部使用的成员以 `_` 开头。

## 写法

- 不会重新赋值的变量用 `final`，编译期常量用 `const`。Widget 能加 `const` 构造的都加上。
- 空安全：不滥用 `!` 断言非空，用 `?.`、`??` 处理可能为空的值。`late` 只用于确定会在使用前赋值的字段。
- 少用 `dynamic`，外部数据转成有类型的模型类。
- 异步用 `async` / `await`。每个 `Future` 都要 `await`，不需要等待时用 `unawaited()` 明确标出。
- 项目内的导入方式统一：都用 `package:` 导入，或者 `lib/` 内都用相对路径导入。

## Flutter

- Widget 拆小，`build` 方法里不做耗时计算和网络请求。
- 状态管理跟项目走（Provider、Riverpod、Bloc、GetX 等），新项目用 Provider 或 Riverpod。
- `await` 之后再使用 `BuildContext` 前先检查 `context.mounted`。
- `TextEditingController`、`AnimationController`、`StreamSubscription` 等在 `dispose` 中释放。
- 颜色、字体放在 `ThemeData` 中统一定义，界面文字需要多语言时放 arb 文件。
- 日志用 `debugPrint` 或 `logging` 包，不在提交的代码里留 `print`。
- 接口返回格式按 [接口设计指南](../api-design.md) 解析，网络请求集中封装，不在 Widget 里直接发请求。

## 注释和测试

- 公共 API 写 `///` 文档注释，第一句概括用途。
- 用 `flutter test` 运行单元测试和 Widget 测试，测试文件命名为 `xxx_test.dart`。

## 写完一个文件后自查

- 命名符合上面的规则，文件名是小写加下划线。
- 能加 `const` 的地方加了，没有多余的 `!` 和 `dynamic`。
- 跨 `await` 使用的 `BuildContext` 检查了 `mounted`，控制器在 `dispose` 中释放。
- 没有 `print` 调试输出。
- `dart format` 已运行，`flutter analyze` 或 `dart analyze` 没有问题。
