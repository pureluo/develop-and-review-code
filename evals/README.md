# 自动评测

用 `claude plugin eval` 对比装与不装 skill 的结果。每个用例默认各跑 3 次。

## 运行环境

- Claude Code 2.1.269 及以上。
- macOS、Linux 或 WSL2。用例要执行 Bash 命令，这需要系统沙箱，原生 Windows 不支持。Linux 和 WSL2 要先装 `bubblewrap` 和 `socat`。
- 用例用到的工具链：

| 用例 | 需要安装 | 需要放行的域名 |
| --- | --- | --- |
| `bash-backup-rotate` | ShellCheck | 无 |
| `mysql-order-schema` | 无 | 无 |
| `go-http-service` | Go | `proxy.golang.org`、`sum.golang.org` |
| `spring-register`、`keep-project-style` | JDK 17 及以上、Maven | `repo.maven.apache.org` |
| `aspnet-todo-api` | .NET SDK | `api.nuget.org` |
| `express-file-upload`、`vue-order-list` | Node.js | `registry.npmjs.org` |
| `python-product-api` | Python 3、Ruff | `pypi.org`、`files.pythonhosted.org` |

工具要装在主目录以外。沙箱里读不到主目录，用 nvm、SDKMAN 装的版本和 `~/.m2` 里的缓存都用不上。用了镜像源的，放行镜像源的域名。

## 运行

在仓库根目录执行。第一次会询问是否信任这个目录。

先跑不需要联网的两个用例，确认环境没问题：

```bash
claude plugin eval . --tag smoke --runs 1 --allow-tools Write Edit Bash
```

跑单个用例，以 Go 为例：

```bash
claude plugin eval . --case go-http-service --runs 1 --allow-tools Write Edit Bash "WebFetch(domain:proxy.golang.org)" "WebFetch(domain:sum.golang.org)"
```

`keep-project-style` 还要加 `--scaffold`，用来放入示例项目：

```bash
claude plugin eval . --case keep-project-style --runs 1 --scaffold --allow-tools Write Edit Bash "WebFetch(domain:repo.maven.apache.org)"
```

全部用例各跑 3 次，是 54 次完整的开发任务，费用很高。平时用 `--case` 和 `--runs 1`，发布前再跑全部，并用 `--max-cost-usd` 设上限。

## 怎么评分

评委模型只能看到会话开头和结尾的各 12 条消息，看不到中间写代码的过程，所以评分不依赖会话记录。每个用例的 `append_system_prompt` 让 AI 在最后执行一条固定命令，把结果写进文件：

- `eval-bundle.txt`：源码和配置，不含测试。`keep-project-style` 里是相对初始项目的改动。
- `eval-tests.txt`：测试代码。
- `eval-checks.txt`：构建、测试、格式检查的真实输出和退出码。

能用规则判断的用 `regex` 和 `tool_used`，结果稳定，也不花钱。需要理解代码的才用 `llm`。

看结果时先看两个不计分的检查项：

- `00-evidence-collected` 没通过，说明没有生成证据文件，这次运行的分数作废。
- `00-skill-used` 没通过，说明 skill 没有被触发，应该先改 `SKILL.md` 的 `description`。

## 新增检查项

- 正则用 JavaScript 语法。用到 `(?!` 判断“没有出现”时不要加 `m` 标志，否则 `^` 会匹配到后面的行，检查永远通过。
- `llm` 检查项写清 PASS 和 FAIL 的条件，`focus` 指向文件或 `last_message`，不用 `trace`。
- 改完运行 `node scripts/check.mjs`。
