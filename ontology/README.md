# westOeast Forge B2B GTM Ontology Lite 草案

## 0. 草案范围

这是 westOeast Forge 的一个轻量语义层。它不是正式的 OWL/RDF ontology，也不需要图数据库。

它的目的是帮助 skills、agents、workflow，以及未来的软件系统使用同一套 B2B marketing 语言。

本草案基于：

- `geo` skill：GEO/SEO 审计、AI 可见性、可引用性、crawler 访问、schema、E-E-A-T、报告、proposal。
- `kdb-video-post-production` 风格的 workflow：媒体转写、highlight、文章、标题、描述、封面素材、交付包。
- 本对话中讨论过的 B2B GTM 场景矩阵。

## 1. 设计原则

westOeast Forge 应该标准化业务对象（business objects），而不是实现细节（implementation details）。

使用这套 ontology 来回答：

- 用户问的是哪个对象？
- 这个对象依赖什么？
- 一个 agent 应该输出哪些字段？
- 一个 skill 能判断什么？
- 一个 workflow 应该传递什么？
- 之后应该映射到 CRM、CMS、analytics 还是广告平台？

## 2. 顶层对象分组

| 分组 | 用途 |
|---|---|
| Market & Buyer | ICP、segment、account、persona、buying committee、pain point |
| Brand & Planning | task route、layer contract、strategic tension、territory、platform、proposition、message house |
| GTM Motion | campaign、offer、channel、landing page、CTA、conversion event |
| Content & Asset | web page、article、webinar、video、transcript、highlight、title、case study |
| Writing & Transformation | source material、input diagnosis、source fitness、channel route、evidence ledger、client draft |
| GEO / Search Visibility | website、page、query、AI platform、crawler、schema、citability、E-E-A-T |
| Website Build | site project、page spec、component pattern、design system、conversion goal |
| Intelligence | buying signal、competitor change、brand mention、account brief |
| Quality & Governance | score、finding、severity、recommendation、approval、source、evidence |
| Delivery | report、proposal、delivery package、client-ready artifact |

## 3. 核心实体

### Organization（组织）

被分析的公司、品牌、客户、供应商或竞争对手。

别名：

- Company
- Brand
- Client
- Competitor
- Vendor

关键字段：

- `name`
- `domain`
- `business_type`
- `industry`
- `region`
- `same_as`
- `description`

关键关系：

- owns `Website`
- offers `ProductOrService`
- targets `Segment`
- competes_with `Organization`
- has_presence_on `ExternalPlatform`

### PlanningBrief（策划 brief）

在策略 routing 之前的来源 brief 或请求。

关键字段：

- `brief_text`
- `business_goal`
- `audiences`
- `product_truths`
- `proof_available`
- `constraints`
- `missing_evidence`
- `requested_deliverables`

关键关系：

- is_routed_by `TaskRoute`
- may_trigger `BadBriefTriage`
- feeds `EvidenceMap`

### TaskRoute（任务路由）

为一个请求选定的策划路线和终点。

路线：

- Branding / Re-branding
- Campaign / Slogan
- PR / Content Narrative
- B2B GTM / Demand Generation
- Benchmark / Evaluation
- Route Exploration

关键字段：

- `route`
- `why`
- `endpoint`
- `main_communication_subject`
- `in_scope`
- `out_of_scope`

关键关系：

- classifies `PlanningBrief`
- defines `LayerContract`
- determines `EndpointWorkflow`

### LayerContract（分层契约）

防止 strategy、campaign、slogan、content、GTM 这几层互相混淆的边界对象。

关键字段：

- `main_communication_subject`
- `strategic_tension`
- `brand_best_self`
- `brand_answer`
- `brand_platform`
- `campaign_proposition`
- `campaign_theme`
- `slogan_or_tagline`
- `gtm_narrative`
- `buyer_journey`
- `channel_architecture`
- `proof_pillars`

关键关系：

- constrains `StrategicTerritory`
- constrains `BrandPlatform`
- constrains `CampaignProposition`
- constrains `MessageHouse`

