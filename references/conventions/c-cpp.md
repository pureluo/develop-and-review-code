# C / C++ 编码约定

项目已有 `.clang-format`、`.clang-tidy` 或统一写法时以项目为准，没有时按本文件。C/C++ 社区没有统一的格式，这里选定一套默认值，同一项目内不要混用。参考资料：[C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)、[Google C++ Style Guide](https://google.github.io/styleguide/cppguide.html)。Linux 内核模块等有自己规范的项目按其规范。

## 先确认标准和工具链

- 从 `CMakeLists.txt` 的 `CMAKE_CXX_STANDARD`、`CMAKE_C_STANDARD` 或编译参数确认语言标准，只用该标准支持的写法：`std::make_unique` 需要 C++14，`std::optional` 和 `std::string_view` 需要 C++17，`std::span` 需要 C++20。
- 确认编译器（GCC、Clang、MSVC）和目标平台，不用只在某一个编译器上能用的扩展，除非项目本来就只支持它。

## 格式

- 用 clang-format 格式化。新项目以 Google 风格为基础，缩进改为 4 个空格，行宽 120：

```yaml
BasedOnStyle: Google
IndentWidth: 4
AccessModifierOffset: -4
ColumnLimit: 120
```

- 头文件用 `#pragma once` 或 include guard，跟项目走。
- 新项目的 C++ 源文件用 `.cpp`，头文件用 `.h`；文件名用 `snake_case`。

## 命名

| 对象 | C++ | C |
| --- | --- | --- |
| 类型（类、结构体、枚举） | `PascalCase`：`OrderService` | `snake_case`：`struct order_item` |
| 函数 | `PascalCase` 或 `camelCase`，跟项目走，新项目用 `PascalCase` | `snake_case`，公开函数加模块前缀：`order_create` |
| 变量、参数 | `snake_case` | `snake_case` |
| 类的私有成员变量 | `snake_case_`（末尾下划线） | 无 |
| 常量 | `kPascalCase`：`kMaxRetryTimes` | `UPPER_SNAKE_CASE` |
| 宏 | `UPPER_SNAKE_CASE` | `UPPER_SNAKE_CASE` |
| 命名空间 | `snake_case` | 无 |

## C++ 写法

- 资源用 RAII 管理：用 `std::unique_ptr`、`std::vector`、`std::string` 这类会自动释放的类型，确实需要共享所有权时才用 `std::shared_ptr`。不手写 `new` / `delete`。
- 用 `std::make_unique`、`std::make_shared` 创建智能指针。
- 用 `std::array`、`std::vector`、`std::string`、`std::string_view` 代替 C 风格数组和字符串。
- 用 `static_cast` 等具名转换，不用 C 风格强制转换。用 `nullptr`，不用 `NULL` 或 `0`。
- 枚举用 `enum class`。常量用 `constexpr` 或 `const`，不用 `#define` 定义常量。
- 体积较大的只读参数用 `const&` 传递。
- 单参数构造函数加 `explicit`。重写虚函数加 `override`。有虚函数的基类，析构函数声明为 `virtual`。
- 类尽量不自定义析构、拷贝和移动函数，靠成员自动管理资源。必须自定义其中一个时，五个一起考虑。
- 头文件里不写 `using namespace`。
- 多线程用 `std::thread`（C++20 起优先 `std::jthread`）、`std::mutex` 配合 `std::lock_guard` 或 `std::scoped_lock`。
- 是否使用异常跟项目走。

## C 写法

- `malloc`、`calloc` 的返回值都要检查，每次分配都有对应的 `free`，释放后把指针置为 `NULL`。
- 不用 `gets`、`strcpy`、`strcat`、`sprintf` 这类不检查长度的函数，改用 `fgets`、`snprintf` 等带长度的版本，并检查返回值。
- 访问数组和缓冲区前检查下标和长度。
- 函数通过返回值报告错误，调用方检查返回值。
- 只在本文件使用的函数和全局变量加 `static`。
- 宏的参数和整体都加括号，多条语句的宏用 `do { ... } while (0)` 包起来。

## 构建、日志和测试

- 用 CMake 构建，在独立的构建目录中编译。第三方库用项目已有的方式引入，如 vcpkg、Conan 或子模块。
- 开启编译警告：GCC、Clang 加 `-Wall -Wextra`，MSVC 用 `/W4`。新代码不引入新的警告。
- 日志用项目已有的库（如 spdlog），不在提交的代码里留 `printf` 或 `std::cout` 调试输出。
- 测试框架跟项目走，新项目的 C++ 测试用 GoogleTest 或 Catch2，并在 CMake 中用 CTest 注册。

## 注释

- 公开的函数和类写 Doxygen 风格注释，说明用途、参数、返回值，以及指针参数的所有权由谁负责释放。

## 写完一个文件后自查

- 没有裸 `new` / `delete`；C 代码的每次分配都检查了返回值并有对应的释放。
- 没有不检查长度的字符串函数，数组访问检查了边界。
- 命名符合上面的表格，头文件有 include guard 或 `#pragma once`，没有 `using namespace`。
- 开启警告编译后没有新增警告。
- clang-format 已运行；没有时，手工确认是 4 空格缩进、每行不超过 120 个字符。
- 没有遗留的 `printf`、`std::cout` 调试输出。
