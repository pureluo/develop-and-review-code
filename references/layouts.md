# 按语言、框架和用途选择项目目录

只读匹配的条目。判断依据依次是项目明示要求、生效的构建与框架配置、对应版本的官方模板、同类工程习惯。表中路径相对**所属项目或模块根目录**。区分工具默认发现的路径与团队自由选择的分组。

## 先决定建什么

- 先区分单文件工具、可安装的库、可运行的应用和多模块工程。简单脚本可以只有一个入口，复杂度由实际需求决定。用户指定单文件交付时保留单文件。
- 无现成约定时，优先沿用相应版本的官方脚手架。确认目标目录不会覆盖现有内容，检查生成器的依赖安装、Git 初始化等副作用。脚手架不可用时按其约定手工建最小可运行结构。
- 一个仓库有多个运行单元时，先找工作区清单及子项目边界。全新且确实独立构建的前后端可各用一个子目录，各自遵循自己的工具链。根目录只放共享配置、说明和必要的协作入口。不要给每个子目录都新建锁文件或 Git 仓库。
- 其他技术栈或版本不明时查本地模板、清单的路径映射和对应版本的官方资料。确定工具如何找到入口、源文件、静态资源和测试，再决定路径。不要凭语言名套用其他框架的目录。

## Web、服务与脚本

| 项目类型 | 默认布局和常见误区 |
| --- | --- |
| [Node.js](https://nodejs.org/api/packages.html#package-entry-points) / [TypeScript](https://www.typescriptlang.org/tsconfig/rootDir.html) | 应用从 `package.json` 的运行脚本找入口。库按 `exports`、`main` 和类型声明核对发布文件。常用 `src/` 和 `dist/`，检查 tsconfig 实际包含的源码和输出位置。 |
| [Vite](https://vite.dev/guide/#index-html-and-project-root) + Vue / React | 常规网页的 `index.html` 在 Vite 根目录，按模板从 `src/main.*` 等入口加载应用。静态直出文件才放 `public/`。页面、组件、请求和状态只按实际职责拆分。 |
| [Next.js](https://nextjs.org/docs/app/getting-started/project-structure) | 按所选路由模式使用 `app/` 或 `pages/`，路由目录可放在 `src/` 下。迁移项目保留现有分工，避免重复路由。配置和 `public/` 放项目根目录。 |
| [Nuxt](https://nuxt.com/docs/4.x/getting-started/upgrade#new-directory-structure) | Nuxt 4 默认应用源码在 `app/`，`server/`、`public/`、`shared/` 与 `nuxt.config.ts` 按需留在根目录。先查版本和 `srcDir`，旧布局无需强迁。 |
| [Python 可安装包](https://packaging.python.org/en/latest/discussions/src-layout-vs-flat-layout/) | 常选 `pyproject.toml`、`src/<导入包名>/`、`tests/`。也支持根目录直接放包。让构建后端正确发现包，验证安装后的导入或 CLI。避免靠硬编码路径修改 `sys.path`。 |
| [Django](https://docs.djangoproject.com/en/stable/intro/tutorial01/) | 保留 `manage.py` 和可导入的配置包。按业务创建应用，遵循框架的应用注册、迁移和测试发现方式。 |
| PHP / [Composer](https://getcomposer.org/doc/04-schema.md#psr-4) | 类目录对齐命名空间的 PSR-4 映射。[Laravel](https://laravel.com/php/docs/13.x/structure) 保留生成器的 `app/`、`routes/`、`config/`、`database/`、`resources/`、`tests/` 与 `public/index.php`。 |
| [Ruby on Rails](https://guides.rubyonrails.org/autoloading_and_reloading_constants.html#project-structure) | 沿用 `app/`、`config/`、`db/` 和实际测试框架目录。自动加载路径中的文件名、常量和命名空间要匹配。 |

## 编译型项目与移动端

| 项目类型 | 默认布局和常见误区 |
| --- | --- |
| Java / [Maven](https://maven.apache.org/guides/introduction/introduction-to-the-standard-directory-layout.html) / [Gradle](https://docs.gradle.org/current/userguide/java_plugin.html#sec:java_project_layout) | 模块根放相应构建文件。源码和测试分别用 `src/main/java/`、`src/test/java/`，按包名建路径，资源放对应的 `resources/`。[Spring Boot](https://docs.spring.io/spring-boot/reference/using/structuring-your-code.html) 启动类通常放在业务包的共同上层，核对扫描范围。包内分层见 [Java 编码约定](conventions/java.md)。 |
| [Kotlin/JVM](https://kotlinlang.org/docs/gradle-configure-project.html#kotlin-and-java-sources) | 常用 `src/main/kotlin/` 和 `src/test/kotlin/`。混编时核对插件及源集，Java 文件放在 Java 源目录。 |
| [Android](https://developer.android.com/studio/projects) | 模块的 `src/main/` 下放 `AndroidManifest.xml`、`res/` 与 `java/` 或 `kotlin/`。区分本地 `src/test/` 与设备 `src/androidTest/`。 |
| [Go](https://go.dev/doc/modules/layout) | 小模块可在 `go.mod` 同级放源码及同包 `*_test.go`。多个命令可放 `cmd/<命令>/`，需要限制导入时用 `internal/`。无需预建 `pkg/`。 |
| [Rust / Cargo](https://doc.rust-lang.org/cargo/guide/project-layout.html) | 以 `Cargo.toml` 所在目录为根，按目标选 `src/main.rs`、`src/lib.rs` 或 `src/bin/`。集成测试常用 `tests/`，单元测试可随模块放置。先看是否覆盖自动发现。 |
| [C# / .NET SDK](https://learn.microsoft.com/en-us/dotnet/core/project-sdk/overview#default-includes-and-excludes) | 以项目文件所在目录为边界。默认会递归包含源码，将产品项目和测试项目并列，避免误编入测试。多个项目可用 `src/` 和 `tests/` 分组。 |
| [C / C++ 与 CMake](https://cmake.org/cmake/help/latest/manual/cmake.1.html) | 顶层 `CMakeLists.txt` 声明目标并接入源码。按需用 `include/`、`src/`、`tests/`，使用独立构建目录。若用 CTest，确认测试已[注册](https://cmake.org/cmake/help/latest/command/add_test.html)。 |
| [SwiftPM](https://docs.swift.org/package-manager/PackageDescription/PackageDescription.html) | 看 `Package.swift` 的 target 和 path。通常用 `Sources/<目标>/`、`Tests/<测试目标>/`。原生 Xcode 应用按项目模板及目标成员关系组织。 |
| [Dart](https://dart.dev/tools/pub/package-layout) / [Flutter](https://docs.flutter.dev/reference/flutter-cli) | 根目录放 `pubspec.yaml`，应用通常从 `lib/main.dart` 启动。普通测试用 `test/*_test.dart`，集成测试按需放 `integration_test/`，平台目录随模板生成。 |

## 交付前核对目录

从最终文件树检查运行所需文件是否齐全，路径大小写、相对路径和脚本是否一致。验证构建能找到源码、运行能读取资源、测试能发现用例。去掉无用示范内容、空分层及误带的本地文件，保留构建所需的锁文件与包装器。需要示例配置时只用占位值。
