# Java 编码约定

适用于 Java 和 Spring Boot 项目。项目已有格式化配置、Checkstyle 规则或统一写法时以项目为准，没有时按本文件。主流做法有分歧的地方，这里已经选定默认值，同一项目内不要混用。参考资料：[阿里巴巴 Java 开发手册](https://github.com/alibaba/p3c)、[Google Java Style](https://google.github.io/styleguide/javaguide.html)，与本文件冲突时以本文件为准。

## 先确认版本

- 从 `pom.xml` 或 `build.gradle(.kts)` 读出 Java 和 Spring Boot 的版本，只用该版本支持的写法。
- Java 8 不能用 `var`、`record`、`switch` 表达式、文本块和 `List.of`。Java 17 及以上可以用，不可变的 DTO、VO 可以写成 `record`。
- Spring Boot 3 及以上用 `jakarta.*` 包，Spring Boot 2 用 `javax.*`，不要混用。
- 新项目用仍在免费支持期内的 Spring Boot 版本，用户指定了版本时按用户的。当前支持哪些版本查 [官方支持周期](https://spring.io/projects/spring-boot#support)。
- Spring Boot 4 需要 Java 17 及以上，和 3 相比有这些变化，不要照搬旧写法：
  - Web 依赖用 `spring-boot-starter-webmvc`，测试用 `spring-boot-starter-webmvc-test`。Flyway、Liquibase 改用 `spring-boot-starter-flyway`、`spring-boot-starter-liquibase`。
  - JSON 默认用 Jackson 3，`ObjectMapper` 等类的包名从 `com.fasterxml.jackson` 改为 `tools.jackson`，`@JsonProperty` 这类注解的包名不变。
  - `@MockBean`、`@SpyBean` 已移除，改用 `@MockitoBean`、`@MockitoSpyBean`。
  - 第三方 starter 要选支持 4 的版本，如 MyBatis-Plus 用 `mybatis-plus-spring-boot4-starter`。

## 格式

- 4 个空格缩进，不用 Tab，每行不超过 120 个字符。
- 左大括号不换行。`if`、`for`、`while` 的语句体只有一行也加大括号。
- 一个文件只放一个顶层公共类，文件名与类名相同。
- 不用通配符导入，删掉未使用的导入。
- 需要持续维护的新项目用 Spotless 加 palantir-java-format 自动格式化，它的默认风格就是 4 空格、120 字符，配置见文末。

## 命名

| 对象 | 规则 | 例子 |
| --- | --- | --- |
| 包 | 全小写，不用下划线 | `com.example.order.service` |
| 类、接口、枚举 | UpperCamelCase 名词 | `OrderService`、`PayStatus` |
| 方法 | lowerCamelCase，动词开头 | `createOrder`、`listByUserId` |
| 变量、字段、参数 | lowerCamelCase | `orderId`、`totalAmount` |
| 常量 | 全大写，下划线分隔，`static final` | `MAX_RETRY_TIMES` |
| 缩写 | 当普通单词写；分层对象的后缀保持大写 | `HttpClient`、`userId`；`UserDTO`、`OrderVO` |
| 异常类 | 以 `Exception` 结尾 | `OrderNotFoundException` |
| 抽象类 | 以 `Abstract` 或 `Base` 开头 | `AbstractExporter` |
| 测试类 | 被测类名加 `Test` | `OrderServiceTest` |

不用拼音，也不中英混写。布尔变量写成 `enabled`、`hasPermission`、`canEdit` 这类直接能读懂的形式。

## Spring Boot 分层

包按层划分：`controller`、`service`、`service.impl`、`mapper` 或 `repository`、`entity`、`dto`、`vo`、`config`，统一返回、异常和工具类放 `common`。业务模块较多时先按模块分包，模块内再按层分。

| 层 | 命名 | 职责 |
| --- | --- | --- |
| Controller | `XxxController`，加 `@RestController` | 接收参数、校验、调用 Service、返回结果，不写业务逻辑，不写 try/catch |
| Service | 接口 `XxxService`，实现类 `XxxServiceImpl` | 业务逻辑和事务 |
| 数据访问 | MyBatis / MyBatis-Plus 用 `XxxMapper`，JPA 用 `XxxRepository` | 只负责读写数据 |
| 实体 | 与表对应的名词，如 `User`；项目已用 `UserDO`、`UserEntity` 时沿用 | 映射数据库表，不直接返回给前端 |
| 入参 | `XxxDTO`，查询条件用 `XxxQuery` | 带校验注解 |
| 出参 | `XxxVO` | 只包含前端需要的字段 |

Service 写成“接口加实现类”是国内 Java 项目最常见的写法，不算多余的抽象。

## Spring 写法

- 用构造器注入：依赖声明为 `private final`，通过构造器或 Lombok 的 `@RequiredArgsConstructor` 注入，不在字段上写 `@Autowired`。
- 入参校验：DTO 字段加 `@NotBlank`、`@Size`、`@Pattern` 等注解，Controller 参数加 `@Valid` 或 `@Validated`。
- 返回值统一包成项目的 `Result<T>`。新项目按 [接口设计指南](../api-design.md) 建 `Result<T>` 和错误码枚举。
- 业务错误抛自定义的 `BusinessException`，带上错误码，由一个 `@RestControllerAdvice` 统一转成返回体。
- 唯一索引冲突时，Spring 抛出 `DataIntegrityViolationException`（MyBatis 抛的 `DuplicateKeyException` 是它的子类）。在 Service 中捕获后转成 `BusinessException`。JPA 要用 `saveAndFlush`，否则到事务提交时才报错，方法里捕获不到。
- 事务加在 Service 的公有方法上，写成 `@Transactional(rollbackFor = Exception.class)`。同一个类里的方法互相调用不经过事务代理，事务不会生效。
- 可变的配置放 `application.yml`，一组相关配置用 `@ConfigurationProperties` 绑定成类。地址、账号、密钥不写死在代码里。
- 实体和 VO 之间的转换集中在一处：项目已用 MapStruct 或专门的转换类就沿用，没有时在 Service 里写私有的转换方法。
- Lombok：项目已用就沿用，新项目可以引入。DTO、VO 用 `@Data`；JPA 实体用 `@Getter`、`@Setter`，不用 `@Data`。同一项目里的 DTO 要么都用 `record`，要么都用 Lombok 类。

## 类的写法

- 成员顺序：常量、静态字段、实例字段、构造器、公有方法、私有方法。重载的方法放在一起。手写的 getter、setter 放最后。
- 字段默认 `private`，能加 `final` 就加。只给外部需要调用的方法加 `public`。
- 实体、DTO、VO 的字段用包装类型（`Integer`、`Long`），避免数据库里的空值被当成 0。布尔字段不加 `is` 前缀，写 `deleted`，不写 `isDeleted`，否则部分框架序列化会出错。
- 状态、类型这类固定取值用枚举，不用散落的数字或字符串。
- 重写的方法都加 `@Override`。重写 `equals` 时同时重写 `hashCode`。
- 工具类写成 `final` 类加私有构造器。先找项目和已有依赖里的现成方法，如 Spring 的 `StringUtils`、Apache Commons、Guava，不重复造。

## 常用写法

| 场景 | 用 | 不用 |
| --- | --- | --- |
| 金额、精确小数 | `BigDecimal`，用 `new BigDecimal("0.1")` 或 `BigDecimal.valueOf(0.1)` 创建，用 `compareTo` 比较 | `double`、`float`；`new BigDecimal(0.1)`；用 `equals` 比较大小 |
| 日期时间 | `LocalDate`、`LocalDateTime`、`Instant`、`DateTimeFormatter`；接口返回的时间用 `Instant` 或 `OffsetDateTime`，`LocalDateTime` 不带时区 | `Date`、`Calendar`、`SimpleDateFormat` |
| 判断相等 | `Objects.equals(a, b)`，或用常量调用 `"PAID".equals(status)` | 用 `==` 比较字符串，用可能为空的变量调用 `equals` |
| 循环里拼接字符串 | `StringBuilder` | `+=` |
| 声明集合 | `List<String> names = new ArrayList<>();` | 用实现类声明变量，省略泛型 |
| 返回集合 | 没有数据时返回空集合 | 返回 `null` |
| 可能不存在的单个返回值 | `Optional<T>`，用 `orElse`、`orElseThrow` 取值 | 字段和参数用 `Optional`，直接调用 `get()` |
| 关闭资源 | try-with-resources | 不关闭，或在 `finally` 里手动关闭 |
| 遍历时删除元素 | `removeIf` 或迭代器 | 在 foreach 里调用 `remove` |
| 多线程 | 线程池：Spring 的 `ThreadPoolTaskExecutor`，或指定有界队列的 `ThreadPoolExecutor` | `new Thread()`；`Executors` 的工厂方法（队列或线程数没有上限） |
| 调用 HTTP 接口 | 项目已有的客户端（如 OpenFeign）；新项目用 Spring 的 `RestClient`（Spring Boot 3.2+）或 `WebClient` | 手写 `HttpURLConnection` |

## 异常和日志

- 只捕获能处理的具体异常。不写空的 catch，不在 `catch (Exception e)` 里只打印一下。全局异常处理器除外。
- 包装异常时把原异常作为 cause 传进去，保留堆栈。
- 不用异常控制正常流程，空值、越界这类能提前判断的先判断。不在 `finally` 里 `return`。
- 用 SLF4J：`private static final Logger log = LoggerFactory.getLogger(OrderServiceImpl.class);`，或用 Lombok 的 `@Slf4j`。
- 日志用占位符：`log.info("订单创建成功, orderId={}", orderId);`，不拼接字符串。
- 记录异常时把异常对象作为最后一个参数：`log.error("扣减库存失败, skuId={}", skuId, e);`。不用 `e.printStackTrace()`、`System.out`、`System.err`。
- 日志级别：`error` 是需要人处理的失败，`warn` 是可恢复的异常情况，`info` 是关键业务节点，`debug` 是排查细节。循环里不打 `info` 日志。

## 注释

- 公有类、接口方法和含义不直观的公有方法写 Javadoc，说明用途。参数、返回值、异常的含义不明显时再写 `@param`、`@return`、`@throws`。一看就懂的 getter 可以不写。
- 方法内的注释只写原因和约束。注释可以用中文，类名、方法名等专有名词保持原文。
- 项目的类注释模板要求写 `@author` 时，填 git 配置里的用户名，取不到就问用户，不编造。没有模板时不加作者。
- 不留注释掉的代码。待办事项写成 `// TODO: 具体要做什么`。

## 测试

- 用 JUnit（Spring Boot 3 自带 5，Spring Boot 4 自带 6）、AssertJ 和 Mockito，Spring Boot 项目直接用 `spring-boot-starter-test` 里带的这些。
- 测试名说明场景和预期，如 `createOrder_whenStockNotEnough_throwsException`，或加 `@DisplayName("库存不足时下单失败")`。
- 一个测试只验证一个行为。断言具体的值，不只断言“不为空”。
- 单元测试不连真实数据库和外部服务。需要集成测试时用项目已有的方式，如 Testcontainers、H2。

## Spotless 配置

版本号用 Maven Central 上的最新稳定版。Spotless 和格式化器的新版本对运行构建的 JDK 版本有要求，构建跑不起来时先不加，手工保证格式，并在交付说明里写明。

Maven，放进 `<build><plugins>`：

```xml
<plugin>
  <groupId>com.diffplug.spotless</groupId>
  <artifactId>spotless-maven-plugin</artifactId>
  <version><!-- 最新稳定版 --></version>
  <configuration>
    <java>
      <palantirJavaFormat/>
      <removeUnusedImports/>
    </java>
  </configuration>
</plugin>
```

用 `mvn spotless:apply` 格式化，`mvn spotless:check` 检查。

Gradle（Kotlin DSL）：

```kotlin
plugins {
    id("com.diffplug.spotless") version "最新稳定版"
}

spotless {
    java {
        palantirJavaFormat()
        removeUnusedImports()
    }
}
```

用 `./gradlew spotlessApply` 格式化，`./gradlew spotlessCheck` 检查。

## 写完一个类后自查

- 没有用到项目 Java 版本不支持的语法；Spring Boot 3 及以上用的是 `jakarta.*`，Spring Boot 4 没有用已移除的类和旧包名。
- 类名、包位置、分层后缀符合上面的表格，没有拼音。
- 依赖用构造器注入，依赖字段是 `private final`。
- 没有 `System.out`、`printStackTrace()`、空 catch 和只打印的 `catch (Exception e)`。
- 金额用 `BigDecimal`，时间用 `java.time`，没有魔法值。
- 集合返回值不是 `null`，资源用 try-with-resources 关闭。
- 公有类和公有方法有必要的 Javadoc，没有注释掉的代码。
- 没有通配符导入和未使用的导入。格式化工具已运行；没运行时，手工确认是 4 空格缩进、每行不超过 120 个字符。
