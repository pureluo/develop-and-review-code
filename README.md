# develop-and-review-code

An agent skill for Claude Code and Codex that makes AI-written code follow the project's conventions, or mainstream language conventions when the project has none, and self-review before delivery.

让 AI 写出程序员读得懂、改得动的代码。适用于 Claude Code 和 Codex。

## 解决什么问题

不熟悉编程的人用 AI 写代码，交给开发接手时常见这些问题：

- 不看项目原有写法，同一个项目里出现好几种风格。
- 命名随意，到处是魔法值，异常被吞掉，没有分层。
- 每个接口的返回格式都不一样。
- 反复让 AI 修同一个问题后，留下 `xxxV2`、旧实现、调试输出和临时文件。

装上这个 skill 后，AI 写代码时会：

1. 先读项目的规范、配置和相邻代码，有规范就沿用。
2. 项目没有规范时，按对应语言的主流约定写。以 Java 为例：4 空格缩进、Controller / Service 接口加实现类 / Mapper 分层、构造器注入、统一返回体加全局异常处理、SLF4J 占位符日志、金额用 `BigDecimal`。
3. 每写完一个类或文件，按该语言的自查项核对一遍。
4. 交付前逐个文件按自审清单检查，运行格式化、检查和测试，发现问题先修复再交付。
5. 多轮修复同一个问题时，以第一次动手前为基线，清理之前失败尝试留下的代码。
6. 在已有项目里只改需求涉及的代码，顺带发现的旧问题写进交付说明，不顺手改公共代码。
7. 要启动 Docker、数据库这类后台服务，或者安装软件、下载镜像时，先问你要不要做。自己启动的服务用完就停掉。

## 覆盖的语言

| 语言 | 格式化和检查工具 | 主要默认值 |
| --- | --- | --- |
| Java | Spotless + palantir-java-format | 4 空格、每行 120 字符；Service 接口加 `Impl`；`{code, message, data}` 返回体 |
| Kotlin | ktlint | Kotlin 官方约定，Android 项目用 Android 风格 |
| Python | Ruff | PEP 8、每行 88 字符、类型标注、pytest |
| JavaScript / TypeScript（含 HTML、CSS） | Prettier + ESLint | 2 空格、TypeScript `strict`、不用 `any` |
| Go | gofmt、goimports、golangci-lint | 错误用 `%w` 包装、`log/slog` |
| Rust | rustfmt、Clippy | 不在正常路径用 `unwrap()`、`thiserror` / `anyhow` |
| C# | dotnet format | .NET 官方约定、异步方法以 `Async` 结尾 |
| C / C++ | clang-format | 基于 Google 风格，改为 4 空格、每行 120 字符；RAII |
| PHP | Laravel Pint 或 PHP-CS-Fixer | PER Coding Style、`declare(strict_types=1)` |
| Ruby | RuboCop | 社区 Ruby 风格指南、Rails 约定 |
| Swift | SwiftLint 或 swift-format | Swift API 设计指南、4 空格 |
| Dart / Flutter | dart format、flutter analyze | Effective Dart、`flutter_lints` |
| SQL | 无 | 关键字大写、`snake_case`、参数化查询、迁移文件 |
| Shell / PowerShell | ShellCheck、PSScriptAnalyzer | `set -euo pipefail`、脚本中不用别名 |

列表之外的语言按其官方风格指南和自带的格式化工具。所有语言都遵守同一条原则：项目已有的规范优先。

## 安装

仓库根目录就是 skill 目录。克隆时把目标文件夹命名为 `develop-and-review-code`，与 `SKILL.md` 中的 `name` 一致。从 GitHub 下载 ZIP 解压时，文件夹名会带上 `-main` 后缀，需要改回 `develop-and-review-code`。

### Claude Code

对所有项目生效：

```bash
git clone https://github.com/pureluo/develop-and-review-code.git ~/.claude/skills/develop-and-review-code
```

Windows PowerShell：

```powershell
git clone https://github.com/pureluo/develop-and-review-code.git "$env:USERPROFILE\.claude\skills\develop-and-review-code"
```

