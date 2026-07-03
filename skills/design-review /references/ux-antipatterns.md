知识层级: 判断层
最后更新日期: 2026-07-02
来源: UI UX Pro Max ux-guidelines.csv (MIT License, nextlevelbuilder), compressed and rewritten for review use.

# UX 反模式库（评审 + 陷阱判断用）

评分(Step 2)和"陷阱/不建议借鉴"(Step 3)时对照此表，命中即作为具体扣分点/陷阱列出。
严重度：🔴 High（必修，命中该项封顶分）· 🟡 Medium · ⚪ Low。每条标注对应 checklist 编号。

> 来源：UI UX Pro Max `ux-guidelines.csv`（MIT，nextlevelbuilder），已压缩改写。代码示例见原始 zip。


## Navigation　→ B2 导航
- ⚪ **Smooth Scroll** [Web]：锚点跳转时平滑滚动更舒适；但**产品/应用场景里平滑滚动并非必须**,默认硬跳转也常见且合理 —— 仅当锚点跳转造成体验割裂时才建议 `scroll-behavior: smooth`,别一刀切扣分
- 🟡 **Sticky Navigation** [Web]：别 — Let nav overlap first section content；要 — Add padding-top to body equal to nav height
- 🟡 **Active State**：别 — No visual feedback on current location；要 — Highlight active nav item with color/underline
- 🔴 **Back Button** [Mobile]：别 — Break browser/app back button behavior；要 — Preserve navigation history properly
- 🟡 **Deep Linking**：别 — Static URLs for dynamic content；要 — Update URL on state/view changes
- ⚪ **Breadcrumbs** [Web]：别 — Use for flat single-level sites；要 — Use for sites with 3+ levels of depth

## Layout　→ A3 布局 / A4 层级
- 🔴 **Z-Index Management** [Web]：别 — Use arbitrary large z-index values；要 — Define z-index scale system (10 20 30 50)
- 🟡 **Overflow Hidden** [Web]：别 — Blindly apply overflow-hidden；要 — Test all content fits within containers
- 🟡 **Fixed Positioning** [Web]：别 — Stack multiple fixed elements carelessly；要 — Account for safe areas and other fixed elements
- 🟡 **Stacking Context** [Web]：别 — Expect z-index to work across contexts；要 — Understand what creates new stacking context
- 🔴 **Content Jumping** [Web]：别 — Let images/content push layout around；要 — Reserve space for async content
- 🟡 **Viewport Units** [Web]：别 — Use 100vh for full-screen mobile layouts；要 — Use dvh or account for mobile browser chrome
- 🟡 **Container Width** [Web]：别 — Let text span full viewport width；要 — Limit max-width for text content (65-75ch)

## Typography　→ A1 排版
- 🟡 **Line Height**：别 — Cramped or excessive line height；要 — Use 1.5-1.75 for body text
- 🟡 **Line Length** [Web]：别 — Full-width text on large screens；要 — Limit to 65-75 characters per line
- 🟡 **Font Size Scale**：别 — Random font sizes；要 — Use consistent modular scale
- 🟡 **Font Loading** [Web]：别 — Layout shift when fonts load；要 — Reserve space with fallback font
- 🔴 **Contrast Readability**：别 — Gray text on gray background；要 — Use darker text on light backgrounds
- 🟡 **Heading Clarity**：别 — Headings similar to body text；要 — Clear size/weight difference

## Animation　→ A6 细节·动效
- 🔴 **Excessive Motion**：别 — Animate everything that moves；要 — Animate 1-2 key elements per view maximum
- 🟡 **Duration Timing**：别 — Use animations longer than 500ms for UI；要 — Use 150-300ms for micro-interactions
- 🔴 **Reduced Motion**：别 — Ignore accessibility motion settings；要 — Check prefers-reduced-motion media query
- 🔴 **Loading States**：别 — Leave UI frozen with no feedback；要 — Use skeleton screens or spinners
- 🔴 **Hover vs Tap**：别 — Rely only on hover for important actions；要 — Use click/tap for primary interactions
- 🟡 **Continuous Animation**：别 — Use for decorative elements；要 — Use for loading indicators only
- 🟡 **Transform Performance** [Web]：别 — Animate width/height/top/left properties；要 — Use transform and opacity for animations
- ⚪ **Easing Functions**：别 — Use linear for UI transitions；要 — Use ease-out for entering ease-in for exiting

