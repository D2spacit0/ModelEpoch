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
import time
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
RADAR_DIR = DATA_DIR / "radar"
HEADERS = {"User-Agent": "ModelEpoch-Radar/2.0 (+https://github.com/D2spacit0/ModelEpoch)"}
REPO_URL = "https://github.com/D2spacit0/ModelEpoch"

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

# 重大动作词：泛媒体必须同时命中「大厂/模型词 + 重大动作词」，彻底过滤八卦、影评、口水文
HIGH_SIGNAL_ACTION_RE = re.compile(
    r"\b(launch\w*|releas\w*|unveil\w*|announc\w*|introduc\w*|debut\w*|ship\w*|open[- ]?sourc\w*|open[- ]?weight\w*|"
    r"retir\w*|deprecat\w*|shut\s?down|discontinu\w*|ipo|acquir\w*|merger|billion|trillion|"
    r"lawsuit|sues?|sued|ban\w*|sanction\w*|vulnerabilit\w*|exploit|escape|breakthrough|joint statement|benchmark|nobel|imo)\b",
    re.IGNORECASE,
)

# 明显噪音标题排除词
NOISE_TITLE_RE = re.compile(
    r"\b(slop|fan film|opinion|why we|review:|too cute|housing|stock gives back|tetris|sex, drugs|viking|batman)\b",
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
                desc_raw = entry.findtext(f"{ns}summary") or entry.findtext(f"{ns}content") or ""
            else:
                title = (entry.findtext("title") or "").strip()
                link = (entry.findtext("link") or "").strip()
                pub_raw = entry.findtext("pubDate") or entry.findtext("{http://purl.org/dc/elements/1.1/}date")
                desc_raw = entry.findtext("description") or ""

            if not title or not link:
                continue
            clean_link = link.rstrip("/")
            if clean_link in seen_links or clean_link in known_urls:
                continue

            pub_dt = parse_rss_date(pub_raw)
            if pub_dt and pub_dt < since_dt:
                continue
            if NOISE_TITLE_RE.search(title):
                continue
            # 泛媒体强制要求「AI 实体词 + 重大动作词」双重命中，彻底砍掉口水新闻
            if feed_name.startswith(("TechCrunch", "The Verge", "MIT Tech Review")):
                if not (AI_EVENT_KEYWORDS.search(title) and HIGH_SIGNAL_ACTION_RE.search(title)):
                    continue

            desc_clean = re.sub(r"<[^>]+>", " ", desc_raw)
            desc_clean = re.sub(r"\s+", " ", desc_clean).strip()[:180]
            seen_links.add(clean_link)
            articles.append({
                "date": (pub_dt or dt.datetime.now(dt.timezone.utc)).strftime("%Y-%m-%d"),
                "source": feed_name,
                "title": re.sub(r"\s+", " ", title),
                "desc": desc_clean,
                "url": link,
            })

    articles.sort(key=lambda x: x["date"], reverse=True)
    return articles[:18]


def scan_hackernews(since_dt: dt.datetime, known_urls: set[str], min_points: int = 250) -> list[dict]:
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
        if not title or NOISE_TITLE_RE.search(title):
            continue
        if not AI_EVENT_KEYWORDS.search(title):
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
    return results[:10]


def mask_secret(text: str, secret: str) -> str:
    """脱敏：任何输出/日志都不得出现密钥原文。"""
    if secret and secret in text:
        text = text.replace(secret, "***")
    return text


def extract_json_object(raw_txt: str) -> dict[str, Any]:
    """从可能混有思考链、解释文字或 markdown 代码块的模型输出中，稳健提取目标 JSON 对象。"""
    cleaned = re.sub(r"<think>.*?</think>", "", raw_txt, flags=re.DOTALL).strip()

    # 1. 优先尝试 markdown 代码块（从最后一个开始，思考模型往往把最终 JSON 放末尾）
    fences = re.findall(r"```(?:json)?\s*([\s\S]*?)```", cleaned, flags=re.IGNORECASE)
    for block in reversed(fences):
        try:
            obj = json.loads(block.strip())
            if isinstance(obj, dict):
                return obj
        except Exception:
            pass

    # 2. 用 JSONDecoder 扫描所有合法 JSON 对象，优先返回包含业务主键的对象
    decoder = json.JSONDecoder()
    candidates: list[dict[str, Any]] = []
    pos = 0
    n = len(cleaned)
    while pos < n:
        idx = cleaned.find("{", pos)
        if idx == -1:
            break
        try:
            obj, end = decoder.raw_decode(cleaned, idx)
            if isinstance(obj, dict):
                candidates.append(obj)
                pos = end
                continue
        except Exception:
            pass
        pos = idx + 1

    target_keys = {"headline", "signals", "models", "events", "model_updates", "org_updates"}
    for obj in reversed(candidates):
        if target_keys & obj.keys():
            return obj
    if candidates:
        return candidates[-1]

    raise ValueError(f"no valid JSON object found (tail={cleaned[-120:]!r})")


def normalize_curated(raw: Any, valid_urls: set[str]) -> dict[str, Any] | None:
    """把模型输出规整为固定结构，剔除编造链接与残缺条目。"""
    if not isinstance(raw, dict):
        return None

    signals: list[dict] = []
    for s in raw.get("signals") or []:
        if not isinstance(s, dict):
            continue
        title = str(s.get("title") or "").strip()
        insight = str(s.get("insight") or "").strip()
        if not title or not insight:
            continue
        url = str(s.get("url") or "").strip()
        if url and url.rstrip("/") not in valid_urls:
            url = ""
        signals.append({"title": title[:80], "insight": insight[:320], "url": url})

    def dict_items(key: str) -> list[dict]:
        return [x for x in (raw.get(key) or []) if isinstance(x, dict)]

    return {
        "headline": str(raw.get("headline") or "").strip()[:160],
        "signals": signals[:8],
        "models": dict_items("models"),
        "model_updates": dict_items("model_updates"),
        "org_updates": dict_items("org_updates"),
        "events": dict_items("events"),
        "en_locales": raw.get("en_locales") if isinstance(raw.get("en_locales"), dict) else {},
    }


def generate_ai_curated_entries(
    or_models: list[dict], hf_models: list[dict], rss_news: list[dict], hn_topics: list[dict]
) -> dict[str, Any] | None:
    """配置 RADAR_LLM_API_KEY 后：生成史官摘要 + 关键信号 + 可入库的中英双语史料草稿。"""
    api_key = os.environ.get("RADAR_LLM_API_KEY", "").strip()
    if not api_key:
        return None

    base_url = (os.environ.get("RADAR_LLM_BASE_URL") or "https://api.openai.com/v1").strip().rstrip("/")
    model_name = (os.environ.get("RADAR_LLM_MODEL") or "gpt-4o-mini").strip()
    today = dt.date.today().isoformat()

    orgs_data = yaml.safe_load((DATA_DIR / "orgs.yaml").read_text(encoding="utf-8")) or []
    valid_org_ids = [o["id"] for o in orgs_data]

    # 汇总现有活跃/预览/弃用模型清单，使 AI 史官可识别下线、弃用、转正、开源与代际接棒
    tracked_models: list[dict[str, str]] = []
    for mf in sorted((DATA_DIR / "models").glob("*.yaml")):
        for m in (yaml.safe_load(mf.read_text(encoding="utf-8")) or []):
            if m.get("status") != "sunset":
                tracked_models.append({
                    "id": m["id"],
                    "name": m.get("name", ""),
                    "status": m.get("status", "active"),
                    "openness": m.get("openness", "closed"),
                })

    valid_urls = {
        str(item.get("url", "")).rstrip("/")
        for group in (or_models, hf_models, rss_news, hn_topics)
        for item in group
        if item.get("url")
    }
    valid_urls |= {
        str(item.get("hn_url", "")).rstrip("/")
        for item in hn_topics
        if item.get("hn_url")
    }

    digest = {
        "today": today,
        "valid_org_ids": valid_org_ids,
        "tracked_models": tracked_models,
        "new_openrouter_models": or_models[:10],
        "trending_hf_models": hf_models[:8],
        "rss_news": rss_news[:12],
        "hn_hot_ai": hn_topics[:8],
    }

    prompt = (
        "你是开源编年史项目 ModelEpoch 的史官（风格：克制、史实优先、只报真正有信息增量的事）。\n"
        "请基于以下原始情报与仓库现有 tracked_models，完成四件事，并只输出一个合法 JSON 对象（不要 markdown 代码块）：\n\n"
        "1) headline：一句话概括本周 AI 世界最值得记住的事（中文，35 字以内；若无重大事件，写本周技术主线）。\n"
        "2) signals：挑选 3~5 条本周关键信号。每条含 title(中文 18 字内)、insight(中文 35~65 字，说明『发生了什么 + 为什么重要』)、"
        "url(必须原样取自输入，禁止编造)。优先：新模型/能力跃迁、开源与价格策略、安全与监管、算力与基础设施、里程碑论文。\n"
        "3) 新增史料（models / events）：按质量甄选真正值得载入编年史的新节点（单轮最多 8 项，多厂同日发布绝不互相挤掉）。判据：\n"
        "   - 主流厂商发布新模型或重要版本、前沿科研/安全专用模型、模型退役/下线/被并购、IPO/巨额融资/重大诉讼/安全事件；\n"
        "   - Hugging Face 热度硬指标（likes ≥ 400）且非微调/量化衍生的开源权重，可作为模型条目或事件收录；\n"
        "   - 凡在 models 中新增的模型，必须同步在 events 中配套生成一条对应的发布编年事件（并在 models 字段关联该模型 id），保证时间线与模型库同步；\n"
        "   - 普通小版本更新、教程、客户案例、观点文、营销软文、纯八卦一律不收。确无值得入库的节点时，输出空数组。\n"
        "4) 存量实体原地更新（model_updates / org_updates，必须有明确一手信源，禁止猜测）：\n"
        "   - model_updates 覆盖 5 类变更：预览转正式(preview→active)、正式弃用(deprecated+日期)、正式下线(sunset+日期)、闭源转开源(openness)、代际接棒(给前代回填 successor)。\n"
        "     每项含: id(必须在 tracked_models 中), 可选 status, openness, successor, lifecycle({released/deprecated/sunset}), highlights, commentary, sources([{title,url}])\n"
        "   - org_updates 覆盖机构重大变迁（IPO、被收购、合并、更名、停运）：\n"
        "     每项含: id(必须在 valid_org_ids 中), 可选 name, description, commentary, sources([{title,url}])\n\n"
        "字段规范：\n"
        "- models 每项含: id(格式 <org>/<slug>), name, org(必须在 valid_org_ids 中), family, track(llm|beyond-llm), "
        "modality(text|multimodal|reasoning|image|video|audio|science|world), openness(closed|open-weights|open-source), "
        "status(active|preview|deprecated|sunset), lifecycle({released: YYYY-MM-DD}), highlights(中文客观定位), commentary(中文史评), sources([{title,url}])\n"
        "- events 每项含: id(YYYY-MM-DD-slug), date(YYYY-MM-DD), tracks([llm]或[beyond-llm]), "
        "category(model|sunset|org|paper|infra|benchmark|society|image|video|audio|science|embodied), "
        "tier(S|A|B), title(中文标题), orgs([valid_org_id]), models([关联模型id，可空]), summary(中文客观史实), "
        "commentary(中文史评), sources([{title,url}])\n"
        "- en_locales 为每个新增或修改了文案的 model.id / event.id / org.id 提供英文译文。\n\n"
        "输出结构：\n"
        '{"headline": "...", "signals": [{"title": "...", "insight": "...", "url": "..."}], '
        '"models": [...], "model_updates": [...], "org_updates": [...], "events": [...], "en_locales": {"<id>": {...}}}\n\n'
        f"本周情报：\n{json.dumps(digest, ensure_ascii=False)}"
    )

    endpoint = base_url if base_url.endswith("/chat/completions") else f"{base_url}/chat/completions"

    def parse_sse_lines(lines_iter: Any) -> str:
        chunks: list[str] = []
        reasoning_chunks: list[str] = []
        for raw_line in lines_iter:
            line = raw_line.decode("utf-8", errors="ignore").strip() if isinstance(raw_line, (bytes, bytearray)) else str(raw_line).strip()
            if not line.startswith("data:"):
                continue
            data_str = line[5:].strip()
            if not data_str or data_str == "[DONE]":
                continue
            try:
                ev = json.loads(data_str)
            except Exception:
                continue
            choices = ev.get("choices") or []
            if not choices:
                continue
            ch0 = choices[0] if isinstance(choices[0], dict) else {}
            delta = ch0.get("delta") or ch0.get("message") or {}
            if delta.get("content"):
                chunks.append(str(delta["content"]))
            elif ch0.get("text"):
                chunks.append(str(ch0["text"]))
            elif delta.get("reasoning_content"):
                reasoning_chunks.append(str(delta["reasoning_content"]))
        return ("".join(chunks) or "".join(reasoning_chunks)).strip()

    def read_completion_text(resp: Any) -> tuple[str, str]:
        """兼容 SSE 流式（含 event: 前缀）、普通 JSON 与思考链响应，返回 (文本, 诊断摘要)。"""
        ctype = (resp.headers.get("Content-Type") or "").lower()
        if "text/event-stream" in ctype:
            txt = parse_sse_lines(resp)
            return txt, f"ctype={ctype}, len={len(txt)}"

        raw_body = resp.read().decode("utf-8", errors="ignore").strip()
        if "\ndata:" in raw_body or raw_body.startswith("data:") or raw_body.startswith("event:"):
            txt = parse_sse_lines(raw_body.splitlines())
            return txt, f"ctype={ctype}(sse-body), len={len(txt)}"

        if not raw_body:
            return "", f"ctype={ctype}, empty-body"

        body = json.loads(raw_body)
        if isinstance(body, dict) and body.get("error"):
            raise RuntimeError(f"API error: {body['error']}")
        choices = body.get("choices") or []
        if not choices:
            return "", f"ctype={ctype}, no-choices, preview={raw_body[:120]}"
        msg = choices[0].get("message") or choices[0].get("delta") or {}
        txt = (msg.get("content") or choices[0].get("text") or msg.get("reasoning_content") or "").strip()
        return txt, f"ctype={ctype}, len={len(txt)}"

    last_exc: Exception | None = None
    last_diag = ""
    # 第 1 次用流式规避 Cloudflare 524；若空包或解析失败，第 2 次切非流式兼容不支持 SSE 的中转
    for attempt, use_stream in enumerate((True, False, True)):
        payload = json.dumps({
            "model": model_name,
            "messages": [{"role": "user", "content": prompt}],
            "temperature": 0.2,
            "max_tokens": 8192,
            "stream": use_stream,
        }).encode("utf-8")
        req = urllib.request.Request(
            endpoint,
            data=payload,
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json",
                "Accept": "text/event-stream, application/json" if use_stream else "application/json",
                "User-Agent": HEADERS["User-Agent"],
            },
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=180) as resp:
                raw_txt, last_diag = read_completion_text(resp)
            if not raw_txt:
                raise ValueError(f"empty completion (stream={use_stream}, {last_diag})")
            return normalize_curated(extract_json_object(raw_txt), valid_urls)
        except urllib.error.HTTPError as exc:
            last_exc = exc
            if exc.code in (429, 500, 502, 503, 504, 520, 522, 524) and attempt < 2:
                time.sleep(4 * (attempt + 1))
                continue
            break
        except Exception as exc:
            last_exc = exc
            if attempt < 2:
                time.sleep(3 * (attempt + 1))
                continue
            break

    print(f"[WARN] AI 精选生成失败（已降级为纯情报简报）: {mask_secret(str(last_exc), api_key)} [{last_diag}]", file=sys.stderr)
    return None