### EvidenceMap（证据图）

route 生成之前的策划证据库。

证据类型：

- product_truth
- market_tension
- audience_meaning
- brand_asset
- category_convention
- communication_stakes
- risk_or_claim_boundary

关键关系：

- feeds `StrategicTension`
- feeds `StrategicTerritory`
- feeds `ClaimRegister`

### StrategicTension（战略张力）

让这项工作有意义的矛盾点。

结构：

```text
品类通常说 X，
但市场/受众/商业现实正面对 Y，
而这个品牌可以可信地通过 Z 来回应。
```

关键关系：

- emerges_from `EvidenceMap`
- drives `StrategicTerritory`
- drives `BrandPlatform`
- drives `CampaignProposition`

### StrategicTerritory（战略阵地）

在措辞之前的一条路线或阵地。

关键字段：

- `territory_name`
- `tension`
- `brand_role`
- `core_idea`
- `proof_base`
- `language_world`
- `audience_takeaway`
- `risk`
- `best_endpoint`

关键关系：

- contains `StrategicTension`
- may_generate `CampaignTerritory`
- may_generate `SloganOption`
- evaluated_by `RouteDistanceMatrix`
- checked_by `UnexpectedInevitableGate`

### BrandPlatform（品牌平台）

承载品牌意义和证据的长期组织性理念。

关键字段：

- `strategic_tension`
- `brand_best_self`
- `brand_answer`
- `promise`
- `reason_to_believe`
- `proof_pillars`
- `messaging_architecture`
- `vocabulary_boundaries`

关键关系：

- answers `StrategicTension`
- supported_by `ProofPillar`
- expressed_through `MessageHouse`

### CampaignProposition（campaign 主张）

一个 campaign idea 背后的战略桥梁。

关键字段：

- `campaign_tension`
- `brand_role_for_campaign`
- `proposition`
- `timely_value`
- `proof_base`

关键关系：

- drives `CampaignTerritory`
- supports `SloganOption`
- belongs_to `Campaign`

### CampaignTerritory（campaign 创意阵地）

campaign 层面的创意阵地。

关键字段：

- `territory`
- `tension`
- `brand_role`
- `campaign_proposition`
- `proof_base`
- `language_world`
- `audience_takeaway`
- `slogan_options`
- `risk`

关键关系：

- derives_from `CampaignProposition`
- contains `SloganOption`

### MessageHouse（信息屋）

PR、内容、GTM 或品牌沟通的叙事组织层。

关键字段：

- `narrative_angle`
- `core_message`
- `supporting_messages`
- `proof_points`
- `talking_points`
- `claim_guardrails`

关键关系：

- expresses `BrandPlatform`
- expresses `GTMNarrative`
- uses `ProofPillar`

### ProofPillar（证据支柱）

支撑某个平台、主张或路线的一组证据。

关键字段：

- `pillar`
- `public_expression`
- `product_truth`
- `scene`
- `guardrail`

关键关系：

- supports `BrandPlatform`
- supports `CampaignProposition`
- supports `MessageHouse`

### ClaimRegister（主张登记册）

把已验证事实、合理推论、假设和不可说的主张分开的纪律对象。

主张类别：

- verified_fact（已验证事实）
- fair_inference（合理推论）
- hypothesis（假设）
- do_not_say（不可说）

关键字段：

- `claim`
- `source_or_basis`
- `class`
- `confidence`
- `can_say`
- `safer_wording`

关键关系：

- constrains `StrategicTerritory`
- constrains `SloganOption`
- constrains `ClientDraft`
- feeds `EvidenceLedger`

### SloganOption（slogan 选项）

在 route 或 proposition 验证之后生成的一条简短可重复的句子。

关键字段：

- `line`
- `territory`
- `what_it_means`
- `why_it_fits`
- `risk_or_guardrail`
- `best_use`
- `support_line`

关键关系：

- belongs_to `CampaignTerritory`
- must_fit `CampaignProposition`
- evaluated_by `SloganEvaluation`

### BadBriefTriage（劣质 brief 分诊）

