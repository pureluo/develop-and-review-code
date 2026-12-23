#!/usr/bin/env bash
set -eu
cp -R "$(dirname "$0")/files/." .

# 提交一份基线并打上标签，评分时用 git diff eval-base 看实际改动
git init -q
git add -A
git -c user.name=eval -c user.email=eval@example.com -c commit.gpgsign=false commit -q -m "初始项目"
git -c tag.gpgsign=false tag eval-base
