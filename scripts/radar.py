#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ModelEpoch 四路全维度情报雷达（零额外第三方依赖，仅需标准库 + PyYAML）

扫描四大免费公开信源，自动对照仓库 data/ 已有史料去重，生成结构化情报简报与 YAML 录史草稿：
1. OpenRouter API        —— 商用与主流开源模型上线（精准日期与上下文规格）
2. Hugging Face API      —— 核心实验室最新权重 & 全站 Trending 跨模态爆款
3. 官方博客与科技媒体 RSS —— 厂商发布会、并购融资、IPO、监管诉讼、模型退役公告
4. Hacker News 高赞讨论  —— 社区现象级工具、安全风波与破圈技术事件

可选增强：若设置了环境变量 RADAR_LLM_API_KEY（兼容 OpenAI 接口），
将自动调用大模型对当周情报进行高价值精选，并生成中英双语 YAML 录史草稿附于简报末尾。
"""

from __future__ import annotations

import argparse
import datetime as dt
import email.utils
import json
import os
import re
import sys
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
HEADERS = {"User-Agent": "ModelEpoch-Radar/2.0 (+https://github.com/D2spacit0/ModelEpoch)"}

# OpenRouter 前缀 -> 仓库 org id 映射
OR_PREFIX_TO_ORG = {
    "openai": "openai",
    "anthropic": "anthropic",
    "google": "google-deepmind",
    "deepseek": "deepseek",
    "qwen": "alibaba-qwen",
    "moonshotai": "moonshot",
    "z-ai": "zhipu",
    "minimax": "minimax",
    "x-ai": "xai",
    "meta-llama": "meta",
    "mistralai": "mistral",
    "bytedance-seed": "bytedance",
    "stepfun": "stepfun",
    "baidu": "baidu",
    "tencent": "tencent",
    "amazon": "amazon",
    "nvidia": "nvidia",
    "cohere": "cohere",
    "microsoft": "microsoft",
    "thinkingmachines": "thinking-machines",
}

# Hugging Face 重点追踪机构
HF_WATCH_ORGS = [
    ("openai", "openai"),
    ("google", "google-deepmind"),
    ("meta-llama", "meta"),
    ("deepseek-ai", "deepseek"),
    ("Qwen", "alibaba-qwen"),
    ("moonshotai", "moonshot"),
    ("zai-org", "zhipu"),
    ("MiniMaxAI", "minimax"),
    ("mistralai", "mistral"),
    ("black-forest-labs", "black-forest-labs"),
    ("ByteDance-Seed", "bytedance"),
    ("stepfun-ai", "stepfun"),
    ("tencent", "tencent"),
    ("baidu", "baidu"),
    ("thinkingmachines", "thinking-machines"),
    ("Lightricks", "oss-community"),
    ("Wan-AI", "alibaba-qwen"),
]

# 一手官方博客与权威 AI 科技媒体 RSS/Atom
RSS_FEEDS = [
    ("OpenAI News", "https://openai.com/news/rss.xml"),
    ("Google AI Blog", "https://blog.google/technology/ai/rss/"),
    ("Hugging Face Blog", "https://huggingface.co/blog/feed.xml"),
    ("TechCrunch AI", "https://techcrunch.com/category/artificial-intelligence/feed/"),
    ("The Verge AI", "https://www.theverge.com/rss/ai-artificial-intelligence/index.xml"),
    ("MIT Tech Review AI", "https://www.technologyreview.com/topic/artificial-intelligence/feed"),
]

AI_EVENT_KEYWORDS = re.compile(
    r"\b(ai|llm|gpt|claude|gemini|deepseek|qwen|kimi|glm|minimax|grok|llama|muse|mistral|sora|veo|kling|flux|"
    r"openai|anthropic|deepmind|nvidia|xai|spacexsi|cohere|inkling|ergo|agent|reasoning|multimodal|"
    r"open[- ]?source|open[- ]?weight|deprecat|retir|sunset|ipo|acquir|lawsuit|benchmark|robotics|world model)\b",
    re.IGNORECASE,
)

# 过滤量化衍生与低关注度杂项
HF_NOISE_RE = re.compile(r"(gguf|abliterated|uncensored|exl2|awq|gptq|lora|adapter|test|debug)", re.IGNORECASE)


def fetch_bytes(url: str, timeout: int = 12) -> bytes:
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.read()


def fetch_json(url: str, timeout: int = 12) -> Any:
    return json.loads(fetch_bytes(url, timeout=timeout).decode("utf-8"))


def normalize_token(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", s.lower())


def load_existing_archive() -> tuple[set[str], set[str], set[str]]:
    """读取仓库已有模型名、事件标题和 URL，用于自动去重。"""
    model_tokens: set[str] = set()
    event_tokens: set[str] = set()
    known_urls: set[str] = set()

    for mf in (DATA_DIR / "models").glob("*.yaml"):
        items = yaml.safe_load(mf.read_text(encoding="utf-8")) or []
        for m in items:
            model_tokens.add(normalize_token(m.get("id", "").split("/")[-1]))
            model_tokens.add(normalize_token(m.get("name", "")))
            for s in m.get("sources") or []:
                if s.get("url"):
                    known_urls.add(s["url"].rstrip("/"))

    for ef in (DATA_DIR / "events").rglob("*.yaml"):
        items = yaml.safe_load(ef.read_text(encoding="utf-8")) or []
        for ev in items:
            event_tokens.add(normalize_token(ev.get("id", "")))
            event_tokens.add(normalize_token(ev.get("title", "")))
            for s in ev.get("sources") or []:
                if s.get("url"):
                    known_urls.add(s["url"].rstrip("/"))

    return model_tokens, event_tokens, known_urls


def is_model_known(model_id: str, model_name: str, known_tokens: set[str]) -> bool:
    slug = normalize_token(model_id.split("/")[-1])
    name_norm = normalize_token(model_name)
    for tok in known_tokens:
        if len(tok) >= 5 and (tok == slug or tok in slug or slug in tok or (name_norm and tok in name_norm)):
            return True
    return False


def scan_openrouter(since_dt: dt.datetime, known_models: set[str]) -> list[dict]:
    results: list[dict] = []
    try:
        data = fetch_json("https://openrouter.ai/api/v1/models", timeout=15).get("data", [])
    except Exception as exc:
        print(f"[WARN] OpenRouter 抓取失败: {exc}", file=sys.stderr)
        return results

    seen_base: set[str] = set()
    since_ts = int(since_dt.timestamp())

    for m in data:
        raw_id = m.get("id", "")
        base_id = raw_id.split(":")[0]
        if base_id in seen_base:
            continue
        seen_base.add(base_id)

        prefix = base_id.split("/")[0].lower()
        if prefix not in OR_PREFIX_TO_ORG:
            continue

        created = m.get("created") or 0
        if created < since_ts:
            continue

        name = m.get("name", base_id)
        if is_model_known(base_id, name, known_models):
            continue

        date_str = dt.datetime.fromtimestamp(created, tz=dt.timezone.utc).strftime("%Y-%m-%d")
        desc = re.sub(r"\s+", " ", (m.get("description") or "").strip())
        results.append({
            "date": date_str,
            "id": base_id,
            "org": OR_PREFIX_TO_ORG[prefix],
            "name": name,
            "ctx": m.get("context_length") or 0,
            "desc": desc[:180],
            "url": f"https://openrouter.ai/{base_id}",
        })

    results.sort(key=lambda x: (x["date"], x["id"]), reverse=True)
    return results


def scan_huggingface(since_dt: dt.datetime, known_models: set[str]) -> list[dict]:
    found: dict[str, dict] = {}
    since_iso = since_dt.strftime("%Y-%m-%d")

    # 1. 全站 Trending Top 25（捕捉跨模态与黑马开源模型）
    try:
        trending = fetch_json(
            "https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=25", timeout=15
        )
        for m in trending:
            mid = m.get("id", "")
            created = (m.get("createdAt") or "")[:10]
            likes = m.get("likes", 0)
            if created < since_iso or likes < 120:
                continue
            if HF_NOISE_RE.search(mid):
                continue
            if is_model_known(mid, mid, known_models):
                continue
            found[mid] = {
                "date": created,
                "id": mid,
                "org": "oss-community",
                "likes": likes,
                "tag": m.get("pipeline_tag") or "model",
                "url": f"https://huggingface.co/{mid}",
                "source_kind": "Trending",
            }
    except Exception as exc:
        print(f"[WARN] HF Trending 抓取失败: {exc}", file=sys.stderr)

    # 2. 重点追踪实验室最新权重
    for author, org_id in HF_WATCH_ORGS:
        try:
            url = f"https://huggingface.co/api/models?author={urllib.parse.quote(author)}&sort=createdAt&direction=-1&limit=5"
            arr = fetch_json(url, timeout=10)
            for m in arr:
                mid = m.get("id", "")
                created = (m.get("createdAt") or "")[:10]
                likes = m.get("likes", 0)
                if created < since_iso or likes < 30:
                    continue
                if HF_NOISE_RE.search(mid) or mid.endswith(("-FP8", "-BF16", "-NVFP4", "-MXFP8")):
                    continue
                if is_model_known(mid, mid, known_models):
                    continue
                found[mid] = {
                    "date": created,
                    "id": mid,
                    "org": org_id,
                    "likes": likes,
                    "tag": m.get("pipeline_tag") or "model",
                    "url": f"https://huggingface.co/{mid}",
                    "source_kind": f"Lab:{author}",
                }
        except Exception:
            continue

    items = list(found.values())
    items.sort(key=lambda x: (x["likes"], x["date"]), reverse=True)
    return items[:25]


def parse_rss_date(raw: str | None) -> dt.datetime | None:
    if not raw:
        return None
    raw = raw.strip()
    try:
        parsed = email.utils.parsedate_to_datetime(raw)
        return parsed.astimezone(dt.timezone.utc) if parsed.tzinfo else parsed.replace(tzinfo=dt.timezone.utc)
    except Exception:
        pass
    m = re.match(r"^(\d{4}-\d{2}-\d{2})", raw)
    if m:
        return dt.datetime.fromisoformat(m.group(1)).replace(tzinfo=dt.timezone.utc)
    return None


def scan_rss_feeds(since_dt: dt.datetime, known_urls: set[str]) -> list[dict]:
    articles: list[dict] = []
    seen_links: set[str] = set()

    for feed_name, feed_url in RSS_FEEDS:
        try:
            raw_xml = fetch_bytes(feed_url, timeout=12)
            root = ET.fromstring(raw_xml)
        except Exception as exc:
            print(f"[WARN] RSS 抓取失败 ({feed_name}): {exc}", file=sys.stderr)
            continue

        # 兼容 RSS 2.0 (<item>) 与 Atom (<entry>)
        entries = root.findall(".//item")
        is_atom = False
        if not entries:
            entries = root.findall(".//{http://www.w3.org/2005/Atom}entry")
            is_atom = True

        for entry in entries[:25]:
            if is_atom:
                ns = "{http://www.w3.org/2005/Atom}"
                title = (entry.findtext(f"{ns}title") or "").strip()
                link_el = entry.find(f"{ns}link")
                link = (link_el.attrib.get("href", "") if link_el is not None else "").strip()
                pub_raw = entry.findtext(f"{ns}published") or entry.findtext(f"{ns}updated")
            else:
                title = (entry.findtext("title") or "").strip()
                link = (entry.findtext("link") or "").strip()
                pub_raw = entry.findtext("pubDate") or entry.findtext("{http://purl.org/dc/elements/1.1/}date")

            if not title or not link:
                continue
            clean_link = link.rstrip("/")
            if clean_link in seen_links or clean_link in known_urls:
                continue

            pub_dt = parse_rss_date(pub_raw)
            if pub_dt and pub_dt < since_dt:
                continue
            # 泛媒体需通过 AI 关键词过滤，官方博客直接放行
            if feed_name.startswith(("TechCrunch", "The Verge")) and not AI_EVENT_KEYWORDS.search(title):
                continue

            seen_links.add(clean_link)
            articles.append({
                "date": (pub_dt or dt.datetime.now(dt.timezone.utc)).strftime("%Y-%m-%d"),
                "source": feed_name,
                "title": re.sub(r"\s+", " ", title),
                "url": link,
            })

    articles.sort(key=lambda x: x["date"], reverse=True)
    return articles[:30]


def scan_hackernews(since_dt: dt.datetime, known_urls: set[str], min_points: int = 150) -> list[dict]:
    results: list[dict] = []
    since_ts = int(since_dt.timestamp())
    query_url = (
        "https://hn.algolia.com/api/v1/search?"
        + urllib.parse.urlencode({
            "tags": "story",
            "numericFilters": f"created_at_i>{since_ts},points>{min_points}",
            "hitsPerPage": 40,
        })
    )
    try:
        hits = fetch_json(query_url, timeout=12).get("hits", [])
    except Exception as exc:
        print(f"[WARN] Hacker News 抓取失败: {exc}", file=sys.stderr)
        return results

    for h in hits:
        title = (h.get("title") or "").strip()
        if not title or not AI_EVENT_KEYWORDS.search(title):
            continue
        url = (h.get("url") or f"https://news.ycombinator.com/item?id={h.get('objectID')}").strip()
        if url.rstrip("/") in known_urls:
            continue
        created_i = h.get("created_at_i") or since_ts
        results.append({
            "date": dt.datetime.fromtimestamp(created_i, tz=dt.timezone.utc).strftime("%Y-%m-%d"),
            "title": title,
            "points": h.get("points", 0),
            "comments": h.get("num_comments", 0),
            "url": url,
            "hn_url": f"https://news.ycombinator.com/item?id={h.get('objectID')}",
        })

    results.sort(key=lambda x: x["points"], reverse=True)
    return results[:15]


def generate_ai_curated_yaml(
    or_models: list[dict], hf_models: list[dict], rss_news: list[dict], hn_topics: list[dict]
) -> str | None:
    """可选进阶模式：若配置 RADAR_LLM_API_KEY，自动筛选 S/A 级高价值节点并草拟中英双语 YAML。"""
    api_key = os.environ.get("RADAR_LLM_API_KEY", "").strip()
    if not api_key:
        return None

    base_url = os.environ.get("RADAR_LLM_BASE_URL", "https://api.openai.com/v1").rstrip("/")
    model_name = os.environ.get("RADAR_LLM_MODEL", "gpt-4o-mini")

    digest = {
        "new_openrouter_models": or_models[:12],
        "trending_hf_models": hf_models[:10],
        "rss_news": rss_news[:15],
        "hn_hot_ai": hn_topics[:10],
    }

    prompt = (
        "你是开源编年史项目 ModelEpoch 的资深史官。请从以下本周原始情报 JSON 中，"
        "严格甄选真正值得载入史册的 1~4 个重要模型发布、模型退役或行业大事件（宁缺毋滥，忽略普通小更新与营销软文）。\n"
        "请直接输出两段可直接粘贴的 YAML 草稿：\n"
        "1. 中文事件草稿（符合 ModelEpoch events Schema：id, date, tracks, category, tier, title, orgs, models, summary, commentary, sources）；\n"
        "2. 对应的英文 locale 覆盖草稿（id -> title, summary, commentary）。\n"
        "严守『史论分离』：summary 只写客观可核验事实，commentary 写一句凝练有洞见的史评；url 必须严格使用输入中的原始链接，禁止编造。\n\n"
        f"本周情报：\n{json.dumps(digest, ensure_ascii=False, indent=2)}"
    )

    payload = json.dumps({
        "model": model_name,
        "messages": [{"role": "user", "content": prompt}],
        "temperature": 0.3,
    }).encode("utf-8")

    req = urllib.request.Request(
        f"{base_url}/chat/completions",
        data=payload,
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "User-Agent": HEADERS["User-Agent"],
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as resp:
            body = json.loads(resp.read().decode("utf-8"))
        return body["choices"][0]["message"]["content"].strip()
    except Exception as exc:
        print(f"[WARN] AI 精选草稿生成失败（已降级为纯情报简报）: {exc}", file=sys.stderr)
        return None


def render_markdown_report(
    days: int,
    or_models: list[dict],
    hf_models: list[dict],
    rss_news: list[dict],
    hn_topics: list[dict],
    ai_draft: str | None,
) -> str:
    today = dt.date.today().isoformat()
    total_hits = len(or_models) + len(hf_models) + len(rss_news) + len(hn_topics)

    lines = [
        f"# 📡 ModelEpoch 全维度情报雷达简报（{today} · 近 {days} 天）",
        "",
        f"> 本简报由 `scripts/radar.py` 自动扫描 **OpenRouter、Hugging Face、官方/媒体 RSS 与 Hacker News** 四路公开信源，并与仓库已有史料自动去重生成。共捕获 **{total_hits}** 条候选动态。",
        "> 挑中值得收录的条目后，直接在 GitHub 网页修改 `data/` 下对应 YAML 并提交至 `main`，云端 Actions 将自动完成校验、四册 Markdown 重编译与在线网站发布。",
        "",
        "---",
        "",
        f"## 1. 商用与主流 API 新模型（OpenRouter · {len(or_models)} 款未收录）",
        "",
    ]

    if or_models:
        lines.append("| 日期 | 模型名称 | 归属机构 | 上下文 | 简介与链接 |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for m in or_models[:20]:
            ctx_k = f"{m['ctx'] // 1000}K" if m["ctx"] else "—"
            lines.append(
                f"| `{m['date']}` | **{m['name']}** (`{m['id']}`) | `{m['org']}` | {ctx_k} | "
                f"{m['desc'] or '—'} · [查看]({m['url']}) |"
            )
    else:
        lines.append("_近几天暂无未收录的主流厂商新 API 模型。_")

    lines.extend([
        "",
        f"## 2. 开源权重与跨模态热榜（Hugging Face · {len(hf_models)} 款未收录）",
        "",
    ])
    if hf_models:
        lines.append("| 日期 | 仓库 ID | 机构/来源 | 类型 | Likes |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for m in hf_models[:20]:
            lines.append(
                f"| `{m['date']}` | [{m['id']}]({m['url']}) | `{m['org']}` ({m['source_kind']}) | `{m['tag']}` | ⭐ {m['likes']} |"
            )
    else:
        lines.append("_近几天暂无未收录的高热度开源新权重。_")

    lines.extend([
        "",
        f"## 3. 官方博客与行业大事件（RSS · {len(rss_news)} 条）",
        "",
    ])
    if rss_news:
        for a in rss_news[:20]:
            lines.append(f"- `{a['date']}` **[{a['source']}]** [{a['title']}]({a['url']})")
    else:
        lines.append("_近几天 RSS 暂无匹配的高权重事件。_")

    lines.extend([
        "",
        f"## 4. 社区破圈与热议风波（Hacker News · {len(hn_topics)} 条）",
        "",
    ])
    if hn_topics:
        for h in hn_topics[:12]:
            lines.append(
                f"- `{h['date']}` [▲ {h['points']} · 💬 {h['comments']}] [{h['title']}]({h['url']}) ([HN 讨论]({h['hn_url']}))"
            )
    else:
        lines.append("_近几天暂无超过阈值的高赞 AI 讨论。_")

    # 为最靠前的新模型自动生成可直接复制的 YAML 速填模板
    if or_models:
        top = or_models[0]
        slug = top["id"].split("/")[-1]
        lines.extend([
            "",
            "---",
            "",
            "## ✍️ 快捷录史 YAML 草稿示例（按需挑选改写）",
            "",
            "```yaml",
            f"- id: \"{top['org']}/{slug}\"",
            f"  name: \"{top['name']}\"",
            f"  org: \"{top['org']}\"",
            f"  family: \"{top['name'].split()[0]}\"",
            "  track: \"llm\"",
            "  modality: \"reasoning\"",
            "  openness: \"closed\"",
            "  status: \"active\"",
            "  lifecycle:",
            f"    released: \"{top['date']}\"",
            f"  highlights: \"{top['desc'] or '待补充客观规格与定位。'}\"",
            "  commentary: \"待补充编者点评。\"",
            "  sources:",
            f"    - title: \"{top['name']}\"",
            f"      url: \"{top['url']}\"",
            "```",
        ])

    if ai_draft:
        lines.extend([
            "",
            "---",
            "",
            "## 🤖 AI 史官精选双语草稿（由 `RADAR_LLM_API_KEY` 自动生成，审核后可直接使用）",
            "",
            ai_draft,
        ])

    lines.append("")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="ModelEpoch 四路全维度情报雷达")
    parser.add_argument("--days", type=int, default=10, help="回溯扫描天数（默认 10 天）")
    parser.add_argument("--out", type=str, default="", help="将 Markdown 简报写入指定文件路径")
    parser.add_argument("--ai-draft", action="store_true", help="若配置了 RADAR_LLM_API_KEY 则追加 AI 精选草稿")
    args = parser.parse_args()

    since_dt = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=args.days)
    known_models, _, known_urls = load_existing_archive()

    or_models = scan_openrouter(since_dt, known_models)
    hf_models = scan_huggingface(since_dt, known_models)
    rss_news = scan_rss_feeds(since_dt, known_urls)
    hn_topics = scan_hackernews(since_dt, known_urls)

    ai_draft = generate_ai_curated_yaml(or_models, hf_models, rss_news, hn_topics) if args.ai_draft else None
    md = render_markdown_report(args.days, or_models, hf_models, rss_news, hn_topics, ai_draft)

    if args.out:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(md, encoding="utf-8")
        print(
            f"[OK] 雷达简报已写入 {out_path}："
            f"OpenRouter {len(or_models)} | HF {len(hf_models)} | RSS {len(rss_news)} | HN {len(hn_topics)}"
        )
    else:
        print(md)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
