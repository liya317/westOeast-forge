知识层级: 判断层
最后更新日期: 2026-07-02
来源: Sanitized internal case pattern. All brand, client, asset-path, and campaign details are synthetic or generalized for open-source publication.

# Reference Case: Bio-Based Material Launch KV

一个把「评审 -> brief 门 -> 格式适配 -> 创意重构 -> 改图 brief」走通的脱敏范例。用来对照判断,不是模板照抄。

## 背景

Client A 是一家 B2B 材料科技公司,准备发布一个新一代生物基材料品牌。素材来自农业副产品、分子转化示意、终端应用场景和品牌色板。发布渠道是 LinkedIn 第一篇品牌官宣帖,目标是建立行业可信度与品牌认知,不是直接获客。

用户给出的初始反馈是「画面可以再丰富一点,可能需要堆砌一下元素」。这类话不能直接执行,因为它可能指文字更多、素材更多、视觉证据更多,也可能只是觉得当前稿没有主视觉统摄概念。

## 关键判断

| 项目 | 结论 |
|---|---|
| 原 brief 表象 | 1200x1200、品牌色精确、导出 PNG,容易误判成 HTML 信息海报 |
| 真正目标 | LinkedIn 第一篇品牌官宣 KV,需要 campaign 级主视觉 |
| 原误区 | 把 campaign KV 当成卡片式信息图执行 |
| Format Fit | 需要图像合成型主视觉;HTML/SVG 适合精确文字层,不适合作为唯一成稿方式 |
| Creative Reframe | 元素清单 -> "材料旅程"统摄概念:农业来源 -> 材料转化 -> 终端应用 |
| Visual Density | 不是堆小字和卡片,而是增加可读的视觉线索密度 |
| 推荐工具链 | 图像生成/合成出无字底图 + Figma/PS 排字和品牌元素 |
| 不建议 | 纯 HTML/SVG/canvas 完成最终商业稿 |

## 可迁移规则

1. 用户说「丰富/堆元素」时,先区分文字信息密度和视觉信息密度。
2. 官宣 KV、campaign 主视觉、LinkedIn 首帖如果只有模块清单,优先做 Creative Reframe。
3. 文字、logo、商标、品牌 hex、确切尺寸和合规标识要留给后期排字层,不要交给纯图生图。
4. 改图 brief 必须能回扣用户提供的用途、受众、核心信息、参考视觉和品牌锁死项。

## 开源安全边界

本文件不包含真实客户名称、真实素材路径、未公开客户资料或可反推身份的组合信息。公开版只保留判断方法和 worked example 的结构。
