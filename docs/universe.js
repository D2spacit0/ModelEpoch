/* ModelEpoch · 黑金天文星环引擎（Celestial Orrery — 同心六纪元星盘 · 无网格极简黑金美学） */
(function () {
  "use strict";

  const OUTER_R = 432;
  const BEZEL_R = 456;

  // 六重同心时代半径锚点（由圆心 2017 Transformer 向外绽放至 2026.12）
  const RADIAL_ANCHORS = [
    { ms: Date.UTC(2017, 5, 12), r: 0 },
    { ms: Date.UTC(2020, 4, 1),  r: 86 },
    { ms: Date.UTC(2022, 10, 1), r: 152 },
    { ms: Date.UTC(2024, 4, 1),  r: 224 },
    { ms: Date.UTC(2025, 0, 1),  r: 286 },
    { ms: Date.UTC(2026, 0, 1),  r: 356 },
    { ms: Date.UTC(2026, 11, 15), r: 422 },
  ];

  const RING_MARKS = [
    { r: 86,  roman: "I",   year: "2020" },
    { r: 152, roman: "II",  year: "2022" },
    { r: 224, roman: "III", year: "2024" },
    { r: 286, roman: "IV",  year: "2025" },
    { r: 356, roman: "V",   year: "2026" },
    { r: 422, roman: "NOW", year: "2026.12" },
  ];

  // 四大阵营象限（钟表盘方位角，弧度）
  const SECTORS = [
    { id: "us_frontier", startDeg: -82, endDeg: -6,   labelZh: "OPENAI · ANTHROPIC",        labelEn: "OPENAI · ANTHROPIC" },
    { id: "china",       startDeg: 6,   endDeg: 92,   labelZh: "中 国 前 沿 阵 营",            labelEn: "CHINA FRONTIER LABS" },
    { id: "beyond",      startDeg: 102, endDeg: 184,  labelZh: "跨 模 态 与 科 学",            labelEn: "BEYOND LLMs · SCIENCE" },
    { id: "global_eco",  startDeg: 194, endDeg: 268,  labelZh: "GOOGLE · META · 欧 · 算 力",  labelEn: "GOOGLE · META · EU · INFRA" },
  ];

  // 精选灯塔级事件与模型 ID（默认 1x 全景仅优雅标注这些核心坐标，保持星图极度纯净）
  const BEACON_KEYS = new Set([
    "ev:2017-06-12-transformer",
    "ev:2020-05-28-gpt-3",
    "ev:2020-11-30-alphafold-2",
    "ev:2022-08-22-stable-diffusion",
    "ev:2022-11-30-chatgpt",
    "ev:2023-02-24-meta-llama",
    "ev:2023-03-14-gpt-4-and-claude-1",
    "ev:2023-11-17-openai-board-crisis",
    "ev:2024-02-15-sora-preview",
    "ev:2024-05-13-gpt-4o",
    "ev:2024-06-20-claude-3-5-sonnet",
    "ev:2024-09-12-openai-o1",
    "ev:2024-09-19-qwen2-5",
    "ev:2024-10-08-nobel-prizes-ai",
    "ev:2024-12-26-deepseek-v3",
    "ev:2025-01-20-deepseek-r1",
    "ev:2025-04-29-qwen3",
    "ev:2025-05-14-alphaevolve",
    "ev:2025-05-20-veo-3",
    "ev:2025-07-19-imo-2025-gold",
    "ev:2025-07-28-wan-2-2-open-video",
    "ev:2025-08-07-gpt-5",
    "ev:2025-09-29-claude-4-5",
    "ev:2026-01-08-china-llm-ipo-wave",
    "ev:2026-02-02-spacex-acquires-xai",
    "ev:2026-03-24-sora-discontinued",
    "ev:2026-04-24-deepseek-v4",
    "ev:2026-06-12-spacex-mega-ipo-and-cursor",
    "ev:2026-07-15-thinking-machines-inkling",
    "ev:2026-07-16-kimi-k3-2-8t",
    "ev:2026-07-23-ltx-2-5-open-video",
    "ev:2026-08-03-qwen3-8-and-glm-5-3",
    "ev:2026-09-04-gpt-6-astra",
    "ev:2026-11-10-gemini-4-qwen4-gpt6-2",
    "ev:2026-11-19-anthropic-historic-ipo",
    "ev:2026-12-03-minimax-m4-and-qwen4-35b",
    "ev:2026-12-11-gpt-6-3-astra",
    "ev:2026-12-21-claude-5-6-release",
    "ev:2026-12-21-openai-gpt-ada-physics",
  ]);

  // 灯塔极简星名（避免长新闻标题破坏天文图美感）
  const BEACON_LABELS = {
    "ev:2017-06-12-transformer":                { zh: "Transformer",        en: "Transformer" },
    "ev:2020-05-28-gpt-3":                      { zh: "GPT-3",              en: "GPT-3" },
    "ev:2020-11-30-alphafold-2":                { zh: "AlphaFold 2",        en: "AlphaFold 2" },
    "ev:2022-08-22-stable-diffusion":           { zh: "Stable Diffusion",   en: "Stable Diffusion" },
    "ev:2022-11-30-chatgpt":                    { zh: "ChatGPT",            en: "ChatGPT" },
    "ev:2023-02-24-meta-llama":                 { zh: "LLaMA 开源革命",      en: "LLaMA" },
    "ev:2023-03-14-gpt-4-and-claude-1":         { zh: "GPT-4 / Claude 1",   en: "GPT-4 / Claude 1" },
    "ev:2023-11-17-openai-board-crisis":        { zh: "OpenAI 董事会风波",   en: "OpenAI Board Crisis" },
    "ev:2024-02-15-sora-preview":               { zh: "Sora 预览",          en: "Sora Preview" },
    "ev:2024-05-13-gpt-4o":                     { zh: "GPT-4o",             en: "GPT-4o" },
    "ev:2024-06-20-claude-3-5-sonnet":          { zh: "Claude 3.5 Sonnet",  en: "Claude 3.5 Sonnet" },
    "ev:2024-09-12-openai-o1":                  { zh: "OpenAI o1",          en: "OpenAI o1" },
    "ev:2024-09-19-qwen2-5":                    { zh: "Qwen2.5 开源家族",    en: "Qwen2.5" },
    "ev:2024-10-08-nobel-prizes-ai":            { zh: "2024 诺贝尔物理/化学双奖", en: "2024 AI Nobel Sweep" },
    "ev:2024-12-26-deepseek-v3":                { zh: "DeepSeek-V3",        en: "DeepSeek-V3" },
    "ev:2025-01-20-deepseek-r1":                { zh: "DeepSeek-R1",        en: "DeepSeek-R1" },
    "ev:2025-04-29-qwen3":                      { zh: "Qwen3 混合推理",      en: "Qwen3" },
    "ev:2025-05-14-alphaevolve":                { zh: "AlphaEvolve",        en: "AlphaEvolve" },
    "ev:2025-05-20-veo-3":                      { zh: "Veo 3 音画同出",      en: "Veo 3" },
    "ev:2025-07-19-imo-2025-gold":              { zh: "IMO 2025 金牌",       en: "IMO 2025 Gold" },
    "ev:2025-07-28-wan-2-2-open-video":         { zh: "通义万相 Wan2.2",     en: "Wan 2.2 Open Video" },
    "ev:2025-08-07-gpt-5":                      { zh: "GPT-5",              en: "GPT-5" },
    "ev:2025-09-29-claude-4-5":                 { zh: "Claude 4.5",         en: "Claude 4.5" },
    "ev:2026-01-08-china-llm-ipo-wave":         { zh: "智谱 / MiniMax 上市", en: "Z.ai & MiniMax IPO" },
    "ev:2026-02-02-spacex-acquires-xai":        { zh: "SpaceX 收购 xAI",     en: "SpaceX × xAI" },
    "ev:2026-03-24-sora-discontinued":          { zh: "Sora 品牌终结",       en: "Sora Sunset" },
    "ev:2026-04-24-deepseek-v4":                { zh: "DeepSeek-V4 (1.6T)", en: "DeepSeek-V4" },
    "ev:2026-06-12-spacex-mega-ipo-and-cursor": { zh: "SpaceX IPO / Cursor", en: "SpaceX IPO & Cursor" },
    "ev:2026-07-15-thinking-machines-inkling":  { zh: "Inkling (975B)",     en: "Inkling (975B)" },
    "ev:2026-07-16-kimi-k3-2-8t":               { zh: "Kimi K3 (2.8T)",     en: "Kimi K3 (2.8T)" },
    "ev:2026-07-23-ltx-2-5-open-video":         { zh: "LTX-2.5 开源视频",    en: "LTX-2.5 Open Video" },
    "ev:2026-08-03-qwen3-8-and-glm-5-3":        { zh: "Qwen3.8-Max / GLM",  en: "Qwen3.8-Max / GLM" },
    "ev:2026-09-04-gpt-6-astra":                { zh: "GPT-6 Astra",        en: "GPT-6 Astra" },
    "ev:2026-11-10-gemini-4-qwen4-gpt6-2":      { zh: "Gemini 4 / Qwen4",   en: "Gemini 4 / Qwen4" },
    "ev:2026-11-19-anthropic-historic-ipo":     { zh: "Anthropic 纳斯达克上市", en: "Anthropic $81B IPO" },
    "ev:2026-12-03-minimax-m4-and-qwen4-35b":   { zh: "MiniMax M4 / Qwen4", en: "MiniMax M4 / Qwen4" },
    "ev:2026-12-11-gpt-6-3-astra":              { zh: "GPT-6.3 Astra",      en: "GPT-6.3 Astra" },
    "ev:2026-12-21-claude-5-6-release":         { zh: "Claude 5.6",         en: "Claude 5.6" },
    "ev:2026-12-21-openai-gpt-ada-physics":     { zh: "GPT-Ada 物理科研",    en: "GPT-Ada Physics" },
  };

  const CHINA_ORGS = new Set([
    "deepseek", "alibaba-qwen", "moonshot", "zhipu", "minimax",
    "bytedance", "tencent", "baidu", "stepfun", "kuaishou", "unitree",
  ]);

  // 同象限内按机构细微锚定角位，让同一厂商的代际连线呈优雅放射曲线而非杂乱交叉
  const ORG_ANGLE_DEG = {
    openai: -62,
    anthropic: -24,
    "thinking-machines": -40,
    cohere: 204,
    "figure-ai": 162,
    unitree: 168,
    deepseek: 18,
    "alibaba-qwen": 34,
    moonshot: 48,
    zhipu: 60,
    minimax: 70,
    bytedance: 79,
    tencent: 85,
    baidu: 89,
    stepfun: 54,
    kuaishou: 122,
    "google-deepmind": 212,
    meta: 230,
    xai: 244,
    cursor: 248,
    ssi: -44,
    mistral: 256,
    microsoft: 222,
    amazon: 238,
    nvidia: 263,
    "oss-community": 202,
    "stability-ai": 146,
    "black-forest-labs": 154,
    midjourney: 136,
    runway: 116,
    suno: 168,
  };

  function parseMs(dateStr) {
    if (!dateStr) return RADIAL_ANCHORS[0].ms;
    const norm = dateStr.length === 7 ? `${dateStr}-01` : dateStr;
    const [y, m, d] = norm.split("-").map(Number);
    return Date.UTC(y, m - 1, d || 1);
  }

  function msToRadius(ms) {
    if (ms <= RADIAL_ANCHORS[0].ms) return 0;
    const last = RADIAL_ANCHORS[RADIAL_ANCHORS.length - 1];
    if (ms >= last.ms) return last.r;
    for (let i = 0; i < RADIAL_ANCHORS.length - 1; i++) {
      const a = RADIAL_ANCHORS[i];
      const b = RADIAL_ANCHORS[i + 1];
      if (ms >= a.ms && ms <= b.ms) {
        const f = (ms - a.ms) / (b.ms - a.ms);
        return a.r + f * (b.r - a.r);
      }
    }
    return last.r;
  }

  function sliderToMs(val01) {
    const t = Math.max(0, Math.min(1, val01));
    const maxR = RADIAL_ANCHORS[RADIAL_ANCHORS.length - 1].r;
    const targetR = t * maxR;
    for (let i = 0; i < RADIAL_ANCHORS.length - 1; i++) {
      const a = RADIAL_ANCHORS[i];
      const b = RADIAL_ANCHORS[i + 1];
      if (targetR >= a.r && targetR <= b.r) {
        const f = (targetR - a.r) / Math.max(1, b.r - a.r);
        return Math.round(a.ms + f * (b.ms - a.ms));
      }
    }
    return RADIAL_ANCHORS[RADIAL_ANCHORS.length - 1].ms;
  }

  function msToYm(ms) {
    const d = new Date(ms);
    return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
  }

  function hashSigned(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 1000) / 1000 - 0.5;
  }

  function computeAngleRad(trackList, orgIds, idStr) {
    const inLlm = trackList.includes("llm");
    const inBeyond = trackList.includes("beyond-llm");
    const primaryOrg = (orgIds && orgIds[0]) || "";

    let baseDeg;
    if (!inLlm && inBeyond) {
      if (primaryOrg === "google-deepmind") baseDeg = 174;
      else if (primaryOrg === "openai") baseDeg = 108;
      else if (primaryOrg === "bytedance") baseDeg = 128;
      else if (ORG_ANGLE_DEG[primaryOrg] && ORG_ANGLE_DEG[primaryOrg] >= 100 && ORG_ANGLE_DEG[primaryOrg] <= 185) {
        baseDeg = ORG_ANGLE_DEG[primaryOrg];
      } else {
        baseDeg = 142;
      }
    } else if (ORG_ANGLE_DEG[primaryOrg] != null) {
      baseDeg = ORG_ANGLE_DEG[primaryOrg];
    } else if (CHINA_ORGS.has(primaryOrg)) {
      baseDeg = 50;
    } else {
      baseDeg = 225;
    }

    const spread = hashSigned(idStr) * 14;
    return ((baseDeg + spread) * Math.PI) / 180;
  }

  function createUniverseController(hooks) {
    const canvas = document.getElementById("universeCanvas");
    const stage = document.getElementById("uniCanvasStage");
    const ctx = canvas.getContext("2d");

    const uiState = {
      active: true,
      mode: "all",
      orgFilter: "ALL",
      selectedKey: null,
      hoveredKey: null,
      scale: 1,
      panX: 0,
      panY: 0,
      targetScale: null,
      targetPanX: null,
      targetPanY: null,
      isDragging: false,
      dragMoved: false,
      dragStartX: 0,
      dragStartY: 0,
      panStartX: 0,
      panStartY: 0,
      playing: false,
      progress: 1.0,
      speed: 1,
      lastFrameTs: 0,
      animClock: 0,
    };

    let nodes = [];
    let nodesMap = new Map();
    let edges = [];
    let adjacency = new Map();
    let activeRipples = [];
    let bgStars = [];
    let prevPlayheadMs = sliderToMs(1);
    let rafId = null;

    function initBgStars() {
      bgStars = [];
      for (let i = 0; i < 150; i++) {
        bgStars.push({
          xFrac: ((i * 73.13) % 100) / 100,
          yFrac: ((i * 41.77 + 19) % 100) / 100,
          r: 0.6 + (i % 4) * 0.28,
          phase: i * 1.1,
          baseAlpha: 0.08 + (i % 5) * 0.035,
        });
      }
    }

    function addAdj(a, b) {
      if (!adjacency.has(a)) adjacency.set(a, new Set());
      if (!adjacency.has(b)) adjacency.set(b, new Set());
      adjacency.get(a).add(b);
      adjacency.get(b).add(a);
    }

    function buildGraph() {
      const DATA = hooks.getData();
      // 动态更新最外圈时间锚点与年份标尺，避免跨年硬编码老化
      const latestMs = parseMs(DATA.meta?.latest_date || "2026-12-10");
      if (latestMs > RADIAL_ANCHORS[RADIAL_ANCHORS.length - 2].ms) {
        RADIAL_ANCHORS[RADIAL_ANCHORS.length - 1].ms = latestMs;
      }
      const latestYm = (DATA.meta?.latest_ym || "2026-12").replace("-", ".");
      RING_MARKS[RING_MARKS.length - 1].year = latestYm;
      const eyebrowEl = document.getElementById("uniEyebrow");
      if (eyebrowEl) {
        eyebrowEl.textContent = `CELESTIAL CHRONICLE · ${DATA.meta?.min_year || 2017} — ${DATA.meta?.max_year || 2026}`;
      }
      prevPlayheadMs = sliderToMs(1);

      nodes = [];
      nodesMap = new Map();
      edges = [];
      adjacency = new Map();

      // 1. 编年事件节点
      DATA.events.forEach((ev) => {
        const ms = parseMs(ev.sort_date);
        const isRoot = ev.id === "2017-06-12-transformer";
        const r = isRoot ? 0 : Math.max(38, msToRadius(ms));
        const theta = isRoot ? 0 : computeAngleRad(ev.tracks, ev.orgs, ev.id);
        const isBeyondOnly = !ev.tracks.includes("llm") && ev.tracks.includes("beyond-llm");

        const key = `ev:${ev.id}`;
        const node = {
          key,
          kind: "event",
          id: ev.id,
          raw: ev,
          ms,
          sunsetMs: null,
          r,
          theta,
          x: Math.cos(theta) * r,
          y: Math.sin(theta) * r,
          radius: isRoot ? 9.5 : ev.tier === "S" ? 6.4 : ev.tier === "A" ? 3.8 : 2.8,
          orgs: ev.orgs || [],
          tracks: ev.tracks || [],
          tier: ev.tier,
          isSunset: ev.category === "sunset",
          isBeyondOnly,
          isBeacon: BEACON_KEYS.has(key),
        };
        nodes.push(node);
        nodesMap.set(key, node);
      });

      // 动态识别各大核心厂商最新一代活跃旗舰模型，保证无论雷达新增任何模型都能自动在星盘露名
      const flagshipOrgs = new Set([
        "openai", "anthropic", "google-deepmind", "deepseek", "alibaba-qwen",
        "moonshot", "zhipu", "minimax", "meta", "xai", "mistral", "bytedance", "nvidia",
      ]);
      const latestModelByOrg = new Map();
      DATA.models.forEach((m) => {
        if (!flagshipOrgs.has(m.org) || m.status === "sunset") return;
        const ms = parseMs(m.lifecycle.released);
        const prev = latestModelByOrg.get(m.org);
        if (!prev || ms >= prev.ms) latestModelByOrg.set(m.org, { id: m.id, ms });
      });
      const flagshipModelIds = new Set([...latestModelByOrg.values()].map((x) => x.id));

      // 2. 模型节点
      DATA.models.forEach((m) => {
        const ms = parseMs(m.lifecycle.released);
        const sunsetMs = m.lifecycle.sunset ? parseMs(m.lifecycle.sunset) : null;
        const r = Math.max(48, msToRadius(ms));
        const theta = computeAngleRad([m.track], [m.org], m.id);
        const isBeyondOnly = m.track === "beyond-llm";
        const isFlagship = flagshipModelIds.has(m.id);

        const key = `md:${m.id}`;
        const node = {
          key,
          kind: "model",
          id: m.id,
          raw: m,
          ms,
          sunsetMs,
          r,
          theta,
          x: Math.cos(theta) * r,
          y: Math.sin(theta) * r,
          radius: m.status === "sunset" ? 4.4 : isFlagship ? 4.2 : 3.3,
          orgs: [m.org],
          tracks: [m.track],
          tier: "M",
          isSunset: m.status === "sunset",
          isBeyondOnly,
          isFlagship,
          isBeacon: false,
        };
        nodes.push(node);
        nodesMap.set(key, node);
      });

      // 3. 切向防碰撞松弛（保持径向时间精度，仅微调角度让邻近星辰错落呼吸）
      for (let iter = 0; iter < 28; iter++) {
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          if (a.r < 5) continue;
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            if (b.r < 5) continue;
            if (Math.abs(a.r - b.r) > 22) continue;
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy) || 0.01;
            const minDist = a.radius + b.radius + 7.5;
            if (dist < minDist) {
              const pushAngle = ((minDist - dist) * 0.42) / Math.max(40, (a.r + b.r) * 0.5);
              let diff = a.theta - b.theta;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              const dir = diff >= 0 ? 1 : -1;
              a.theta += dir * pushAngle;
              b.theta -= dir * pushAngle;
              a.x = Math.cos(a.theta) * a.r;
              a.y = Math.sin(a.theta) * a.r;
              b.x = Math.cos(b.theta) * b.r;
              b.y = Math.sin(b.theta) * b.r;
            }
          }
        }
      }

      // 4. 构建三类关系弦线
      DATA.models.forEach((m) => {
        if (m.successor) {
          const fKey = `md:${m.id}`;
          const tKey = `md:${m.successor}`;
          if (nodesMap.has(fKey) && nodesMap.has(tKey)) {
            edges.push({ kind: "lineage", from: fKey, to: tKey });
            addAdj(fKey, tKey);
          }
        }
      });

      DATA.events.forEach((ev) => {
        const evKey = `ev:${ev.id}`;
        (ev.models || []).forEach((mid) => {
          const mdKey = `md:${mid}`;
          if (nodesMap.has(mdKey)) {
            edges.push({ kind: "event-model", from: evKey, to: mdKey });
            addAdj(evKey, mdKey);
          }
        });
      });

      const rootKey = "ev:2017-06-12-transformer";
      ["ev:2018-06-11-gpt-1", "ev:2018-10-11-bert", "ev:2020-11-30-alphafold-2", "ev:2021-01-05-dalle-and-clip"].forEach((tk) => {
        if (nodesMap.has(rootKey) && nodesMap.has(tk)) {
          edges.push({ kind: "genesis", from: rootKey, to: tk });
          addAdj(rootKey, tk);
        }
      });

      initBgStars();
      populateOrgSelect();
      updateTopStatsLine();
      fitViewport(false);
    }

    function populateOrgSelect() {
      const DATA = hooks.getData();
      const sel = document.getElementById("uniOrgSelect");
      if (!sel) return;
      const prev = uiState.orgFilter;
      sel.innerHTML = `<option value="ALL">${hooks.escapeHtml(hooks.ui("uni_all_orgs"))}</option>`;
      DATA.orgs.forEach((o) => {
        const opt = document.createElement("option");
        opt.value = o.id;
        opt.textContent = hooks.tField(o, "name");
        sel.appendChild(opt);
      });
      sel.value = prev;
      if (window.ModelEpochSyncSelects) window.ModelEpochSyncSelects();
    }

    function updateTopStatsLine() {
      const DATA = hooks.getData();
      const el = document.getElementById("uniStatsLine");
      if (!el) return;
      const c = DATA.meta.counts;
      el.textContent = hooks.ui("uni_stats_line", c.events, c.models, c.sunset_models, c.orgs);
    }

    function resizeCanvas() {
      if (!stage || !canvas) return;
      const rect = stage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function getFitScale(rect) {
      const diameter = 1120;
      return Math.min((rect.width - 80) / diameter, (rect.height - 210) / diameter);
    }

    function clampPan(scale, panX, panY) {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return { panX, panY };
      const fitS = getFitScale(rect);
      const cx = rect.width * 0.5;
      const cy = rect.height * 0.468;

      // 接近或小于全览比例时自动向中心收束，避免缩小时飘走；放大后允许自由漫游但绝不脱离星盘有效范围
      const zoomRatio = Math.max(0, (scale - fitS * 0.92) / Math.max(0.1, fitS));
      const maxDx = Math.min(BEZEL_R * scale * 0.92, Math.max(36, zoomRatio * rect.width * 0.48));
      const maxDy = Math.min(BEZEL_R * scale * 0.92, Math.max(36, zoomRatio * rect.height * 0.48));

      return {
        panX: Math.max(cx - maxDx, Math.min(cx + maxDx, panX)),
        panY: Math.max(cy - maxDy, Math.min(cy + maxDy, panY)),
      };
    }

    function fitViewport(animate) {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const fitScale = getFitScale(rect);
      const px = rect.width * 0.5;
      const py = rect.height * 0.468;
      if (animate) {
        uiState.targetScale = fitScale;
        uiState.targetPanX = px;
        uiState.targetPanY = py;
      } else {
        uiState.scale = fitScale;
        uiState.panX = px;
        uiState.panY = py;
        uiState.targetScale = null;
      }
    }

    function screenToWorld(sx, sy) {
      return {
        x: (sx - uiState.panX) / uiState.scale,
        y: (sy - uiState.panY) / uiState.scale,
      };
    }

    function worldToScreen(wx, wy) {
      return {
        x: wx * uiState.scale + uiState.panX,
        y: wy * uiState.scale + uiState.panY,
      };
    }

    function zoomAround(factor, clientX, clientY) {
      const rect = stage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const fitS = getFitScale(rect);
      const minScale = Math.max(0.45, fitS * 0.78);
      const maxScale = Math.max(3.2, fitS * 4.5);
      const nextScale = Math.max(minScale, Math.min(maxScale, uiState.scale * factor));

      const sx = clientX != null ? clientX - rect.left : rect.width * 0.5;
      const sy = clientY != null ? clientY - rect.top : rect.height * 0.452;

      // 将缩放锚点限制在星盘有效半径内，防止指着远处空白放大把整个星系甩飞
      const rawWorld = screenToWorld(sx, sy);
      const dist = Math.hypot(rawWorld.x, rawWorld.y);
      const anchorLimit = BEZEL_R * 1.05;
      const ax = dist > anchorLimit ? (rawWorld.x / dist) * anchorLimit : rawWorld.x;
      const ay = dist > anchorLimit ? (rawWorld.y / dist) * anchorLimit : rawWorld.y;
      const anchorScreen = worldToScreen(ax, ay);

      let nextPanX = anchorScreen.x - ax * nextScale;
      let nextPanY = anchorScreen.y - ay * nextScale;

      // 缩小时柔顺向画布中央回正，避免边缘漂移
      if (factor < 1) {
        const homeX = rect.width * 0.5;
        const homeY = rect.height * 0.452;
        const pull = Math.min(0.32, (1 - factor) * 1.6);
        nextPanX += (homeX - nextPanX) * pull;
        nextPanY += (homeY - nextPanY) * pull;
      }

      const clamped = clampPan(nextScale, nextPanX, nextPanY);
      uiState.scale = nextScale;
      uiState.panX = clamped.panX;
      uiState.panY = clamped.panY;
      uiState.targetScale = null;
    }

    function focusNodeSoftly(node) {
      const rect = stage.getBoundingClientRect();
      const inspW = Math.min(390, rect.width * 0.36);
      const targetX = (rect.width - inspW) * 0.5;
      const targetY = rect.height * 0.46;
      const desiredScale = Math.max(uiState.scale, Math.min(1.55, Math.min(rect.width, rect.height) / 560));
      uiState.targetScale = desiredScale;
      uiState.targetPanX = targetX - node.x * desiredScale;
      uiState.targetPanY = targetY - node.y * desiredScale;
    }

    function getHighlightSet(playheadMs) {
      const focusKey = uiState.selectedKey || uiState.hoveredKey;
      if (!focusKey) return null;
      const focusNode = nodesMap.get(focusKey);
      if (playheadMs != null && focusNode && focusNode.ms > playheadMs) return null;
      const set = new Set([focusKey]);
      const neighbors = adjacency.get(focusKey);
      if (neighbors) {
        neighbors.forEach((k) => {
          set.add(k);
          const n2 = adjacency.get(k);
          if (n2 && k.startsWith("md:")) {
            n2.forEach((k2) => {
              if (k2.startsWith("md:")) set.add(k2);
            });
          }
        });
      }
      return set;
    }

    function nodeMatchesMode(n) {
      if (uiState.orgFilter !== "ALL" && !n.orgs.includes(uiState.orgFilter)) return false;
      if (uiState.mode === "turning") return n.kind === "event" && n.tier === "S";
      if (uiState.mode === "lineage") return n.kind === "model";
      if (uiState.mode === "retired") return n.isSunset;
      return true;
    }

    function getShortLabel(n) {
      const isEn = hooks.getLocale() === "en";
      if (BEACON_LABELS[n.key]) {
        return isEn ? BEACON_LABELS[n.key].en : BEACON_LABELS[n.key].zh;
      }
      if (n.kind === "model") return hooks.tField(n.raw, "name");
      const full = hooks.tField(n.raw, "title");
      const cut = full.search(/[：:，,]/);
      let s = cut > 4 && cut < 20 ? full.slice(0, cut) : full;
      if (s.length > 22) s = s.slice(0, 21) + "…";
      return s;
    }

    function getPalette() {
      const isLight = hooks.getTheme() === "light";
      return isLight
        ? {
            bgInner: "#ffffff",
            bgOuter: "#f4f6fa",
            starDust: "rgba(37, 99, 235, 0.16)",
            ringStroke: "rgba(15, 23, 42, 0.08)",
            ringOuterStroke: "rgba(37, 99, 235, 0.24)",
            bezelTick: "rgba(15, 23, 42, 0.14)",
            bezelMajor: "rgba(37, 99, 235, 0.45)",
            sectorLine: "rgba(15, 23, 42, 0.055)",
            sectorText: "rgba(71, 85, 105, 0.65)",
            ringLabel: "rgba(100, 116, 139, 0.65)",
            gold: "#2563eb",
            silver: "#475569",
            beyond: "#0284c7",
            retired: "#e11d48",
            coreGlow: "rgba(37, 99, 235, 0.075)",
            edgeBase: "rgba(37, 99, 235, 0.18)",
            edgeHl: "#2563eb",
            labelColor: "#0f172a",
            labelHalo: "rgba(247, 248, 250, 0.94)",
            voidFill: "#f7f8fa",
          }
        : {
            bgInner: "#0d1018",
            bgOuter: "#07080b",
            starDust: "rgba(186, 214, 255, 0.42)",
            ringStroke: "rgba(255, 255, 255, 0.065)",
            ringOuterStroke: "rgba(96, 165, 250, 0.24)",
            bezelTick: "rgba(255, 255, 255, 0.11)",
            bezelMajor: "rgba(96, 165, 250, 0.48)",
            sectorLine: "rgba(255, 255, 255, 0.04)",
            sectorText: "rgba(156, 163, 175, 0.56)",
            ringLabel: "rgba(148, 163, 184, 0.48)",
            gold: "#60a5fa",
            silver: "#e2e8f0",
            beyond: "#38bdf8",
            retired: "#f47285",
            coreGlow: "rgba(96, 165, 250, 0.095)",
            edgeBase: "rgba(96, 165, 250, 0.18)",
            edgeHl: "#93c5fd",
            labelColor: "#f4f4f6",
            labelHalo: "rgba(8, 9, 12, 0.92)",
            voidFill: "#08090c",
          };
    }

    function nodeColor(n, pal) {
      if (n.isSunset) return pal.retired;
      if (n.tier === "S") return pal.gold;
      if (n.isBeyondOnly) return pal.beyond;
      return pal.silver;
    }

    /* ================= 十年星盘涟漪推演状态 ================= */

    function updatePlayback(dtSec) {
      const slider = document.getElementById("uniTimeSlider");
      if (uiState.playing) {
        uiState.progress += dtSec * 0.052 * uiState.speed;
        if (uiState.progress >= 1) {
          uiState.progress = 1;
          uiState.playing = false;
          syncPlayBtnText();
        }
        if (slider) slider.value = String(Math.round(uiState.progress * 1000));
      }

      const playheadMs = sliderToMs(uiState.progress);
      if (uiState.playing && playheadMs > prevPlayheadMs) {
        nodes.forEach((n) => {
          if (n.ms > prevPlayheadMs && n.ms <= playheadMs && (n.tier === "S" || n.kind === "model")) {
            activeRipples.push({ x: n.x, y: n.y, isSunset: false, age: 0, maxR: n.tier === "S" ? 30 : 16 });
          }
          if (n.sunsetMs && n.sunsetMs > prevPlayheadMs && n.sunsetMs <= playheadMs) {
            activeRipples.push({ x: n.x, y: n.y, isSunset: true, age: 0, maxR: 36 });
          }
        });
      }
      prevPlayheadMs = playheadMs;

      activeRipples = activeRipples.filter((r) => {
        r.age += dtSec * 1.4;
        return r.age < 1;
      });

      updateScrubberReadout(playheadMs);
      return playheadMs;
    }

    function updateScrubberReadout(playheadMs) {
      const DATA = hooks.getData();
      const ym = msToYm(playheadMs);
      const dateEl = document.getElementById("uniCurrentDate");
      const epochEl = document.getElementById("uniCurrentEpoch");
      const tickerEl = document.getElementById("uniLiveTicker");

      if (dateEl) dateEl.textContent = ym;
      let curEp = DATA.epochs[DATA.epochs.length - 1];
      for (const ep of DATA.epochs) {
        if (ep.start <= ym && ym <= ep.end) {
          curEp = ep;
          break;
        }
      }
      if (epochEl && curEp) {
        epochEl.textContent = `${hooks.tField(curEp, "code")} · ${hooks.tField(curEp, "name")}`;
      }
      if (tickerEl) {
        let latestS = null;
        for (const n of nodes) {
          if (n.kind === "event" && n.tier === "S" && n.ms <= playheadMs) {
            if (!latestS || n.ms >= latestS.ms) latestS = n;
          }
        }
        tickerEl.textContent = latestS ? `${latestS.raw.date} — ${hooks.tField(latestS.raw, "title")}` : "";
      }
    }

    /* ================= 主绘制循环（60fps 纯净黑金天文星盘） ================= */

    function draw(ts) {
      if (!uiState.active) {
        rafId = null;
        return;
      }

      const dtSec = uiState.lastFrameTs ? Math.min(0.05, (ts - uiState.lastFrameTs) / 1000) : 0.016;
      uiState.lastFrameTs = ts;
      uiState.animClock += dtSec;

      if (uiState.targetScale != null) {
        const k = Math.min(1, dtSec * 7.5);
        uiState.scale += (uiState.targetScale - uiState.scale) * k;
        uiState.panX += (uiState.targetPanX - uiState.panX) * k;
        uiState.panY += (uiState.targetPanY - uiState.panY) * k;
        if (Math.abs(uiState.targetScale - uiState.scale) < 0.002 && Math.abs(uiState.targetPanX - uiState.panX) < 0.4) {
          uiState.scale = uiState.targetScale;
          uiState.panX = uiState.targetPanX;
          uiState.panY = uiState.targetPanY;
          uiState.targetScale = null;
        }
      }

      const playheadMs = updatePlayback(dtSec);
      const playheadR = msToRadius(playheadMs);
      const rect = stage.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      const pal = getPalette();
      const hlSet = getHighlightSet(playheadMs);
      const isEn = hooks.getLocale() === "en";

      // 1. 深邃丝绒渐变宇宙底幕
      const bgGrad = ctx.createRadialGradient(uiState.panX, uiState.panY, 10, uiState.panX, uiState.panY, Math.max(W, H) * 0.72);
      bgGrad.addColorStop(0, pal.bgInner);
      bgGrad.addColorStop(1, pal.bgOuter);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // 2. 极轻微远景微尘星点
      ctx.fillStyle = pal.starDust;
      for (const st of bgStars) {
        const tw = 0.65 + 0.35 * Math.sin(uiState.animClock * 0.9 + st.phase);
        ctx.globalAlpha = st.baseAlpha * tw;
        ctx.beginPath();
        ctx.arc(st.xFrac * W, st.yFrac * H, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      ctx.save();
      ctx.translate(uiState.panX, uiState.panY);
      ctx.scale(uiState.scale, uiState.scale);

      // 3. 圆心香槟金星云微晕
      const coreGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 260);
      coreGrad.addColorStop(0, pal.coreGlow);
      coreGrad.addColorStop(1, "transparent");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(0, 0, 260, 0, Math.PI * 2);
      ctx.fill();

      // 4. 四象限极细放射经线 + 六重同心纪元星环
      ctx.strokeStyle = pal.sectorLine;
      ctx.lineWidth = 1 / uiState.scale;
      [-87, 0, 97, 189].forEach((deg) => {
        const rad = (deg * Math.PI) / 180;
        ctx.beginPath();
        ctx.moveTo(Math.cos(rad) * 44, Math.sin(rad) * 44);
        ctx.lineTo(Math.cos(rad) * BEZEL_R, Math.sin(rad) * BEZEL_R);
        ctx.stroke();
      });

      RING_MARKS.forEach((rm, idx) => {
        ctx.beginPath();
        ctx.arc(0, 0, rm.r, 0, Math.PI * 2);
        ctx.strokeStyle = idx === RING_MARKS.length - 1 ? pal.ringOuterStroke : pal.ringStroke;
        ctx.lineWidth = (idx === RING_MARKS.length - 1 ? 1.2 : 0.9) / uiState.scale;
        ctx.stroke();

        // 沿 270° 方向镌刻极简年份刻度
        const labelAng = (-96 * Math.PI) / 180;
        const lx = Math.cos(labelAng) * rm.r;
        const ly = Math.sin(labelAng) * rm.r;
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = pal.ringLabel;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(rm.year, lx, ly - 8);
      });

      // 5. 最外层瑞士天文仪精密旋转双层刻度表圈
      const bezelRot = uiState.animClock * 0.008;
      ctx.save();
      ctx.rotate(bezelRot);
      // 极细外环边界线
      ctx.beginPath();
      ctx.arc(0, 0, BEZEL_R + 1.5, 0, Math.PI * 2);
      ctx.strokeStyle = pal.ringStroke;
      ctx.lineWidth = 0.75 / uiState.scale;
      ctx.stroke();

      for (let i = 0; i < 180; i++) {
        const a = (i * 2 * Math.PI) / 180;
        const isMajor = i % 15 === 0;
        const isMid = !isMajor && i % 5 === 0;
        const r1 = BEZEL_R - (isMajor ? 10.5 : isMid ? 6.5 : 3.5);
        const r2 = BEZEL_R;
        ctx.strokeStyle = isMajor ? pal.bezelMajor : pal.bezelTick;
        ctx.lineWidth = (isMajor ? 1.25 : 0.8) / uiState.scale;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // 6. 四象限外圈优雅罗盘铭文
      ctx.font = '600 11px "JetBrains Mono", "Noto Sans SC", monospace';
      ctx.fillStyle = pal.sectorText;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      SECTORS.forEach((sec) => {
        const midRad = (((sec.startDeg + sec.endDeg) / 2) * Math.PI) / 180;
        const tx = Math.cos(midRad) * (BEZEL_R + 24);
        const ty = Math.sin(midRad) * (BEZEL_R + 24);
        ctx.fillText(isEn ? sec.labelEn : sec.labelZh, tx, ty);
      });

      // 7. 十年推演扩张光环（回放进行中时显示，由圆心向外荡开）
      if (uiState.progress < 0.999 && playheadR > 2) {
        ctx.beginPath();
        ctx.arc(0, 0, playheadR, 0, Math.PI * 2);
        ctx.strokeStyle = pal.gold;
        ctx.globalAlpha = 0.65;
        ctx.lineWidth = 1.6 / uiState.scale;
        ctx.stroke();

        const waveGrad = ctx.createRadialGradient(0, 0, Math.max(0, playheadR - 28), 0, 0, playheadR);
        waveGrad.addColorStop(0, "transparent");
        waveGrad.addColorStop(1, "rgba(96, 165, 250, 0.16)");
        ctx.fillStyle = waveGrad;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // 8. 鎏金代际传承弧线与因果琴弦（带细微流动星尘粒子）
      edges.forEach((edge, idx) => {
        const a = nodesMap.get(edge.from);
        const b = nodesMap.get(edge.to);
        if (!a || !b) return;
        if (a.ms > playheadMs || b.ms > playheadMs) return;

        const bothMatched = nodeMatchesMode(a) && nodeMatchesMode(b);
        const isHlEdge = hlSet && hlSet.has(edge.from) && hlSet.has(edge.to);
        if (edge.kind === "event-model" && !isHlEdge) return;
        if (!bothMatched && !isHlEdge) return;

        // 轻微向圆心弯曲的优雅弧线，如竖琴琴弦
        const mx = (a.x + b.x) * 0.46;
        const my = (a.y + b.y) * 0.46;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(mx, my, b.x, b.y);
        ctx.strokeStyle = isHlEdge ? pal.edgeHl : pal.edgeBase;
        ctx.globalAlpha = isHlEdge ? 0.92 : hlSet ? 0.05 : edge.kind === "lineage" ? (uiState.mode === "lineage" ? 0.56 : 0.28) : 0.25;
        ctx.lineWidth = (isHlEdge ? 1.85 : 0.88) / Math.sqrt(uiState.scale);
        ctx.stroke();

        // 沿金丝缓缓滑行的星尘光粒
        if (isHlEdge || (!hlSet && edge.kind === "lineage" && idx % 2 === 0)) {
          const pT = (uiState.animClock * 0.28 + (idx * 0.19) % 1) % 1;
          const inv = 1 - pT;
          const px = inv * inv * a.x + 2 * inv * pT * mx + pT * pT * b.x;
          const py = inv * inv * a.y + 2 * inv * pT * my + pT * pT * b.y;
          ctx.beginPath();
          ctx.arc(px, py, (isHlEdge ? 2.4 : 1.55) / Math.sqrt(uiState.scale), 0, Math.PI * 2);
          ctx.fillStyle = pal.gold;
          ctx.globalAlpha = isHlEdge ? 0.95 : 0.65;
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      });

      // 9. 新生与退役波纹
      activeRipples.forEach((rip) => {
        const curR = rip.isSunset ? rip.maxR * (1 - rip.age * 0.72) : rip.maxR * rip.age;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, Math.max(2, curR), 0, Math.PI * 2);
        ctx.strokeStyle = rip.isSunset ? pal.retired : pal.gold;
        ctx.globalAlpha = (1 - rip.age) * 0.8;
        ctx.lineWidth = 1.4 / uiState.scale;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });

      // 10. 绘制全部星体（严格层次：奇点恒星 > S 级鎏金星 > 次级银星 > 退役空心星碑）
      const labelCandidates = [];
      nodes.forEach((n) => {
        if (n.ms > playheadMs) return;
        const matched = nodeMatchesMode(n);
        const isSel = uiState.selectedKey === n.key;
        const isHov = uiState.hoveredKey === n.key;
        const inHl = !hlSet || hlSet.has(n.key);
        const col = nodeColor(n, pal);

        const baseVis = matched ? (inHl ? 1.0 : 0.12) : (isSel || isHov ? 1.0 : 0.045);
        const retiredNow = n.isSunset && (!n.sunsetMs || n.sunsetMs <= playheadMs);
        const r = n.radius / Math.pow(uiState.scale, 0.35);

        ctx.save();
        ctx.globalAlpha = baseVis;

        // 圆心 Transformer 奇点恒星：十字星芒 + 双光环
        if (n.r === 0) {
          const pulse = 1 + Math.sin(uiState.animClock * 1.8) * 0.1;
        const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, r * 4.2 * pulse);
        halo.addColorStop(0, "rgba(96, 165, 250, 0.55)");
        halo.addColorStop(1, "transparent");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, r * 4.2 * pulse, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = pal.gold;
          ctx.lineWidth = 1.1 / uiState.scale;
          ctx.globalAlpha = baseVis * 0.7;
          ctx.beginPath();
          ctx.moveTo(-r * 2.6, 0); ctx.lineTo(r * 2.6, 0);
          ctx.moveTo(0, -r * 2.6); ctx.lineTo(0, r * 2.6);
          ctx.stroke();
          ctx.globalAlpha = baseVis;

          ctx.fillStyle = pal.gold;
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.9, 0, Math.PI * 2);
          ctx.fill();
        } else if (retiredNow) {
          // 退役模型 / 事件：克制的暗古铜玫瑰空心菱形星碑
          const sz = r * 1.2;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y - sz);
          ctx.lineTo(n.x + sz, n.y);
          ctx.lineTo(n.x, n.y + sz);
          ctx.lineTo(n.x - sz, n.y);
          ctx.closePath();
          ctx.fillStyle = pal.voidFill;
          ctx.fill();
          ctx.strokeStyle = pal.retired;
          ctx.lineWidth = 1.7 / Math.sqrt(uiState.scale);
          ctx.stroke();
        } else if (n.tier === "S") {
          // S 级拐点恒星：柔和鎏金辉光 + 精致四角星菱
          if (baseVis > 0.4) {
            const halo = ctx.createRadialGradient(n.x, n.y, 1, n.x, n.y, r * 3.0);
            halo.addColorStop(0, "rgba(96, 165, 250, 0.34)");
            halo.addColorStop(1, "transparent");
            ctx.fillStyle = halo;
            ctx.beginPath();
            ctx.arc(n.x, n.y, r * 3.0, 0, Math.PI * 2);
            ctx.fill();
          }
          const sz = r * 1.12;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y - sz);
          ctx.lineTo(n.x + sz, n.y);
          ctx.lineTo(n.x, n.y + sz);
          ctx.lineTo(n.x - sz, n.y);
          ctx.closePath();
          ctx.fillStyle = pal.gold;
          ctx.fill();
        } else {
          // 景深分层：旗舰模型亮银/天蓝、常规模型清透小圆星、次级事件轻盈衬托
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * (n.isFlagship ? 0.96 : 0.82), 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.globalAlpha = baseVis * (n.isFlagship ? 0.92 : n.kind === "model" ? 0.72 : 0.48);
          ctx.fill();
        }

        if (isSel || isHov) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, r * 2.1, 0, Math.PI * 2);
          ctx.strokeStyle = pal.gold;
          ctx.globalAlpha = 0.92;
          ctx.lineWidth = 1.4 / Math.sqrt(uiState.scale);
          ctx.stroke();
        }

        ctx.restore();

        // 标签筛选优先级（全星盘下均衡展示核心灯塔 + 各厂商最新旗舰 + 全部 S 级；选具体厂商或放大时全面展开）
        if (baseVis > 0.45) {
          let prio = 0;
          if (isSel || isHov) prio = 100;
          else if (hlSet && hlSet.has(n.key)) prio = 85;
          else if (uiState.orgFilter !== "ALL") prio = n.kind === "model" ? 76 : n.tier === "S" ? 74 : 68;
          else if (n.isBeacon) prio = 64;
          else if (n.isFlagship) prio = 58;
          else if (n.tier === "S") prio = 54;
          else if (uiState.mode === "retired" && retiredNow) prio = 52;
          else if (uiState.mode === "lineage" && n.kind === "model") prio = uiState.scale > 0.95 ? 46 : 36;
          else if (uiState.scale > 1.25 && (n.tier === "A" || n.kind === "model")) prio = 30;
          else if (uiState.scale > 1.65) prio = 20;
          if (prio > 0) labelCandidates.push({ node: n, prio });
        }
      });

      ctx.restore();

      // 11. 屏幕空间绘制纯净无框天文星图直排文字（6 方位智能避让，尽量不留“亮星无名”）
      labelCandidates.sort((a, b) => b.prio - a.prio || b.node.ms - a.node.ms);
      const placedBoxes = [];
      ctx.textBaseline = "middle";

      const isBoxFree = (bx, by, tw, th) => {
        if (bx < 12 || bx + tw > W - 12 || by < 66 || by + th > H - 134) return false;
        for (const box of placedBoxes) {
          if (!(bx + tw + 6 < box.x || bx > box.x + box.w + 6 || by + th + 3 < box.y || by > box.y + box.h + 3)) {
            return false;
          }
        }
        return true;
      };

      for (const item of labelCandidates) {
        const n = item.node;
        const sc = worldToScreen(n.x, n.y);
        if (sc.x < 16 || sc.x > W - 16 || sc.y < 64 || sc.y > H - 130) continue;

        const txt = getShortLabel(n);
        const isBig = item.prio >= 80 || n.r === 0;
        const isSub = item.prio < 50 && !isBig;
        ctx.font = `${isBig ? 600 : 500} ${isBig ? 12 : isSub ? 10.5 : 11}px "Plus Jakarta Sans", "Noto Sans SC", sans-serif`;
        const tw = ctx.measureText(txt).width;
        const th = 15;

        const preferLeft = n.r > 0 && n.x < -12;
        const candidates = n.r === 0
          ? [{ lx: sc.x, ly: sc.y + 22, align: "center", bx: sc.x - tw / 2, by: sc.y + 22 - th / 2 }]
          : preferLeft
            ? [
                { lx: sc.x - 10, ly: sc.y, align: "right", bx: sc.x - 10 - tw, by: sc.y - th / 2 },
                { lx: sc.x - 8, ly: sc.y - 12, align: "right", bx: sc.x - 8 - tw, by: sc.y - 12 - th / 2 },
                { lx: sc.x - 8, ly: sc.y + 12, align: "right", bx: sc.x - 8 - tw, by: sc.y + 12 - th / 2 },
                { lx: sc.x + 10, ly: sc.y, align: "left", bx: sc.x + 10, by: sc.y - th / 2 },
                { lx: sc.x, ly: sc.y - 14, align: "center", bx: sc.x - tw / 2, by: sc.y - 14 - th / 2 },
                { lx: sc.x, ly: sc.y + 14, align: "center", bx: sc.x - tw / 2, by: sc.y + 14 - th / 2 },
              ]
            : [
                { lx: sc.x + 10, ly: sc.y, align: "left", bx: sc.x + 10, by: sc.y - th / 2 },
                { lx: sc.x + 8, ly: sc.y - 12, align: "left", bx: sc.x + 8, by: sc.y - 12 - th / 2 },
                { lx: sc.x + 8, ly: sc.y + 12, align: "left", bx: sc.x + 8, by: sc.y + 12 - th / 2 },
                { lx: sc.x - 10, ly: sc.y, align: "right", bx: sc.x - 10 - tw, by: sc.y - th / 2 },
                { lx: sc.x, ly: sc.y - 14, align: "center", bx: sc.x - tw / 2, by: sc.y - 14 - th / 2 },
                { lx: sc.x, ly: sc.y + 14, align: "center", bx: sc.x - tw / 2, by: sc.y + 14 - th / 2 },
              ];

        let chosen = null;
        if (item.prio >= 95) {
          chosen = candidates[0];
        } else {
          for (const c of candidates) {
            if (isBoxFree(c.bx, c.by, tw, th)) {
              chosen = c;
              break;
            }
          }
        }
        if (!chosen) continue;
        placedBoxes.push({ x: chosen.bx, y: chosen.by, w: tw, h: th });

        ctx.textAlign = chosen.align;
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = pal.labelHalo;
        ctx.lineJoin = "round";
        ctx.strokeText(txt, chosen.lx, chosen.ly);

        ctx.fillStyle = item.prio >= 80 || n.r === 0 ? pal.gold : pal.labelColor;
        ctx.fillText(txt, chosen.lx, chosen.ly);
      }

      rafId = requestAnimationFrame(draw);
    }

    /* ================= 节点拾取与极简毛玻璃情报卡 ================= */

    function pickNodeAtScreen(sx, sy) {
      const playheadMs = sliderToMs(uiState.progress);
      let best = null;
      let bestDist = 17;
      for (const n of nodes) {
        if (n.ms > playheadMs) continue;
        if (!nodeMatchesMode(n) && uiState.selectedKey !== n.key) continue;
        const sc = worldToScreen(n.x, n.y);
        const d = Math.hypot(sc.x - sx, sc.y - sy);
        if (d < bestDist) {
          bestDist = d;
          best = n;
        }
      }
      return best;
    }

    function updateHoverTooltip(node, sx, sy) {
      const tip = document.getElementById("uniHoverTip");
      if (!tip) return;
      if (!node) {
        tip.classList.add("hidden");
        return;
      }

      const orgNames = node.orgs
        .map((oid) => hooks.getOrg(oid))
        .filter(Boolean)
        .map((o) => hooks.tField(o, "name"))
        .join(" / ");

      if (node.kind === "event") {
        tip.innerHTML = `
          <div style="font-family:JetBrains Mono,monospace;font-size:11px;color:var(--accent-gold);font-weight:600;">${hooks.escapeHtml(node.raw.date)} · ${hooks.escapeHtml(hooks.ui("uni_kind_event"))}</div>
          <div style="font-weight:600;margin:3px 0;color:var(--text-primary);">${hooks.escapeHtml(hooks.tField(node.raw, "title"))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);">${hooks.escapeHtml(orgNames)}</div>
        `;
      } else {
        const m = node.raw;
        tip.innerHTML = `
          <div style="font-family:JetBrains Mono,monospace;font-size:11px;color:var(--accent-gold);font-weight:600;">${hooks.escapeHtml(m.lifecycle.released)} · ${hooks.escapeHtml(hooks.ui("uni_kind_model"))}</div>
          <div style="font-weight:600;margin:3px 0;color:var(--text-primary);">${hooks.escapeHtml(hooks.tField(m, "name"))}</div>
          <div style="font-size:11.5px;color:var(--text-secondary);">${hooks.escapeHtml(orgNames)} · ${hooks.escapeHtml(hooks.ui("st_" + m.status))}</div>
        `;
      }

      tip.classList.remove("hidden");
      const rect = stage.getBoundingClientRect();
      const tw = tip.offsetWidth || 260;
      const th = tip.offsetHeight || 72;
      let left = sx + 16;
      if (left + tw + 14 > rect.width) left = Math.max(12, sx - tw - 16);
      let top = sy - 16;
      if (top + th + 14 > rect.height) top = Math.max(12, sy - th - 14);
      tip.style.left = `${left}px`;
      tip.style.top = `${top}px`;
    }

    function renderInspector() {
      const panel = document.getElementById("uniInspector");
      const badge = document.getElementById("uniInspectorBadge");
      const body = document.getElementById("uniInspectorBody");
      if (!panel || !body) return;

      if (!uiState.selectedKey || !nodesMap.has(uiState.selectedKey)) {
        panel.classList.add("hidden");
        panel.setAttribute("aria-hidden", "true");
        return;
      }

      const n = nodesMap.get(uiState.selectedKey);
      const DATA = hooks.getData();
      panel.classList.remove("hidden");
      panel.setAttribute("aria-hidden", "false");

      if (n.kind === "event") {
        const ev = n.raw;
        badge.textContent = `${ev.date} · ${hooks.ui("uni_kind_event")}`;

        const relModelsHtml = (ev.models || [])
          .map((mid) => {
            const m = hooks.getModel(mid);
            if (!m) return "";
            return `
              <button type="button" class="uni-rel-item" data-uni-focus="md:${hooks.escapeHtml(mid)}">
                <div style="font-weight:600;font-size:13px;">${hooks.statusDot(m.status)} ${hooks.escapeHtml(hooks.tField(m, "name"))}</div>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:2px;">${hooks.escapeHtml(m.lifecycle.released)}${m.lifecycle.sunset ? ` → ${hooks.escapeHtml(m.lifecycle.sunset)}` : ""} · ${hooks.escapeHtml(hooks.ui("st_" + m.status))}</div>
              </button>
            `;
          })
          .join("");

        const orgChips = (ev.orgs || [])
          .map((oid) => {
            const o = hooks.getOrg(oid);
            if (!o) return "";
            return `<button type="button" class="chip-btn" data-open-org="${hooks.escapeHtml(oid)}">${hooks.escapeHtml(hooks.tField(o, "name"))}</button>`;
          })
          .join("");

        const commentary = hooks.tField(ev, "commentary");

        body.innerHTML = `
          <h4 style="margin:0 0 9px;font-size:17px;line-height:1.45;color:var(--text-primary);">${hooks.escapeHtml(hooks.tField(ev, "title"))}</h4>
          <p style="margin:0 0 11px;font-size:13.5px;color:var(--text-secondary);">${hooks.escapeHtml(hooks.tField(ev, "summary"))}</p>
          ${commentary ? `<div class="ev-commentary"><strong>${hooks.escapeHtml(hooks.ui("commentary_prefix"))}</strong>${hooks.escapeHtml(commentary)}</div>` : ""}

          <div class="uni-action-row">
            <button type="button" class="uni-primary-action" data-uni-goto-chronicle="${hooks.escapeHtml(ev.id)}">${hooks.escapeHtml(hooks.ui("uni_goto_timeline"))}</button>
          </div>

          <h5 style="margin:18px 0 8px;font-size:12px;color:var(--text-muted);letter-spacing:0.06em;">${hooks.escapeHtml(hooks.ui("uni_rel_orgs"))}</h5>
          <div class="entity-chips">${orgChips}</div>

          ${relModelsHtml ? `<h5 style="margin:18px 0 8px;font-size:12px;color:var(--text-muted);letter-spacing:0.06em;">${hooks.escapeHtml(hooks.ui("uni_rel_models"))}</h5>${relModelsHtml}` : ""}
        `;
      } else {
        const m = n.raw;
        const org = hooks.getOrg(m.org);
        const preds = DATA.models.filter((x) => x.successor === m.id);
        const succ = m.successor ? hooks.getModel(m.successor) : null;
        const relEvents = DATA.events.filter((e) => (e.models || []).includes(m.id));

        badge.textContent = `${m.lifecycle.released} · ${hooks.ui("uni_kind_model")}`;

        const lineageBtns = [
          ...preds.map((p) => `<button type="button" class="chip-btn" data-uni-focus="md:${hooks.escapeHtml(p.id)}">← ${hooks.escapeHtml(hooks.tField(p, "name"))}</button>`),
          ...(succ ? [`<button type="button" class="chip-btn" data-uni-focus="md:${hooks.escapeHtml(succ.id)}">${hooks.escapeHtml(hooks.tField(succ, "name"))} →</button>`] : []),
        ].join("");

        const relEvHtml = relEvents
          .map(
            (e) => `
            <button type="button" class="uni-rel-item" data-uni-focus="ev:${hooks.escapeHtml(e.id)}">
              <div style="font-family:JetBrains Mono,monospace;font-size:11px;color:var(--accent-gold);">${hooks.escapeHtml(e.date)}</div>
              <div style="font-weight:600;font-size:13px;margin-top:2px;">${hooks.escapeHtml(hooks.tField(e, "title"))}</div>
            </button>
          `
          )
          .join("");

        body.innerHTML = `
          <div style="margin-bottom:8px;">
            <span class="pill pill-cat">${hooks.statusDot(m.status)} ${hooks.escapeHtml(hooks.ui("st_" + m.status))}</span>
          </div>
          <h4 style="margin:0 0 6px;font-size:18px;color:var(--text-primary);">${hooks.escapeHtml(hooks.tField(m, "name"))}</h4>
          <div style="font-size:12.5px;color:var(--text-muted);margin-bottom:10px;">
            ${org ? `<button type="button" class="chip-btn" data-open-org="${hooks.escapeHtml(m.org)}">${hooks.escapeHtml(hooks.tField(org, "name"))}</button>` : ""}
            <span style="margin-left:6px;font-family:JetBrains Mono,monospace;">${hooks.escapeHtml(m.lifecycle.released)}${m.lifecycle.sunset ? ` → ${hooks.escapeHtml(m.lifecycle.sunset)}` : ""}</span>
          </div>
          <p style="margin:0 0 11px;font-size:13.5px;color:var(--text-secondary);">${hooks.escapeHtml(hooks.tField(m, "highlights"))}</p>
          <div class="ev-commentary"><strong>${hooks.escapeHtml(hooks.ui("commentary_prefix"))}</strong>${hooks.escapeHtml(hooks.tField(m, "commentary"))}</div>

          <div class="uni-action-row">
            <button type="button" class="uni-primary-action" data-open-model="${hooks.escapeHtml(m.id)}">${hooks.escapeHtml(hooks.ui("uni_open_model_dossier"))}</button>
          </div>

          ${lineageBtns ? `<h5 style="margin:18px 0 8px;font-size:12px;color:var(--text-muted);letter-spacing:0.06em;">${hooks.escapeHtml(hooks.ui("uni_model_lineage"))}</h5><div class="entity-chips">${lineageBtns}</div>` : ""}
          ${relEvHtml ? `<h5 style="margin:18px 0 8px;font-size:12px;color:var(--text-muted);letter-spacing:0.06em;">${hooks.escapeHtml(hooks.ui("uni_rel_events"))}</h5>${relEvHtml}` : ""}
        `;
      }
    }

    function selectNodeByKey(key, shouldFocus) {
      uiState.selectedKey = key;
      const node = nodesMap.get(key);
      if (node && shouldFocus) {
        if (node.ms > sliderToMs(uiState.progress)) {
          uiState.progress = Math.min(1, node.r / OUTER_R + 0.03);
          document.getElementById("uniTimeSlider").value = String(Math.round(uiState.progress * 1000));
        }
        focusNodeSoftly(node);
      }
      renderInspector();
      if (hooks.onSelectNode) hooks.onSelectNode(key);
    }

    function syncPlayBtnText() {
      const btn = document.getElementById("uniPlayBtn");
      if (!btn) return;
      btn.innerHTML = uiState.playing
        ? `⏸ <span>${hooks.escapeHtml(hooks.ui("uni_pause"))}</span>`
        : `▶ <span>${hooks.escapeHtml(hooks.ui("uni_play"))}</span>`;
    }

    function bindCanvasEvents() {
      canvas.addEventListener("mousedown", (e) => {
        uiState.isDragging = true;
        uiState.dragMoved = false;
        uiState.dragStartX = e.clientX;
        uiState.dragStartY = e.clientY;
        uiState.panStartX = uiState.panX;
        uiState.panStartY = uiState.panY;
        uiState.targetScale = null;
        canvas.classList.add("is-dragging");
      });

      window.addEventListener("mousemove", (e) => {
        if (uiState.isDragging) {
          const dx = e.clientX - uiState.dragStartX;
          const dy = e.clientY - uiState.dragStartY;
          if (Math.hypot(dx, dy) > 4) uiState.dragMoved = true;
          const clamped = clampPan(uiState.scale, uiState.panStartX + dx, uiState.panStartY + dy);
          uiState.panX = clamped.panX;
          uiState.panY = clamped.panY;
          return;
        }
        if (!uiState.active) return;
        const rect = canvas.getBoundingClientRect();
        const sx = e.clientX - rect.left;
        const sy = e.clientY - rect.top;
        if (sx < 0 || sy < 0 || sx > rect.width || sy > rect.height) {
          uiState.hoveredKey = null;
          updateHoverTooltip(null);
          return;
        }
        const hit = pickNodeAtScreen(sx, sy);
        uiState.hoveredKey = hit ? hit.key : null;
        canvas.classList.toggle("is-hovering", Boolean(hit));
        updateHoverTooltip(hit, sx, sy);
      });

      window.addEventListener("mouseup", (e) => {
        if (!uiState.isDragging) return;
        uiState.isDragging = false;
        canvas.classList.remove("is-dragging");
        if (!uiState.dragMoved) {
          const rect = canvas.getBoundingClientRect();
          const hit = pickNodeAtScreen(e.clientX - rect.left, e.clientY - rect.top);
          if (hit) selectNodeByKey(hit.key, true);
          else {
            uiState.selectedKey = null;
            renderInspector();
            if (hooks.onSelectNode) hooks.onSelectNode(null);
          }
        }
      });

      canvas.addEventListener(
        "wheel",
        (e) => {
          e.preventDefault();
          // 统一归一化鼠标滚轮与触控板高频细微滑动，防止连续大幅跳变
          const unit = e.deltaMode === 1 ? 28 : e.deltaMode === 2 ? 120 : 1;
          const deltaY = Math.max(-140, Math.min(140, e.deltaY * unit));
          const factor = Math.exp(-deltaY * 0.0016);
          zoomAround(factor, e.clientX, e.clientY);
        },
        { passive: false }
      );

      canvas.addEventListener("dblclick", () => {
        fitViewport(true);
      });

      document.getElementById("uniModeGroup").addEventListener("click", (e) => {
        const btn = e.target.closest("[data-umode]");
        if (!btn) return;
        uiState.mode = btn.dataset.umode;
        document.querySelectorAll("#uniModeGroup .pill-tab").forEach((b) => b.classList.toggle("active", b === btn));
      });

      document.getElementById("uniOrgSelect").addEventListener("change", (e) => {
        uiState.orgFilter = e.target.value;
      });

      document.getElementById("uniZoomIn").addEventListener("click", () => zoomAround(1.26));
      document.getElementById("uniZoomOut").addEventListener("click", () => zoomAround(0.79));
      document.getElementById("uniResetView").addEventListener("click", () => {
        uiState.selectedKey = null;
        uiState.orgFilter = "ALL";
        document.getElementById("uniOrgSelect").value = "ALL";
        if (window.ModelEpochSyncSelects) window.ModelEpochSyncSelects();
        renderInspector();
        if (hooks.onSelectNode) hooks.onSelectNode(null);
        fitViewport(true);
      });

      document.getElementById("uniInspectorClose").addEventListener("click", () => {
        uiState.selectedKey = null;
        renderInspector();
        if (hooks.onSelectNode) hooks.onSelectNode(null);
      });

      const shareBtn = document.getElementById("uniShareBtn");
      if (shareBtn) {
        shareBtn.addEventListener("click", () => {
          if (uiState.selectedKey && hooks.onShareNode) {
            hooks.onShareNode(uiState.selectedKey);
          }
        });
      }

      document.getElementById("uniInspector").addEventListener("click", (e) => {
        const focusBtn = e.target.closest("[data-uni-focus]");
        if (focusBtn) {
          selectNodeByKey(focusBtn.dataset.uniFocus, true);
          return;
        }
        const gotoBtn = e.target.closest("[data-uni-goto-chronicle]");
        if (gotoBtn) hooks.onJumpChronicle(gotoBtn.dataset.uniGotoChronicle);
      });

      document.getElementById("uniPlayBtn").addEventListener("click", () => {
        const willPlay = !uiState.playing;
        if (willPlay) {
          if (uiState.progress >= 0.995) {
            uiState.progress = 0;
            prevPlayheadMs = sliderToMs(0);
            activeRipples = [];
          }
          // 开始推演时清场：收起可能残留的未来节点情报卡并回归全盘视野，避免压暗全场星点
          if (uiState.selectedKey) {
            uiState.selectedKey = null;
            renderInspector();
            if (hooks.onSelectNode) hooks.onSelectNode(null);
          }
          fitViewport(true);
        }
        uiState.playing = willPlay;
        syncPlayBtnText();
      });

      document.getElementById("uniReplayBtn").addEventListener("click", () => {
        uiState.progress = 0;
        prevPlayheadMs = sliderToMs(0);
        activeRipples = [];
        if (uiState.selectedKey) {
          uiState.selectedKey = null;
          renderInspector();
          if (hooks.onSelectNode) hooks.onSelectNode(null);
        }
        fitViewport(true);
        uiState.playing = true;
        document.getElementById("uniTimeSlider").value = "0";
        syncPlayBtnText();
      });

      const speeds = [0.5, 1, 2];
      document.getElementById("uniSpeedBtn").addEventListener("click", (e) => {
        const nextIdx = (speeds.indexOf(uiState.speed) + 1) % speeds.length;
        uiState.speed = speeds[nextIdx];
        e.currentTarget.textContent = `${uiState.speed}×`;
      });

      document.getElementById("uniTimeSlider").addEventListener("input", (e) => {
        uiState.playing = false;
        uiState.progress = Number(e.target.value) / 1000;
        const curMs = sliderToMs(uiState.progress);
        prevPlayheadMs = curMs;
        if (uiState.selectedKey) {
          const selNode = nodesMap.get(uiState.selectedKey);
          if (selNode && selNode.ms > curMs) {
            uiState.selectedKey = null;
            renderInspector();
            if (hooks.onSelectNode) hooks.onSelectNode(null);
          }
        }
        syncPlayBtnText();
      });

      window.addEventListener("resize", () => {
        if (uiState.active) {
          resizeCanvas();
          fitViewport(false);
        }
      });
    }

    return {
      init() {
        buildGraph();
        bindCanvasEvents();
        resizeCanvas();
        fitViewport(false);
        syncPlayBtnText();
        if (!rafId) rafId = requestAnimationFrame(draw);
      },
      setActive(flag) {
        uiState.active = flag;
        if (flag) {
          resizeCanvas();
          fitViewport(false);
          uiState.lastFrameTs = 0;
          if (!rafId) rafId = requestAnimationFrame(draw);
        }
      },
      refreshLocale() {
        populateOrgSelect();
        updateTopStatsLine();
        syncPlayBtnText();
        renderInspector();
      },
      selectNode(key) {
        selectNodeByKey(key, true);
      },
    };
  }

  window.ModelEpochUniverse = { create: createUniverseController };
})();
