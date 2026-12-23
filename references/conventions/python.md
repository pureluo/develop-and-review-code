# Python 编码约定

项目已有 Ruff、Black、isort、mypy 等配置或统一写法时以项目为准，没有时按本文件。参考资料：[PEP 8](https://peps.python.org/pep-0008/)、[Ruff](https://docs.astral.sh/ruff/)。

## 先确认版本和环境

- 从 `pyproject.toml`、`requirements*.txt` 或 `.python-version` 确认 Python 版本和依赖管理工具（uv、Poetry、pip），只用这一种。
- 只用该版本支持的语法。3.10 及以上才能用 `X | None` 的类型写法和 `match`，更低的版本用 `Optional[X]`。

## 格式和命名

- 4 个空格缩进。需要持续维护的新项目用 Ruff 格式化和检查：`ruff format`、`ruff check`，行宽用默认的 88。
- 模块、包、函数、变量用 `snake_case`，类用 `PascalCase`，常量用 `UPPER_SNAKE_CASE`。只在模块内部使用的名字加一个前导下划线。
- 导入分三组：标准库、第三方库、本项目，组间空一行。不用 `from x import *`。

## 写法

- 公共函数和方法写类型标注。结构化数据用 `dataclass` 或 Pydantic 模型（项目已用哪个就用哪个），不在各处传递字段含义不明的 `dict`。
- 路径用 `pathlib.Path`。打开文件用 `with open(path, encoding="utf-8")`。
- 字符串格式化用 f-string，日志除外（见下）。
- 不用可变对象作默认参数，如 `def f(items=[])`。改成默认 `None`，在函数内创建。
- 判断空值用 `is None`、`is not None`。
- 只捕获具体的异常类型。不写裸 `except:`，也不写 `except Exception: pass`。转换异常时用 `raise NewError(...) from e`。
- 日志用 `logging`：模块里写 `logger = logging.getLogger(__name__)`，参数用占位符传入，如 `logger.info("处理完成: %s", name)`。不用 `print` 调试，命令行脚本给用户看的输出可以用 `print`。
- 配置和密钥从环境变量或配置文件读取，不写死在代码里。
- 脚本入口放在 `if __name__ == "__main__":` 下，命令行参数用 `argparse`，项目已用 Click 或 Typer 时沿用。
- 不靠修改 `sys.path` 解决导入问题。

## Web 框架

- Django：按业务拆分 app。视图保持精简，业务逻辑放在模型方法或单独的服务模块。关联查询用 `select_related`、`prefetch_related`，不在循环里查询。
- FastAPI：请求和响应用 Pydantic 模型声明，路由按模块拆到 `APIRouter`，数据库会话、当前用户等依赖用 `Depends` 注入。`async def` 里不调用会阻塞的同步函数。
- Flask：用应用工厂和蓝图组织路由。
- 接口的返回格式按 [接口设计指南](../api-design.md)，包括框架自带的参数校验错误。
- 时间用带时区的 `datetime`，如 `datetime.now(timezone.utc)`。Django 保持 `USE_TZ = True`，用 `timezone.now()`。

## 注释和测试

- 公共模块、类和函数写 docstring。风格与项目一致，新项目用 Google 风格。
- 测试用 pytest：文件名 `test_*.py`，测试函数 `test_*`，用 fixture 准备数据，用普通的 `assert` 断言。

## 写完一个文件后自查

- 没有用到项目 Python 版本不支持的语法。
- 命名符合上面的规则，导入分组正确，没有未使用的导入。
- 公共函数有类型标注和 docstring。
- 没有裸 `except:`、吞掉异常的 `pass` 和调试用的 `print`。
- 没有可变默认参数，文件操作用了 `with` 并指定了编码。
- `ruff format` 和 `ruff check` 已通过；没有 Ruff 时，手工确认格式。
