<div align="center">

# ModelEpoch · 模型纪元

**一部开源、结构化、动态可视化的全球大模型与生成式 AI 时代编年体史书**  
*An Open-Source Interactive Chronicle of the Foundation Model & Generative AI Era (2017 — 2026)*

[![Live Demo](https://img.shields.io/badge/Live%20Demo-在线体验全景星环-2563eb?style=for-the-badge)](https://d2spacit0.github.io/ModelEpoch/) [![English](https://img.shields.io/badge/English-Interactive%20Orrery-0f172a?style=for-the-badge)](https://d2spacit0.github.io/ModelEpoch/?lang=en) [![License: MIT](https://img.shields.io/badge/License-MIT-059669?style=for-the-badge)](./LICENSE)

</div>

![ModelEpoch 极净科技暗夜全景星环](./assets/orrery-dark.png)

不同于零散的新闻聚合或纯参数跑分榜，**ModelEpoch** 借鉴传统史书「本纪、外篇、世家、生死簿」体例，坚持**史实与点评分离、一手权威信源必附**，用单一 YAML 数据源同步驱动 **Linear 级极净科技风动态可视化网站（中英双语）** 与 **四册 GitHub 原生 Markdown 史书**，完整记录从 2017 年 Transformer 诞生至今的每一次技术跃迁、模型生老病死、前沿智能成本曲线与全球实验室博弈。

| 编年时间线 · 大年份吸顶与渐进披露画廊 | 演进洞察 · 前沿模型智能指数 vs 成本帕累托前沿 |
| :---: | :---: |
| ![大年份吸顶编年时间线](./assets/chronicle-preview.png) | ![帕累托前沿散点图](./assets/insights-pareto.png) |

---

## 📊 当前史料规模（2017.06 — 2026.12）

| 统计维度 | 数量 | 说明 |
| :--- | :--- | :--- |
| **时代断代（Epochs）** | **6 纪** | 从 2017 架构奠基纪至 2026 超级智能体与万亿资本纪 |
| **编年事件（Events）** | **174 条** | 通用大模型主线 **143** 条 · 跨模态/科学/具身外篇 **43** 条（含双线共振） |
| **模型生命周期（Models）** | **124 款** | 含 **16** 座已退役/封存模型档案与完整服役天数统计 |
| **全球机构（Orgs）** | **31 家** | 覆盖美、中、欧、英、加核心实验室、具身先锋与开源生态谱系 |
| **双语覆盖（i18n）** | **100%** | 简体中文 / English 全量条目一键实时切换 |
| **自动情报雷达** | **每日 5 次** | 北京时间 08/12/16/20/24 点自动巡检 + 0 Token 智能去重 + 全生命周期 6 类自动入库与同步 |

---

## ✨ 动态交互式可视化网站（零依赖开箱即用）

- **在线访问（GitHub Pages）**：👉 **[https://d2spacit0.github.io/ModelEpoch/](https://d2spacit0.github.io/ModelEpoch/)**（[English Edition](https://d2spacit0.github.io/ModelEpoch/?lang=en)）
- **顶部悬浮灵动岛 & 全局指令搜索（`/` 或 `Ctrl/⌘ + K`）**：无边界悬浮玻璃顶栏，支持忽略空格/符号的模糊直达检索（如搜 `gpt6.3` 直接命中 `GPT-6.3 Astra`）与深色/浅色一键切换。
- **00 全景星环（默认首页）**：100vh 全出血 60fps HTML5 Canvas 极净科技星盘，默认聚焦核心 S 级「重大拐点」保持呼吸留白，底部一体化双层控制台集成**「▶ 推演十年」**、模式切换、厂商聚焦与无级缩放。
- **01 编年时间线**：默认倒序呈现最前沿史料，采用**左侧 56px 超大吸顶年份 + S 级焦点大卡 / A·B 级单行索引**的渐进披露画廊布局，点击任意条目右侧滑出完整档案抽屉，高级筛选折叠收起零干扰。
- **02 模型生命周期**：精确时间比例甘特图 + 退役模型档案墙，直观呈现从发布、弃用到退役的服役寿命与代际继任脉络。
- **03 厂商与谱系**：交互式 SVG 全球实验室宗门裂变谱系图（覆盖 31 家机构），点击节点直览实验室全史与模型矩阵。
- **04 演进洞察（Bento Grid）**：顶部 4 格大数字 KPI 卡 + **Artificial Analysis 智能指数 vs 单任务成本（对数刻度）帕累托前沿交互散点图**（点击节点直达模型档案）+ **最新一期情报雷达头条卡** + 年度密度与开源占比分析。

### 本地预览方式
1. **直接离线打开**：克隆仓库后双击 [`docs/index.html`](./docs/index.html) 即可完整运行（已通过 `data.js` 免除本地跨域限制）。
2. **本地静态服务**：运行 `python -m http.server 8000 --directory docs` 后访问 `http://localhost:8000`。

---

## 📜 GitHub 原生阅读入口（四册 Markdown 史书）

无需离开 GitHub，直接点击阅读由同一份结构化史料自动编纂并附带 Mermaid 图表的四册史书：

1. 📘 **[《本纪 · 大模型主线编年》](./chronicle/LLM_TIMELINE.md)** —— 通用语言模型、原生多模态、慢思考推理、底层论文、算力与开源平权主线。
2. 🎨 **[《外篇 · 跨模态与前沿科学模型编年》](./chronicle/BEYOND_LLM.md)** —— 图像、视频、语音音乐、AlphaFold/AlphaGenome/AlphaEvolve 科学智能、世界模型与具身机器人专线。
3. 🪦 **[《生死簿 · 全球模型生命周期与退役墓碑》](./chronicle/MODEL_LIFECYCLE.md)** —— 模型发布、弃用、下线日期总表与退役评述。
4. 🏛️ **[《世家 · 全球厂商志与派系谱系》](./chronicle/ORGS_CHRONICLE.md)** —— 全球 31 家核心实验室渊源裂变图与各厂大事年表。

---

## 🧭 六大纪元总览

```mermaid
flowchart LR
    E0["序章 · 架构奠基纪\n2017-01 ~ 2020-04"]
    E1["第一纪 · 涌现与对齐纪\n2020-05 ~ 2022-10"]
    E2["第二纪 · 对话破圈与百模大战纪\n2022-11 ~ 2024-04"]
    E3["第三纪 · 多模态、价格战与慢思考纪\n2024-05 ~ 2024-12"]
    E4["第四纪 · 开源平权与智能体纪\n2025-01 ~ 2025-12"]
    E5["第五纪 · 超级智能体与万亿资本纪\n2026-01 ~ 2026-12"]
    E0 --> E1 --> E2 --> E3 --> E4 --> E5
```

| 纪元 | 时间跨度 | 时代特征 |
| :--- | :--- | :--- |
| **序章 · 架构奠基纪** | `2017-01` ~ `2020-04` | 注意力机制确立，规模法则初现 |
| **第一纪 · 涌现与对齐纪** | `2020-05` ~ `2022-10` | 力大砖飞出奇迹，RLHF 教会模型听懂人话 |
| **第二纪 · 对话破圈与百模大战纪** | `2022-11` ~ `2024-04` | ChatGPT 引爆奇点，开源星火成燎原之势 |
| **第三纪 · 多模态、价格战与慢思考纪** | `2024-05` ~ `2024-12` | 原生多模态合流，推理范式接棒预训练 |
| **第四纪 · 开源平权与智能体纪** | `2025-01` ~ `2025-12` | 顶级推理开源平权，终端编程智能体爆发 |
| **第五纪 · 超级智能体与万亿资本纪** | `2026-01` ~ `2026-12` | 万亿 IPO 与军备重组，AI 叩击数学与失控边界 |

---

## 🛠️ 仓库结构与自动化维护工作流

```text
ModelEpoch/
├── data/                  # 【唯一数据真源】YAML 结构化史料与快照
│   ├── epochs.yaml        # 纪元断代定义
│   ├── orgs.yaml          # 全球厂商与师承谱系
│   ├── models/            # 按厂商拆分的模型生死簿（含雷达自动入库与状态同步）
│   ├── events/            # 主线（llm/）与副线（beyond-llm/）编年事件
│   ├── benchmarks/        # Artificial Analysis 前沿智能指数 vs 成本帕累托快照
│   ├── radar/             # 每期自动归档的情报雷达简报与 latest.json 摘要
│   └── locales/           # 100% 覆盖的中英双语翻译包，支持字段级深度合并
├── chronicle/             # 【自动生成】四册 GitHub 原生 Markdown 史书
├── docs/                  # 【可视化站点】零依赖交互式前端 + 编译后的数据包
├── scripts/
│   ├── build.py           # 史料一致性校验 + 全量自动构建 + 静态资源防缓存哈希
│   └── radar.py           # 四路全维度情报雷达 + AI 史官精选 + 全生命周期 6 类自动同步
├── .github/workflows/     # 云端改 YAML 自动部署 Pages & 每日 5 次定时情报雷达
└── CONTRIBUTING.md        # 录史体例、分级标准与多语言扩展规范
```

新增或修订 `data/` 中的史料后，运行以下命令即可完成校验并同步更新全部文档与可视化数据：

```bash
python scripts/build.py
```

详细的收录门槛、「史论分离」原则与字段说明请参阅 **[《录史体例与贡献指南》（CONTRIBUTING.md）](./CONTRIBUTING.md)**。
