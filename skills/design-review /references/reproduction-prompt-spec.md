知识层级: 方法论层
最后更新日期: 2026-07-02
来源: westOeast design-review reproduction workflow and prompt-format conventions.

# 还原 Prompt 规格

目标:输出一份**能逐细节复刻**参考设计的 prompt,精确到按钮圆角、阴影、字号、间距。
还原 prompt 的精度取决于输入:**链接=确切值;截图=估算值**。每个值都要标注来源。

> **两种用法**:① **1:1 复刻**——按本表逐项填实测值。② **改图 / 按 brief 出新设计**(走完 Step 0.5 brief 门后)——token 表里**品牌锁死项**(色板 hex、logo、字体、®、确切尺寸)填 brief 给的确切值并锁死;"非标锁定区"改放**brief 要的方向**(核心信息、品牌形象词、moodboard 视觉、必用素材路径)+ "禁止归一化"约束。两种用法非标锁定区都是成败关键。

---

## Token 表(还原 prompt 的核心,先填这张表)

```
## Design Tokens  [来源: 链接-computed / 截图-估算]

### Color
- background:        #______   [exact/est]
- surface/card:      #______
- text-primary:      #______
- text-secondary:    #______
- brand-primary:     #______
- brand-accent:      #______
- border:            #______
- success/warn/error:#______ / #______ / #______
- 正文对比度:         __:1  [是否达 AA]

### Typography
- font-heading:      "____", fallback ____
- font-body:         "____", fallback ____
- type scale (px):   12 / 14 / 16 / 20 / 28 / 40 ...(填实测)
- weights used:      400 / 500 / 700 ...
- line-height:       body __ / heading __
- letter-spacing:    标题 __em(如有)

### Spacing
- base unit:         __px(通常 4 或 8)
- scale:             4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 ...
- section padding:   __px
- container max-width:__px

### Radius
- sm / md / lg / pill:  __ / __ / __ / __ px
- 按钮圆角:           __px
- 卡片圆角:           __px

### Shadow(写完整 CSS 值)
- elevation-1:       0 1px 2px rgba(..)
- elevation-2:       ...
- elevation-3:       ...

### Motion
- duration:          __ms(过渡) / __ms(进入)
- easing:            cubic-bezier(..) 或 ease-out
```

---

## 组件 spec(观察到的关键组件,逐个写状态)

每个组件写:尺寸、内边距、圆角、字号字重、背景/边框、各状态(default/hover/focus/active/disabled)。

```
### Button - Primary
- padding:    __px __px
- radius:     __px
- font:       __px / weight __
- bg:         #__ → hover #__ → active #__
- text color: #__
- border:     none / __px #__
- shadow:     ____
- transition: ____ms ease

### Card
- padding / radius / border / shadow / bg ...

### Input
- height / padding / radius / border / focus-ring ...

### Nav
- height / 背景 / 项间距 / 当前态样式 ...
```

---

## 非标锁定区(还原成败的关键,优先级最高)

标准部分(常规栅格、卡片、默认间距)生成 AI 默认就会做,不必费墨。**真正决定还原像不像的,是非标动作能不能扛住归一化。**

铁律:**生成 AI 会把非标动作拉回均值** —— 96px 标题缩成 48px、反差色调和成安全色、极端不对称纠回居中、超紧字距还原默认。**用自然语言形容非标 = 必被归一化。** 唯一对策是 exact 值 + 显式禁止指令。

把 Step 3 的「非标动作清单」逐条转成锁定项:

```
## 非标锁定(STRICT — 禁止归一化)
- [动作1,如 Hero 主标]:  font-size: 96px / weight 800 / line-height 0.95
  ⚠️ 必须 96px。禁止缩成"常规大标题"。这是设计的核心张力,缩了就塌。
- [动作2,如 强调色]:    accent #FF3B00 用在 CTA + 关键数字
  ⚠️ 保留高饱和反差。禁止调和成低饱和"安全色"。
- [动作3,如 布局]:      左 38% / 右 62% 不对称分栏,故意不居中
  ⚠️ 保持不对称。禁止纠回 50/50 居中。
```

