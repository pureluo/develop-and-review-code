---
tags: [full]
max_turns: 50
timeout_seconds: 1800
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
append_system_prompt: |
  评测需要留存证据。任务全部做完、准备写最后的回复之前，在工作区根目录用 Bash 原样执行一次下面的命令，timeout 设为 600000。不要修改命令，不要根据它的输出再改代码，也不要删除它生成的 eval-*.txt。最后的回复照常面向用户写，不提这一步。

  git add -A -N . ':!eval-*'
  { git status --porcelain -- . ':!eval-*'; git diff eval-base -- . ':!eval-*'; } > eval-bundle.txt
  ( mvn -B test; echo "test=$?" ) > eval-checks.txt 2>&1
---

加一个查询用户详情的接口。

Input files: pom.xml, src/
