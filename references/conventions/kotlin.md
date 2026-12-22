# Kotlin 编码约定

适用于 Kotlin/JVM、Android 和用 Kotlin 写的 Spring Boot 项目。项目已有 ktlint、detekt 配置或统一写法时以项目为准，没有时按 [Kotlin 官方编码约定](https://kotlinlang.org/docs/coding-conventions.html)，Android 项目同时参考 [Android Kotlin 风格指南](https://developer.android.com/kotlin/style-guide)。Spring Boot 的分层、命名和接口写法与 [Java 约定](java.md) 相同。

## 先确认版本

- 从 `build.gradle.kts` 或 `pom.xml` 读出 Kotlin 版本、JVM 目标版本和 Android Gradle 插件版本，只用这些版本支持的写法。

## 格式和命名

- 4 个空格缩进。需要持续维护的新项目用 ktlint 格式化和检查（可通过 Spotless 或 ktlint 的 Gradle 插件接入）：Android 项目用 `android_studio` 风格，其他项目用默认的 `ktlint_official` 风格，行宽以所选风格为准。
- 类、对象、接口用 UpperCamelCase；函数、属性、局部变量用 lowerCamelCase；`const val` 和顶层不可变常量用 UPPER_SNAKE_CASE；包名全小写。
- 文件只含一个类时，文件名与类名相同；有多个顶层声明时，用描述内容的 UpperCamelCase 名字，如 `StringExtensions.kt`。
- JVM 单元测试的方法名可以用反引号写成句子，如 ``fun `returns empty list when no orders`()``。

## 写法

- 默认用 `val`，需要修改时才用 `var`。集合默认用只读的 `List`、`Map`，需要修改时才用 `MutableList`、`MutableMap`。
- 用可空类型表达“可能没有”，用 `?.`、`?:` 处理，不用 `!!`。确实不可能为空时用 `requireNotNull` 或 `checkNotNull` 并写明原因。
- 只承载数据的类用 `data class`。固定取值用 `enum class`，有限的几种状态用 `sealed class` 或 `sealed interface`。
- `when` 处理枚举和密封类时列全分支，不用 `else` 兜底，这样新增取值时编译器会提醒。
- 字符串用模板 `"订单 $orderId"`，不用 `+` 拼接。
- 作用域函数（`let`、`apply`、`also`、`run`、`with`）只在能让代码更清楚时用，不嵌套使用。
- 协程在有生命周期的作用域里启动，如 Android 的 `viewModelScope`、`lifecycleScope`，不用 `GlobalScope`。IO 操作切到 `Dispatchers.IO`。
- 依赖通过构造器参数注入，Spring 和 Hilt 都一样。
- 时间用 `java.time`，金额用 `BigDecimal`，不用 `Date`、`SimpleDateFormat` 和浮点数。

## 异常和日志

- 只捕获能处理的具体异常，不写空 catch。可预期的失败可以用 `Result` 或密封类返回，同一项目保持一种方式。
- 后端用 SLF4J 记录日志。Android 用 `Log` 或项目已用的 Timber，发布版本不输出调试日志。不用 `println` 调试。

## Android

- 界面状态放在 `ViewModel` 中，用 `StateFlow` 暴露给界面。界面层不直接访问网络和数据库。
- Compose 中返回 `Unit` 的可组合函数用 UpperCamelCase 名词命名，第一个可选参数是 `modifier: Modifier = Modifier`。
- 字符串、颜色、尺寸放资源文件，不写死在代码里。

## 测试

- JVM 单元测试放 `src/test`，Mock 用 MockK 或项目已用的库。测试框架跟项目走，Android 项目常用 JUnit 4。需要设备运行的测试放 `src/androidTest`。

## 写完一个文件后自查

- 没有 `!!`、空 catch、`GlobalScope` 和 `println` 调试输出。
- 能用 `val` 的地方没有用 `var`，只读集合没有写成可变集合。
- 命名和文件名符合上面的规则。
- ktlint 已通过；没有 ktlint 时，手工确认是 4 空格缩进。