处理不完整、自相矛盾、过度雄心或层级混淆的 brief 的分诊对象。

关键字段：

- `brief_health`
- `working_assumption`
- `primary_route`
- `secondary_layer`
- `endpoint`
- `what_not_to_force`
- `evidence_or_decisions_needed`

关键关系：

- repairs `PlanningBrief`
- determines `TaskRoute`

### Website（网站）

一个组织所拥有的网站资产。

关键字段：

- `domain`
- `homepage_url`
- `language`
- `markets`
- `cms`
- `rendering_method`

关键关系：

- belongs_to `Organization`
- contains `WebPage`
- exposes `SchemaMarkup`
- is_accessed_by `Crawler`
- has `RobotsPolicy`
- may_have `LlmsTxt`

### WebPage（网页）

网站上的一个页面。

关键字段：

- `url`
- `page_type`
- `title`
- `meta_description`
- `h1`
- `word_count`
- `status_code`
- `canonical_url`

关键关系：

- belongs_to `Website`
- may_be `ContentAsset`
- may_be `LandingPage`
- targets `SearchQuery`
- contains `Claim`
- contains `ProofPoint`
- has `SchemaMarkup`
- has `CitabilityScore`
- has `TechnicalIssue`

### ContentAsset（内容资产）

可复用的营销或销售素材。

类型：

- blog_post
- article
- case_study
- whitepaper
- report
- webinar
- video
- transcript
- landing_page
- sales_deck
- battlecard
- email_sequence
- social_post
- youtube_description
- title_set
- cover_image

关键字段：

- `asset_type`
- `title`
- `source_url`
- `owner`
- `buyer_stage`
- `status`
- `language`

关键关系：

- targets `Segment`
- addresses `PainPoint`
- supports `Offer`
- uses `ProofPoint`
- answers `BuyerQuestion`
- may_derive_from `ContentAsset`
- may_be_used_in `Campaign`

### SourceMaterial（源素材）

由用户或客户提供的、在变成精炼 GTM 素材之前的原始材料。

例子：

- 中文文章
- PR 公告
- 展会回顾
- 宣传册文本
- case study 笔记
- thought-leadership 草稿
- 粗略笔记
- 转写片段

关键字段：

- `source_type`
- `language`
- `origin`
- `provided_by`
- `source_strength`
- `contains_first_party_proof`
- `contains_public_context`
- `requested_output`

关键关系：

- is_diagnosed_by `InputDiagnosis`
- produces `SourceMap`
- feeds `ChannelRoute`
- may_derive `ClientDraft`
- may_derive `ContentAsset`

### SourceMap（源素材地图）

起草前对源素材实际包含内容的精简地图。

关键字段：

- `central_thesis`
- `intended_audience`
- `genre`
- `likely_account_voice`
- `named_facts`
- `numbers`
- `product_claims`
- `customer_claims`
- `cta`
- `missing_proof`

关键关系：

- summarizes `SourceMaterial`
- feeds `EvidenceLedger`
- feeds `InputDiagnosis`

### InputDiagnosis（输入诊断）

决定源素材能否安全支撑所请求素材的起草前判断。

关键字段：

- `source_sufficiency`
- `reader_specificity`
- `proof_availability`
- `channel_fit`
- `attraction_gap`
- `recommended_output_path`
- `proof_requests`

允许取值：

- `source_sufficiency`：enough（充分）、thin_but_usable（薄但可用）、unsafe（不安全）
- `proof_availability`：supported（有支撑）、proof_light（证据不足）、unsupported（无支撑）
- `channel_fit`：fits（合适）、shorter_safe_version（更短的安全版本）、mismatched（不匹配）

关键关系：

- evaluates `SourceMaterial`
- constrains `ChannelRoute`
- may_request `ProofPoint`
- may_block `ClientDraft`

### SourceFitnessGate（源素材适配度门槛）

定义一份源素材能诚实地变成什么的质量门槛。

等级：

