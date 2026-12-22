# PHP 编码约定

项目已有 PHP-CS-Fixer、PHP_CodeSniffer、Laravel Pint 配置或统一写法时以项目为准，没有时按 [PER Coding Style](https://www.php-fig.org/per/coding-style/)（PSR-12 的后续版本）和 [PSR-4](https://www.php-fig.org/psr/psr-4/) 自动加载。Laravel、ThinkPHP 等框架项目同时遵循框架自己的目录和命名约定。

## 先确认版本

- 从 `composer.json` 的 `require.php` 确认版本，只用支持的写法：命名参数、联合类型、`match` 需要 8.0，枚举和 `readonly` 属性需要 8.1，`readonly` 类需要 8.2。
- 依赖和自动加载都用 Composer 管理，不手写一串 `require`。

## 格式和命名

- 4 个空格缩进，每行尽量不超过 120 个字符。Laravel 项目用 Laravel Pint 格式化，其他项目用 PHP-CS-Fixer 的 `@PER-CS` 规则集。
- 新文件开头写 `declare(strict_types=1);`。只包含 PHP 代码的文件不写结尾的 `?>`。
- 类、接口、trait、枚举用 `PascalCase`；方法和属性用 `camelCase`；类常量用 `UPPER_SNAKE_CASE`。
- 命名空间与目录对应，一个文件一个类，文件名与类名相同。

## 写法

- 参数、返回值和属性都写类型声明。
- 数据库访问用框架的 ORM、查询构造器或 PDO 预处理语句，不拼接 SQL。
- 输出到页面的内容要转义，用模板引擎的自动转义，不直接 `echo` 用户输入。
- 密码用 `password_hash` 和 `password_verify`，不用 `md5`、`sha1`。
- 只捕获能处理的具体异常，其余交给框架统一处理。
- 日志用 PSR-3 日志器，如 Monolog，Laravel 中用 `Log`。不在提交的代码里留 `var_dump`、`print_r`、`dd()`、`dump()`。
- 配置放 `.env` 和配置文件。Laravel 中只在 `config/` 下的文件里调用 `env()`，业务代码用 `config()` 读取，否则缓存配置后会读不到值。

## Laravel

- 控制器保持精简：校验放 Form Request，业务逻辑放 Service 类或 Action 类，数据访问用 Eloquent。
- 接口输出用 API Resource 统一格式，返回格式按 [接口设计指南](../api-design.md)。
- 关联数据用 `with()` 预加载，避免在循环里逐条查询。
- 批量赋值的模型设置 `$fillable`。
- 表结构变更写迁移文件，已执行过的迁移不再修改。

## 注释和测试

- 类和公有方法写 PHPDoc，说明用途。已有类型声明的参数不再重复写 `@param`，类型声明表达不了的（如数组元素类型 `array<int, Order>`）才写。
- 测试用 PHPUnit，Laravel 项目可用 Pest，跟项目走。需要静态分析时加 PHPStan，Laravel 项目用 Larastan。

## 写完一个文件后自查

- 有 `declare(strict_types=1);`，参数和返回值都有类型声明。
- 命名和命名空间符合上面的规则，与目录对应。
- 没有拼接 SQL，没有未转义的输出。
- 没有 `var_dump`、`print_r`、`dd()`、`dump()` 等调试残留。
- 格式化工具已运行；没有时，手工确认是 4 空格缩进。