每条 = 确切值 + "禁止归一化为常规默认"。截图来源标 `[est]` 但仍要锁(估值也比被归一化强)。

---

## 最终还原 Prompt 模板(可直接粘进生成工具)

```
复刻一个 [页面类型] 页面,设计语言:[一句话风格概括]。

【整体】
- 布局:[网格/容器宽度/分区结构]
- 风格:[如 大留白 + 单色强调 + 无衬线 + 弱阴影]

【非标锁定 — STRICT,禁止归一化】
[粘入非标锁定区。这几条是设计的 DNA,必须严格按值还原,
 不得"优化"成常规默认值——归一化掉就失去了原设计的意义]

【Design Tokens】
[粘入上面填好的 token 表]

【关键组件】
[粘入组件 spec]

【交互与动效】
[hover/focus/动效时长缓动]

【精度说明】
标 [exact] 的为链接实测值,请精确还原;标 [est] 的为截图估算,可微调。
但「非标锁定」段即便标 [est] 也不许向常规值靠拢——估值优先于被归一化。
```

---

## 工具适配(按目标生成工具微调)

- **工具无关(默认)**:输出上面的结构化 spec,适配任何工具/手写。
- **v0 / Claude artifacts / 前端代码**:补一句"用 Tailwind / CSS 变量实现 token,组件化拆分"。
- **Figma / 设计稿**:把 token 表转成样式变量命名(color/text/space/radius/elevation 前缀),便于建变量库。
- **图像生成(Midjourney / GPT-image / Seedream 等)**:**合成海报 / campaign KV / 材质·照片融合**的首选——这类观感 HTML 给不了。但搞不定精确文案、®、品牌 hex、logo,所以**出无字合成底图**,精确文字/logo/品牌色块留到后期 PS/Figma/HTML 叠(混合工作流)。能喂参考图就喂(参照 > 文字)。先走 SKILL.md 的 **Step 0.6 输出格式适配** 判清楚再选介质。
- **建筑蓝图/户型平面图插画**:先读 `architectural-blueprint-illustration.md`。重点锁定 top-down orthographic、单色钴蓝线稿、纸纹、线宽层级、尺寸线/门洞弧线/手写标注/铺装纹理。图像生成不擅长精确文字和真实建筑尺度,精确标签与尺寸后期排。

---

## IP 护栏

拆解模式、原则、token 用于学习和创作 → 正常输出。
若用户意图是 **1:1 像素级复刻某个有版权的品牌识别**(logo、专有插画、整套品牌视觉)用于冒充或商用 → 提示这属于版权灰区,建议借鉴原则而非完全复制,并继续提供"原则级"还原而非逐像素克隆。

---

## 浏览器提取脚本(路径 A 复用,已实测可用)

连上 Claude in Chrome 后,`navigate` 到目标页,用 `javascript_tool` 跑下面这段抓确切 token(IIFE 内需 `return`,顶层勿写 return)。可按需扩展元素选择器。