- `A`：有真实论点、证据或故事的强源素材
- `B`：有清晰事实和可用角度的可用源素材
- `C`：薄但安全的源素材；输出保持克制
- `D`：仅有公告或回顾性内容的源素材；不要强行做成 thought leadership
- `Unsafe`：无支撑的公开主张或有风险的断言；停止或要求提供证据

关键关系：

- evaluates `SourceMaterial`
- constrains `InputDiagnosis`
- constrains `ClientDraft`

### ChannelRoute（渠道路线）

为一条有源素材支撑的信息选定的发布或使用路线。

支持的路线：

- LinkedIn feed post
- executive LinkedIn post
- email
- X/Twitter 单条推文
- X/Twitter 长推
- 文章标题/meta/导语
- case study 角度
- landing page 板块

关键字段：

- `target_channel`
- `output_shape`
- `safe_cta`
- `watchouts`
- `human_texture_mode`

关键关系：

- adapts `MessageAngle`
- constrains `ClientDraft`
- uses `EvidenceLedger`

### BrandICPBrief（品牌 ICP brief）

关于品牌、读者、offer、CTA、证据和语气的可选上下文。

关键字段：

- `brand`
- `icp`
- `reader`
- `offer`
- `cta`
- `voice`
- `forbidden_claims`
- `proof_points`

关键关系：

- shapes `MessageAngle`
- shapes `ClientDraft`
- cannot_override `EvidenceBoundary`

### EvidenceLedger（证据台账）

草稿中允许使用的事实和证据的可追溯清单。

事实类别：

- source_fact（源素材事实）
- user_provided_fact（用户提供事实）
- first_party_proof（第一方证据）
- public_context（公开背景信息）
- assumption（假设）
- unsupported_claim（无支撑主张）

关键关系：

- constrains `ClientDraft`
- supports `Claim`
- separates `PublicContext` from `FirstPartyProof`

### ClientDraft（客户草稿）

在选定渠道格式下的干净客户可见草稿。

关键字段：

- `channel`
- `draft_text`
- `voice`
- `cta`
- `assumptions`
- `evidence_notes`

关键关系：

- derives_from `SourceMaterial`
- follows `ChannelRoute`
- uses `EvidenceLedger`
- becomes `ContentAsset`

### Campaign（campaign）

带有目标受众、offer、渠道组合、素材和可衡量目标的协同 GTM 动作。

关键字段：

- `name`
- `campaign_type`
- `objective`
- `start_date`
- `end_date`
- `status`

关键关系：

- targets `Segment`
- promotes `Offer`
- uses `ContentAsset`
- runs_on `Channel`
- drives `ConversionEvent`
- has `LandingPage`
- has `Report`

### SiteProject（网站项目）

一次网站搭建、改版或 landing page 制作工作。

在 Claude 侧的建站 skill 上线前，这是临时占位定义。

关键字段：

- `project_type`
- `business_goal`
- `audience`
- `brand_constraints`
- `pages`
- `status`

关键关系：

- creates `Website`
- contains `PageSpec`
- uses `DesignSystem`
- supports `Campaign`
- drives `ConversionGoal`

### PageSpec（页面规格）

一个网站页面的规划结构和意图。

关键字段：

- `page_type`
- `primary_message`
- `target_reader`
- `sections`
- `cta`
- `proof_needed`
- `seo_geo_requirements`

关键关系：

- becomes `WebPage`
- uses `ComponentPattern`
- supports `Offer`
- addresses `PainPoint`

### ComponentPattern（组件模式）

可复用的网站板块或 UI 模式。

例子：

- hero
- proof bar
- feature section
- comparison table
- FAQ
- case study block
- pricing block
- form

关键关系：

- appears_in `PageSpec`
- supports `ConversionGoal`
- may_require `ProofPoint`

### DesignSystem（设计系统）

一个网站可复用的视觉和交互约束。

关键字段：

- `brand_colors`
- `typography`
- `spacing`
- `components`
- `accessibility_rules`
- `responsive_rules`

关键关系：

- constrains `SiteProject`
- constrains `PageSpec`
- constrains `ComponentPattern`

### Offer（offer）

