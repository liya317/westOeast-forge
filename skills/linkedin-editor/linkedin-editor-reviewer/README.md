# LinkedIn Editor Reviewer

审一篇英文 LinkedIn 草稿，检查它有没有超出源文、有没有编造、有没有体裁错位。

LinkedIn Editor Reviewer checks an English LinkedIn draft against its source evidence, separating publish safety from reader appeal.

## 什么时候单独用它

如果你已经有一篇英文稿，想知道它能不能安全发布，可以单独用 reviewer。

Use it alone when you already have a draft and want to know whether it overclaims, fabricates, narrows the source, or needs proof before publication.

```text
Use $linkedin-editor-reviewer to review this LinkedIn draft against the source evidence.
```

## 它会返回什么

- **Verdict**: Publish Safety、Reader Pull、总体建议
- **Hard Blockers**: 必须修的问题
- **Strong Warnings**: 有风险但可局部修的问题
- **Proof Requests**: 缺哪些证据
- **Repair Plan**: 给 writer 或人工修改用的局部修复建议

## 它不做什么

它默认不重写全文。  
没有源文时，它只能评价可读性，不能判断事实发布安全。  
它不判断真实发布后的 LinkedIn 数据表现。  

It reviews first. It rewrites only when explicitly asked, and it cannot assess publish safety without source evidence or claim future LinkedIn metrics.