def apply_curated_entries(curated: dict[str, Any]) -> tuple[int, int, int]:
    """将 AI 甄选的新增模型/事件、存量模型状态更新、机构变迁与英文译文安全写入 data/ 目录。"""
    added_models = 0
    added_events = 0
    updated_entities = 0

    existing_model_ids: set[str] = set()
    model_file_map: dict[str, Path] = {}
    for mf in sorted((DATA_DIR / "models").glob("*.yaml")):
        for m in (yaml.safe_load(mf.read_text(encoding="utf-8")) or []):
            existing_model_ids.add(m["id"])
            model_file_map[m["id"]] = mf

    existing_event_ids: set[str] = set()
    for ef in sorted((DATA_DIR / "events").rglob("*.yaml")):
        for ev in (yaml.safe_load(ef.read_text(encoding="utf-8")) or []):
            existing_event_ids.add(ev["id"])

    orgs_path = DATA_DIR / "orgs.yaml"
    orgs_data = yaml.safe_load(orgs_path.read_text(encoding="utf-8")) or []
    valid_orgs = {o["id"] for o in orgs_data}

    valid_status = {"active", "deprecated", "sunset", "preview"}
    valid_openness = {"open-source", "open-weights", "closed"}
    valid_tracks = {"llm", "beyond-llm"}
    valid_categories = {
        "model", "sunset", "org", "paper", "infra", "benchmark",
        "society", "image", "video", "audio", "science", "embodied",
    }
    valid_tiers = {"S", "A", "B"}
    date_re = re.compile(r"^\d{4}-\d{2}(-\d{2})?$")

    def clean_sources(raw_sources: Any) -> list[dict]:
        out = []
        for s in raw_sources or []:
            if isinstance(s, dict) and s.get("title") and s.get("url"):
                out.append({"title": str(s["title"]).strip(), "url": str(s["url"]).strip()})
        return out

    def merge_sources(existing: list[dict], incoming: list[dict]) -> list[dict]:
        seen = {str(s.get("url", "")).rstrip("/") for s in existing if isinstance(s, dict)}
        merged = list(existing)
        for s in incoming:
            u = s["url"].rstrip("/")
            if u not in seen:
                merged.append(s)
                seen.add(u)
        return merged

    # 1. 追加新模型到 data/models/auto-radar.yaml（按 build.py Schema 过滤无效项）
    touched_ids: set[str] = set()
    new_models: list[dict] = []
    for m in curated.get("models") or []:
        mid = str(m.get("id") or "").strip()
        lc = m.get("lifecycle") if isinstance(m.get("lifecycle"), dict) else {}
        rel = str(lc.get("released") or "").strip()
        sources = clean_sources(m.get("sources"))
        if (
            not mid
            or mid in existing_model_ids
            or m.get("org") not in valid_orgs
            or not date_re.match(rel)
            or not sources
        ):
            continue
        item = dict(m)
        item["id"] = mid
        item["status"] = item.get("status") if item.get("status") in valid_status else "active"
        item["openness"] = item.get("openness") if item.get("openness") in valid_openness else "closed"
        item["track"] = item.get("track") if item.get("track") in valid_tracks else "llm"
        item["lifecycle"] = {k: str(v).strip() for k, v in lc.items() if k in ("announced", "released", "deprecated", "sunset") and date_re.match(str(v or "").strip())}
        if item["lifecycle"].get("sunset"):
            item["status"] = "sunset"
        item["sources"] = sources
        if item.get("successor") and item["successor"] not in existing_model_ids:
            item.pop("successor", None)
        new_models.append(item)
        existing_model_ids.add(mid)
        model_file_map[mid] = DATA_DIR / "models" / "auto-radar.yaml"
        touched_ids.add(mid)

    if new_models:
        target_mf = DATA_DIR / "models" / "auto-radar.yaml"
        cur_list = yaml.safe_load(target_mf.read_text(encoding="utf-8")) if target_mf.exists() else []
        cur_list = cur_list or []
        cur_list.extend(new_models)
        target_mf.write_text(
            "# Auto-curated models added by ModelEpoch Radar\n\n"
            + yaml.safe_dump(cur_list, allow_unicode=True, sort_keys=False),
            encoding="utf-8",
        )
        added_models = len(new_models)

    # 2. 原地更新已有模型（覆盖预览转正、弃用、退役下线、闭源转开源、代际接棒 successor）
    updates_by_file: dict[Path, list[dict]] = {}
    for upd in curated.get("model_updates") or []:
        mid = str(upd.get("id") or "").strip()
        if not mid or mid not in model_file_map:
            continue
        updates_by_file.setdefault(model_file_map[mid], []).append(upd)

    for mfile, file_updates in updates_by_file.items():
        items = yaml.safe_load(mfile.read_text(encoding="utf-8")) or []
        by_id = {x["id"]: x for x in items if isinstance(x, dict) and x.get("id")}
        file_dirty = False
        for upd in file_updates:
            m = by_id.get(str(upd["id"]).strip())
            if not m:
                continue
            changed = False
            if upd.get("status") in valid_status and upd["status"] != m.get("status"):
                m["status"] = upd["status"]
                changed = True
            if upd.get("openness") in valid_openness and upd["openness"] != m.get("openness"):
                m["openness"] = upd["openness"]
                changed = True
            succ = str(upd.get("successor") or "").strip()
            if succ and succ in existing_model_ids and succ != m["id"] and succ != m.get("successor"):
                m["successor"] = succ
                changed = True
            lc_upd = upd.get("lifecycle") if isinstance(upd.get("lifecycle"), dict) else {}
            if lc_upd:
                lc = m.setdefault("lifecycle", {})
                for k in ("announced", "released", "deprecated", "sunset"):
                    v = str(lc_upd.get(k) or "").strip()
                    if v and date_re.match(v) and lc.get(k) != v:
                        lc[k] = v
                        changed = True
                if lc.get("sunset") and m.get("status") != "sunset":
                    m["status"] = "sunset"
                    changed = True
                elif lc.get("deprecated") and m.get("status") == "active":
                    m["status"] = "deprecated"
                    changed = True
            for txt_key in ("highlights", "commentary"):
                v = str(upd.get(txt_key) or "").strip()
                if v and v != m.get(txt_key):
                    m[txt_key] = v
                    changed = True
            new_srcs = clean_sources(upd.get("sources"))
            if new_srcs:
                merged = merge_sources(m.get("sources") or [], new_srcs)
                if len(merged) != len(m.get("sources") or []):
                    m["sources"] = merged
                    changed = True
            if changed:
                file_dirty = True
                updated_entities += 1
                touched_ids.add(m["id"])
        if file_dirty:
            mfile.write_text(yaml.safe_dump(items, allow_unicode=True, sort_keys=False), encoding="utf-8")

    # 3. 原地更新机构重大变迁（IPO、收购、合并、更名、停运）
    org_updates = curated.get("org_updates") or []
    if org_updates:
        orgs_by_id = {o["id"]: o for o in orgs_data if isinstance(o, dict) and o.get("id")}
        orgs_dirty = False
        for upd in org_updates:
            oid = str(upd.get("id") or "").strip()
            o = orgs_by_id.get(oid)
            if not o:
                continue
            changed = False
            for txt_key in ("name", "description", "commentary"):
                v = str(upd.get(txt_key) or "").strip()
                if v and v != o.get(txt_key):
                    o[txt_key] = v
                    changed = True
            new_srcs = clean_sources(upd.get("sources"))
            if new_srcs:
                merged = merge_sources(o.get("sources") or [], new_srcs)
                if len(merged) != len(o.get("sources") or []):
                    o["sources"] = merged
                    changed = True
            if changed:
                orgs_dirty = True
                updated_entities += 1
                touched_ids.add(oid)
        if orgs_dirty:
            orgs_path.write_text(yaml.safe_dump(orgs_data, allow_unicode=True, sort_keys=False), encoding="utf-8")

    # 4. 追加新事件到对应年份文件
    en_map = curated.get("en_locales") if isinstance(curated.get("en_locales"), dict) else {}
    orgs_name_map = {o["id"]: o.get("name", o["id"]) for o in orgs_data if isinstance(o, dict) and o.get("id")}
    covered_model_ids: set[str] = set()

    def write_event(item: dict[str, Any]) -> None:
        nonlocal added_events
        ev_id = item["id"]
        tracks = item["tracks"]
        year = item["date"][:4]
        target_ef = (
            DATA_DIR / "events" / "beyond-llm" / "timeline.yaml"
            if tracks == ["beyond-llm"]
            else DATA_DIR / "events" / "llm" / f"{year}.yaml"
        )
        target_ef.parent.mkdir(parents=True, exist_ok=True)
        cur_evs = yaml.safe_load(target_ef.read_text(encoding="utf-8")) if target_ef.exists() else []
        cur_evs = cur_evs or []
        cur_evs.append(item)
        target_ef.write_text(yaml.safe_dump(cur_evs, allow_unicode=True, sort_keys=False), encoding="utf-8")
        existing_event_ids.add(ev_id)
        touched_ids.add(ev_id)
        added_events += 1

    for ev in curated.get("events") or []:
        ev_id = str(ev.get("id") or "").strip()
        ev_date = str(ev.get("date") or "").strip()
        sources = clean_sources(ev.get("sources"))
        if not ev_id or ev_id in existing_event_ids or not date_re.match(ev_date) or not sources:
            continue
        item = dict(ev)
        item["id"] = ev_id
        item["date"] = ev_date
        tracks = [t for t in (item.get("tracks") or []) if t in valid_tracks] or ["llm"]
        item["tracks"] = tracks
        item["category"] = item.get("category") if item.get("category") in valid_categories else "model"
        item["tier"] = item.get("tier") if item.get("tier") in valid_tiers else "B"
        item["orgs"] = [o for o in (item.get("orgs") or []) if o in valid_orgs]
        item["models"] = [mid for mid in (item.get("models") or []) if mid in existing_model_ids]
        item["sources"] = sources
        covered_model_ids.update(item["models"])
        write_event(item)

    # 4b. 代码级强联动兜底：若本次新增了模型但 AI 未给它建编年事件，自动配套生成，确保全站栏目 100% 同步
    mod_to_cat = {"image": "image", "video": "video", "audio": "audio", "science": "science", "world": "embodied"}
    for m in new_models:
        mid = m["id"]
        if mid in covered_model_ids:
            continue
        rel_date = str((m.get("lifecycle") or {}).get("released") or dt.date.today().isoformat()).strip()
        slug = re.sub(r"[^a-z0-9]+", "-", mid.split("/")[-1].lower()).strip("-") or "model"
        ev_id = f"{rel_date}-{slug}-release"
        if ev_id in existing_event_ids:
            continue
        org_id = m["org"]
        org_zh = orgs_name_map.get(org_id, org_id)
        track = m.get("track") or "llm"
        cat = mod_to_cat.get(m.get("modality", ""), "model") if track == "beyond-llm" else "model"
        auto_ev = {
            "id": ev_id,
            "date": rel_date,
            "tracks": [track],
            "category": cat,
            "tier": "A" if org_id != "oss-community" else "B",
            "title": f"{org_zh} 发布 {m['name']}",
            "orgs": [org_id] if org_id in valid_orgs else [],
            "models": [mid],
            "summary": m.get("highlights") or f"{org_zh} 发布 {m['name']}。",
            "commentary": m.get("commentary") or "",
            "sources": m["sources"],
        }
        write_event(auto_ev)
        en_m = en_map.get(mid) if isinstance(en_map.get(mid), dict) else {}
        en_map[ev_id] = {
            "title": f"{org_zh} releases {en_m.get('name') or m['name']}",
            "summary": en_m.get("highlights") or m.get("highlights") or "",
            "commentary": en_m.get("commentary") or m.get("commentary") or "",
        }

    # 5. 追加/更新英文译文到 data/locales/en/auto-radar.yaml（仅写入本次实际新增或更新的 ID）
    filtered_en = {k: v for k, v in en_map.items() if k in touched_ids and isinstance(v, dict)} if isinstance(en_map, dict) else {}
    if filtered_en:
        en_file = DATA_DIR / "locales" / "en" / "auto-radar.yaml"
        en_file.parent.mkdir(parents=True, exist_ok=True)
        cur_en = yaml.safe_load(en_file.read_text(encoding="utf-8")) if en_file.exists() else {}
        cur_en = cur_en or {}
        for k, v in filtered_en.items():
            if isinstance(cur_en.get(k), dict):
                cur_en[k].update(v)
            else:
                cur_en[k] = v
        en_file.write_text(
            "# Auto-curated English translations added by ModelEpoch Radar\n\n"
            + yaml.safe_dump(cur_en, allow_unicode=True, sort_keys=False),
            encoding="utf-8",
        )

    return added_models, added_events, updated_entities