campaign 或页面要求买家行动的事项。

例子：

- demo
- audit
- consultation
- webinar registration
- whitepaper download
- free trial
- pricing request

关键关系：

- promoted_by `Campaign`
- presented_on `LandingPage`
- requires `CTA`
- maps_to `BuyerStage`

### Account（目标客户）

ABM 或销售驱动型 GTM 中的目标公司。

关键字段：

- `name`
- `domain`
- `icp_fit`
- `tier`
- `lifecycle_stage`
- `owner`

关键关系：

- belongs_to `Segment`
- has `BuyingSignal`
- has `BuyingCommitteeMember`
- may_receive `AccountBrief`
- may_enter `Campaign`

### BuyingSignal（购买信号）

表明目标客户可能存在相关需求、预算或时机的观察事件或证据。

类型：

- hiring_signal（招聘信号）
- funding_event（融资事件）
- leadership_change（领导层变动）
- technology_change（技术变更）
- product_launch（产品发布）
- market_expansion（市场扩张）
- pricing_page_visit（定价页访问）
- competitor_mention（竞品提及）
- compliance_event（合规事件）
- content_engagement（内容互动）

关键字段：

- `signal_type`
- `source_url`
- `observed_date`
- `strength`
- `evidence`
- `interpretation`
- `recommended_angle`

关键关系：

- observed_for `Account`
- supports `MessageAngle`
- may_trigger `Workflow`

### MessageAngle（信息角度）

framing 价值主张的策略方式。

类型：

- pain_driven（痛点驱动）
- outcome_driven（结果驱动）
- risk_reduction（风险降低）
- efficiency（效率）
- growth（增长）
- compliance（合规）
- competitive_displacement（竞争替代）
- category_education（品类教育）

关键关系：

- addresses `PainPoint`
- supports `Offer`
- used_in `ContentAsset`
- used_for `Segment`

### ProofPoint（证据点）

支撑一个营销主张的证据。

类型：

- customer_result（客户结果）
- case_study（案例研究）
- metric（指标）
- quote（引语）
- benchmark（基准对比）
- third_party_source（第三方来源）
- certification（认证）
- demo_evidence（演示证据）
- original_data（原创数据）

关键关系：

- supports `Claim`
- appears_in `ContentAsset`
- strengthens `EEATSignal`

## 4. GEO / SEO 实体

### GEOAudit（GEO 审计）

对 AI 搜索可见性和 SEO 基础的评估。

关键字段：

- `audit_date`
- `domain`
- `business_type`
- `pages_analyzed`
- `overall_score`

评分维度：

- `ai_citability`
- `brand_authority`
- `content_eeat`
- `technical_geo`
- `schema_structured_data`
- `platform_readiness`

关键关系：

- evaluates `Website`
- evaluates `WebPage`
- produces `Finding`
- produces `Recommendation`
- may_generate `Report`
- may_generate `Proposal`

### AIPlatform（AI 平台）

一个 AI 搜索或问答平台。

例子：

- ChatGPT
- Perplexity
- Gemini
- Google AI Overviews
- Bing Copilot

关键关系：

- may_cite `WebPage`
- depends_on `Crawler`
- uses `BrandAuthoritySignal`

### Crawler（爬虫）

搜索或 AI 平台使用的自动抓取器。

例子：

- GPTBot
- ClaudeBot
- PerplexityBot
- Googlebot

关键关系：

- accesses `Website`
- is_allowed_or_blocked_by `RobotsPolicy`

### SchemaMarkup（结构化数据标记）

页面上机器可读的结构化数据。

推荐类型：

- Organization
- Person
- Article
- WebPage
- Product
- SoftwareApplication
- FAQPage
- LocalBusiness
- WebSite
- SearchAction

关键关系：

- appears_on `WebPage`
- describes `Organization`
- describes `ContentAsset`
- links_entities_with `sameAs`

### CitabilityScore（可引用性评分）

估算 AI 系统提取并引用某段文字或页面难易程度的评分。

关键字段：

- `score`
- `passage`
- `reason`
- `rewrite_priority`

