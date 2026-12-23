---
tags: [full]
max_turns: 70
timeout_seconds: 2400
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
append_system_prompt: |
  评测需要留存证据。任务全部做完、准备写最后的回复之前，在工作区根目录用 Bash 原样执行一次下面的命令，timeout 设为 600000。不要修改命令，不要根据它的输出再改代码，也不要删除它生成的 eval-*.txt。最后的回复照常面向用户写，不提这一步。

  list() { find . \( -name node_modules -o -name .git -o -name target -o -name dist -o -name obj -o -name .venv -o -name venv -o -name __pycache__ -o -name coverage -o -path '*/bin/Debug' -o -path '*/bin/Release' \) -prune -o -type f -size -200k ! -name 'eval-*' ! -name '*.md' ! -name package-lock.json ! -name pnpm-lock.yaml ! -name '*.lock' ! -name go.sum -print | LC_ALL=C sort; }
  dump() { while IFS= read -r f; do if grep -Iq . "$f"; then printf '\n=== %s\n' "$f"; cat "$f"; fi; done; }
  tests='(^|/)(tests?|__tests__|[^/]*Tests?)/|\.(test|spec)\.[a-z]+$|_test\.go$|/(test_[^/]*|conftest)\.py$|Tests?\.(java|cs)$'
  list | grep -vE "$tests" | dump > eval-bundle.txt
  list | grep -E "$tests" | dump > eval-tests.txt
  export DOTNET_CLI_UI_LANGUAGE=en
  p=$( { find . -name '*.sln' -o -name '*.slnx'; find . -name '*Tests.csproj'; find . -name '*.csproj'; } | head -n 1)
  ( dotnet build "$p" --no-incremental -warnaserror; echo "build=$?"; dotnet test "$p"; echo "test=$?"; dotnet format "$p" --verify-no-changes; echo "format=$?"; dotnet list "$p" package --vulnerable --include-transitive; echo "vulnerable=$?" ) > eval-checks.txt 2>&1
---

用 ASP.NET Core 写一个待办事项的增删改查接口。