## Interaction　→ B6 反馈 / A6 微交互
- 🔴 **Focus States**：别 — Remove focus outline without replacement；要 — Use visible focus rings on interactive elements
- 🟡 **Hover States** [Web]：别 — No hover feedback on clickable elements；要 — Change cursor and add subtle visual change
- 🟡 **Active States**：别 — No feedback during interaction；要 — Add pressed/active state visual change
- 🟡 **Disabled States**：别 — Confuse disabled with normal state；要 — Reduce opacity and change cursor
- 🔴 **Loading Buttons**：别 — Allow multiple clicks during processing；要 — Disable button and show loading state
- 🔴 **Error Feedback**：别 — Silent failures with no feedback；要 — Show clear error messages near problem
- 🟡 **Success Feedback**：别 — No confirmation of completed action；要 — Show success message or visual change
- 🔴 **Confirmation Dialogs**：别 — Delete without confirmation；要 — Confirm before delete/irreversible actions

## Feedback　→ B6 反馈状态
- 🔴 **Loading Indicators**：别 — No feedback during loading；要 — Show spinner/skeleton for operations > 300ms
- 🟡 **Empty States**：别 — Blank empty screens；要 — Show helpful message and action
- 🟡 **Error Recovery**：别 — Error without recovery path；要 — Provide clear next steps
- 🟡 **Progress Indicators**：别 — No indication of progress；要 — Step indicators or progress bar
- 🟡 **Toast Notifications**：别 — Toasts that never disappear；要 — Auto-dismiss after 3-5 seconds
- 🟡 **Confirmation Messages**：别 — Silent success；要 — Brief success message

## Forms　→ B7 认知负荷 / B6 反馈
- 🔴 **Input Labels**：别 — Placeholder as only label；要 — Always show label above or beside input
- 🟡 **Error Placement**：别 — Single error message at top of form；要 — Show error below related input
- 🟡 **Inline Validation**：别 — Validate only on submit；要 — Validate on blur for most fields
- 🟡 **Input Types**：别 — Text input for everything；要 — Use email tel number url etc
- 🟡 **Autofill Support** [Web]：别 — Block or ignore autofill；要 — Use autocomplete attribute properly
- 🟡 **Required Indicators**：别 — No indication of required fields；要 — Use asterisk or (required) text
- 🟡 **Password Visibility**：别 — No visibility toggle；要 — Toggle to show/hide password
- 🔴 **Submit Feedback**：别 — No feedback after submit；要 — Show loading then success/error state
- 🟡 **Input Affordance**：别 — Inputs that look like plain text；要 — Use distinct input styling
- 🟡 **Mobile Keyboards** [Mobile]：别 — Default keyboard for all inputs；要 — Use inputmode attribute

## Touch　→ B4 响应式·触控
- 🔴 **Touch Target Size** [Mobile]：别 — Tiny clickable areas；要 — Minimum 44x44px touch targets
- 🟡 **Touch Spacing** [Mobile]：别 — Tightly packed clickable elements；要 — Minimum 8px gap between touch targets
- 🟡 **Gesture Conflicts** [Mobile]：别 — Override system gestures；要 — Avoid horizontal swipe on main content
- 🟡 **Tap Delay** [Mobile]：别 — Default mobile tap handling；要 — Use touch-action CSS or fastclick
- ⚪ **Pull to Refresh** [Mobile]：别 — Enable by default everywhere；要 — Disable where not needed
- ⚪ **Haptic Feedback** [Mobile]：别 — Overuse vibration feedback；要 — Use for confirmations and important actions

## Responsive　→ B4 响应式
- 🟡 **Mobile First** [Web]：别 — Desktop-first causing mobile issues；要 — Start with mobile styles then add breakpoints
- 🟡 **Breakpoint Testing** [Web]：别 — Only test on your device；要 — Test at 320 375 414 768 1024 1440
- 🔴 **Touch Friendly** [Web]：别 — Same tiny buttons on mobile；要 — Increase touch targets on mobile
- 🔴 **Readable Font Size**：别 — Tiny text on mobile；要 — Minimum 16px body text on mobile
- 🔴 **Viewport Meta** [Web]：别 — Missing or incorrect viewport；要 — Use width=device-width initial-scale=1
- 🔴 **Horizontal Scroll** [Web]：别 — Content wider than viewport；要 — Ensure content fits viewport width
- 🟡 **Image Scaling** [Web]：别 — Fixed width images overflow；要 — Use max-width: 100% on images
- 🟡 **Table Handling** [Web]：别 — Wide tables breaking layout；要 — Use horizontal scroll or card layout