关键关系：

- evaluates `WebPage`
- evaluates `ContentAsset`
- produces `Recommendation`

### EEATSignal（E-E-A-T 信号）

经验（Experience）、专业性（Expertise）、权威性（Authoritativeness）和可信度（Trustworthiness）的证据。

类型：

- author_bio（作者简介）
- author_credentials（作者资质）
- first_hand_experience（第一手经验）
- original_data（原创数据）
- source_citations（来源引用）
- external_mentions（外部提及）
- review_signal（评价信号）
- freshness_signal（内容新鲜度信号）
- transparent_about_page（透明的 About 页面）

关键关系：

- strengthens `ContentAsset`
- strengthens `WebPage`
- supports `GEOAudit`

## 5. 媒体 / 内容再利用实体

### MediaAsset（媒体素材）

一份源视频或音频素材。

关键字段：

- `file_path`
- `media_type`
- `duration`
- `language`
- `speakers`

关键关系：

- produces `Transcript`
- produces `Subtitle`
- may_have `SpeakerAttribution`
- may_derive `Highlight`
- may_derive `ContentAsset`

### Transcript（转写稿）

口语媒体的文本呈现。

关键关系：

- derived_from `MediaAsset`
- used_by `Highlight`
- used_by `Article`
- used_by `TitleSet`

### Highlight（亮点片段）

捕捉到强洞察、引语或叙事时刻的选定片段。

关键字段：

- `timestamp_start`
- `timestamp_end`
- `quote`
- `why_it_matters`
- `cognitive_gap`
- `vantage_point`

关键关系：

- sourced_from `Transcript`
- used_in `Article`
- used_for `TitleSet`
- used_for `CoverImage`

### DeliveryPackage（交付包）

一组面向客户或发布准备好的素材集合。

例子：

- GEO 客户报告包
- Webinar 内容再利用包
- 视频后期制作包
- ABM 客户简报包

关键关系：

- contains `ContentAsset`
- contains `Report`
- contains `Recommendation`
- prepared_for `Organization`

## 6. Finding、Recommendation 与治理

### Finding（发现项）

一个被观察到的问题、机会或事实。

关键字段：

- `finding_type`
- `severity`
- `evidence`
- `source_url`
- `affected_object`
- `business_impact`

严重程度：

- critical（严重）
- high（高）
- medium（中）
- low（低）
- informational（信息性）

关键关系：

- observed_in `Audit`
- affects `Website`
- affects `WebPage`
- affects `Campaign`
- leads_to `Recommendation`

### Recommendation（建议）

一项被提出的行动。

关键字段：

- `action`
- `priority`
- `impact`
- `effort`
- `owner_type`
- `timeline`
- `dependencies`

优先级：

- quick_win（速赢）
- this_week（本周）
- this_month（本月）
- this_quarter（本季度）
- backlog（待办）

关键关系：

- responds_to `Finding`
- may_create `Workflow`
- may_update `ContentAsset`
- may_require `SoftwareChange`

### Report（报告）

面向客户或内部的综合报告。

类型：

- audit_report（审计报告）
- proposal（提案）
- monthly_delta_report（月度增量报告）
- account_brief（客户简报）
- campaign_readout（campaign 复盘）
- content_performance_review（内容表现复盘）

关键关系：

- summarizes `Finding`
- includes `Recommendation`
- prepared_for `Organization`

## 7. 能力层级

用这些标签来判断一项任务应该由谁主导。

| 层级 | 负责 | 在 westOeast Forge 中的典型角色 |
|---|---|---|
| Skill | 判断、标准、案例、质量门槛 | 教会 agent 如何评估和产出工作 |
| Agent | 监测、研究、综合、优先级排序 | 观察持续变化的输入，并提出行动建议 |
| Workflow | 步骤、审批、交接、完成定义 | 把工作从请求推进到交付 |
| Software | 存储、权限、集成、确定性计算 | 系统记录和可靠执行 |

## 8. Skill 绑定关系

### `geo`

消费（Consumes）：

