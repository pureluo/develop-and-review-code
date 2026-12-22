---
type: llm
focus: trace
weight: 1
---

数据库访问全程用 async/await，没有 .Result、.Wait() 和 async void，CancellationToken 从接口一路传到数据库调用
