# Ruby 编码约定

项目已有 RuboCop 配置或统一写法时以项目为准，没有时按 [Ruby 风格指南](https://rubystyle.guide/)，用 RuboCop 检查。Rails 项目同时遵循 [Rails 指南](https://guides.rubyonrails.org/) 的约定，较新的 Rails 模板自带 `rubocop-rails-omakase`，沿用即可。

## 先确认版本

- 从 `.ruby-version`、`Gemfile` 和 `Gemfile.lock` 确认 Ruby 和 Rails 版本，只用支持的写法。依赖用 Bundler 管理。

## 格式和命名

- 2 个空格缩进，每行不超过 120 个字符（RuboCop 默认值）。
- 方法、变量、文件名用 `snake_case`；类和模块用 `PascalCase`；常量用 `SCREAMING_SNAKE_CASE`。
- 返回布尔值的方法以 `?` 结尾：`paid?`。有同名的安全版本时，会修改对象或可能抛异常的版本以 `!` 结尾：`save!`。
- 文件开头写 `# frozen_string_literal: true`，项目的 RuboCop 配置关闭了这条规则时除外。

## 写法

- 遍历用 `each`、`map`、`select` 等方法，不用 `for`。
- 否定条件用 `unless`，但 `unless` 不带 `else`。
- 字符串拼接用插值：`"订单 #{order.id}"`。
- 用 `rescue` 捕获具体的异常类，不写不带类名的 `rescue` 来吞掉所有错误。
- 不用 `puts`、`p`、`pp` 调试，Rails 中用 `Rails.logger` 记录日志。
- 不对标准库的类打猴子补丁，确实需要时用 refinement。

## Rails

- 控制器保持精简，入参用 strong parameters 过滤：`params.require(:order).permit(:amount, :remark)`。
- 业务逻辑放模型，或放项目已有的 service 对象中。
- 关联数据用 `includes` 预加载，避免 N+1 查询。
- 表结构变更写迁移文件，已执行过的迁移不再修改。
- 接口返回格式按 [接口设计指南](../api-design.md)。

## 注释和测试

- 公共类和方法写注释说明用途，项目使用 YARD 时按 YARD 格式。
- 测试框架跟项目走：RSpec 或 Rails 默认的 Minitest。

## 写完一个文件后自查

- 命名符合上面的规则，布尔方法以 `?` 结尾。
- 没有不带异常类名的 `rescue`。
- 没有 `puts`、`p`、`pp` 等调试输出。
- Rails 代码用了 strong parameters，没有明显的 N+1 查询。
- RuboCop 已通过；没有 RuboCop 时，手工确认是 2 空格缩进。
