# Shell 与 PowerShell 脚本约定

项目已有脚本风格或检查配置时以项目为准，没有时按本文件。Windows 上的新脚本用 PowerShell，不新写 `.bat`、`.cmd`。脚本超过 100 行左右或逻辑复杂时，考虑改用 Python。

## Bash

参考资料：[Google Shell Style Guide](https://google.github.io/styleguide/shellguide.html)，用 [ShellCheck](https://www.shellcheck.net/) 检查。

- 第一行写 `#!/usr/bin/env bash`，紧接着写 `set -euo pipefail`，让出错时立即停止。
- 2 个空格缩进，需要格式化时用 `shfmt -i 2`。
- 函数名和局部变量用 `snake_case`，常量和环境变量用 `UPPER_SNAKE_CASE`。函数内的变量用 `local` 声明。
- 变量引用加双引号：`"$file"`、`"${files[@]}"`。
- 命令替换用 `$(...)`，不用反引号。条件判断用 `[[ ... ]]`。
- 临时文件用 `mktemp` 创建，用 `trap` 在退出时清理。
- 不解析 `ls` 的输出，遍历文件用通配符或 `find ... -print0`。
- 错误信息输出到标准错误：`echo "错误: 找不到配置文件" >&2`，并以非零状态码退出。
- 需要参数的脚本先检查参数，参数不对时打印用法。
- 提交前运行 `shellcheck script.sh`，处理掉所有警告。

## PowerShell

参考资料：[PowerShell Practice and Style](https://github.com/PoshCode/PowerShellPracticeAndStyle)，用 [PSScriptAnalyzer](https://learn.microsoft.com/powershell/utility-modules/psscriptanalyzer/overview) 检查。

- 先确认运行环境是 Windows PowerShell 5.1 还是 PowerShell 7 及以上。`&&`、`||`、三元运算符和 `??` 只有 7 及以上才支持，要在 5.1 上运行的脚本不能用。
- 函数名用“批准的动词-名词”：`Get-OrderReport`、`Remove-TempFile`，可用的动词通过 `Get-Verb` 查看。参数名用 `PascalCase`。
- 4 个空格缩进，左大括号不换行。
- 脚本里写完整的命令名和参数名，不用别名：写 `Get-ChildItem -Path`，不写 `ls`、`gci`；写 `ForEach-Object`，不写 `%`。
- 函数加 `[CmdletBinding()]` 和 `param()` 块，参数写明类型，必填参数加 `[Parameter(Mandatory)]`。
- 需要出错即停的脚本设置 `$ErrorActionPreference = 'Stop'`，配合 `try` / `catch` 处理错误。
- 函数输出对象，不输出拼好的文本。提示信息用 `Write-Verbose`、`Write-Warning`、`Write-Error`，不用 `Write-Host` 输出数据。
- 拼接路径用 `Join-Path`，含空格的路径加引号。
- 含中文的脚本如果要在 Windows PowerShell 5.1 上运行，保存为带 BOM 的 UTF-8。否则 5.1 会按系统默认编码读取，中文变成乱码。
- 脚本开头用 `<# .SYNOPSIS ... #>` 写帮助注释。
- 提交前运行 `Invoke-ScriptAnalyzer -Path .\script.ps1`，处理掉警告。

## 写完一个脚本后自查

- Bash 脚本有 `set -euo pipefail`，变量引用都加了双引号，ShellCheck 没有警告。
- PowerShell 脚本没有用别名，没有用目标版本不支持的语法，PSScriptAnalyzer 没有警告。
- 错误信息输出到标准错误或 `Write-Error`，失败时以非零状态码退出。
- 没有写死的密码、密钥和只在自己电脑上存在的绝对路径。
