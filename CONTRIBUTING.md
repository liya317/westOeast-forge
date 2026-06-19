# Contributing

感谢你对 westOeast Forge 的兴趣。

Forge 欢迎和 B2B 出海营销相关的 skill、example、方法论补充和问题反馈。

## 提交 Skill 的基本要求

一个 Forge skill 应该满足：

1. 解决一个真实、反复出现的出海营销问题。
2. 说明它比通用 prompt 多了什么判断。
3. 包含至少一个脱敏 example。
4. 不包含客户保密信息、未经授权的数据或可识别的内部材料。
5. 能让使用者在 30 秒内判断它是否适合自己的场景。

## 推荐流程

1. 先开一个 Skill Proposal issue，说明你想解决的问题。
2. 复制 `skills/_template/` 创建 skill 草稿。
3. 补充 README、SKILL、references 和 examples。
4. 提交 PR，并说明 public/internal 边界。

详细说明见 [`docs/how-to-submit-a-skill.md`](./docs/how-to-submit-a-skill.md)。

## 方法论修改

`methodology/` 代表 westOeast 的核心方法论公开骨架。修改这部分需要更严格 review。建议先开 issue 讨论。

## 脱敏原则

请不要提交：

- 客户名称、内部数据、未公开商业信息
- 可反推出客户身份的案例细节
- 供应商、员工或合作伙伴的私人信息
- 未获得授权的第三方材料全文

更多说明见 [`docs/open-source-boundary.md`](./docs/open-source-boundary.md)。