```js
(() => {
  const K=['fontSize','fontWeight','lineHeight','color','backgroundColor','borderRadius','padding','boxShadow','letterSpacing'];
  const pick=el=>{if(!el)return null;const s=getComputedStyle(el);const o={t:(el.innerText||'').trim().slice(0,16)};K.forEach(k=>o[k]=s[k]);return o;};
  const all=[...document.querySelectorAll('*')];
  // 按钮:有圆角且有底色/边框的 a/button,去重取样
  const btns=[...document.querySelectorAll('a,button')].filter(e=>{const s=getComputedStyle(e);return s.borderRadius!=='0px'&&(s.backgroundColor!=='rgba(0, 0, 0, 0)'||s.borderStyle!=='none');});
  const dedup=arr=>[...new Map(arr.map(e=>{const s=getComputedStyle(e);return[s.backgroundColor+s.borderRadius+s.padding,pick(e)];})).values()];
  // 圆角/阴影/颜色普查 → 推断 token 体系
  const radii={},shadows={},colors={};
  all.forEach(e=>{const s=getComputedStyle(e);if(s.borderRadius!=='0px')radii[s.borderRadius]=(radii[s.borderRadius]||0)+1;if(s.boxShadow!=='none'){const k=s.boxShadow.slice(0,50);shadows[k]=(shadows[k]||0)+1;}});
  all.slice(0,2500).forEach(e=>{const s=getComputedStyle(e);[s.color,s.backgroundColor].forEach(c=>{if(c&&c!=='rgba(0, 0, 0, 0)')colors[c]=(colors[c]||0)+1;});});
  const top=o=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,8);
  // 媒体查询断点
  const bps=new Set();[...document.styleSheets].forEach(ss=>{try{[...ss.cssRules].forEach(r=>{if(r.media)[...r.media].forEach(m=>{const mm=m.match(/\d+px/g);if(mm)mm.forEach(x=>bps.add(parseInt(x)));});});}catch(e){}});
  // 性能信号(粗略;LCP/CLS 需 field data 或 Lighthouse)
  const nav=performance.getEntriesByType('navigation')[0]||{};
  return JSON.stringify({
    fontBody:getComputedStyle(document.body).fontFamily,
    h1:pick(document.querySelector('h1')),h2:pick(document.querySelector('h2')),h3:pick(document.querySelector('h3')),
    buttons:dedup(btns).slice(0,4),
    radii:top(radii),shadows:top(shadows),colors:top(colors),
    breakpoints:[...bps].sort((a,b)=>a-b),
    perf:{dcl:Math.round(nav.domContentLoadedEventEnd),load:Math.round(nav.loadEventEnd),res:performance.getEntriesByType('resource').length}
  });
})()
```

注意:`color`/`backgroundColor` 返回的是 `rgb()`,转 hex 再填 token 表。颜色/圆角普查的高频值通常就是设计系统的基准 token。

---

## 动效提取脚本(路径 A 的动效机制层,已实测可用)

`navigate` 后用 `javascript_tool` 跑,抓动效系统的机制层(keyframes / transition 时长缓动 / 是否支持 reduced-motion)。结果层用 `computer` 滚动+hover 多帧截图配合。

```js
(() => {
  let kf=[], rm=false, ruleTrans=0, ruleAnim=0; const durs={},eases={};
  [...document.styleSheets].forEach(ss=>{try{[...ss.cssRules].forEach(r=>{
    if(r.type===7&&r.name) kf.push(r.name);                                  // @keyframes
    if(r.type===4&&/prefers-reduced-motion/.test(r.conditionText||r.media.mediaText)) rm=true;
    if(r.style){
      const t=r.style.transitionDuration; if(t&&t!=='0s'){ruleTrans++;t.split(',').forEach(d=>{d=d.trim();durs[d]=(durs[d]||0)+1;});const e=r.style.transitionTimingFunction;if(e)e.split(',').forEach(x=>{x=x.trim();eases[x]=(eases[x]||0)+1;});}
      if(r.style.animationName&&r.style.animationName!=='none')ruleAnim++;
    }
  });}catch(e){}});
  let elTrans=0,elAnim=0;
  [...document.querySelectorAll('*')].slice(0,3000).forEach(e=>{const s=getComputedStyle(e);if(s.transitionDuration&&s.transitionDuration!=='0s')elTrans++;if(s.animationName&&s.animationName!=='none')elAnim++;});
  const top=o=>Object.fromEntries(Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,6));
  return JSON.stringify({keyframes:[...new Set(kf)].slice(0,16),keyframeCount:new Set(kf).size,reducedMotionSupport:rm,ruleTransitions:ruleTrans,ruleAnimations:ruleAnim,topDurations:top(durs),topEasings:top(eases),elsWithTransition:elTrans,elsAnimating:elAnim});
})()
```

判读:`reducedMotionSupport:false` = 可访问性硬伤(必列缺点);时长应集中在 ~150–400ms 且收敛;缓动若全是默认 `ease` 是精致度不足的信号;keyframe 名称能看出动效类型(slideUp/opacity=scroll reveal,swiper=滑块,pulse/spin=加载/地图)。