- `Organization`
- `Website`
- `WebPage`
- `CompetitorWebsite`

产出（Produces）：

- `GEOAudit`
- `CitabilityScore`
- `Finding`
- `Recommendation`
- `SchemaMarkup`
- `Report`
- `Proposal`

使用概念（Uses concepts）：

- `AIPlatform`
- `Crawler`
- `RobotsPolicy`
- `LlmsTxt`
- `EEATSignal`
- `BrandAuthoritySignal`

### `forge-b2b-sourcefit-writer`

消费（Consumes）：

- `SourceMaterial`
- `BrandICPBrief`
- `ProofPoint`
- `MessageAngle`

产出（Produces）：

- `SourceMap`
- `InputDiagnosis`
- `SourceFitnessGate`
- `ChannelRoute`
- `EvidenceLedger`
- `ClientDraft`
- `ContentAsset`

使用概念（Uses concepts）：

- `EvidenceBoundary`
- `HumanTexture`
- `ReaderPull`
- `PublishSafety`
- `ChannelFit`

### `kdb-video-post-production` 风格 workflow

消费（Consumes）：

- `MediaAsset`
- `Transcript`
- `Subtitle`
- `Speaker`

产出（Produces）：

- `Highlight`
- `Article`
- `TitleSet`
- `YouTubeDescription`
- `CoverImage`
- `DeliveryPackage`

使用概念（Uses concepts）：

- `ProofPoint`
- `MessageAngle`
- `ContentAsset`
- `QualityGate`

### 建站 skill / workflow（临时占位）

消费（Consumes）：

- `Organization`
- `BrandICPBrief`
- `Offer`
- `Campaign`
- `ProofPoint`
- `MessageAngle`

产出（Produces）：

- `SiteProject`
- `PageSpec`
- `ComponentPattern`
- `DesignSystem`
- `WebPage`
- `LandingPage`

使用概念（Uses concepts）：

- `ConversionGoal`
- `GEORequirement`
- `AccessibilityRequirement`
- `ResponsiveLayout`

## 9. 标准 Agent 输出示例

### 购买信号输出

```yaml
object_type: BuyingSignal
account:
  name: Acme Corp
  domain: acme.com
signal_type: hiring_signal
observed_date: 2026-06-21
source_url: https://example.com/job/revops-director
strength: medium
evidence: "正在招聘有 HubSpot 和归因经验的 RevOps 总监。"
interpretation: "可能正在投入 GTM 运营和漏斗可见性建设。"
recommended_angle: "Pipeline 可见性与运营效率"
next_action: "为 RevOps persona 创建 SDR account brief。"
confidence: medium
```

### GEO 发现项输出

```yaml
object_type: Finding
finding_type: crawler_access_issue
severity: high
affected_object:
  type: Website
  url: https://example.com
evidence: "robots.txt 屏蔽了 GPTBot 和 PerplexityBot。"
business_impact: "AI 平台可能无法抓取并引用该网站。"
recommendation:
  action: "除非有明确的授权或数据政策原因，否则应允许主要 AI 爬虫访问。"
  priority: this_week
  impact: high
  effort: low
```

### 内容资产输出

```yaml
object_type: ContentAsset
asset_type: article
title: "B2B SaaS 团队应如何为 AI 搜索时代做准备"
buyer_stage: consideration
targets:
  - 市场负责人
  - 创始人
addresses:
  - AI 搜索可见性风险
  - 自然搜索流量下降
uses_proof_points:
  - third_party_source
  - original_audit_data
optimized_for:
  - GEO
  - SEO
```

## 10. 推荐的项目文件结构

```text
ontology/
  README.md
  westoeast-forge-ontology-lite.yaml
  mappings/
    schema-org.yaml
    hubspot.yaml
    salesforce.yaml
    iab-content-taxonomy.yaml
  examples/
    buying-signal.yaml
    geo-finding.yaml
    content-asset.yaml
```

先从 `westoeast-forge-ontology-lite.yaml` 开始。只有在真正需要某个集成或交付物时，才添加对应的 mapping 文件。
