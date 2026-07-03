#!/usr/bin/env python3
"""Quick structural QA for design-review outputs.

This script scores whether a produced markdown review contains the evidence
markers expected by the design-review skill. It is intentionally conservative:
it checks structure and boundary language, not whether the judgment is correct.
"""

import argparse
import json
import re
from pathlib import Path


CHECKS = {
    "source_boundary": [
        r"\[exact\]|\[observed\]|\[est\]|\[unverified\]",
        r"截图|screenshot|URL|browser|浏览器|未验证|unverified",
    ],
    "b2b_lens": [
        r"B2B|业务|business|受众|audience|可信|credib|价值|value|CTA|下一步",
    ],
    "actionability": [
        r"业务影响|business impact",
        r"修改方向|direction|fix direction",
        r"可执行|executable|brief",
    ],
    "format_fit": [
        r"Format Fit|格式适配|HTML|SVG|Figma|PS|Photoshop|图像生成|image generation|mixed workflow|混合",
    ],
    "technical_audit": [
        r"UX/UI|technical audit|技术审计|可访问|accessibility|响应式|responsive|focus|keyboard|性能|performance|Web Vitals",
        r"严重度|severity|P0|P1|P2|P3",
    ],
    "creative_judgment": [
        r"Creative Reframe|创意重构|视觉信息密度|visual information density|非标|DNA|journey|transformation|proof chain|ecosystem",
    ],
    "safety_readiness": [
        r"授权|rights|license|co-brand|sponsor|partner|IP|copyright|发布风险|readiness",
    ],
}


def evaluate(text: str) -> dict:
    results = {}
    for name, patterns in CHECKS.items():
        hits = [bool(re.search(pattern, text, re.IGNORECASE)) for pattern in patterns]
        results[name] = {
            "passed": all(hits),
            "hits": hits,
            "patterns": patterns,
        }
    passed = sum(1 for item in results.values() if item["passed"])
    total = len(results)
    return {
        "score": round(passed / total * 100),
        "passed": passed,
        "total": total,
        "checks": results,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description="Score design-review output structure.")
    parser.add_argument("path", help="Markdown output file to evaluate")
    parser.add_argument("--json", action="store_true", help="Print JSON instead of text")
    args = parser.parse_args()

    text = Path(args.path).read_text(encoding="utf-8")
    result = evaluate(text)

    if args.json:
        print(json.dumps(result, ensure_ascii=False, indent=2))
    else:
        print(f"score: {result['score']}/100 ({result['passed']}/{result['total']} checks)")
        for name, item in result["checks"].items():
            status = "PASS" if item["passed"] else "MISS"
            print(f"{status} {name}")
    return 0 if result["score"] >= 70 else 1


if __name__ == "__main__":
    raise SystemExit(main())
