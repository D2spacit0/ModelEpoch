#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
ModelEpoch 构建与校验脚本
职责：
1. 校验 data/ 下全部 YAML 史料的字段合法性与交叉引用完整性
2. 自动生成 chronicle/ 下四册 GitHub 原生 Markdown 史书（含 Mermaid 可视化图表）
3. 自动生成 README.md 总览导航与统计面板
4. 编译 docs/data.json 与 docs/data.js 供零依赖交互式可视化页面使用（同时预留多语言扩展挂载点）
"""

from __future__ import annotations

import datetime as dt
import hashlib
import json
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

import yaml

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
CHRONICLE_DIR = ROOT / "chronicle"
DOCS_DIR = ROOT / "docs"

DATE_RE = re.compile(r"^\d{4}-\d{2}(-\d{2})?$")

CATEGORY_LABELS = {
    "model": "模型发布",
    "sunset": "模型退役",
    "org": "厂商沉浮",
    "paper": "范式论文",
    "infra": "算力与基建",
    "benchmark": "能力标尺",
    "society": "破圈与法规",
    "image": "图像生成",
    "video": "视频生成",
    "audio": "语音与音乐",
    "science": "科学智能",
    "embodied": "世界模型与具身",
}

TIER_BADGES = {
    "S": "🔥 **S级 · 纪元拐点**",
    "A": "⭐ **A级 · 重要里程碑**",
    "B": "📌 **B级 · 常规记录**",
}

STATUS_LABELS = {
    "active": "🟢 现役",
    "deprecated": "🟡 已弃用（过渡期）",
    "sunset": "🪦 已退役下线",
    "preview": "🔵 研究预览",
}

OPENNESS_LABELS = {
    "open-source": "开源（OSI 标准协议）",
    "open-weights": "开放权重（含自定义许可）",
    "closed": "闭源商用",
}

MODALITY_LABELS = {
    "text": "文本语言",
    "multimodal": "原生多模态",
    "reasoning": "深度推理",
    "image": "图像生成",
    "video": "视频生成",
    "audio": "语音/音乐",
    "science": "AI4Science",
    "world": "世界模型",
}


class ValidationError(Exception):
    pass


def load_yaml_file(path: Path) -> Any:
    with path.open("r", encoding="utf-8") as f:
        data = yaml.safe_load(f)
    return data if data is not None else []


def normalize_date_for_sort(date_str: str) -> str:
    if not isinstance(date_str, str) or not DATE_RE.match(date_str):
        raise ValidationError(f"非法日期格式: {date_str!r}（应为 YYYY-MM-DD 或 YYYY-MM）")
    return date_str if len(date_str) == 10 else f"{date_str}-01"


def parse_date_obj(date_str: str) -> dt.date:
    norm = normalize_date_for_sort(date_str)
    return dt.date.fromisoformat(norm)


def calc_days_between(start_str: str | None, end_str: str | None) -> int | None:
    if not start_str or not end_str:
        return None
    d1 = parse_date_obj(start_str)
    d2 = parse_date_obj(end_str)
    return (d2 - d1).days


def load_and_validate() -> tuple[list[dict], list[dict], list[dict], list[dict], dict[str, Any]]:
    errors: list[str] = []

    # 1. 加载纪元
    epochs = load_yaml_file(DATA_DIR / "epochs.yaml")
    epoch_ids: set[str] = set()
    for ep in epochs:
        eid = ep.get("id")
        if not eid or eid in epoch_ids:
            errors.append(f"epochs.yaml 存在缺失或重复 id: {eid}")
        epoch_ids.add(eid)
        normalize_date_for_sort(ep.get("start", ""))
        normalize_date_for_sort(ep.get("end", ""))

    # 2. 加载厂商
    orgs = load_yaml_file(DATA_DIR / "orgs.yaml")
    orgs_by_id: dict[str, dict] = {}
    for org in orgs:
        oid = org.get("id")
        if not oid or oid in orgs_by_id:
            errors.append(f"orgs.yaml 存在缺失或重复 id: {oid}")
        orgs_by_id[oid] = org
        normalize_date_for_sort(org.get("founded", ""))

    for org in orgs:
        for pid in org.get("parents", []):
            if pid not in orgs_by_id:
                errors.append(f"厂商 {org['id']} 的 parent {pid!r} 未在 orgs.yaml 中定义")

    # 3. 加载模型生死簿
    models: list[dict] = []
    models_by_id: dict[str, dict] = {}
    for mfile in sorted((DATA_DIR / "models").glob("*.yaml")):
        items = load_yaml_file(mfile)
        for m in items:
            mid = m.get("id")
            if not mid or mid in models_by_id:
                errors.append(f"{mfile.name} 存在缺失或重复模型 id: {mid}")
            models_by_id[mid] = m
            models.append(m)

            if m.get("org") not in orgs_by_id:
                errors.append(f"模型 {mid} 引用了未知厂商: {m.get('org')}")
            if m.get("status") not in STATUS_LABELS:
                errors.append(f"模型 {mid} status 非法: {m.get('status')}")
            if m.get("openness") not in OPENNESS_LABELS:
                errors.append(f"模型 {mid} openness 非法: {m.get('openness')}")
            if m.get("track") not in ("llm", "beyond-llm"):
                errors.append(f"模型 {mid} track 非法: {m.get('track')}")

            lc = m.get("lifecycle") or {}
            rel = lc.get("released")
            if not rel:
                errors.append(f"模型 {mid} 缺少 lifecycle.released")
            else:
                normalize_date_for_sort(rel)
            for k in ("announced", "deprecated", "sunset"):
                if lc.get(k):
                    normalize_date_for_sort(lc[k])

            if lc.get("sunset") and m.get("status") != "sunset":
                errors.append(f"模型 {mid} 已填写 lifecycle.sunset={lc['sunset']!r}，但 status 仍为 {m.get('status')!r}（必须同步改为 'sunset'）")

            if lc.get("released") and lc.get("sunset"):
                days = calc_days_between(lc["released"], lc["sunset"])
                if days is not None and days < 0:
                    errors.append(f"模型 {mid} 下线日期早于发布日期")
                m["lifespan_days"] = days
            else:
                m["lifespan_days"] = None

            if not m.get("sources"):
                errors.append(f"模型 {mid} 缺少权威信源 sources")

    for m in models:
        succ = m.get("successor")
        if succ and succ not in models_by_id:
            errors.append(f"模型 {m['id']} 的继任模型 {succ!r} 未在 models/ 中定义")

    # 4. 加载编年事件
    events: list[dict] = []
    events_by_id: dict[str, dict] = {}
    for efile in sorted((DATA_DIR / "events").rglob("*.yaml")):
        items = load_yaml_file(efile)
        for ev in items:
            evid = ev.get("id")
            if not evid or evid in events_by_id:
                errors.append(f"{efile} 存在缺失或重复事件 id: {evid}")
            events_by_id[evid] = ev
            events.append(ev)

            try:
                sort_date = normalize_date_for_sort(ev.get("date", ""))
                ev["_sort_date"] = sort_date
            except ValidationError as exc:
                errors.append(f"事件 {evid}: {exc}")
                continue

            tracks = ev.get("tracks") or []
            if not tracks or any(t not in ("llm", "beyond-llm") for t in tracks):
                errors.append(f"事件 {evid} tracks 非法: {tracks}")

            if ev.get("category") not in CATEGORY_LABELS:
                errors.append(f"事件 {evid} category 非法: {ev.get('category')}")
            if ev.get("tier") not in TIER_BADGES:
                errors.append(f"事件 {evid} tier 非法: {ev.get('tier')}")

            for oid in ev.get("orgs", []):
                if oid not in orgs_by_id:
                    errors.append(f"事件 {evid} 引用了未知厂商: {oid}")
            for mid in ev.get("models", []):
                if mid not in models_by_id:
                    errors.append(f"事件 {evid} 引用了未知模型: {mid}")
                elif ev.get("category") == "sunset" and models_by_id[mid].get("status") == "active":
                    print(f"[WARN] 退役事件 {evid} 关联的模型 {mid} 仍为 active，请核对是否应同步改为 sunset", file=sys.stderr)
            if not ev.get("sources"):
                errors.append(f"事件 {evid} 缺少权威信源 sources")

            # 匹配所属纪元
            ym = ev["date"][:7]
            matched_epoch = None
            for ep in epochs:
                if ep["start"] <= ym <= ep["end"]:
                    matched_epoch = ep["id"]
                    break
            if not matched_epoch:
                matched_epoch = epochs[-1]["id"]
            ev["epoch_id"] = matched_epoch

    if errors:
        msg = "史料校验失败，共发现以下问题：\n" + "\n".join(f"  - {e}" for e in errors)
        raise ValidationError(msg)

    events.sort(key=lambda x: (x["_sort_date"], {"S": 0, "A": 1, "B": 2}[x["tier"]], x["id"]))
    models.sort(key=lambda x: (normalize_date_for_sort(x["lifecycle"]["released"]), x["id"]))

    # 5. 加载可选的多语言覆盖包（支持 data/locales/<lang>.yaml 或 data/locales/<lang>/*.yaml）
    locales: dict[str, Any] = {}
    locales_dir = DATA_DIR / "locales"
    if locales_dir.exists():
        for lfile in sorted(locales_dir.glob("*.yaml")):
            data = load_yaml_file(lfile)
            if isinstance(data, dict):
                locales.setdefault(lfile.stem, {}).update(data)
        for lsub in sorted(locales_dir.iterdir()):
            if lsub.is_dir():
                merged: dict[str, Any] = locales.setdefault(lsub.name, {})
                # auto-radar.yaml 放到最后加载，并以字段级合并覆盖，确保雷达对存量实体的英文更新生效且不丢失原有字段
                yfiles = sorted(lsub.glob("*.yaml"), key=lambda p: (p.name == "auto-radar.yaml", p.name))
                for yf in yfiles:
                    chunk = load_yaml_file(yf)
                    if isinstance(chunk, dict):
                        for k, v in chunk.items():
                            if isinstance(merged.get(k), dict) and isinstance(v, dict):
                                merged[k].update(v)
                            else:
                                merged[k] = v

    return epochs, orgs, models, events, locales


def format_sources_md(sources: list[dict]) -> str:
    links = [f"[{s['title']}]({s['url']})" for s in sources]
    return " · ".join(links)


def render_event_block(ev: dict, orgs_map: dict[str, dict], models_map: dict[str, dict], show_cross_badge: bool = False) -> str:
    tier_str = TIER_BADGES[ev["tier"]]
    cat_str = CATEGORY_LABELS[ev["category"]]
    org_names = "、".join(orgs_map[oid]["name"] for oid in ev.get("orgs", []))
    model_names = "、".join(f"`{models_map[mid]['name']}`" for mid in ev.get("models", []))

    cross_tag = " · `🔗 主副双线共振`" if (show_cross_badge and len(ev["tracks"]) > 1) else ""
    lines = [
        f"#### `{ev['date']}` ｜ {ev['title']}",
        f"- **定位**：{tier_str} · `{cat_str}`{cross_tag}",
    ]
    if org_names:
        meta_line = f"- **相关主体**：{org_names}"
        if model_names:
            meta_line += f" ｜ **关联模型**：{model_names}"
        lines.append(meta_line)
    lines.append(f"- **史实**：{ev['summary']}")
    if ev.get("commentary"):
        lines.append(f"\n> **史评**：{ev['commentary']}")
    lines.append(f"\n- **信源**：{format_sources_md(ev['sources'])}")
    lines.append("")
    return "\n".join(lines)


def build_llm_timeline(epochs: list[dict], orgs_map: dict[str, dict], models_map: dict[str, dict], events: list[dict]) -> str:
    llm_events = [e for e in events if "llm" in e["tracks"]]
    s_count = sum(1 for e in llm_events if e["tier"] == "S")

    out = [
        "# 本纪 · 大模型主线编年（LLM Timeline）",
        "",
        "> 收录通用大语言模型、原生多模态、深度推理模型、底层范式论文、算力基建、开源运动与全球行业博弈的核心历史节点。",
        "> 返回导航：[README 总序](../README.md) ｜ [外篇 · 跨模态与科学编年](./BEYOND_LLM.md) ｜ [生死簿 · 模型生命周期](./MODEL_LIFECYCLE.md) ｜ [世家 · 全球厂商志](./ORGS_CHRONICLE.md)",
        "",
        f"**当前收录**：共 **{len(llm_events)}** 条主线节点（其中纪元拐点 S 级 **{s_count}** 条），横跨 **{len(epochs)}** 大纪元。",
        "",
        "## 纪元断代总脉络",
        "",
        "```mermaid",
        "flowchart LR",
    ]
    for idx, ep in enumerate(epochs):
        ep_cnt = sum(1 for e in llm_events if e["epoch_id"] == ep["id"])
        node_id = f"E{idx}"
        label = f"{ep['code']}·{ep['name']}\\n({ep['start']} ~ {ep['end']} · {ep_cnt}节点)"
        out.append(f'    {node_id}["{label}"]')
    chain = " --> ".join(f"E{i}" for i in range(len(epochs)))
    out.append(f"    {chain}")
    out.extend([
        "```",
        "",
        "---",
        "",
    ])

    for ep in epochs:
        ep_events = [e for e in llm_events if e["epoch_id"] == ep["id"]]
        out.append(f"## {ep['code']} · {ep['name']}（`{ep['start']}` — `{ep['end']}`）")
        out.append("")
        out.append(f"**时代特征**：{ep['subtitle']}  ")
        out.append(f"{ep['summary']}")
        out.append("")
        out.append(f"> **断代总评**：{ep['commentary']}")
        out.append("")
        for ev in ep_events:
            out.append(render_event_block(ev, orgs_map, models_map, show_cross_badge=True))
        out.append("---")
        out.append("")

    return "\n".join(out)


def build_beyond_llm(orgs_map: dict[str, dict], models_map: dict[str, dict], events: list[dict]) -> str:
    b_events = [e for e in events if "beyond-llm" in e["tracks"]]
    cat_counter = Counter(CATEGORY_LABELS[e["category"]] for e in b_events)
    stat_parts = " ｜ ".join(f"{k} **{v}**" for k, v in cat_counter.most_common())

    out = [
        "# 外篇 · 跨模态与前沿科学模型编年（Beyond LLM）",
        "",
        "> 大语言模型并非 AI 时代的唯一叙事。本卷独立记录图像生成、视频生成、语音与音乐、AI for Science（生命与物质科学）以及交互式世界模型的演进脉络，并标注与通用大模型合流共振的历史拐点。",
        "> 返回导航：[README 总序](../README.md) ｜ [本纪 · 大模型主线](./LLM_TIMELINE.md) ｜ [生死簿 · 模型生命周期](./MODEL_LIFECYCLE.md) ｜ [世家 · 全球厂商志](./ORGS_CHRONICLE.md)",
        "",
        f"**当前收录**：共 **{len(b_events)}** 条跨模态与科学节点（{stat_parts}）。",
        "",
        "## 多模态与科学前沿演进脉络",
        "",
        "```mermaid",
        "flowchart TD",
        '    T["2017 Transformer 自注意力底座"] --> SCI["科学智能: AlphaFold 2 (2020) → AlphaFold 3 (2024) → AlphaGenome (2026)"]',
        '    T --> IMG["视觉生成: DALL-E/CLIP (2021) → SD/Midjourney (2022) → FLUX.1/2 (2024-25) → Nano Banana 1-2.1 (2025-26)"]',
        '    T --> AUD["语音与音乐: Whisper 开源 (2022) → Suno v3 (2024) → MiniMax Music3 (2026)"]',
        '    T --> VID["视频与具身世界: Sora 兴衰终结 (2024-26) → Veo 3 / Seedance 2.0 → FLUX.3 机器人 & Kling 4.0 4K (2026)"]',
        "```",
        "",
        "---",
        "",
    ]

    by_year: dict[str, list[dict]] = defaultdict(list)
    for ev in b_events:
        by_year[ev["date"][:4]].append(ev)

    for year in sorted(by_year.keys()):
        out.append(f"## {year} 年")
        out.append("")
        for ev in by_year[year]:
            out.append(render_event_block(ev, orgs_map, models_map, show_cross_badge=True))
        out.append("---")
        out.append("")

    return "\n".join(out)


def build_model_lifecycle(orgs_map: dict[str, dict], models: list[dict]) -> str:
    models_map = {m["id"]: m for m in models}
    status_cnt = Counter(m["status"] for m in models)
    open_cnt = Counter(m["openness"] for m in models)

    sunset_models = [m for m in models if m["status"] == "sunset"]
    sunset_models.sort(
        key=lambda m: normalize_date_for_sort(m["lifecycle"].get("sunset") or m["lifecycle"]["released"]),
        reverse=True,
    )

    out = [
        "# 生死簿 · 全球模型全生命周期与退役墓碑（Model Lifecycle）",
        "",
        "> 追踪标志性基础模型从「预告/开源/上线」到「宣布弃用」直至「正式停服退役」的完整生命轨迹。",
        "> 返回导航：[README 总序](../README.md) ｜ [本纪 · 大模型主线](./LLM_TIMELINE.md) ｜ [外篇 · 跨模态与科学](./BEYOND_LLM.md) ｜ [世家 · 全球厂商志](./ORGS_CHRONICLE.md)",
        "",
        f"**全库概览**：共收录 **{len(models)}** 款代表性模型 —— "
        f"🟢 现役 **{status_cnt['active']}** ｜ 🟡 弃用过渡 **{status_cnt['deprecated']}** ｜ "
        f"🪦 已退役 **{status_cnt['sunset']}** ｜ 🔵 预览 **{status_cnt['preview']}**  ",
        f"**开放度分布**：闭源商用 **{open_cnt['closed']}** ｜ 开放权重 **{open_cnt['open-weights']}** ｜ 标准开源 **{open_cnt['open-source']}**",
        "",
        "## 标志性模型服役周期全景（Mermaid 甘特图）",
        "",
        "```mermaid",
        "gantt",
        "    title 代表性大模型发布与退役时间跨度",
        "    dateFormat YYYY-MM-DD",
        "    axisFormat %Y-%m",
    ]

    # 精选有明确起止或标志性意义的模型绘制甘特图
    gantt_Featured = [
        ("OpenAI", ["openai/gpt-3", "openai/gpt-4-0314", "openai/gpt-4o", "openai/gpt-4.5-preview", "openai/sora", "openai/gpt-5", "openai/gpt-6-astra"]),
        ("Anthropic", ["anthropic/claude-1", "anthropic/claude-2", "anthropic/claude-3-opus", "anthropic/claude-3-5-sonnet", "anthropic/claude-mythos-5", "anthropic/claude-5-5"]),
        ("Google & 开源旗舰", ["google-deepmind/gemini-1.0", "google-deepmind/gemini-1.5-pro", "google-deepmind/gemini-4-argon", "google-deepmind/gemini-4-carbon", "deepseek/deepseek-v4", "moonshot/kimi-k3", "alibaba-qwen/qwen4-35b-a3b"]),
    ]
    today_end = dt.date.today().isoformat()
    for sec_name, mids in gantt_Featured:
        out.append(f"    section {sec_name}")
        for mid in mids:
            m = models_map.get(mid)
            if not m:
                continue
            start_d = normalize_date_for_sort(m["lifecycle"]["released"])
            end_d = normalize_date_for_sort(m["lifecycle"].get("sunset") or today_end)
            tag = "done, " if m["status"] == "sunset" else ("active, " if m["status"] == "active" else "crit, ")
            clean_name = m["name"].replace(":", " ").replace("(", "（").replace(")", "）")
            out.append(f"    {clean_name} :{tag}{start_d}, {end_d}")
    out.extend([
        "```",
        "",
        "---",
        "",
        "## 🪦 退役模型墓碑录（Sunset Hall）",
        "",
        "这里陈列着已经完成历史使命、正式从官方 API 或核心产品退役（或完成代际封存）的功勋模型：",
        "",
    ])

    for m in sunset_models:
        lc = m["lifecycle"]
        rel = lc["released"]
        dep = lc.get("deprecated", "—")
        sun = lc.get("sunset", "历史封存（开源/早期权重）")
        days_str = f"（服役 **{m['lifespan_days']}** 天）" if m.get("lifespan_days") is not None else ""
        succ_name = models_map[m["successor"]]["name"] if m.get("successor") in models_map else "—"
        org_name = orgs_map[m["org"]]["name"]

        out.extend([
            f"### 🪦 {m['name']}（{org_name}）",
            f"- **生卒节点**：上线 `{rel}` → 宣布弃用 `{dep}` → 退役 `{sun}` {days_str}",
            f"- **开放属性**：{OPENNESS_LABELS[m['openness']]} ｜ **继任者**：`{succ_name}`",
            f"- **历史定位**：{m['highlights']}",
            f"\n> **墓志铭**：{m['commentary']}",
            f"\n- **档案信源**：{format_sources_md(m['sources'])}",
            "",
        ])

    out.extend([
        "---",
        "",
        "## 全量模型生命周期总表",
        "",
        "| 模型名称 | 所属厂商 | 轨道 | 模态定位 | 开放程度 | 当前状态 | 发布/开源日 | 宣布弃用日 | 正式下线日 | 继任者 |",
        "| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |",
    ])

    for m in models:
        lc = m["lifecycle"]
        succ_name = models_map[m["successor"]]["name"] if m.get("successor") in models_map else "—"
        out.append(
            f"| **{m['name']}** | {orgs_map[m['org']]['name']} | "
            f"{'本纪' if m['track'] == 'llm' else '外篇'} | "
            f"{MODALITY_LABELS.get(m['modality'], m['modality'])} | "
            f"{OPENNESS_LABELS[m['openness']]} | {STATUS_LABELS[m['status']]} | "
            f"`{lc['released']}` | `{lc.get('deprecated', '—')}` | `{lc.get('sunset', '—')}` | {succ_name} |"
        )

    out.append("")
    return "\n".join(out)


def build_orgs_chronicle(orgs: list[dict], models: list[dict], events: list[dict]) -> str:
    orgs_map = {o["id"]: o for o in orgs}

    out = [
        "# 世家 · 全球厂商志与派系谱系（Labs & Lineage）",
        "",
        "> 大模型史也是一部人才流动与宗门裂变史。本卷记录全球核心 AI 实验室的师承血脉、战略转向、旗下模型矩阵与大事年表。",
        "> 返回导航：[README 总序](../README.md) ｜ [本纪 · 大模型主线](./LLM_TIMELINE.md) ｜ [外篇 · 跨模态与科学](./BEYOND_LLM.md) ｜ [生死簿 · 模型生命周期](./MODEL_LIFECYCLE.md)",
        "",
        "## 全球大模型实验室师承与裂变谱系",
        "",
        "```mermaid",
        "flowchart TD",
    ]

    # 绘制存在师承裂变关系的核心节点与区域代表
    for o in orgs:
        nid = o["id"].replace("-", "_")
        out.append(f'    {nid}["{o["name"]} ({o["region_label"]} · {o["founded"]})"]')
    for o in orgs:
        child_nid = o["id"].replace("-", "_")
        for pid in o.get("parents", []):
            parent_nid = pid.replace("-", "_")
            out.append(f"    {parent_nid} -->|核心团队裂变/出走| {child_nid}")

    out.extend([
        "```",
        "",
        "---",
        "",
    ])

    for o in orgs:
        oid = o["id"]
        o_models = [m for m in models if m["org"] == oid]
        o_events = [e for e in events if oid in e.get("orgs", [])]

        parent_names = "、".join(orgs_map[p]["name"] for p in o.get("parents", [])) or "原生创立 / 独立演进"
        out.extend([
            f"## {o['name']}",
            "",
            f"- **国家/地区**：{o['region_label']} ｜ **创立时间**：`{o['founded']}` ｜ **官网**：{o['website']}",
            f"- **血脉渊源**：{parent_names}（{o['lineage_note']}）",
            f"- **客观定位**：{o['description']}",
            f"\n> **史评**：{o['commentary']}",
            "",
        ])

        if o_models:
            model_badges = " · ".join(f"`{m['name']}` ({STATUS_LABELS[m['status']].split()[0]})" for m in o_models)
            out.append(f"**旗下收录模型（{len(o_models)}）**：{model_badges}")
            out.append("")

        if o_events:
            out.append(f"**关联历史节点（{len(o_events)}）**：")
            for ev in o_events:
                out.append(f"- `{ev['date']}` [{ev['tier']}级] **{ev['title']}** — {ev['summary']}")
            out.append("")

        out.append("---")
        out.append("")

    return "\n".join(out)


def build_readme(epochs: list[dict], orgs: list[dict], models: list[dict], events: list[dict]) -> str:
    llm_cnt = sum(1 for e in events if "llm" in e["tracks"])
    beyond_cnt = sum(1 for e in events if "beyond-llm" in e["tracks"])
    sunset_cnt = sum(1 for m in models if m["status"] == "sunset")

    lines = [
        "<div align=\"center\">",
        "",
        "# ModelEpoch · 模型纪元",
        "",
        "**一部开源、结构化、动态可视化的全球大模型与生成式 AI 时代编年体史书**  ",
        "*An Open-Source Interactive Chronicle of the Foundation Model & Generative AI Era (2017 — 2026)*",
        "",
        "[![Live Demo](https://img.shields.io/badge/Live%20Demo-在线体验全景星环-2563eb?style=for-the-badge)](https://d2spacit0.github.io/ModelEpoch/) "
        "[![English](https://img.shields.io/badge/English-Interactive%20Orrery-0f172a?style=for-the-badge)](https://d2spacit0.github.io/ModelEpoch/?lang=en) "
        "[![License: MIT](https://img.shields.io/badge/License-MIT-059669?style=for-the-badge)](./LICENSE)",
        "",
        "</div>",
        "",
        "![ModelEpoch 极净科技暗夜全景星环](./assets/orrery-dark.png)",
        "",
        "不同于零散的新闻聚合或纯参数跑分榜，**ModelEpoch** 借鉴传统史书「本纪、外篇、世家、生死簿」体例，坚持**史实与点评分离、一手权威信源必附**，用单一 YAML 数据源同步驱动 **Linear 级极净科技风动态可视化网站（中英双语）** 与 **四册 GitHub 原生 Markdown 史书**，完整记录从 2017 年 Transformer 诞生至今的每一次技术跃迁、模型生老病死、前沿智能成本曲线与全球实验室博弈。",
        "",
        "| 编年时间线 · 大年份吸顶与渐进披露画廊 | 演进洞察 · 前沿模型智能指数 vs 成本帕累托前沿 |",
        "| :---: | :---: |",
        "| ![大年份吸顶编年时间线](./assets/chronicle-preview.png) | ![帕累托前沿散点图](./assets/insights-pareto.png) |",
        "",
        "---",
        "",
        f"## 📊 当前史料规模（2017.06 — {max(e['_sort_date'] for e in events)[:7].replace('-', '.')}）",
        "",
        "| 统计维度 | 数量 | 说明 |",
        "| :--- | :--- | :--- |",
        f"| **时代断代（Epochs）** | **{len(epochs)} 纪** | 从 2017 架构奠基纪至 2026 超级智能体与万亿资本纪 |",
        f"| **编年事件（Events）** | **{len(events)} 条** | 通用大模型主线 **{llm_cnt}** 条 · 跨模态/科学/具身外篇 **{beyond_cnt}** 条（含双线共振） |",
        f"| **模型生命周期（Models）** | **{len(models)} 款** | 含 **{sunset_cnt}** 座已退役/封存模型档案与完整服役天数统计 |",
        f"| **全球机构（Orgs）** | **{len(orgs)} 家** | 覆盖美、中、欧、英、加核心实验室、具身先锋与开源生态谱系 |",
        "| **双语覆盖（i18n）** | **100%** | 简体中文 / English 全量条目一键实时切换 |",
        "| **自动情报雷达** | **每日 5 次** | 北京时间 08/12/16/20/24 点自动巡检 + 0 Token 智能去重 + 全生命周期 6 类自动入库与同步 |",
        "",
        "---",
        "",
        "## ✨ 动态交互式可视化网站（零依赖开箱即用）",
        "",
        "- **在线访问（GitHub Pages）**：👉 **[https://d2spacit0.github.io/ModelEpoch/](https://d2spacit0.github.io/ModelEpoch/)**（[English Edition](https://d2spacit0.github.io/ModelEpoch/?lang=en)）",
        "- **顶部悬浮灵动岛 & 全局指令搜索（`/` 或 `Ctrl/⌘ + K`）**：无边界悬浮玻璃顶栏，支持忽略空格/符号的模糊直达检索（如搜 `gpt6.3` 直接命中 `GPT-6.3 Astra`）与深色/浅色一键切换。",
        "- **00 全景星环（默认首页）**：100vh 全出血 60fps HTML5 Canvas 极净科技星盘，默认聚焦核心 S 级「重大拐点」保持呼吸留白，底部一体化双层控制台集成**「▶ 推演十年」**、模式切换、厂商聚焦与无级缩放。",
        "- **01 编年时间线**：默认倒序呈现最前沿史料，采用**左侧 56px 超大吸顶年份 + S 级焦点大卡 / A·B 级单行索引**的渐进披露画廊布局，点击任意条目右侧滑出完整档案抽屉，高级筛选折叠收起零干扰。",
        "- **02 模型生命周期**：精确时间比例甘特图 + 退役模型档案墙，直观呈现从发布、弃用到退役的服役寿命与代际继任脉络。",
        "- **03 厂商与谱系**：交互式 SVG 全球实验室宗门裂变谱系图（覆盖 31 家机构），点击节点直览实验室全史与模型矩阵。",
        "- **04 演进洞察（Bento Grid）**：顶部 4 格大数字 KPI 卡 + **Artificial Analysis 智能指数 vs 单任务成本（对数刻度）帕累托前沿交互散点图**（点击节点直达模型档案）+ **最新一期情报雷达头条卡** + 年度密度与开源占比分析。",
        "",
        "### 本地预览方式",
        "1. **直接离线打开**：克隆仓库后双击 [`docs/index.html`](./docs/index.html) 即可完整运行（已通过 `data.js` 免除本地跨域限制）。",
        "2. **本地静态服务**：运行 `python -m http.server 8000 --directory docs` 后访问 `http://localhost:8000`。",
        "",
        "---",
        "",
        "## 📜 GitHub 原生阅读入口（四册 Markdown 史书）",
        "",
        "无需离开 GitHub，直接点击阅读由同一份结构化史料自动编纂并附带 Mermaid 图表的四册史书：",
        "",
        "1. 📘 **[《本纪 · 大模型主线编年》](./chronicle/LLM_TIMELINE.md)** —— 通用语言模型、原生多模态、慢思考推理、底层论文、算力与开源平权主线。",
        "2. 🎨 **[《外篇 · 跨模态与前沿科学模型编年》](./chronicle/BEYOND_LLM.md)** —— 图像、视频、语音音乐、AlphaFold/AlphaGenome/AlphaEvolve 科学智能、世界模型与具身机器人专线。",
        "3. 🪦 **[《生死簿 · 全球模型生命周期与退役墓碑》](./chronicle/MODEL_LIFECYCLE.md)** —— 模型发布、弃用、下线日期总表与退役评述。",
        "4. 🏛️ **[《世家 · 全球厂商志与派系谱系》](./chronicle/ORGS_CHRONICLE.md)** —— 全球 31 家核心实验室渊源裂变图与各厂大事年表。",
        "",
        "---",
        "",
        "## 🧭 六大纪元总览",
        "",
        "```mermaid",
        "flowchart LR",
    ]
    for idx, ep in enumerate(epochs):
        lines.append(f'    E{idx}["{ep["code"]} · {ep["name"]}\\n{ep["start"]} ~ {ep["end"]}"]')
    lines.append("    " + " --> ".join(f"E{i}" for i in range(len(epochs))))
    lines.extend([
        "```",
        "",
        "| 纪元 | 时间跨度 | 时代特征 |",
        "| :--- | :--- | :--- |",
    ])
    for ep in epochs:
        lines.append(f"| **{ep['code']} · {ep['name']}** | `{ep['start']}` ~ `{ep['end']}` | {ep['subtitle']} |")

    lines.extend([
        "",
        "---",
        "",
        "## 🛠️ 仓库结构与自动化维护工作流",
        "",
        "```text",
        "ModelEpoch/",
        "├── data/                  # 【唯一数据真源】YAML 结构化史料与快照",
        "│   ├── epochs.yaml        # 纪元断代定义",
        "│   ├── orgs.yaml          # 全球厂商与师承谱系",
        "│   ├── models/            # 按厂商拆分的模型生死簿（含雷达自动入库与状态同步）",
        "│   ├── events/            # 主线（llm/）与副线（beyond-llm/）编年事件",
        "│   ├── benchmarks/        # Artificial Analysis 前沿智能指数 vs 成本帕累托快照",
        "│   ├── radar/             # 每期自动归档的情报雷达简报与 latest.json 摘要",
        "│   └── locales/           # 100% 覆盖的中英双语翻译包，支持字段级深度合并",
        "├── chronicle/             # 【自动生成】四册 GitHub 原生 Markdown 史书",
        "├── docs/                  # 【可视化站点】零依赖交互式前端 + 编译后的数据包",
        "├── scripts/",
        "│   ├── build.py           # 史料一致性校验 + 全量自动构建 + 静态资源防缓存哈希",
        "│   └── radar.py           # 四路全维度情报雷达 + AI 史官精选 + 全生命周期 6 类自动同步",
        "├── .github/workflows/     # 云端改 YAML 自动部署 Pages & 每日 5 次定时情报雷达",
        "└── CONTRIBUTING.md        # 录史体例、分级标准与多语言扩展规范",
        "```",
        "",
        "新增或修订 `data/` 中的史料后，运行以下命令即可完成校验并同步更新全部文档与可视化数据：",
        "",
        "```bash",
        "python scripts/build.py",
        "```",
        "",
        "详细的收录门槛、「史论分离」原则与字段说明请参阅 **[《录史体例与贡献指南》（CONTRIBUTING.md）](./CONTRIBUTING.md)**。",
        "",
    ])
    return "\n".join(lines)


def load_radar_latest() -> dict[str, Any] | None:
    """读入最新一期情报雷达摘要（由 scripts/radar.py 生成），供站点展示。"""
    path = DATA_DIR / "radar" / "latest.json"
    if not path.exists():
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except Exception:
        return None
    return data if isinstance(data, dict) else None


def load_benchmarks(models_by_id: dict[str, dict] | None = None) -> dict[str, Any] | None:
    """读入前沿模型评测帕累托前沿快照，并与主库实时同步开放度与生命周期状态。"""
    path = DATA_DIR / "benchmarks" / "frontier-scores.yaml"
    if not path.exists():
        return None
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except Exception:
        return None
    if not isinstance(data, dict):
        return None
    if models_by_id and isinstance(data.get("models"), list):
        synced = []
        for item in data["models"]:
            if not isinstance(item, dict):
                continue
            row = dict(item)
            mid = row.get("model_id")
            if mid and mid in models_by_id:
                master = models_by_id[mid]
                row["openness"] = master.get("openness", row.get("openness", "closed"))
                row["status"] = master.get("status", "active")
            else:
                row.setdefault("status", "active")
            synced.append(row)
        data = dict(data)
        data["models"] = synced
    return data


def load_apocrypha() -> list[dict[str, Any]]:
    """读入独立的 AI 模型野史与秘闻录（与正史分离，带可信度评级）。"""
    path = DATA_DIR / "apocrypha.yaml"
    if not path.exists():
        return []
    try:
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    except Exception:
        return []
    return data if isinstance(data, list) else []


def build_frontend_payload(
    epochs: list[dict],
    orgs: list[dict],
    models: list[dict],
    events: list[dict],
    locales: dict[str, Any],
) -> dict[str, Any]:
    clean_events = []
    for ev in events:
        item = {k: v for k, v in ev.items() if not k.startswith("_")}
        item["sort_date"] = ev["_sort_date"]
        clean_events.append(item)

    clean_models = []
    for m in models:
        item = dict(m)
        item["sort_date"] = normalize_date_for_sort(m["lifecycle"]["released"])
        clean_models.append(item)

    latest_ev_date = max((e["sort_date"] for e in clean_events), default=dt.date.today().isoformat())
    latest_md_date = max((m["sort_date"] for m in clean_models), default=latest_ev_date)
    latest_date = max(latest_ev_date, latest_md_date)
    today_iso = dt.date.today().isoformat()
    min_year = min(int(e["sort_date"][:4]) for e in clean_events) if clean_events else 2017
    max_year = max(int(latest_date[:4]), dt.date.today().year)

    return {
        "meta": {
            "project": "ModelEpoch",
            "default_locale": "zh-CN",
            "available_locales": ["zh-CN"] + sorted(locales.keys()),
            "latest_date": latest_date,
            "latest_ym": latest_date[:7],
            "build_date": today_iso,
            "min_year": min_year,
            "max_year": max_year,
            "counts": {
                "epochs": len(epochs),
                "orgs": len(orgs),
                "models": len(clean_models),
                "events": len(clean_events),
                "llm_events": sum(1 for e in clean_events if "llm" in e["tracks"]),
                "beyond_events": sum(1 for e in clean_events if "beyond-llm" in e["tracks"]),
                "sunset_models": sum(1 for m in clean_models if m["status"] == "sunset"),
            },
        },
        "dictionaries": {
            "categories": CATEGORY_LABELS,
            "statuses": STATUS_LABELS,
            "openness": OPENNESS_LABELS,
            "modalities": MODALITY_LABELS,
        },
        "epochs": epochs,
        "orgs": orgs,
        "models": clean_models,
        "events": clean_events,
        "locales": locales,
        "radar": load_radar_latest(),
        "benchmarks": load_benchmarks({m["id"]: m for m in clean_models}),
        "apocrypha": load_apocrypha(),
    }


def inject_asset_versions() -> None:
    """为 docs/index.html 引用的本地 CSS/JS 自动注入短内容哈希 (?v=xxxxxxxx)，根治浏览器缓存错配。"""
    index_path = DOCS_DIR / "index.html"
    if not index_path.exists():
        return
    html = index_path.read_text(encoding="utf-8")
    for fname in ("styles.css", "data.js", "universe.js", "app.js"):
        fpath = DOCS_DIR / fname
        if not fpath.exists():
            continue
        short_hash = hashlib.sha256(fpath.read_bytes().replace(b"\r\n", b"\n")).hexdigest()[:8]
        pattern = re.compile(rf'((?:href|src)="\./{re.escape(fname)})(?:\?v=[0-9a-f]+)?(")')
        html = pattern.sub(rf'\1?v={short_hash}\2', html)
    index_path.write_text(html, encoding="utf-8")


def main() -> int:
    try:
        epochs, orgs, models, events, locales = load_and_validate()
    except ValidationError as exc:
        print(f"[ERROR] {exc}", file=sys.stderr)
        return 1

    orgs_map = {o["id"]: o for o in orgs}
    models_map = {m["id"]: m for m in models}

    CHRONICLE_DIR.mkdir(parents=True, exist_ok=True)
    DOCS_DIR.mkdir(parents=True, exist_ok=True)

    (CHRONICLE_DIR / "LLM_TIMELINE.md").write_text(
        build_llm_timeline(epochs, orgs_map, models_map, events), encoding="utf-8"
    )
    (CHRONICLE_DIR / "BEYOND_LLM.md").write_text(
        build_beyond_llm(orgs_map, models_map, events), encoding="utf-8"
    )
    (CHRONICLE_DIR / "MODEL_LIFECYCLE.md").write_text(
        build_model_lifecycle(orgs_map, models), encoding="utf-8"
    )
    (CHRONICLE_DIR / "ORGS_CHRONICLE.md").write_text(
        build_orgs_chronicle(orgs, models, events), encoding="utf-8"
    )
    (ROOT / "README.md").write_text(
        build_readme(epochs, orgs, models, events), encoding="utf-8"
    )

    payload = build_frontend_payload(epochs, orgs, models, events, locales)
    json_str = json.dumps(payload, ensure_ascii=False, indent=2)
    (DOCS_DIR / "data.json").write_text(json_str + "\n", encoding="utf-8")
    (DOCS_DIR / "data.js").write_text(
        f"// Auto-generated by scripts/build.py — do not edit manually.\nwindow.MODEL_EPOCH_DATA = {json_str};\n",
        encoding="utf-8",
    )
    inject_asset_versions()

    print(
        f"[OK] 校验通过并完成构建：{len(epochs)} 个纪元 | {len(orgs)} 家厂商 | "
        f"{len(models)} 款模型 | {len(events)} 条编年事件"
    )
    all_ids = [x["id"] for x in epochs] + [x["id"] for x in orgs] + [x["id"] for x in models] + [x["id"] for x in events]
    for loc_name, loc_map in locales.items():
        missing = [i for i in all_ids if i not in loc_map]
        cov = (len(all_ids) - len(missing)) / max(1, len(all_ids)) * 100
        print(f"[i18n:{loc_name}] 覆盖率 {cov:.1f}% ({len(all_ids) - len(missing)}/{len(all_ids)})" + (f" | 缺失前 10 项: {missing[:10]}" if missing else " | 完整覆盖"))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