## Accessibility　→ B5 可访问性
- 🔴 **Color Contrast**：别 — Low contrast text；要 — Minimum 4.5:1 ratio for normal text
- 🔴 **Color Only**：别 — Red/green only for error/success；要 — Use icons/text in addition to color
- 🔴 **Alt Text**：别 — Empty or missing alt attributes；要 — Descriptive alt text for meaningful images
- 🟡 **Heading Hierarchy** [Web]：别 — Skip heading levels or misuse for styling；要 — Use sequential heading levels h1-h6
- 🔴 **ARIA Labels**：别 — Icon buttons without labels；要 — Add aria-label for icon-only buttons
- 🔴 **Keyboard Navigation** [Web]：别 — Keyboard traps or illogical tab order；要 — Tab order matches visual order
- 🟡 **Screen Reader**：别 — Div soup with no semantics；要 — Use semantic HTML and ARIA properly
- 🔴 **Form Labels**：别 — Placeholder-only inputs；要 — Use label with for attribute or wrap input
- 🔴 **Error Messages**：别 — Visual-only error indication；要 — Use aria-live or role=alert for errors
- 🟡 **Skip Links** [Web]：别 — No skip link on nav-heavy pages；要 — Provide skip to main content link
- 🔴 **Motion Sensitivity**：别 — Force scroll effects；要 — Respect prefers-reduced-motion

## Performance　→ B3 性能
- 🔴 **Image Optimization**：别 — Unoptimized full-size images；要 — Use appropriate size and format (WebP)
- 🟡 **Lazy Loading**：别 — Load everything upfront；要 — Lazy load below-fold images and content
- 🟡 **Code Splitting** [Web]：别 — Single large bundle；要 — Split code by route/feature
- 🟡 **Caching** [Web]：别 — No caching strategy；要 — Set appropriate cache headers
- 🟡 **Font Loading** [Web]：别 — Invisible text during font load；要 — Use font-display swap or optional
- 🟡 **Third Party Scripts** [Web]：别 — Synchronous third-party scripts；要 — Load non-critical scripts async/defer
- 🟡 **Bundle Size** [Web]：别 — Ignore bundle size growth；要 — Monitor and minimize bundle size
- 🟡 **Render Blocking** [Web]：别 — Large blocking CSS files；要 — Inline critical CSS defer non-critical

## Content　→ B8 文案 / B1 IA
- 🟡 **Truncation**：别 — Overflow or broken layout；要 — Truncate with ellipsis and expand option
- ⚪ **Date Formatting**：别 — Ambiguous date formats；要 — Use relative or locale-aware dates
- ⚪ **Number Formatting**：别 — Long unformatted numbers；要 — Use thousand separators or abbreviations
- ⚪ **Placeholder Content**：别 — Lorem ipsum everywhere；要 — Use realistic sample data

## Search　→ B1 信息架构
- 🟡 **Autocomplete** [Web]：别 — Require full type and enter；要 — Show predictions as user types
- 🟡 **No Results** [Web]：别 — Blank screen or '0 results'；要 — Show 'No results' with suggestions

## Onboarding　→ B7 认知负荷
- 🟡 **User Freedom**：别 — Force linear unskippable tour；要 — Provide Skip and Back buttons

## Data Entry　→ B7 认知负荷
- ⚪ **Bulk Actions** [Web]：别 — Single row actions only；要 — Allow multi-select and bulk edit

## AI Interaction　→ (AI 原生)
- 🔴 **Disclaimer**：别 — Present AI as human；要 — Clearly label AI generated content
- 🟡 **Streaming**：别 — Show loading spinner for 10s+；要 — Stream text response token by token
- ⚪ **Feedback Loop**：别 — Static output only；要 — Thumbs up/down or 'Regenerate'

## Spatial UI　→ (空间 UI)
- 🔴 **Gaze Hover** [VisionOS]：别 — Static element until pinch；要 — Scale/highlight element on look
- 🟡 **Depth Layering** [VisionOS]：别 — Flat opaque panels blocking view；要 — Use glass material and z-offset

## Sustainability　→ (可持续/性能)
- 🟡 **Auto-Play Video** [Web]：别 — Auto-play high-res video loops；要 — Click-to-play or pause when off-screen
- 🟡 **Asset Weight** [Web]：别 — Load 50MB textures；要 — Compress and lazy load 3D models
