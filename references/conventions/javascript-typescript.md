# JavaScript / TypeScript 与 HTML、CSS 编码约定

适用于网页、Vue、React 和 Node.js 项目。项目已有 ESLint、Prettier、Biome、`tsconfig.json` 或统一写法时以项目为准，没有时按本文件。Vue 项目同时遵循 [Vue 风格指南](https://vuejs.org/style-guide/)，React 项目遵循 [React 规则](https://react.dev/reference/rules)。

## 先确认环境

- 按锁文件确定包管理器：`package-lock.json` 用 npm，`pnpm-lock.yaml` 用 pnpm，`yarn.lock` 用 Yarn，`bun.lock` 或 `bun.lockb` 用 Bun。只用这一种，不新增别的锁文件。
- 确认模块系统：`package.json` 里有 `"type": "module"` 或代码用 `import` 时用 ES 模块，不和 `require` 混用。
- 确认 Node.js、框架和 TypeScript 的版本，只用这些版本支持的写法。
- 新项目用 TypeScript，在 `tsconfig.json` 中开启 `strict`。

## 格式和命名

- 2 个空格缩进。需要持续维护的新项目用 Prettier 格式化、ESLint 检查，优先用框架模板自带的配置。
- 变量和函数用 `camelCase`。类、类型、接口和组件用 `PascalCase`。`UPPER_SNAKE_CASE` 只用于真正的全局常量。
- 组件文件名用 `PascalCase`，如 `UserCard.vue`、`UserCard.tsx`。其他文件的命名跟项目或框架模板走，同一项目只用一种风格。
- 用 `const` 声明，需要重新赋值时才用 `let`，不用 `var`。比较用 `===`。

## 类型

- 不用 `any`。外部数据先定义类型，或用 `unknown` 接收后再收窄。
- 不用 `@ts-ignore`、`eslint-disable` 绕过检查。确实需要时就近写明原因。
- 接口的请求参数和返回数据都定义类型，放在项目统一的位置，如 `src/types` 或 `src/api`。
- 描述对象结构时 `interface` 和 `type` 选一种，同一项目保持一致。

## 写法

- 异步用 `async` / `await`，不混用回调。每个 `await` 的失败都有处理：`try` / `catch`，或交给统一的错误处理。不留无人处理的 Promise。
- 请求走项目统一封装的请求实例，鉴权、拦截器和错误提示都在那里处理。不在组件里散写 `fetch` 或 `axios`。
- 组件职责单一，数据请求、状态和展示分开。过长的组件拆成子组件、组合式函数或 Hook。
- 框架能做到的事不直接操作 DOM。会增删或排序的列表用数据的唯一 id 作 `key`，不用数组下标。
- 接口地址用环境变量配置，如 Vite 的 `import.meta.env`。前端代码里的内容都会被用户看到，不放任何密钥。
- 不留 `console.log`。

## Node.js 后端

- 框架跟项目走。新项目的小服务用 Express 或 Fastify，较大的项目用 NestJS。
- 路由、业务逻辑和数据访问分层，路由处理函数里不写业务逻辑。
- 入参用 schema 校验，如 zod 或框架自带的校验。
- 异步错误统一交给错误处理中间件，返回格式按 [接口设计指南](../api-design.md)。
- 配置从环境变量读取，用 `.env.example` 列出需要的变量，不提交 `.env`。

## HTML 和 CSS

- 用语义化标签：`header`、`nav`、`main`、`section`、`footer`。可点击的元素用 `button` 或 `a`，不用 `div` 加点击事件。
- 图片写 `alt`，表单控件有对应的 `label`。
- 样式不写在行内 `style` 里，放到 CSS 文件或组件的样式块中。类名用 kebab-case，项目用 BEM、Tailwind 或 CSS Modules 时沿用。
- 重复使用的颜色、间距、字号用 CSS 变量或项目的设计变量统一定义。
- 单页面的小工具可以只有一个 HTML 文件。CSS 和 JS 较长时拆成单独的文件，用户要求单文件时除外。

## 测试

- 用项目已有的测试框架。新项目用 Vitest（Vite 项目）或 Jest，组件测试配合 Testing Library。

## 写完一个文件后自查

- 没有 `any`、`@ts-ignore` 和没写原因的 `eslint-disable`。
- 命名和文件名符合上面的规则，没有未使用的导入和变量。
- 请求走统一封装，接口数据有类型，加载中、空数据、失败三种状态都有处理。
- 没有 `console.log`、写死的接口地址和密钥。
- 格式化和 lint 已通过，类型检查（`tsc --noEmit` 或 `vue-tsc --noEmit`）没有错误。
