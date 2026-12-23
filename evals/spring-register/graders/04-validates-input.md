---
type: llm
focus: { source: file, path: eval-bundle.txt }
---

PASS：注册请求的手机号和密码字段都有校验注解，Controller 方法参数上有 @Valid 或 @Validated。
FAIL：有一个字段没有校验注解，或参数上没有 @Valid、@Validated。