def render_markdown_report(
    days: int,
    or_models: list[dict],
    hf_models: list[dict],
    rss_news: list[dict],
    hn_topics: list[dict],
    curated: dict[str, Any] | None,
) -> str:
    today = dt.date.today().isoformat()
    total_hits = len(or_models) + len(hf_models) + len(rss_news) + len(hn_topics)

    lines = [
        f"# 📡 ModelEpoch 情报雷达 · {today}",
        "",
        f"> 自动扫描 **OpenRouter / Hugging Face / 官方与媒体 RSS / Hacker News** 四路公开信源，"
        f"与仓库已有史料去重。本期捕获 **{total_hits}** 条候选（近 {days} 天）。",
        "",
    ]

    if curated and curated.get("headline"):
        lines += ["## 🧭 本周一句话", "", f"**{curated['headline']}**", ""]

    if curated and curated.get("signals"):
        lines += ["## 🛰️ 关键信号", ""]
        for s in curated["signals"]:
            title = f"[{s['title']}]({s['url']})" if s.get("url") else s["title"]
            lines.append(f"- **{title}** — {s['insight']}")
        lines.append("")

    lines += [
        "---",
        "",
        f"## 明细 1 · OpenRouter 新模型（{len(or_models)}）",
        "",
    ]

    if or_models:
        lines.append("| 日期 | 模型名称 | 归属机构 | 上下文 | 简介与链接 |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for m in or_models[:12]:
            ctx_k = f"{m['ctx'] // 1000}K" if m["ctx"] else "—"
            lines.append(
                f"| `{m['date']}` | **{m['name']}** (`{m['id']}`) | `{m['org']}` | {ctx_k} | "
                f"{m['desc'] or '—'} · [查看]({m['url']}) |"
            )
    else:
        lines.append("_近几天暂无未收录的主流厂商新 API 模型。_")

    lines.extend([
        "",
        f"## 明细 2 · Hugging Face 热度权重（{len(hf_models)}）",
        "",
    ])
    if hf_models:
        lines.append("| 日期 | 仓库 ID | 机构/来源 | 类型 | Likes |")
        lines.append("| :--- | :--- | :--- | :--- | :--- |")
        for m in hf_models[:12]:
            lines.append(
                f"| `{m['date']}` | [{m['id']}]({m['url']}) | `{m['org']}` ({m['source_kind']}) | `{m['tag']}` | ⭐ {m['likes']} |"
            )
    else:
        lines.append("_近几天暂无未收录的高热度开源新权重。_")

    lines.extend([
        "",
        f"## 明细 3 · 官方博客与行业动态（RSS · {len(rss_news)}）",
        "",
    ])
    if rss_news:
        for a in rss_news[:12]:
            lines.append(f"- `{a['date']}` **[{a['source']}]** [{a['title']}]({a['url']})")
    else:
        lines.append("_近几天 RSS 暂无匹配的高权重事件。_")

    lines.extend([
        "",
        f"## 明细 4 · 社区高赞讨论（Hacker News · {len(hn_topics)}）",
        "",
    ])
    if hn_topics:
        for h in hn_topics[:10]:
            lines.append(
                f"- `{h['date']}` [▲ {h['points']} · 💬 {h['comments']}] [{h['title']}]({h['url']}) ([HN 讨论]({h['hn_url']}))"
            )
    else:
        lines.append("_近几天暂无超过阈值的高赞 AI 讨论。_")

    if curated and (curated.get("models") or curated.get("events") or curated.get("model_updates") or curated.get("org_updates")):
        draft = {
            k: curated.get(k)
            for k in ("models", "model_updates", "org_updates", "events", "en_locales")
            if curated.get(k)
        }
        lines.extend([
            "",
            "---",
            "",
            "## 📜 本期拟入库与更新史料",
            "",
            "```yaml",
            yaml.safe_dump(draft, allow_unicode=True, sort_keys=False).strip(),
            "```",
        ])

    lines.append("")
    return "\n".join(lines)


def collect_candidate_keys(
    or_models: list[dict], hf_models: list[dict], rss_news: list[dict], hn_topics: list[dict]
) -> list[str]:
    """为本轮四路候选情报生成稳定唯一键列表，用于判断是否出现未审阅的新增情报。"""
    keys: list[str] = []
    seen: set[str] = set()

    def add(k: str) -> None:
        if k and k not in seen:
            seen.add(k)
            keys.append(k)

    for m in or_models:
        add(f"or:{m.get('id', '')}")
    for m in hf_models:
        add(f"hf:{m.get('id', '')}")
    for a in rss_news:
        add(f"rss:{str(a.get('url', '')).rstrip('/')}")
    for h in hn_topics:
        add(f"hn:{str(h.get('hn_url') or h.get('url') or '').rstrip('/')}")
    return keys


def load_previous_radar_state() -> dict[str, Any]:
    path = RADAR_DIR / "latest.json"
    if not path.exists():
        return {}
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else {}
    except Exception:
        return {}


def archive_radar_report(
    md: str,
    curated: dict[str, Any] | None,
    stats: dict[str, int],
    added: tuple[int, int, int],
    reviewed_keys: list[str] | None = None,
) -> Path:
    """把每期简报固化进仓库，并记录已审阅候选键以便下轮无新动态时 0 Token 跳过 LLM。"""
    RADAR_DIR.mkdir(parents=True, exist_ok=True)
    today = dt.date.today().isoformat()
    md_path = RADAR_DIR / f"{today}.md"
    md_path.write_text(md, encoding="utf-8")

    prev = load_previous_radar_state()
    prev_keys = prev.get("reviewed_keys") if isinstance(prev.get("reviewed_keys"), list) else []
    merged_keys = list(dict.fromkeys((reviewed_keys or []) + prev_keys))[:240]

    latest = {
        "date": today,
        "headline": (curated or {}).get("headline") or "",
        "signals": (curated or {}).get("signals") or [],
        "stats": stats,
        "added_models": added[0],
        "added_events": added[1],
        "updated_entities": added[2],
        "reviewed_keys": merged_keys,
        "report_url": f"{REPO_URL}/blob/main/data/radar/{today}.md",
    }
    (RADAR_DIR / "latest.json").write_text(
        json.dumps(latest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return md_path


def match_archive_model_id(name: str, org_id: str, archive_models: list[dict[str, Any]]) -> str | None:
    """将排行榜模型名匹配到仓库已收录的 model.id，便于前端点击节点直达详情抽屉。"""
    clean = re.sub(r"\s*\([^)]*\)\s*", " ", name).strip()
    norm = normalize_token(clean)
    if not norm:
        return None
    # 针对家族合一录入的常见特例映射
    alias_rules = [
        ("claudeopus56", "anthropic/claude-5-6"),
        ("claudesonnet56", "anthropic/claude-5-6"),
        ("claudeopus55", "anthropic/claude-5-5"),
        ("claudesonnet55", "anthropic/claude-5-5"),
        ("claudehaiku55", "anthropic/claude-5-5"),
        ("gpt62sol", "openai/gpt-6.2"),
        ("gpt61terra", "openai/gpt-6.1"),
        ("gpt6luna", "openai/gpt-6-astra"),
        ("mistral5flash", "mistral/mistral-5"),
        ("mistral5nano", "mistral/mistral-5"),
        ("kimik31pro", "moonshot/kimi-k3"),
        ("nemotron35supervl", "nvidia/nemotron-3-5-vl"),
        ("inkling2small", "thinking-machines/inkling"),
    ]
    archive_ids = {m["id"] for m in archive_models}
    for prefix, target_id in alias_rules:
        if norm.startswith(prefix) and target_id in archive_ids:
            return target_id

    best_id: str | None = None
    best_score = 0
    for m in archive_models:
        if org_id != "oss-community" and m.get("org") != org_id:
            continue
        slug_norm = normalize_token(m["id"].split("/")[-1])
        name_norm = normalize_token(m.get("name", ""))
        for cand in (slug_norm, name_norm):
            if not cand or len(cand) < 4:
                continue
            if cand == norm:
                return m["id"]
            if cand in norm or norm in cand:
                sc = min(len(cand), len(norm))
                if sc > best_score and sc >= 6:
                    best_score = sc
                    best_id = m["id"]
    return best_id


def sync_artificial_analysis_benchmarks() -> bool:
    """自动同步 Artificial Analysis 智能指数 vs 单任务成本帕累托前沿快照（支持 AA_API_KEY 或免 Key 公开实时榜）。"""
    creator_map = {
        "openai": "openai", "anthropic": "anthropic", "google": "google-deepmind",
        "deepseek": "deepseek", "alibaba": "alibaba-qwen", "qwen": "alibaba-qwen",
        "moonshot": "moonshot", "kimi": "moonshot", "zhipu": "zhipu", "z.ai": "zhipu",
        "z-ai": "zhipu", "minimax": "minimax", "meta": "meta", "xai": "xai",
        "spacexai": "xai", "mistral": "mistral", "amazon": "amazon", "nvidia": "nvidia",
        "tencent": "tencent", "baidu": "baidu", "stepfun": "stepfun",
        "thinking": "thinking-machines",
    }

    def map_org(c_name: str) -> str:
        c_low = c_name.lower()
        return next((v for k, v in creator_map.items() if k in c_low), "oss-community")

    parsed: list[dict[str, Any]] = []
    metric_x = "单任务成本（美元，对数刻度）"
    metric_x_en = "Cost per Task (USD, Log Scale)"

    # 1. 优先尝试公开实时排行榜（含精确 intelligenceIndexCostPerTask，与官网帕累托图完全同源）
    try:
        pub_req = urllib.request.Request(
            "https://artificialanalysis.ai/leaderboards/models",
            headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"},
        )
        with urllib.request.urlopen(pub_req, timeout=25) as resp:
            html = resp.read().decode("utf-8", errors="ignore")
        chunks = [
            json.loads('"' + m.group(1) + '"')
            for m in re.finditer(r'self\.__next_f\.push\(\[1,"((?:\\.|[^"\\])*)"\]\)', html)
        ]
        full = "".join(chunks)
        idx = full.find("intelligenceIndexCostPerTask")
        if idx != -1:
            arr_start = full.rfind('[{"id":', 0, idx)
            if arr_start != -1:
                arr, _ = json.JSONDecoder().raw_decode(full, arr_start)
                best_by_rel: dict[str, dict[str, Any]] = {}
                for item in arr:
                    if not isinstance(item, dict) or item.get("deprecated"):
                        continue
                    score = item.get("intelligenceIndex")
                    cost = item.get("intelligenceIndexCostPerTask")
                    if not isinstance(score, (int, float)) or not isinstance(cost, (int, float)) or score <= 0 or cost <= 0:
                        continue
                    rel_slug = (item.get("release") or {}).get("slug") or item.get("shortName") or item.get("name")
                    if rel_slug not in best_by_rel or score > best_by_rel[rel_slug]["intelligenceIndex"]:
                        best_by_rel[rel_slug] = item
                for item in best_by_rel.values():
                    c_name = str(item.get("modelCreatorName") or "Other").strip()
                    parsed.append({
                        "name": str(item.get("shortName") or item.get("name") or "").strip(),
                        "org": map_org(c_name),
                        "org_label": c_name,
                        "score": round(float(item["intelligenceIndex"]), 1),
                        "cost": round(float(item["intelligenceIndexCostPerTask"]), 3),
                        "openness": "open-weights" if item.get("isOpenWeights") else "closed",
                    })
    except Exception as exc:
        print(f"[WARN] Artificial Analysis 公开榜抓取跳过: {exc}", file=sys.stderr)

    # 2. 若公开榜解析失败且配置了 AA_API_KEY，回退到官方 v2 API
    aa_key = os.environ.get("AA_API_KEY", "").strip()
    if len(parsed) < 8 and aa_key:
        req = urllib.request.Request(
            "https://artificialanalysis.ai/api/v2/data/llms/models",
            headers={"x-api-key": aa_key, "Authorization": f"Bearer {aa_key}", "User-Agent": HEADERS["User-Agent"]},
        )
        try:
            with urllib.request.urlopen(req, timeout=25) as resp:
                payload = json.loads(resp.read().decode("utf-8"))
            raw_models = payload.get("data") if isinstance(payload, dict) else payload
            if isinstance(raw_models, list):
                metric_x = "混合调用成本（美元/百万 Token，对数刻度）"
                metric_x_en = "Blended Price (USD / 1M Tokens, Log Scale)"
                for item in raw_models:
                    if not isinstance(item, dict):
                        continue
                    evals = item.get("evaluations") or {}
                    pricing = item.get("pricing") or {}
                    score = evals.get("artificial_analysis_intelligence_index") or item.get("intelligence_index")
                    cost = pricing.get("price_1m_blended_3_to_1") or pricing.get("blended_price")
                    if not isinstance(score, (int, float)) or not isinstance(cost, (int, float)) or score <= 0 or cost <= 0:
                        continue
                    creator = item.get("model_creator") or {}
                    c_name = str(creator.get("name") or creator.get("slug") or "Other").strip()
                    parsed.append({
                        "name": str(item.get("name") or item.get("slug") or "").strip(),
                        "org": map_org(c_name),
                        "org_label": c_name,
                        "score": round(float(score), 1),
                        "cost": round(float(cost), 3),
                        "openness": "open-weights" if item.get("is_open_weights") else "closed",
                    })
        except Exception as exc:
            print(f"[WARN] Artificial Analysis API 同步跳过: {mask_secret(str(exc), aa_key)}", file=sys.stderr)

    if len(parsed) < 8:
        return False

    # 保留所有帕累托前沿模型 + 高分前 28 款（合计约 28~30 款，画面精致不拥挤）
    by_cost = sorted(parsed, key=lambda x: (x["cost"], -x["score"]))
    pareto_names: set[str] = set()
    best_s = -1.0
    for m in by_cost:
        if m["score"] > best_s:
            pareto_names.add(m["name"])
            best_s = m["score"]

    parsed.sort(key=lambda x: x["score"], reverse=True)
    selected: list[dict[str, Any]] = []
    seen_names: set[str] = set()
    for m in parsed:
        if len(selected) < 28 or m["name"] in pareto_names:
            if m["name"] not in seen_names:
                selected.append(m)
                seen_names.add(m["name"])
    selected.sort(key=lambda x: x["score"], reverse=True)

    # 自动匹配仓库已有 model_id，确保前端节点点击直达详情抽屉
    archive_models: list[dict[str, Any]] = []
    for mf in sorted((DATA_DIR / "models").glob("*.yaml")):
        for m in (yaml.safe_load(mf.read_text(encoding="utf-8")) or []):
            if isinstance(m, dict) and m.get("id"):
                archive_models.append(m)
    for m in selected:
        mid = match_archive_model_id(m["name"], m["org"], archive_models)
        if mid:
            m["model_id"] = mid

    bench_dir = DATA_DIR / "benchmarks"
    bench_dir.mkdir(parents=True, exist_ok=True)
    bench_path = bench_dir / "frontier-scores.yaml"
    if bench_path.exists():
        old_data = yaml.safe_load(bench_path.read_text(encoding="utf-8")) or {}
        if old_data.get("models") == selected:
            print("[INFO] Artificial Analysis 跑分与本地一致，无需改写")
            return False

    out = {
        "meta": {
            "source": "Artificial Analysis",
            "source_url": "https://artificialanalysis.ai/leaderboards/models",
            "updated": dt.date.today().isoformat(),
            "metric_y": "Artificial Analysis Intelligence Index",
            "metric_x": metric_x,
            "metric_x_en": metric_x_en,
            "sweet_spot": {"min_score": 35, "max_cost": 1.8},
        },
        "models": selected,
    }
    bench_path.write_text(
        "# Auto-synced from Artificial Analysis Leaderboard\n\n"
        + yaml.safe_dump(out, allow_unicode=True, sort_keys=False),
        encoding="utf-8",
    )
    print(f"[OK] 已从 Artificial Analysis 同步 {len(selected)} 款前沿模型最新跑分")
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description="ModelEpoch 四路全维度情报雷达")
    parser.add_argument("--days", type=int, default=10, help="回溯扫描天数（默认 10 天）")
    parser.add_argument("--out", type=str, default="", help="将 Markdown 简报写入指定文件路径")
    parser.add_argument("--ai-draft", action="store_true", help="若配置了 RADAR_LLM_API_KEY 则自动精选")
    parser.add_argument("--apply", action="store_true", help="将 AI 精选结果直接写入 data/ 目录以便自动提交 PR")
    parser.add_argument("--force-llm", action="store_true", help="忽略已审阅缓存，强制调用 LLM")
    args = parser.parse_args()

    since_dt = dt.datetime.now(dt.timezone.utc) - dt.timedelta(days=args.days)
    known_models, _, known_urls = load_existing_archive()

    or_models = scan_openrouter(since_dt, known_models)
    hf_models = scan_huggingface(since_dt, known_models)
    rss_news = scan_rss_feeds(since_dt, known_urls)
    hn_topics = scan_hackernews(since_dt, known_urls)

    sync_artificial_analysis_benchmarks()

    current_keys = collect_candidate_keys(or_models, hf_models, rss_news, hn_topics)
    prev_state = load_previous_radar_state()
    prev_reviewed = set(prev_state.get("reviewed_keys") or [])
    new_keys = [k for k in current_keys if k not in prev_reviewed]

    curated: dict[str, Any] | None = None
    skipped_llm = False
    if args.ai_draft:
        if not current_keys:
            skipped_llm = True
            print("[SKIP] 四路信源暂无未收录候选动态，跳过 LLM 调用（0 Token）")
        elif not args.force_llm and not new_keys and prev_state.get("headline"):
            skipped_llm = True
            print(f"[SKIP] 本轮 {len(current_keys)} 条候选均已审阅且无新动态，跳过 LLM 调用（0 Token）")
        else:
            print(f"[INFO] 检测到 {len(new_keys)} 条未审阅新候选（总候选 {len(current_keys)} 条），调用 AI 史官精选...")
            curated = generate_ai_curated_entries(or_models, hf_models, rss_news, hn_topics)

    added = (0, 0, 0)
    if curated and args.apply:
        added = apply_curated_entries(curated)
        print(f"[OK] AI 精选已写入 data/：新增 {added[0]} 款模型，{added[1]} 条编年事件，原地更新 {added[2]} 条存量档案")

    effective_curated = curated if curated is not None else (
        {"headline": prev_state.get("headline", ""), "signals": prev_state.get("signals", [])} if skipped_llm else None
    )
    md = render_markdown_report(args.days, or_models, hf_models, rss_news, hn_topics, effective_curated)
    stats = {
        "openrouter": len(or_models),
        "huggingface": len(hf_models),
        "rss": len(rss_news),
        "hackernews": len(hn_topics),
    }

    # 无新动态跳过 LLM 时不改写归档文件，避免产生无意义 diff 或覆盖已有头条
    if not skipped_llm:
        archived = archive_radar_report(md, curated, stats, added, reviewed_keys=current_keys if curated else None)
        print(f"[OK] 简报已归档：{archived}")
    else:
        print("[INFO] 保留已有归档与站点摘要，无需写入 data/radar/")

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