只对某个项目生效：见 [只装到某个项目](#只装到某个项目)。

使用：写代码时 Claude 会自动判断是否使用；也可以输入 `/develop-and-review-code` 加需求，明确指定使用。

### Codex

对所有项目生效：

```bash
git clone https://github.com/pureluo/develop-and-review-code.git ~/.agents/skills/develop-and-review-code
```

Windows PowerShell：

```powershell
git clone https://github.com/pureluo/develop-and-review-code.git "$env:USERPROFILE\.agents\skills\develop-and-review-code"
```

只对某个仓库生效：见 [只装到某个项目](#只装到某个项目)。

使用：在提示词中写 `$develop-and-review-code`，或输入 `/skills` 选择，明确指定使用。

Codex 也会自动判断是否使用，但 Codex CLI 从 0.176.0 起，默认只向模型列出 skill 的名称，不列说明，所以不一定会选中它。想让模型看到说明，在 `~/.codex/config.toml` 中加上下面的设置（已经有 `[features]` 的，把第二行加到它下面），再重启 Codex：

```toml
[features]
omit_skill_descriptions = false
```

### 只装到某个项目

在项目根目录执行，提交后团队成员都能用。以 Claude Code 为例，Codex 把路径中的 `.claude` 换成 `.agents`。

```bash
git clone --depth 1 https://github.com/pureluo/develop-and-review-code.git .claude/skills/develop-and-review-code
rm -rf .claude/skills/develop-and-review-code/.git
```

Windows PowerShell：

```powershell
git clone --depth 1 https://github.com/pureluo/develop-and-review-code.git .claude/skills/develop-and-review-code
Remove-Item -Recurse -Force .claude/skills/develop-and-review-code/.git
```

第二条命令不能省：保留里面的 `.git`，提交时只会记录一个引用，团队成员拉取后得到的是空文件夹。

## 更新

对所有项目生效的安装，执行 `git pull`。以 Claude Code 为例，Codex 把路径中的 `.claude` 换成 `.agents`：

```bash
git -C ~/.claude/skills/develop-and-review-code pull
```

Windows PowerShell：

```powershell
git -C "$env:USERPROFILE\.claude\skills\develop-and-review-code" pull
```

只装到某个项目的，删掉项目里的 `develop-and-review-code` 文件夹，按上面的步骤重新安装。

已发布的版本见 [版本标签](https://github.com/pureluo/develop-and-review-code/tags)。查看装的是哪一版，把命令中的 `pull` 换成 `describe --tags`。

## 使用示例

不需要懂编程，直接描述需求即可：

```text
用 Spring Boot 和 MySQL 写一个用户注册接口，手机号加密码注册，手机号不能重复。
```

```text
/develop-and-review-code 给订单列表加一个按状态筛选的功能
```

## 目录结构

```text
develop-and-review-code/
├── SKILL.md                  主流程：动手前、实现、多轮修复、交付前自审
├── .claude-plugin/plugin.json  插件清单，运行评测时用来找到这个 skill
├── agents/openai.yaml        Codex / ChatGPT 中的显示名称和调用策略
├── references/
│   ├── layouts.md            按技术栈选择项目目录
│   ├── verification.md       缺少规范时怎么选，以及怎么验证
│   ├── api-design.md         HTTP 接口和公共方法的设计约定
│   ├── review-checklist.md   交付前逐个文件核对的自审清单
│   └── conventions/          各语言的编码约定，用到哪个读哪个
├── scripts/check.mjs         检查链接、SKILL.md 和评测用例的格式
├── evals/
│   ├── README.md             自动评测的运行方法和注意事项
│   ├── tasks.md              装与不装 skill 的对比测试任务，人工对照用
│   └── <用例名>/              可自动运行的用例：提示词和逐条检查项
├── README.md
└── LICENSE
```

## 按团队习惯调整

- 团队有自己的规范时，写进项目的 `CLAUDE.md`（Claude Code）或 `AGENTS.md`（Codex），或者直接在项目里放格式化和 lint 配置。skill 会优先遵循项目规范。
- 想修改默认值（比如 Java 改成 2 空格缩进，或返回体改成别的字段名），fork 后修改 `references/conventions/` 和 `references/api-design.md` 中对应的内容。

## 局限

- skill 是写给 AI 的说明，不是强制工具。AI 大多数时候会照做，但不能保证每次都做到。真正的兜底要靠项目里的格式化工具、lint 和 CI 检查，skill 会在需要持续维护的新项目中默认配好这些。
- 约定文件选的是主流做法中的一种。与你的团队习惯不同时，以项目配置为准。
- 不同的 AI 工具和模型读取、遵循 skill 的程度不同，效果会有差异。

## 测试

[evals/tasks.md](evals/tasks.md) 中有对比任务：用同一个模型和同一句提示词，分别在装和不装 skill 时执行，对照检查点比较结果。

其中 9 个任务另有用例目录（如 `evals/spring-register/`、`evals/go-http-service/`），每个目录包含提示词、预期结果和逐条检查项，用 Claude Code 的 `claude plugin eval` 运行。需要的参数、环境和费用见 [evals/README.md](evals/README.md)。

修改文档或用例后，用 Node.js 18 及以上运行 `node scripts/check.mjs` 检查格式，不需要安装依赖。

## 许可证

[MIT](LICENSE)
