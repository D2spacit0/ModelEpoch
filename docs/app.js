/* ModelEpoch · 双语交互式编年史可视化引擎（支持 100% 中/英切换、跨模型穿透搜索与 27 机构谱系图） */
(function () {
  "use strict";

  const I18N = {
    "zh-CN": {
      doc_title: "ModelEpoch · 模型纪元 — 全球大模型与生成式 AI 编年体史书",
      brand_seal: "纪",
      brand_sub: "模型纪元",
      tagline: "全球大模型与生成式 AI 时代编年史",
      nav_universe: "全景星环",
      nav_chronicle: "编年时间线",
      nav_lifecycle: "模型生命周期",
      nav_orgs: "厂商与谱系",
      nav_insights: "演进洞察",
      cmd_trigger: "搜索模型或事件",
      cmd_placeholder: "搜索模型（如 GPT-6.1、MiniMax M4）、编年事件、实验室…",
      cmd_hint: "↑↓ 选择 · Enter 直达 · 支持中英文与模型代号",
      cmd_group_models: "代表模型",
      cmd_group_events: "编年事件",
      cmd_group_orgs: "全球机构",
      cmd_group_featured: "快捷推荐",
      cmd_empty: "未找到匹配条目，请尝试其他关键词",
      copy_link: "分享",
      copied_toast: "直达链接已复制",
      epoch_all: "全部时代",
      uni_kicker: "CELESTIAL CHRONICLE · 2017 — 2026",
      uni_display_title: "大模型十年星盘",
      uni_stats_line: (ev, md, ret, org) => `${ev} 条编年事件 · ${md} 款代表模型 · ${ret} 座退役星碑 · ${org} 家全球机构`,
      uni_mode_all: "全星盘",
      uni_mode_turning: "重大拐点",
      uni_mode_lineage: "代际传承",
      uni_mode_retired: "退役星碑",
      uni_all_orgs: "全部机构",
      uni_reset: "复位",
      uni_leg_s: "重大拐点",
      uni_leg_llm: "模型与事件",
      uni_leg_beyond: "跨模态与科学",
      uni_leg_retired: "退役星碑",
      uni_play: "推演十年",
      uni_pause: "暂停推演",
      uni_kind_event: "编年事件",
      uni_kind_model: "模型节点",
      uni_goto_timeline: "在编年时间线中查看 →",
      uni_open_model_dossier: "打开完整生命周期档案 →",
      uni_focus_in_universe: "在全景星图中聚焦 ↗",
      uni_rel_orgs: "关联研发机构",
      uni_rel_models: "关联模型（点击可聚焦演化链）",
      uni_model_lineage: "代际演进脉络（点击飞跃）",
      uni_rel_events: "关联历史事件（点击聚焦）",
      hero_kicker: "AI CHRONICLE ARCHIVE · 2017.06 — 2026.12",
      hero_heading: "记录大模型时代的每次跃迁、交锋与谢幕",
      hero_desc_html: "坚持<strong>史实与点评分离、一手信源必附</strong>的编纂原则，双线并叙「通用大模型」与「图像、视频、音频、科学智能及世界模型」演进史，完整存档每一代基础模型的发布、迭代与退役。",
      stat_events: "编年事件",
      stat_s_suffix: "处重大拐点",
      stat_models: "收录代表模型",
      stat_retired: "已退役 / 封存模型",
      stat_orgs: "全球实验室与组织",
      epochs_kicker: "HISTORICAL EPOCHS · 00 — 05",
      epochs_title: "时代断代",
      epochs_sub: "点击任意时代卡片可聚焦该阶段总评与事件，再次点击恢复全卷",
      reset_epoch: "显示全部时代",
      epoch_nodes: (n) => `收录 ${n} 条事件`,
      epoch_commentary_prefix: "断代总评：",
      track_all: "全部事件",
      track_llm: "通用大模型",
      track_beyond: "跨模态与科学",
      track_split: "双轨对照",
      tier_all: "全部节点",
      tier_s: "重大拐点 (S)",
      tier_sa: "核心里程碑 (S+A)",
      search_placeholder: "搜索模型（如 GPT-6.1、MiniMax M4）、机构、论文或点评…",
      opt_all_orgs: "全部全球机构",
      opt_all_cats: "全部事件类型",
      sort_asc: "↕ 按时间顺叙（2017 → 今）",
      sort_desc: "↕ 按时间倒叙（今 → 2017）",
      clear_filters: "重置全部筛选",
      result_count: (n, total) => `当前显示 ${n} / ${total} 条历史记录`,
      empty_events: "未检索到符合条件的事件记录，请放宽筛选或重置条件。",
      sb_kicker: "NAVIGATOR",
      sb_title: "时间线导览",
      sb_dock_right: "停靠右侧",
      sb_dock_left: "停靠左侧",
      sb_mode_list: "目录视图",
      sb_mode_radar: "比例时间轴",
      sb_tier_all: "显示：全部",
      sb_tier_s: "显示：仅重大拐点",
      sb_expand: "展开时间线导览",
      leg_s: "拐点",
      leg_llm: "大模型",
      leg_beyond: "跨模态",
      leg_sunset: "退役",
      jump_start: "↑ 2017 起点",
      jump_latest: "↓ 2026.12 最新",
      radar_left: "◀ 大模型",
      radar_right: "跨模态 ▶",
      tier_badge_S: "S级 · 重大拐点",
      tier_badge_A: "A级 · 核心里程碑",
      tier_badge_B: "B级 · 重要记录",
      badge_dual: "双轨合流",
      badge_llm: "通用大模型",
      badge_beyond: "跨模态与科学",
      commentary_prefix: "点评：",
      split_hdr_llm: "通用大模型与算力生态",
      split_hdr_beyond: "跨模态生成与科学智能",
      split_bridge: "双轨合流节点 · 同时影响通用大模型与跨模态赛道",
      split_empty_llm: (y) => `${y} 年暂无独立大模型主线记录`,
      split_empty_beyond: (y) => `${y} 年暂无独立跨模态与科学记录`,
      single_epoch_cnt: (n) => `${n} 条事件`,
      lc_kicker: "MODEL LIFECYCLE · LAUNCH TO SUNSET",
      lc_title: "模型生命周期时间轴",
      lc_sub: "追踪全球代表性模型从发布、弃用过渡到正式退役的完整服役跨度",
      lc_opt_all_tracks: "全部轨道",
      lc_opt_llm: "通用大模型",
      lc_opt_beyond: "跨模态与科学",
      lc_opt_all_status: "全部生命周期状态",
      lc_opt_all_open: "全部开放协议",
      st_active: "现役",
      st_deprecated: "已弃用（过渡期）",
      st_sunset: "已退役 / 历史封存",
      st_preview: "研究预览",
      lc_hint: "点击任意模型行查看详细档案、继任路线与一手公告",
      gantt_col_models: (n) => `模型与所属机构（共 ${n} 款）`,
      gantt_active: "现役",
      gantt_archived: "历史封存",
      gantt_days: (d) => `${d} 天`,
      gantt_empty: "暂无匹配模型",
      ret_kicker: "RETIRED MODELS ARCHIVE",
      ret_title: "退役模型档案",
      ret_sub: "铭记已完成历史使命、正式下线或代际封存的前代旗舰与基石模型",
      ret_launched: "发布",
      ret_retired_on: (d) => `退役于 ${d}`,
      ret_archived_label: "代际封存",
      ret_served: (d) => `服役 ${d} 天`,
      ret_legacy_badge: "早期基石",
      ret_successor: "继任模型：",
      orgs_kicker: "GLOBAL LABS & LINEAGE",
      orgs_title: "全球实验室与派系谱系",
      orgs_sub: "箭头标示核心创始团队的裂变渊源，点击任意机构节点或列表查阅全史与模型矩阵",
      reg_all: "全球",
      reg_us: "北美",
      reg_cn: "中国",
      reg_eu: "欧洲与英国",
      svg_sec_a: "欧美源头机构、算力底座与裂变 / 垂直阵营（19 家 · 箭头代表创始团队裂变）",
      svg_sec_b: "中国核心模型矩阵与全球开源生态（12 家）",
      org_founded: (d) => `创立于 ${d}`,
      org_website: "官网 ↗",
      org_lineage: "创立渊源：",
      org_independent: "原生独立创立",
      org_commentary: "机构评述：",
      org_models_hdr: (n) => `旗下收录模型（${n}）`,
      org_events_hdr: (n) => `关联编年事件（${n}）`,
      org_no_models: "侧重算力基础设施或应用平台，未单列独立模型",
      org_no_events: "暂无关联事件",
      org_card_meta: (e, m) => `${e} 条事件 · ${m} 款模型`,
      ins_kicker: "EVOLUTION & TELEMETRY INSIGHTS",
      ins_title: "演进趋势与统计洞察",
      ins_sub: "基于结构化史料库实时聚合计算的年度爆发密度、开放度结构与模型寿命分布",
      ins_yearly_title: "年度重要事件密度趋势（2017 — 2026）",
      ins_yearly_sub: "鎏金色为「通用大模型」主线，银蓝色为「跨模态与科学」专线，直观呈现 2023 年后的爆发增速",
      ins_open_title: "开源与闭源模型结构分布",
      ins_open_sub: (n) => `全库 ${n} 款代表性模型的开放许可占比`,
      ins_life_title: "已退役模型服役寿命排行",
      ins_life_sub: "统计拥有官方明确发布与下线日期的模型服役天数（点击可查看详情）",
      ins_unit_models: "款",
      ins_unit_days: "天",
      ins_radar_title: "情报雷达 · 最新一期",
      ins_radar_sub: (d, m, e, u) => `${d} 自动扫描 · 新增 ${m} 款模型 / ${e} 条事件${u ? ` · 更新 ${u} 条存量档案` : ""}`,
      ins_radar_empty: "本期暂无新增精选信号，可点击右上角查看完整四路原始扫描明细。",
      ins_radar_full: "查看全文 ↗",
      ins_radar_stats: (a, b, c, d) => `OpenRouter ${a} · Hugging Face ${b} · RSS ${c} · Hacker News ${d}`,
      filter_btn_label: "筛选",
      kpi_years: "编年跨度",
      kpi_models: "收录模型",
      kpi_events: "编年里程碑",
      kpi_orgs: "全球实验室",
      bench_title: "前沿模型智能指数 vs 成本（帕累托前沿）",
      bench_sub: (src, dt, n) => `数据源：${src}（${dt} · ${n} 款模型）· 虚线为同价位最优前沿，点击节点直达模型档案`,
      bench_all: "全部",
      bench_frontier: "仅前沿",
      bench_open: "开源权重",
      bench_closed: "闭源旗舰",
      bench_sweet: "高性价比甜点区",
      bench_pareto_tag: "帕累托前沿",
      bench_click_hint: "点击查看模型完整档案 ↗",
      cruise_play: "继续滚动",
      cruise_pause: "暂停滚动",
      cruise_resume: "继续滚动",
      cruise_exit: "回到顶部",
      card_full_dossier: "完整档案 →",
      orgs_tab_dir: "机构档案库",
      orgs_tab_lineage: "血脉谱系图",
      orgs_tab_apoc: "模型野史录",
      orgs_lineage_hint: "仅展示存在真实创始团队裂变渊源的 11 家核心派系 · 点击任意节点，右侧同屏即刻展开全史",
      orgs_pedigree_from: "源出",
      orgs_pedigree_to: "裂变出",
      orgs_apoc_hdr: (n) => `相关野史秘闻（${n}）`,
      apoc_notice: "野史录严格与正史分离：收录 AI 圈流传的神秘代号、竞技场马甲、取消搁置模型与未证实社区秘闻，均明确标注可信度。",
      apoc_all: "全部",
      apoc_codename: "神秘代号",
      apoc_stealth: "竞技场马甲",
      apoc_canceled: "取消/搁置",
      apoc_leak_rumor: "泄露与秘闻",
      apoc_cred_confirmed: "官方/实锤已证实",
      apoc_cred_reported: "权威媒体披露",
      apoc_cred_rumor: "未证实社区秘闻",
      apoc_outcome_label: "最终去向：",
      drawer_model_kicker: "MODEL ARCHIVE · 模型生命周期档案",
      drawer_org_kicker: "LAB DOSSIER · 全球机构档案",
      drawer_org_label: "研发机构：",
      drawer_announced: "预告 / 论文",
      drawer_released: "发布 / 开源",
      drawer_deprecated: "宣布弃用",
      drawer_sunset: "正式退役",
      drawer_highlights: "定位与规格：",
      drawer_commentary: "编者点评：",
      drawer_successor: "官方继任模型：",
      drawer_sources: "一手权威信源",
      drawer_rel_events: (n) => `关联历史事件（${n}）`,
      footer_left: "<strong>ModelEpoch</strong> · 单一 YAML 史料源驱动 · 史实与点评分离",
      footer_right_html: "修改 <code>data/</code> 后执行 <code>python scripts/build.py</code> 即可同步编译全站与四册 Markdown 史书",
      categories: {
        model: "模型发布",
        sunset: "模型退役",
        org: "厂商动态",
        paper: "关键论文",
        infra: "算力与基建",
        benchmark: "评测标尺",
        society: "社会与监管",
        image: "图像生成",
        video: "视频生成",
        audio: "语音与音乐",
        science: "科学智能",
        embodied: "世界模型与具身",
      },
      openness: {
        "open-source": "开源（OSI 标准协议）",
        "open-weights": "开放权重（自定义许可）",
        closed: "闭源商用",
      },
      open_bars: {
        closed: "闭源商用模型",
        "open-weights": "开放权重模型（自定义许可）",
        "open-source": "标准开源模型（Apache 2.0 / MIT）",
      },
    },
    en: {
      doc_title: "ModelEpoch — The Chronicle of Foundation Models & Generative AI",
      brand_seal: "M",
      brand_sub: "Chronicle",
      tagline: "An Open-Source Chronicle of the Foundation Model Era",
      nav_universe: "Orrery",
      nav_chronicle: "Timeline",
      nav_lifecycle: "Model Lifecycle",
      nav_orgs: "Labs & Lineage",
      nav_insights: "Data Insights",
      cmd_trigger: "Search models & events",
      cmd_placeholder: "Search models (e.g. GPT-6.1, MiniMax M4), events, labs…",
      cmd_hint: "↑↓ Navigate · Enter to jump · Bilingual search",
      cmd_group_models: "MODELS",
      cmd_group_events: "EVENTS",
      cmd_group_orgs: "LABS & ORGS",
      cmd_group_featured: "QUICK JUMP",
      cmd_empty: "No matching entries found",
      copy_link: "Share",
      copied_toast: "Direct link copied",
      epoch_all: "All Epochs",
      uni_kicker: "CELESTIAL CHRONICLE · 2017 — 2026",
      uni_display_title: "A Decade of Foundation Models",
      uni_stats_line: (ev, md, ret, org) => `${ev} Events · ${md} Models · ${ret} Retired · ${org} Global Labs`,
      uni_mode_all: "All Stars",
      uni_mode_turning: "Turning Points",
      uni_mode_lineage: "Lineage",
      uni_mode_retired: "Retired",
      uni_all_orgs: "All Labs",
      uni_reset: "Reset",
      uni_leg_s: "Turning Point",
      uni_leg_llm: "LLMs & Events",
      uni_leg_beyond: "Beyond LLMs",
      uni_leg_retired: "Retired",
      uni_play: "Replay Decade",
      uni_pause: "Pause",
      uni_kind_event: "CHRONICLE EVENT",
      uni_kind_model: "MODEL NODE",
      uni_goto_timeline: "View in Timeline →",
      uni_open_model_dossier: "Open Full Lifecycle Dossier →",
      uni_focus_in_universe: "Locate in Universe Map ↗",
      uni_rel_orgs: "Organizations",
      uni_rel_models: "Linked Models (Click to focus)",
      uni_model_lineage: "Generation Lineage (Click to jump)",
      uni_rel_events: "Linked Chronicle Events (Click to focus)",
      hero_kicker: "AI CHRONICLE ARCHIVE · JUN 2017 — DEC 2026",
      hero_heading: "Chronicle Every Breakthrough, Pivot & Retirement of the AI Era",
      hero_desc_html: "Built on <strong>verified primary sources with clearly separated editorial commentary</strong>, tracking both Foundation LLMs and Beyond-LLM frontiers (image, video, audio, AI4Science, and world models) from launch to sunset.",
      stat_events: "Chronicle Events",
      stat_s_suffix: "Key Turning Points",
      stat_models: "Tracked Models",
      stat_retired: "Retired / Archived",
      stat_orgs: "Global Labs & Orgs",
      epochs_kicker: "HISTORICAL EPOCHS · 00 — 05",
      epochs_title: "Historical Epochs",
      epochs_sub: "Click any era card to inspect its overview and filter timeline events; click again to reset",
      reset_epoch: "Show All Epochs",
      epoch_nodes: (n) => `${n} events`,
      epoch_commentary_prefix: "Era Perspective: ",
      track_all: "All Tracks",
      track_llm: "Foundation LLMs",
      track_beyond: "Beyond LLMs",
      track_split: "Split View",
      tier_all: "All Events",
      tier_s: "Turning Points (S)",
      tier_sa: "Core Milestones (S+A)",
      search_placeholder: "Search models (e.g. GPT-6.1, MiniMax M4), labs, papers, or notes…",
      opt_all_orgs: "All Organizations",
      opt_all_cats: "All Categories",
      sort_asc: "↕ Chronological (2017 → Now)",
      sort_desc: "↕ Reverse (Now → 2017)",
      clear_filters: "Reset All Filters",
      result_count: (n, total) => `Showing ${n} of ${total} chronicle entries`,
      empty_events: "No chronicle entries match your current filters. Try broadening or resetting them.",
      sb_kicker: "NAVIGATOR",
      sb_title: "Timeline Navigator",
      sb_dock_right: "Dock Right",
      sb_dock_left: "Dock Left",
      sb_mode_list: "Index List",
      sb_mode_radar: "Proportional",
      sb_tier_all: "Scope: All",
      sb_tier_s: "Scope: S-Tier Only",
      sb_expand: "Expand Navigator",
      leg_s: "Turning Pt",
      leg_llm: "LLM",
      leg_beyond: "Beyond",
      leg_sunset: "Retired",
      jump_start: "↑ 2017 Origin",
      jump_latest: "↓ Dec 2026",
      radar_left: "◀ LLMs",
      radar_right: "Beyond ▶",
      tier_badge_S: "Tier S · Turning Point",
      tier_badge_A: "Tier A · Milestone",
      tier_badge_B: "Tier B · Record",
      badge_dual: "Cross-Track",
      badge_llm: "Foundation LLM",
      badge_beyond: "Beyond LLM",
      commentary_prefix: "Commentary: ",
      split_hdr_llm: "Foundation LLMs & Compute Infrastructure",
      split_hdr_beyond: "Multimodal Generation, Science & World Models",
      split_bridge: "Cross-Track Convergence · Reshaping Both LLMs & Multimodal Frontiers",
      split_empty_llm: (y) => `No standalone LLM-track entries in ${y}`,
      split_empty_beyond: (y) => `No standalone Beyond-LLM entries in ${y}`,
      single_epoch_cnt: (n) => `${n} events`,
      lc_kicker: "MODEL LIFECYCLE · LAUNCH TO SUNSET",
      lc_title: "Model Lifecycle Timeline",
      lc_sub: "Track flagship models from public release and deprecation through official shutdown",
      lc_opt_all_tracks: "All Tracks",
      lc_opt_llm: "Foundation LLMs Only",
      lc_opt_beyond: "Beyond LLMs Only",
      lc_opt_all_status: "All Lifecycle Statuses",
      lc_opt_all_open: "All Licensing Types",
      st_active: "Active",
      st_deprecated: "Deprecated",
      st_sunset: "Retired / Archived",
      st_preview: "Research Preview",
      lc_hint: "Click any model bar to open its full dossier, successor path, and primary sources",
      gantt_col_models: (n) => `Model & Lab (${n} total)`,
      gantt_active: "ACTIVE",
      gantt_archived: "Archived",
      gantt_days: (d) => `${d}d`,
      gantt_empty: "No matching models",
      ret_kicker: "RETIRED MODELS ARCHIVE",
      ret_title: "Retired Models Archive",
      ret_sub: "Honoring retired flagships and foundational checkpoints that shaped previous chapters of AI",
      ret_launched: "Launched",
      ret_retired_on: (d) => `Retired ${d}`,
      ret_archived_label: "Archived Checkpoint",
      ret_served: (d) => `Served ${d}d`,
      ret_legacy_badge: "Foundational",
      ret_successor: "Successor: ",
      orgs_kicker: "GLOBAL LABS & LINEAGE",
      orgs_title: "Global Labs & Lineage",
      orgs_sub: "Arrows trace founding-team spin-offs across labs; click any node or card to inspect its history",
      reg_all: "Global",
      reg_us: "North America",
      reg_cn: "China",
      reg_eu: "Europe & UK",
      svg_sec_a: "Western Founding Labs, Cloud/Compute Giants & Spin-offs (19 orgs · arrows indicate spin-offs)",
      svg_sec_b: "Chinese Frontier Labs & Global Open-Source Ecosystem (12 orgs)",
      org_founded: (d) => `Founded ${d}`,
      org_website: "Website ↗",
      org_lineage: "Lineage: ",
      org_independent: "Independent Origin",
      org_commentary: "Editorial Note: ",
      org_models_hdr: (n) => `Tracked Models (${n})`,
      org_events_hdr: (n) => `Chronicle Events (${n})`,
      org_no_models: "Infrastructure or platform focus; no standalone models listed",
      org_no_events: "No linked events yet",
      org_card_meta: (e, m) => `${e} events · ${m} models`,
      ins_kicker: "EVOLUTION & TELEMETRY INSIGHTS",
      ins_title: "Evolution & Telemetry Insights",
      ins_sub: "Live quantitative aggregates computed from the structured YAML chronicle",
      ins_yearly_title: "Annual Milestone Density (2017 — 2026)",
      ins_yearly_sub: "Gold denotes Foundation LLMs; cool silver-blue denotes Beyond-LLM tracks—highlighting the post-2023 surge",
      ins_open_title: "Open-Source vs. Proprietary Model Share",
      ins_open_sub: (n) => `Licensing breakdown across all ${n} tracked models`,
      ins_life_title: "Retired Model Lifespan Ranking",
      ins_life_sub: "Exact service duration for models with official launch and shutdown dates (click to inspect)",
      ins_unit_models: "models",
      ins_unit_days: "days",
      ins_radar_title: "Intelligence Radar · Latest Sweep",
      ins_radar_sub: (d, m, e, u) => `${d} auto-scan · +${m} models / +${e} events${u ? ` · ${u} updated` : ""}`,
      ins_radar_empty: "No curated highlights for this sweep — open the full report for raw feed details.",
      ins_radar_full: "Read full report ↗",
      ins_radar_stats: (a, b, c, d) => `OpenRouter ${a} · Hugging Face ${b} · RSS ${c} · Hacker News ${d}`,
      filter_btn_label: "Filters",
      kpi_years: "Years Tracked",
      kpi_models: "Tracked Models",
      kpi_events: "Milestones",
      kpi_orgs: "Global Labs",
      bench_title: "Frontier Intelligence Index vs. Cost (Pareto Frontier)",
      bench_sub: (src, dt, n) => `Source: ${src} (${dt} · ${n} models) · Dotted line marks Pareto-optimal frontier; click a node for dossier`,
      bench_all: "All",
      bench_frontier: "Frontier",
      bench_open: "Open-Weights",
      bench_closed: "Proprietary",
      bench_sweet: "Value Sweet Spot",
      bench_pareto_tag: "Pareto Frontier",
      bench_click_hint: "Click to inspect model dossier ↗",
      cruise_play: "Auto Scroll",
      cruise_pause: "Pause",
      cruise_resume: "Resume",
      cruise_exit: "Top",
      card_full_dossier: "Full Dossier →",
      orgs_tab_dir: "Labs Directory",
      orgs_tab_lineage: "Bloodline Tree",
      orgs_tab_apoc: "AI Apocrypha",
      orgs_lineage_hint: "Showing only the 11 labs with verified founder-spinout lineage · Click any node to inspect on the right",
      orgs_pedigree_from: "Origin",
      orgs_pedigree_to: "Spinoffs",
      orgs_apoc_hdr: (n) => `Related Lore & Mysteries (${n})`,
      apoc_notice: "Strictly separated from canonical history: tracks stealth Arena codenames, canceled flagships, leaks, and unverified rumors with explicit credibility tiers.",
      apoc_all: "All",
      apoc_codename: "Codenames",
      apoc_stealth: "Stealth Arena",
      apoc_canceled: "Canceled",
      apoc_leak_rumor: "Leaks & Lore",
      apoc_cred_confirmed: "Confirmed",
      apoc_cred_reported: "Press Reported",
      apoc_cred_rumor: "Unverified Rumor",
      apoc_outcome_label: "Outcome: ",
      drawer_model_kicker: "MODEL ARCHIVE · LIFECYCLE DOSSIER",
      drawer_org_kicker: "LAB DOSSIER · ORGANIZATION PROFILE",
      drawer_org_label: "Developer: ",
      drawer_announced: "Announced",
      drawer_released: "Released",
      drawer_deprecated: "Deprecated",
      drawer_sunset: "Retired",
      drawer_highlights: "Overview: ",
      drawer_commentary: "Commentary: ",
      drawer_successor: "Official Successor: ",
      drawer_sources: "Primary Sources",
      drawer_rel_events: (n) => `Linked Chronicle Events (${n})`,
      footer_left: "<strong>ModelEpoch</strong> · Single-Source YAML Archive · Facts & Commentary Separated",
      footer_right_html: "Edit <code>data/</code> and run <code>python scripts/build.py</code> to rebuild docs & web views",
      categories: {
        model: "Model Launch",
        sunset: "Retirement",
        org: "Lab & Capital",
        paper: "Paper & Paradigm",
        infra: "Compute & Infra",
        benchmark: "Benchmark",
        society: "Policy & Impact",
        image: "Image Gen",
        video: "Video Gen",
        audio: "Audio & Music",
        science: "AI for Science",
        embodied: "World & Robotics",
      },
      openness: {
        "open-source": "Open Source (OSI)",
        "open-weights": "Open Weights",
        closed: "Proprietary",
      },
      open_bars: {
        closed: "Proprietary Commercial Models",
        "open-weights": "Open-Weight Models (Custom License)",
        "open-source": "OSI Open-Source Models (Apache 2.0 / MIT)",
      },
    },
  };

  const state = {
    locale: "zh-CN",
    view: "universe",
    selectedEpoch: null,
    trackMode: "all",
    tierFilter: "ALL",
    orgFilter: "ALL",
    catFilter: "ALL",
    searchQuery: "",
    sortOrder: "desc",
    sidebarMode: "list",
    sidebarOnlyS: false,
    sidebarDock: "left",
    sidebarCollapsed: true,
    benchFilter: "all",
    activeEventId: null,
    lcTrack: "ALL",
    lcStatus: "ALL",
    lcOpenness: "ALL",
    orgRegion: "ALL",
    orgsMode: "directory",
    orgSearch: "",
    apocFilter: "all",
    selectedOrgId: "openai",
  };

  let MIN_ARCHIVE_MS = Date.UTC(2017, 0, 1);
  let MAX_ARCHIVE_MS = Date.UTC(2026, 11, 31);

  const MONOLITH_SVG = `<svg class="monolith-svg" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M4 13.5V6.5a4 4 0 0 1 8 0v7h1.5V15h-11v-1.5H4zm2.2-7h3.6v1.2H6.2V6.5zm0 2.5h3.6v1.1H6.2V9z"/></svg>`;

  let DATA = null;
  let ORGS_MAP = {};
  let MODELS_MAP = {};
  let EPOCHS_MAP = {};
  let EVENTS_MAP = {};
  let currentFilteredEvents = [];
  let scrollRafPending = false;
  let universeCtrl = null;
  let activeDrawerHash = null;
  let cmdActiveIndex = 0;
  let cmdFlatItems = [];
  let toastTimer = null;

  function ui(key, ...args) {
    const dict = I18N[state.locale] || I18N["zh-CN"];
    const val = dict[key] !== undefined ? dict[key] : I18N["zh-CN"][key];
    return typeof val === "function" ? val(...args) : val;
  }

  function escapeHtml(str) {
    if (str == null) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // 搜索归一化：忽略空格、连字符、点号等分隔符，让 "gpt6.3" 能命中 "GPT-6.3 Astra"
  function normalizeSearch(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\s\-_.,·:：/\\|'"()\[\]]+/g, "");
  }

  function tField(entity, field) {
    if (!entity) return "";
    const locPack = DATA && DATA.locales && DATA.locales[state.locale];
    if (locPack && locPack[entity.id] && locPack[entity.id][field]) {
      return locPack[entity.id][field];
    }
    return entity[field] || "";
  }

  function getCategoryLabel(cat) {
    const dict = I18N[state.locale]?.categories || I18N["zh-CN"].categories;
    return dict[cat] || cat;
  }

  function getOpennessLabel(openKey) {
    const dict = I18N[state.locale]?.openness || I18N["zh-CN"].openness;
    return dict[openKey] || openKey;
  }

  function parseDateMs(dateStr) {
    if (!dateStr) return null;
    const norm = dateStr.length === 7 ? `${dateStr}-01` : dateStr;
    const [y, m, d] = norm.split("-").map(Number);
    return Date.UTC(y, m - 1, d || 1);
  }

  function timeToRatio(ms) {
    const clamped = Math.max(MIN_ARCHIVE_MS, Math.min(MAX_ARCHIVE_MS, ms));
    const raw = (clamped - MIN_ARCHIVE_MS) / (MAX_ARCHIVE_MS - MIN_ARCHIVE_MS);
    return state.sortOrder === "asc" ? raw : 1 - raw;
  }

  function tierLabel(tier) {
    if (tier === "S") return ui("tier_badge_S");
    if (tier === "A") return ui("tier_badge_A");
    return ui("tier_badge_B");
  }

  const CHEVRON_SVG = `<svg class="cselect-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>`;

  function closeAllCustomSelects(exceptWrap) {
    document.querySelectorAll(".cselect.open").forEach((el) => {
      if (el !== exceptWrap) {
        el.classList.remove("open");
        const trig = el.querySelector(".cselect-trigger");
        if (trig) trig.setAttribute("aria-expanded", "false");
      }
    });
  }

  function syncCustomSelect(selectEl) {
    if (!selectEl) return;
    let wrap = selectEl._cselectWrap;
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "cselect";
      if (selectEl.id === "orgFilterSelect" || selectEl.id === "categoryFilterSelect") {
        wrap.classList.add("align-left");
      }
      selectEl.classList.add("native-select-hidden");
      selectEl.parentNode.insertBefore(wrap, selectEl);
      wrap.appendChild(selectEl);

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "cselect-trigger";
      trigger.setAttribute("aria-haspopup", "listbox");
      trigger.setAttribute("aria-expanded", "false");
      trigger.innerHTML = `<span class="cselect-label"></span>${CHEVRON_SVG}`;

      const menu = document.createElement("div");
      menu.className = "cselect-menu";
      menu.setAttribute("role", "listbox");

      trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = !wrap.classList.contains("open");
        closeAllCustomSelects(wrap);
        wrap.classList.toggle("open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
      });

      menu.addEventListener("click", (e) => {
        e.stopPropagation();
        const optBtn = e.target.closest(".cselect-option");
        if (!optBtn) return;
        const val = optBtn.dataset.value;
        wrap.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
        if (selectEl.value !== val) {
          selectEl.value = val;
          selectEl.dispatchEvent(new Event("change", { bubbles: true }));
        }
        syncCustomSelect(selectEl);
      });

      wrap.appendChild(trigger);
      wrap.appendChild(menu);
      selectEl._cselectWrap = wrap;
    }

    const labelEl = wrap.querySelector(".cselect-label");
    const menuEl = wrap.querySelector(".cselect-menu");
    const options = Array.from(selectEl.options);
    const activeOpt = options.find((o) => o.value === selectEl.value) || options[0];
    if (labelEl) labelEl.textContent = activeOpt ? activeOpt.textContent : "";

    menuEl.innerHTML = options
      .map((o) => {
        const isSel = o.value === selectEl.value;
        return `
          <button type="button" class="cselect-option ${isSel ? "selected" : ""}" role="option" aria-selected="${isSel}" data-value="${escapeHtml(o.value)}">
            <span class="cselect-option-text">${escapeHtml(o.textContent)}</span>
            <span class="cselect-check">✓</span>
          </button>
        `;
      })
      .join("");
  }

  function syncAllCustomSelects() {
    document.querySelectorAll("select.locale-select, select.filter-select, select.glass-select").forEach(syncCustomSelect);
  }

  window.ModelEpochSyncSelects = syncAllCustomSelects;

  function statusDot(status) {
    if (status === "active") return "🟢";
    if (status === "deprecated") return "🟡";
    if (status === "sunset") return MONOLITH_SVG;
    return "🔵";
  }

  function formatStatusLabel(status) {
    if (status === "sunset") return `${MONOLITH_SVG} ${escapeHtml(ui("st_sunset"))}`;
    if (status === "active") return `🟢 ${escapeHtml(ui("st_active"))}`;
    if (status === "deprecated") return `🟡 ${escapeHtml(ui("st_deprecated"))}`;
    return `🔵 ${escapeHtml(ui("st_preview"))}`;
  }

  function eventSignalClass(ev) {
    if (ev.tier === "S") return "s-tier-s";
    if (ev.category === "sunset") return "s-sunset";
    if (!ev.tracks.includes("llm") && ev.tracks.includes("beyond-llm")) return "s-beyond";
    return "s-llm";
  }

  function eventColorHex(ev) {
    if (ev.tier === "S") return "#d9b872";
    if (ev.category === "sunset") return "#c7727d";
    if (!ev.tracks.includes("llm") && ev.tracks.includes("beyond-llm")) return "#90b4ce";
    return "#cfd5df";
  }

  async function loadData() {
    if (window.MODEL_EPOCH_DATA) return window.MODEL_EPOCH_DATA;
    const resp = await fetch("./data.json");
    return resp.json();
  }

  function indexMaps() {
    ORGS_MAP = {};
    MODELS_MAP = {};
    EPOCHS_MAP = {};
    EVENTS_MAP = {};
    DATA.orgs.forEach((o) => { ORGS_MAP[o.id] = o; });
    DATA.models.forEach((m) => { MODELS_MAP[m.id] = m; });
    DATA.epochs.forEach((ep) => { EPOCHS_MAP[ep.id] = ep; });
    DATA.events.forEach((ev) => { EVENTS_MAP[ev.id] = ev; });
  }

  /* ================= 静态界面双语刷新 ================= */

  function applyStaticTranslations() {
    document.documentElement.lang = state.locale;
    document.title = ui("doc_title");
    document.getElementById("brandSealChar").textContent = ui("brand_seal");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = ui(key);
      if (typeof text === "string") {
        if (key === "footer_left") el.innerHTML = text;
        else el.textContent = text;
      }
    });

    const footerRightEl = document.getElementById("footerRight");
    if (footerRightEl) footerRightEl.innerHTML = ui("footer_right_html");
    const evSearchEl = document.getElementById("eventSearchInput");
    if (evSearchEl) evSearchEl.placeholder = ui("search_placeholder");
    const cmdInputEl = document.getElementById("cmdSearchInput");
    if (cmdInputEl) cmdInputEl.placeholder = ui("cmd_placeholder");

    const sortBtn = document.getElementById("sortOrderBtn");
    sortBtn.textContent = state.sortOrder === "asc" ? ui("sort_asc") : ui("sort_desc");

    const sbTierBtn = document.getElementById("sidebarTierToggle");
    sbTierBtn.textContent = state.sidebarOnlyS ? ui("sb_tier_s") : ui("sb_tier_all");

    const dockBtn = document.getElementById("sidebarDockBtn");
    dockBtn.textContent = state.sidebarDock === "left" ? `⇄ ${ui("sb_dock_right")}` : `⇄ ${ui("sb_dock_left")}`;

    populateFilterSelects();
    renderCompactStatusStrip();
  }

  function populateFilterSelects() {
    const orgSel = document.getElementById("orgFilterSelect");
    const prevOrg = state.orgFilter;
    orgSel.innerHTML = `<option value="ALL">${escapeHtml(ui("opt_all_orgs"))}</option>`;
    DATA.orgs.forEach((o) => {
      const opt = document.createElement("option");
      opt.value = o.id;
      opt.textContent = `${tField(o, "name")} (${tField(o, "region_label")})`;
      orgSel.appendChild(opt);
    });
    orgSel.value = prevOrg;

    const catSel = document.getElementById("categoryFilterSelect");
    const prevCat = state.catFilter;
    catSel.innerHTML = `<option value="ALL">${escapeHtml(ui("opt_all_cats"))}</option>`;
    Object.keys(I18N["zh-CN"].categories).forEach((k) => {
      const opt = document.createElement("option");
      opt.value = k;
      opt.textContent = getCategoryLabel(k);
      catSel.appendChild(opt);
    });
    catSel.value = prevCat;

    const lcTrack = document.getElementById("lcTrackSelect");
    lcTrack.innerHTML = `
      <option value="ALL">${escapeHtml(ui("lc_opt_all_tracks"))}</option>
      <option value="llm">${escapeHtml(ui("lc_opt_llm"))}</option>
      <option value="beyond-llm">${escapeHtml(ui("lc_opt_beyond"))}</option>
    `;
    lcTrack.value = state.lcTrack;

    const lcStatus = document.getElementById("lcStatusSelect");
    lcStatus.innerHTML = `
      <option value="ALL">${escapeHtml(ui("lc_opt_all_status"))}</option>
      <option value="active">🟢 ${escapeHtml(ui("st_active"))}</option>
      <option value="deprecated">🟡 ${escapeHtml(ui("st_deprecated"))}</option>
      <option value="sunset">${escapeHtml(ui("st_sunset"))}</option>
      <option value="preview">🔵 ${escapeHtml(ui("st_preview"))}</option>
    `;
    lcStatus.value = state.lcStatus;

    const lcOpen = document.getElementById("lcOpennessSelect");
    lcOpen.innerHTML = `
      <option value="ALL">${escapeHtml(ui("lc_opt_all_open"))}</option>
      <option value="open-source">${escapeHtml(getOpennessLabel("open-source"))}</option>
      <option value="open-weights">${escapeHtml(getOpennessLabel("open-weights"))}</option>
      <option value="closed">${escapeHtml(getOpennessLabel("closed"))}</option>
    `;
    lcOpen.value = state.lcOpenness;
    syncAllCustomSelects();
  }

  function renderCompactStatusStrip() {
    const el = document.getElementById("compactStatusStrip");
    if (!el || !DATA) return;
    const c = DATA.meta.counts;
    const latestYm = (DATA.meta.latest_ym || "2026-12").replace("-", ".");
    el.innerHTML = `
      <span>CHRONICLE · <strong>${DATA.meta.min_year || 2017}.06 — ${escapeHtml(latestYm)}</strong></span>
      <div class="compact-status-metrics">
        <span><strong>${c.events}</strong> ${escapeHtml(ui("stat_events"))}</span>
        <span><strong>${c.models}</strong> ${escapeHtml(ui("stat_models"))}</span>
        <span><strong>${c.sunset_models}</strong> ${escapeHtml(ui("stat_retired"))}</span>
        <span><strong>${c.orgs}</strong> ${escapeHtml(ui("stat_orgs"))}</span>
      </div>
    `;
  }

  function showCopyToast(msg) {
    const el = document.getElementById("copyToast");
    if (!el) return;
    el.textContent = msg || ui("copied_toast");
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2000);
  }

  function updateUrlHash(hashStr) {
    try {
      const target = hashStr ? `#${hashStr}` : window.location.pathname + window.location.search;
      history.replaceState(null, "", target);
    } catch (_) {}
  }

  function copyDirectLink(hashStr) {
    const base = `${window.location.origin}${window.location.pathname}${window.location.search}`;
    const full = hashStr ? `${base}#${hashStr}` : base;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(full).then(() => showCopyToast()).catch(() => showCopyToast(full));
    } else {
      showCopyToast(full);
    }
  }

  /* ================= 侧边时间线导览 ================= */

  function buildRadarSvg(events) {
    const bodyEl = document.getElementById("chronoSidebarBody");
    const boxW = bodyEl ? Math.floor(bodyEl.clientWidth - 12) : 262;
    const boxH = bodyEl ? Math.floor(bodyEl.clientHeight - 12) : 520;
    const w = Math.max(244, Math.min(360, boxW));
    const h = Math.max(460, Math.min(640, boxH));
    const padTop = 22;
    const padBot = 18;
    const innerH = h - padTop - padBot;
    const centerX = Math.round(w * 0.54);

    const minY = DATA.meta?.min_year || 2017;
    const maxY = DATA.meta?.max_year || 2026;
    const years = [];
    for (let yr = minY; yr <= maxY; yr++) years.push(yr);
    let gridSvg = "";
    years.forEach((yr) => {
      const yPos = (padTop + timeToRatio(Date.UTC(yr, 0, 1)) * innerH).toFixed(1);
      gridSvg += `
        <g class="radar-year-line" data-jump-year="${yr}" style="cursor:pointer;">
          <line x1="38" y1="${yPos}" x2="${w - 8}" y2="${yPos}" stroke="var(--svg-grid-line)" stroke-dasharray="3 3" />
          <text x="5" y="${Number(yPos) + 3.5}" fill="var(--text-muted)" font-size="10" font-weight="600" font-family="JetBrains Mono, monospace">${yr}</text>
        </g>
      `;
    });

    let spineSvg = "";
    DATA.epochs.forEach((ep) => {
      const r1 = timeToRatio(parseDateMs(ep.start));
      const r2 = timeToRatio(parseDateMs(ep.end));
      const yStart = padTop + Math.min(r1, r2) * innerH;
      const segH = Math.max(4, Math.abs(r2 - r1) * innerH);
      spineSvg += `<rect x="${centerX - 1.5}" y="${yStart.toFixed(1)}" width="3" height="${segH.toFixed(1)}" rx="1.5" fill="${escapeHtml(ep.theme_color)}" opacity="0.82" />`;
    });

    const scannerX = 36;
    const scannerW = w - 42;
    const scannerSvg = `
      <rect id="radarViewportBox" x="${scannerX}" y="${padTop}" width="${scannerW}" height="52" rx="4"
        fill="var(--accent-gold-soft)" stroke="var(--accent-gold)" stroke-opacity="0.65" stroke-width="1" pointer-events="none" />
    `;

    const bucketCounter = {};
    let pointsSvg = "";
    const maxSpread = Math.max(12, Math.floor((w - centerX - 14) / 4));

    events.forEach((ev) => {
      const ms = parseDateMs(ev.sort_date);
      const y = padTop + timeToRatio(ms) * innerH;
      const ymKey = ev.date.slice(0, 7);
      bucketCounter[ymKey] = (bucketCounter[ymKey] || 0) + 1;
      const slot = bucketCounter[ymKey] - 1;

      const inLlm = ev.tracks.includes("llm");
      const inBeyond = ev.tracks.includes("beyond-llm");
      const color = eventColorHex(ev);

      let x = centerX;
      if (inLlm && inBeyond) {
        x = centerX + ((slot % 3) - 1) * 9;
      } else if (inLlm) {
        x = centerX - 18 - (slot % 4) * Math.min(15, maxSpread);
      } else {
        x = centerX + 18 + (slot % 4) * Math.min(15, maxSpread);
      }

      if (ev.tier === "S") {
        const sz = 5;
        pointsSvg += `
          <g class="radar-node-point" data-jump-event="${escapeHtml(ev.id)}" data-ev-id="${escapeHtml(ev.id)}" style="color:${color}">
            <line x1="${centerX}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-opacity="0.3" stroke-width="1" />
            <polygon points="${x},${y - sz} ${x + sz},${y} ${x},${y + sz} ${x - sz},${y}" fill="${color}" />
          </g>
        `;
      } else {
        const r = ev.tier === "A" ? 3.5 : 2.7;
        pointsSvg += `
          <g class="radar-node-point" data-jump-event="${escapeHtml(ev.id)}" data-ev-id="${escapeHtml(ev.id)}" style="color:${color}">
            <line x1="${centerX}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${color}" stroke-opacity="0.22" stroke-width="0.8" />
            <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${color}" />
          </g>
        `;
      }
    });

    const labelHeader = `
      <text x="${centerX - 14}" y="12" text-anchor="end" fill="var(--accent-blue)" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">${escapeHtml(ui("radar_left"))}</text>
      <text x="${centerX}" y="12" text-anchor="middle" fill="var(--accent-gold)" font-size="9.5">｜</text>
      <text x="${centerX + 14}" y="12" text-anchor="start" fill="var(--accent-emerald)" font-size="9.5" font-family="JetBrains Mono, monospace" font-weight="700">${escapeHtml(ui("radar_right"))}</text>
    `;

    return `
      <svg id="chronoRadarSvg" class="radar-svg" viewBox="0 0 ${w} ${h}" data-pad-top="${padTop}" data-inner-h="${innerH}" data-total-h="${h}"
        style="max-width:${w}px;margin:0 auto;" aria-label="Proportional Timeline">
        ${labelHeader}
        ${gridSvg}
        ${spineSvg}
        ${scannerSvg}
        ${pointsSvg}
      </svg>
    `;
  }

  function buildSidebarListHtml(events) {
    const byYear = new Map();
    events.forEach((ev) => {
      const y = ev.date.slice(0, 4);
      if (!byYear.has(y)) byYear.set(y, []);
      byYear.get(y).push(ev);
    });

    let maxYrCount = 1;
    for (const arr of byYear.values()) {
      if (arr.length > maxYrCount) maxYrCount = arr.length;
    }

    let html = `<div class="sb-list-scroll" id="sidebarListScroll">`;
    for (const [year, yrEvents] of byYear.entries()) {
      const heatPct = Math.round((yrEvents.length / maxYrCount) * 100);
      html += `
        <div class="sb-year-group">
          <button type="button" class="sb-year-header" data-jump-year="${escapeHtml(year)}">
            <span>${escapeHtml(year)}</span>
            <span class="sb-year-heat">
              <span>${yrEvents.length}</span>
              <span class="sb-heat-bar"><span class="sb-heat-fill" style="width:${heatPct}%"></span></span>
            </span>
          </button>
          ${yrEvents
            .map((ev) => {
              const md = ev.date.length >= 7 ? ev.date.slice(5, 10) : ev.date;
              const sigCls = eventSignalClass(ev);
              const activeCls = state.activeEventId === ev.id ? "active-node" : "";
              const evTitle = tField(ev, "title");
              return `
                <button type="button" class="sb-item-btn ${activeCls}" data-jump-event="${escapeHtml(ev.id)}" title="${escapeHtml(ev.date + " · " + evTitle)}">
                  <span class="sb-item-month">${escapeHtml(md)}</span>
                  <i class="s-dot ${sigCls}"></i>
                  <span class="sb-item-title">${escapeHtml(evTitle)}</span>
                </button>
              `;
            })
            .join("")}
        </div>
      `;
    }
    html += `</div>`;
    return html;
  }

  function renderChronoSidebar(mainEvents) {
    const bodyEl = document.getElementById("chronoSidebarBody");
    const sbEvents = state.sidebarOnlyS ? mainEvents.filter((e) => e.tier === "S") : mainEvents;

    if (!sbEvents.length) {
      bodyEl.innerHTML = `<div style="padding:20px;font-size:12.5px;color:var(--text-muted);text-align:center;">${escapeHtml(ui("gantt_empty"))}</div>`;
      return;
    }

    if (state.sidebarMode === "radar") {
      bodyEl.innerHTML = `<div class="sb-full-radar-wrap">${buildRadarSvg(sbEvents)}</div>`;
    } else {
      bodyEl.innerHTML = buildSidebarListHtml(sbEvents);
    }
    requestAnimationFrame(syncScrollSpy);
  }

  /* ================= 视图 1：编年时间线主舞台 ================= */

  function renderEpochRibbon() {
    const wrap = document.getElementById("epochRibbon");
    const detailEl = document.getElementById("activeEpochDetail");

    const allBtn = `
      <button type="button" class="epoch-pill-btn ${state.selectedEpoch === null ? "selected" : ""}" data-epoch-id="__ALL__">
        <span>${escapeHtml(ui("epoch_all"))}</span>
        <span class="epoch-pill-cnt">${DATA.events.length}</span>
      </button>
    `;

    wrap.innerHTML =
      allBtn +
      DATA.epochs
        .map((ep) => {
          const cnt = DATA.events.filter((e) => e.epoch_id === ep.id).length;
          const selected = state.selectedEpoch === ep.id ? "selected" : "";
          return `
            <button type="button" class="epoch-pill-btn ${selected}" data-epoch-id="${escapeHtml(ep.id)}">
              <span class="epoch-pill-code">${escapeHtml(tField(ep, "code"))}</span>
              <span>${escapeHtml(tField(ep, "name"))}</span>
              <span class="epoch-pill-cnt">${cnt}</span>
            </button>
          `;
        })
        .join("");

    if (state.selectedEpoch && EPOCHS_MAP[state.selectedEpoch]) {
      const ep = EPOCHS_MAP[state.selectedEpoch];
      detailEl.classList.remove("hidden");
      detailEl.innerHTML = `
        <h4>${escapeHtml(tField(ep, "code"))} · ${escapeHtml(tField(ep, "name"))} (${escapeHtml(ep.start)} — ${escapeHtml(ep.end)})</h4>
        <p>${escapeHtml(tField(ep, "summary"))}</p>
        <div class="ev-commentary"><strong>${escapeHtml(ui("epoch_commentary_prefix"))}</strong>${escapeHtml(tField(ep, "commentary"))}</div>
      `;
    } else {
      detailEl.classList.add("hidden");
    }
  }

  function getFilteredEvents() {
    const q = normalizeSearch(state.searchQuery);

    const list = DATA.events.filter((ev) => {
      if (state.selectedEpoch && ev.epoch_id !== state.selectedEpoch) return false;
      if (state.trackMode === "llm" && !ev.tracks.includes("llm")) return false;
      if (state.trackMode === "beyond-llm" && !ev.tracks.includes("beyond-llm")) return false;
      if (state.tierFilter === "S" && ev.tier !== "S") return false;
      if (state.tierFilter === "SA" && ev.tier !== "S" && ev.tier !== "A") return false;
      if (state.orgFilter !== "ALL" && !(ev.orgs || []).includes(state.orgFilter)) return false;
      if (state.catFilter !== "ALL" && ev.category !== state.catFilter) return false;

      if (q) {
        // 跨语言 + 跨关联模型穿透检索（搜中文或英文代号、模型规格均精准命中）
        const enEv = DATA.locales?.en?.[ev.id] || {};
        const orgText = (ev.orgs || [])
          .map((id) => {
            const o = ORGS_MAP[id];
            const enO = DATA.locales?.en?.[id] || {};
            return `${id} ${o?.name || ""} ${enO.name || ""}`;
          })
          .join(" ");
        const modelText = (ev.models || [])
          .map((id) => {
            const m = MODELS_MAP[id];
            const enM = DATA.locales?.en?.[id] || {};
            return `${id} ${m?.name || ""} ${m?.highlights || ""} ${enM.name || ""} ${enM.highlights || ""}`;
          })
          .join(" ");
        const hay = normalizeSearch(`${ev.id} ${ev.date} ${ev.title} ${ev.summary} ${ev.commentary || ""} ${enEv.title || ""} ${enEv.summary || ""} ${enEv.commentary || ""} ${orgText} ${modelText}`);
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      const cmp = a.sort_date.localeCompare(b.sort_date);
      return state.sortOrder === "asc" ? cmp : -cmp;
    });
    return list;
  }

  function renderEventCardHtml(ev) {
    const catName = getCategoryLabel(ev.category);
    const isSunset = ev.category === "sunset";
    const inLlm = ev.tracks.includes("llm");
    const inBeyond = ev.tracks.includes("beyond-llm");
    const isBeyondOnly = !inLlm && inBeyond;

    const primaryOrg = (ev.orgs || []).length && ORGS_MAP[ev.orgs[0]] ? tField(ORGS_MAP[ev.orgs[0]], "name") : "";
    const isTurning = ev.tier === "S";
    const dateShort = ev.date.length >= 10 ? ev.date.slice(5) : ev.date;

    // 滚动轨内所有条目严格等高紧凑（含重大拐点），彻底杜绝展开/收起引起的高度跳动
    return `
      <article id="ev-card-${escapeHtml(ev.id)}" data-event-id="${escapeHtml(ev.id)}" data-event-date="${escapeHtml(ev.sort_date)}" data-focus-event="${escapeHtml(ev.id)}" role="button" tabindex="0" class="event-card ev-rail-item tier-${escapeHtml(ev.tier)} ${isTurning ? "is-turning" : ""} ${isSunset ? "sunset-card" : ""} ${isBeyondOnly ? "beyond-only-card" : ""}">
        <span class="ev-rail-dot" aria-hidden="true"></span>
        <span class="ev-date">${escapeHtml(dateShort)}</span>
        <span class="ev-rail-title">${escapeHtml(tField(ev, "title"))}</span>
        <span class="ev-rail-org">${escapeHtml(primaryOrg || catName)}</span>
      </article>
    `;
  }

  function renderSpotlightCardContent(ev) {
    const catName = getCategoryLabel(ev.category);
    const isSunset = ev.category === "sunset";
    const inLlm = ev.tracks.includes("llm");
    const inBeyond = ev.tracks.includes("beyond-llm");
    const isBeyondOnly = !inLlm && inBeyond;
    const isTurning = ev.tier === "S";
    const commentary = tField(ev, "commentary");

    const orgChips = (ev.orgs || [])
      .map((oid) => {
        const o = ORGS_MAP[oid];
        return o ? `<button type="button" class="chip-btn" data-open-org="${escapeHtml(oid)}">${escapeHtml(tField(o, "name"))}</button>` : "";
      })
      .join("");

    const modelChips = (ev.models || [])
      .map((mid) => {
        const m = MODELS_MAP[mid];
        return m ? `<button type="button" class="chip-btn" data-open-model="${escapeHtml(mid)}">${statusDot(m.status)} ${escapeHtml(tField(m, "name"))}</button>` : "";
      })
      .join("");

    const sourcesHtml = (ev.sources || [])
      .slice(0, 3)
      .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(s.title)}</a>`)
      .join("");

    return `
      <div class="spot-card-inner spot-fade-in">
        <div class="spot-top-meta">
          <span class="spot-date">${escapeHtml(ev.date)}</span>
          <div class="spot-badges">
            ${isTurning ? `<span class="pill pill-turning">${escapeHtml(tierLabel(ev.tier))}</span>` : `<span class="pill pill-A">${escapeHtml(tierLabel(ev.tier))}</span>`}
            <span class="pill ${isSunset ? "pill-sunset" : isBeyondOnly ? "pill-beyond" : "pill-cat"}">${escapeHtml(catName)}</span>
          </div>
        </div>
        <h3 class="spot-title">${escapeHtml(tField(ev, "title"))}</h3>
        <p class="spot-summary">${escapeHtml(tField(ev, "summary"))}</p>
        ${commentary ? `<div class="ev-commentary spot-commentary"><strong>${escapeHtml(ui("commentary_prefix"))}</strong>${escapeHtml(commentary)}</div>` : ""}
        ${orgChips || modelChips ? `<div class="entity-chips spot-chips">${orgChips}${modelChips}</div>` : ""}
        <div class="spot-foot">
          <div class="ev-sources">${sourcesHtml}</div>
          <div class="spot-foot-actions">
            <button type="button" class="mini-hud-btn" data-locate-universe="ev:${escapeHtml(ev.id)}">${escapeHtml(ui("uni_focus_in_universe"))}</button>
            <button type="button" class="mini-hud-btn ev-dossier-btn" data-open-event="${escapeHtml(ev.id)}">${escapeHtml(ui("card_full_dossier"))}</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSplitTimeline(events) {
    const byYear = new Map();
    events.forEach((ev) => {
      const y = ev.date.slice(0, 4);
      if (!byYear.has(y)) byYear.set(y, []);
      byYear.get(y).push(ev);
    });

    let html = `
      <div class="split-header-legend">
        <div class="split-col-label llm">${escapeHtml(ui("split_hdr_llm"))}</div>
        <div class="split-col-label axis">｜</div>
        <div class="split-col-label beyond">${escapeHtml(ui("split_hdr_beyond"))}</div>
      </div>
    `;

    for (const [year, yearEvents] of byYear.entries()) {
      const bridgeEvs = yearEvents.filter((e) => e.tracks.includes("llm") && e.tracks.includes("beyond-llm"));
      const llmOnlyEvs = yearEvents.filter((e) => e.tracks.includes("llm") && !e.tracks.includes("beyond-llm"));
      const beyondOnlyEvs = yearEvents.filter((e) => !e.tracks.includes("llm") && e.tracks.includes("beyond-llm"));

      html += `
        <div class="split-year-block" data-year-anchor="${escapeHtml(year)}">
          <div class="split-year-bar"><span class="split-year-pill">${escapeHtml(year)}</span></div>
      `;

      bridgeEvs.forEach((ev) => {
        html += `
          <div class="split-bridge-wrap">
            <div class="bridge-banner">${escapeHtml(ui("split_bridge"))}</div>
            ${renderEventCardHtml(ev)}
          </div>
        `;
      });

      if (llmOnlyEvs.length || beyondOnlyEvs.length) {
        const leftHtml = llmOnlyEvs.length
          ? llmOnlyEvs.map(renderEventCardHtml).join("")
          : `<div class="split-empty-slot">${escapeHtml(ui("split_empty_llm", year))}</div>`;
        const rightHtml = beyondOnlyEvs.length
          ? beyondOnlyEvs.map(renderEventCardHtml).join("")
          : `<div class="split-empty-slot">${escapeHtml(ui("split_empty_beyond", year))}</div>`;

        html += `
          <div class="split-columns-grid">
            <div class="split-col-stack">${leftHtml}</div>
            <div class="split-center-spine"></div>
            <div class="split-col-stack">${rightHtml}</div>
          </div>
        `;
      }

      html += `</div>`;
    }
    return html;
  }

  function renderSingleTimeline(events) {
    // 滚动轨内仅保留极细跨年分隔线，把超大号实时年份交给左上固定黄金位标牌
    const byYear = new Map();
    events.forEach((ev) => {
      const yr = ev.date.slice(0, 4);
      if (!byYear.has(yr)) byYear.set(yr, []);
      byYear.get(yr).push(ev);
    });

    const epMap = new Map(DATA.epochs.map((ep) => [ep.id, ep]));
    let html = "";

    for (const [yr, yrEvents] of byYear.entries()) {
      const firstEp = epMap.get(yrEvents[0].epoch_id);
      const epSub = firstEp ? tField(firstEp, "name") : "";
      html += `
        <section class="year-chapter" data-year-anchor="${escapeHtml(yr)}">
          <div class="year-inline-sep">
            <span class="year-inline-num">${escapeHtml(yr)}</span>
            ${epSub ? `<span class="year-inline-ep">${escapeHtml(epSub)}</span>` : ""}
          </div>
          <div class="year-stream">
            ${yrEvents.map((ev) => renderEventCardHtml(ev)).join("")}
          </div>
        </section>
      `;
    }
    return html;
  }

  function renderChronicle() {
    pauseChronoCruise();
    renderEpochRibbon();
    const events = getFilteredEvents();
    currentFilteredEvents = events;

    const countEl = document.getElementById("chronicleResultCount");
    const clearBtn = document.getElementById("clearFiltersBtn");
    const stage = document.getElementById("timelineContainer");

    const hasCustomFilter =
      state.selectedEpoch !== null ||
      state.tierFilter !== "ALL" ||
      state.orgFilter !== "ALL" ||
      state.catFilter !== "ALL" ||
      state.searchQuery.trim() !== "";

    const filterDot = document.getElementById("activeFilterDot");
    if (filterDot) filterDot.classList.toggle("hidden", !hasCustomFilter);
    clearBtn.classList.toggle("hidden", !hasCustomFilter);
    countEl.textContent = ui("result_count", events.length, DATA.events.length);

    renderChronoSidebar(events);

    if (!events.length) {
      stage.innerHTML = `<div class="gantt-card hud-box" style="text-align:center;padding:48px 20px;color:var(--text-secondary);">${escapeHtml(ui("empty_events"))}</div>`;
      return;
    }

    stage.innerHTML = state.trackMode === "split" ? renderSplitTimeline(events) : renderSingleTimeline(events);
    initSpotlightStage();
  }

  /* ================= 编年时间线：固定头部 + 默认滚动 + 中央自动展开聚焦舞台 ================= */

  const cruiseState = {
    playing: true,
    speed: 1,
    rafId: null,
    lastTs: 0,
    accumPx: 0,
    spotlightId: null,
    lockedId: null,
    scrollRaf: false,
  };

  function getChronoStageEl() {
    return document.getElementById("timelineContainer");
  }

  function syncCruiseUi() {
    // 无多余按钮，保持界面纯粹
  }

  function setSpotlightCard(cardEl) {
    if (!cardEl) return;
    const id = cardEl.dataset.eventId;
    const cards = Array.from(document.querySelectorAll("#timelineContainer .event-card"));
    const idx = cards.indexOf(cardEl);

    if (id && id !== cruiseState.spotlightId) {
      const prevSpot = cruiseState.spotlightId ? document.getElementById(`ev-card-${cruiseState.spotlightId}`) : null;
      if (prevSpot) prevSpot.classList.remove("is-spotlight");
      cardEl.classList.add("is-spotlight");
      cruiseState.spotlightId = id;

      const ev = EVENTS_MAP[id];
      if (ev) {
        const isTurning = ev.tier === "S";
        const pane = document.getElementById("chronoSpotlightPane");
        if (pane) {
          pane.classList.toggle("is-turning", isTurning);
          pane.innerHTML = renderSpotlightCardContent(ev);
        }
        const yr = ev.date.slice(0, 4);
        const mo = ev.date.slice(5, 7);
        const yearBox = document.getElementById("chronoLiveYearBox");
        const yrEl = document.getElementById("liveYearNum");
        const moEl = document.getElementById("liveMonthTag");
        const epEl = document.getElementById("liveEpochName");
        if (yearBox) yearBox.classList.toggle("is-turning", isTurning);
        if (yrEl && yrEl.textContent !== yr) {
          yrEl.textContent = yr;
          yrEl.classList.remove("year-pop");
          void yrEl.offsetWidth;
          yrEl.classList.add("year-pop");
        }
        if (moEl) {
          moEl.textContent = state.locale === "en" ? `${yr}-${mo}` : `${Number(mo)} 月`;
        }
        if (epEl) {
          const ep = DATA.epochs.find((x) => x.id === ev.epoch_id);
          epEl.textContent = ep ? `${tField(ep, "code")} · ${tField(ep, "name")}` : "";
        }
        const progEl = document.getElementById("sidebarProgressText");
        if (progEl) progEl.textContent = ev.date.slice(0, 7);
      }
    }

    const metaEl = document.getElementById("liveProgressMeta");
    if (metaEl && cards.length) metaEl.textContent = `${idx + 1} / ${cards.length}`;
  }

  function updateCenterSpotlight() {
    cruiseState.scrollRaf = false;
    if (state.view !== "chronicle") return;
    const stage = getChronoStageEl();
    if (!stage) return;
    const cards = Array.from(stage.querySelectorAll(".event-card"));
    if (!cards.length) return;

    // 若用户点击锁定了某一条，暂停态下不再抢走焦点
    if (cruiseState.lockedId && !cruiseState.playing) {
      const locked = document.getElementById(`ev-card-${cruiseState.lockedId}`);
      if (locked) {
        setSpotlightCard(locked, true);
        return;
      }
    }

    const sRect = stage.getBoundingClientRect();
    const centerY = sRect.top + sRect.height * 0.44;
    let bestCard = cards[0];
    let bestDist = Infinity;
    for (const c of cards) {
      const r = c.getBoundingClientRect();
      const mid = (r.top + r.bottom) * 0.5;
      const dist = Math.abs(mid - centerY);
      if (dist < bestDist) {
        bestDist = dist;
        bestCard = c;
      }
    }
    setSpotlightCard(bestCard, false);
  }

  function pauseChronoCruise() {
    cruiseState.playing = false;
    cruiseState.lastTs = 0;
    cruiseState.accumPx = 0;
    if (cruiseState.rafId) {
      cancelAnimationFrame(cruiseState.rafId);
      cruiseState.rafId = null;
    }
    syncCruiseUi();
  }

  function stopChronoCruise() {
    pauseChronoCruise();
    cruiseState.lockedId = null;
  }

  function cruiseTick(ts) {
    if (!cruiseState.playing || state.view !== "chronicle") {
      pauseChronoCruise();
      return;
    }
    const stage = getChronoStageEl();
    if (!stage) {
      pauseChronoCruise();
      return;
    }
    const maxS = Math.max(0, stage.scrollHeight - stage.clientHeight);
    if (stage.scrollTop >= maxS - 2) {
      pauseChronoCruise();
      return;
    }
    const dtSec = cruiseState.lastTs ? Math.min(0.05, (ts - cruiseState.lastTs) / 1000) : 0.016;
    cruiseState.lastTs = ts;
    const pxPerSec = cruiseState.speed === 1 ? 26 : cruiseState.speed === 2 ? 56 : 112;
    cruiseState.accumPx += dtSec * pxPerSec;
    const step = Math.floor(cruiseState.accumPx);
    if (step >= 1) {
      cruiseState.accumPx -= step;
      stage.scrollTop += step;
    }
    cruiseState.rafId = requestAnimationFrame(cruiseTick);
  }

  function startChronoCruise() {
    if (state.view !== "chronicle") return;
    const stage = getChronoStageEl();
    if (stage) {
      const maxS = Math.max(0, stage.scrollHeight - stage.clientHeight);
      if (stage.scrollTop >= maxS - 8) stage.scrollTop = 0;
    }
    cruiseState.lockedId = null;
    cruiseState.playing = true;
    cruiseState.lastTs = 0;
    cruiseState.accumPx = 0;
    syncCruiseUi();
    if (!cruiseState.rafId) {
      cruiseState.rafId = requestAnimationFrame(cruiseTick);
    }
  }

  function initSpotlightStage() {
    const stage = getChronoStageEl();
    if (!stage) return;
    cruiseState.spotlightId = null;
    cruiseState.lockedId = null;
    stage.scrollTop = 0;

    // 双轨对比视图隐藏右侧展台，单轴/全部视图展示零跳动焦点展台
    const splitWrap = stage.closest(".chronicle-stage-split");
    if (splitWrap) splitWrap.classList.toggle("is-split-mode", state.trackMode === "split");

    if (!stage._spotlightBound) {
      stage._spotlightBound = true;
      stage.addEventListener("scroll", () => {
        if (!cruiseState.scrollRaf) {
          cruiseState.scrollRaf = true;
          requestAnimationFrame(updateCenterSpotlight);
        }
      }, { passive: true });
      // 手动滚轮或触摸滚动时暂停自动滚动，但仍实时随中央位置自动展开卡片
      stage.addEventListener("wheel", () => {
        cruiseState.lockedId = null;
        if (cruiseState.playing) pauseChronoCruise();
      }, { passive: true });
      stage.addEventListener("touchstart", () => {
        cruiseState.lockedId = null;
        if (cruiseState.playing) pauseChronoCruise();
      }, { passive: true });
    }

    const pane = document.getElementById("chronoSpotlightPane");
    if (pane && !pane._hoverBound) {
      pane._hoverBound = true;
      // 鼠标移入右侧展台细读时自动暂停，移出且未点击锁定时自动恢复滚动
      pane.addEventListener("mouseenter", () => {
        if (cruiseState.playing) pauseChronoCruise();
      });
      pane.addEventListener("mouseleave", () => {
        if (!cruiseState.lockedId && state.view === "chronicle") startChronoCruise();
      });
    }

    const firstCard = stage.querySelector(".event-card");
    if (firstCard) setSpotlightCard(firstCard);

    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (state.view === "chronicle" && !reduceMotion) {
      startChronoCruise();
    } else {
      syncCruiseUi();
    }
  }

  function toggleChronoCruise() {
    if (cruiseState.playing) pauseChronoCruise();
    else startChronoCruise();
  }

  /* ================= 双向滚动探测与点击跃迁 ================= */

  function syncScrollSpy() {
    scrollRafPending = false;
    if (state.view !== "chronicle") return;

    const cards = Array.from(document.querySelectorAll("#timelineContainer .event-card"));
    if (!cards.length) return;

    const vh = window.innerHeight;
    const probeLine = 175;

    let bestCard = cards[0];
    let bestDist = Infinity;
    const visibleDatesMs = [];

    for (const card of cards) {
      const rect = card.getBoundingClientRect();
      const dist = Math.abs(rect.top - probeLine);
      if (dist < bestDist) {
        bestDist = dist;
        bestCard = card;
      }
      if (rect.bottom > 80 && rect.top < vh - 20) {
        const dMs = parseDateMs(card.dataset.eventDate);
        if (dMs) visibleDatesMs.push(dMs);
      }
    }

    const activeId = bestCard.dataset.eventId;
    const activeEv = EVENTS_MAP[activeId];
    if (activeEv) {
      const progEl = document.getElementById("sidebarProgressText");
      if (progEl) progEl.textContent = activeEv.date.slice(0, 7);
      const dockDate = document.getElementById("cruiseDockDate");
      if (dockDate) dockDate.textContent = activeEv.date.slice(0, 7);
      const activeYrNow = activeEv.date.slice(0, 4);
      document.querySelectorAll("#timelineContainer .year-chapter").forEach((sec) => {
        sec.classList.toggle("is-active-year", sec.dataset.yearAnchor === activeYrNow);
      });
    }
    const fillEl = document.getElementById("cruiseProgressFill");
    if (fillEl) {
      const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const pct = Math.max(0, Math.min(100, (window.scrollY / maxS) * 100));
      fillEl.style.width = `${pct.toFixed(1)}%`;
    }

    if (activeId && activeId !== state.activeEventId) {
      state.activeEventId = activeId;
      const activeYr = activeEv ? activeEv.date.slice(0, 4) : "";

      document.querySelectorAll("#chronoSidebarBody .sb-item-btn").forEach((btn) => {
        const isMatch = btn.dataset.jumpEvent === activeId;
        btn.classList.toggle("active-node", isMatch);
        if (isMatch) {
          const listBox = document.getElementById("sidebarListScroll");
          if (listBox) {
            const bTop = btn.offsetTop;
            const viewTop = listBox.scrollTop;
            const viewBot = viewTop + listBox.clientHeight;
            if (bTop < viewTop + 32 || bTop > viewBot - 44) {
              listBox.scrollTo({ top: Math.max(0, bTop - listBox.clientHeight * 0.38), behavior: "smooth" });
            }
          }
        }
      });

      document.querySelectorAll("#chronoSidebarBody .sb-year-header").forEach((hdr) => {
        hdr.classList.toggle("active-year", hdr.dataset.jumpYear === activeYr);
      });
    }

    const vpBox = document.getElementById("radarViewportBox");
    const radarSvg = document.getElementById("chronoRadarSvg");
    if (vpBox && radarSvg && visibleDatesMs.length) {
      const padTop = Number(radarSvg.dataset.padTop || 22);
      const innerH = Number(radarSvg.dataset.innerH || 460);
      const totalH = Number(radarSvg.dataset.totalH || 500);
      const rMin = Math.min(...visibleDatesMs.map(timeToRatio));
      const rMax = Math.max(...visibleDatesMs.map(timeToRatio));
      const y = Math.max(8, padTop + rMin * innerH - 8);
      const h = Math.max(24, (rMax - rMin) * innerH + 16);
      vpBox.setAttribute("y", y.toFixed(1));
      vpBox.setAttribute("height", Math.min(totalH - 8 - y, h).toFixed(1));
    }
  }

  function jumpToEventCard(eventId) {
    const card = document.getElementById(`ev-card-${eventId}`);
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", block: "center" });
    card.classList.remove("flash-highlight");
    void card.offsetWidth;
    card.classList.add("flash-highlight");
  }

  function jumpToYearAnchor(year) {
    const anchor = document.querySelector(`#timelineContainer [data-year-anchor="${year}"]`);
    if (anchor) {
      anchor.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const firstEv = currentFilteredEvents.find((e) => e.date.startsWith(year));
    if (firstEv) jumpToEventCard(firstEv.id);
  }

  /* ================= 视图 2：模型生命周期与退役档案 ================= */

  function renderLifecycle() {
    const ganttWrap = document.getElementById("ganttChartContainer");
    const cemeteryWrap = document.getElementById("cemeteryGrid");

    const filteredModels = DATA.models.filter((m) => {
      if (state.lcTrack !== "ALL" && m.track !== state.lcTrack) return false;
      if (state.lcStatus !== "ALL" && m.status !== state.lcStatus) return false;
      if (state.lcOpenness !== "ALL" && m.openness !== state.lcOpenness) return false;
      return true;
    });

    const minMs = Date.UTC(2018, 0, 1);
    const maxY = DATA.meta?.max_year || 2026;
    const maxMs = Date.UTC(maxY, 11, 31);
    const spanMs = maxMs - minMs;

    const years = [];
    for (let y = 2018; y <= maxY; y++) years.push(y);
    const ticksHtml = years
      .map((y, idx) => {
        const pct = ((Date.UTC(y, 0, 1) - minMs) / spanMs) * 100;
        const firstCls = idx === 0 ? "tick-first" : "";
        return `<span class="ruler-tick ${firstCls}" style="left:${pct.toFixed(2)}%">${y}</span>`;
      })
      .join("");

    const todayStr = DATA.meta?.build_date || DATA.meta?.latest_date || "2026-12-10";
    const rowsHtml = filteredModels
      .map((m) => {
        const relStr = m.lifecycle.released;
        const isArchivedWithoutSunset = m.status === "sunset" && !m.lifecycle.sunset;
        const startMs = Math.max(minMs, parseDateMs(relStr));

        let endMs;
        let barNote;
        if (m.lifecycle.sunset) {
          endMs = Math.min(maxMs, Math.max(startMs + 86400000 * 25, parseDateMs(m.lifecycle.sunset)));
          barNote = `${relStr} → ${m.lifecycle.sunset}${m.lifespan_days != null ? ` (${ui("gantt_days", m.lifespan_days)})` : ""}`;
        } else if (isArchivedWithoutSunset) {
          endMs = Math.min(maxMs, startMs + 86400000 * 300);
          barNote = `${relStr} · ${ui("gantt_archived")}`;
        } else {
          endMs = Math.min(maxMs, Math.max(startMs + 86400000 * 25, parseDateMs(todayStr)));
          barNote = `${relStr} → ${ui("gantt_active")}`;
        }

        let leftPct = ((startMs - minMs) / spanMs) * 100;
        let widthPct = Math.max(1.2, ((endMs - startMs) / spanMs) * 100);
        if (leftPct + widthPct > 99.6) {
          if (widthPct > 2) widthPct = Math.max(1.2, 99.6 - leftPct);
          else leftPct = Math.max(0, 99.6 - widthPct);
        }

        const rightEdge = leftPct + widthPct;
        let labelPosCls = "label-right";
        if (rightEdge > 72) {
          labelPosCls = leftPct >= 26 ? "label-left" : "label-inside";
        }

        const orgObj = ORGS_MAP[m.org];
        const orgName = orgObj ? tField(orgObj, "name") : m.org;

        return `
          <div class="gantt-row" data-open-model="${escapeHtml(m.id)}">
            <div class="gantt-model-info">
              <div class="gantt-model-name">${statusDot(m.status)} ${escapeHtml(tField(m, "name"))}</div>
              <div class="gantt-model-org">${escapeHtml(orgName)}</div>
            </div>
            <div class="gantt-bar-track">
              <div class="gantt-bar status-${escapeHtml(m.status)}" style="left:${leftPct.toFixed(2)}%;width:${widthPct.toFixed(2)}%">
                <span class="gantt-bar-label ${labelPosCls}">${escapeHtml(barNote)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    ganttWrap.innerHTML = `
      <div class="gantt-table">
        <div class="gantt-year-ruler">
          <div>${escapeHtml(ui("gantt_col_models", filteredModels.length))}</div>
          <div class="ruler-ticks">${ticksHtml}</div>
        </div>
        ${rowsHtml || `<div style="padding:24px;color:var(--text-secondary);">${escapeHtml(ui("gantt_empty"))}</div>`}
      </div>
    `;

    const sunsetModels = DATA.models
      .filter((m) => m.status === "sunset")
      .sort((a, b) => {
        const da = a.lifecycle.sunset || a.lifecycle.released;
        const db = b.lifecycle.sunset || b.lifecycle.released;
        return db.localeCompare(da);
      });

    cemeteryWrap.innerHTML = sunsetModels
      .map((m) => {
        const orgObj = ORGS_MAP[m.org];
        const orgName = orgObj ? tField(orgObj, "name") : m.org;
        const sunText = m.lifecycle.sunset ? ui("ret_retired_on", m.lifecycle.sunset) : ui("ret_archived_label");
        const badgeText = m.lifespan_days != null ? ui("ret_served", m.lifespan_days) : ui("ret_legacy_badge");
        const succ = m.successor && MODELS_MAP[m.successor] ? tField(MODELS_MAP[m.successor], "name") : null;

        return `
          <article class="tombstone-card" data-open-model="${escapeHtml(m.id)}">
            <div class="tomb-header">
              <div>
                <h4 class="tomb-title">${MONOLITH_SVG} ${escapeHtml(tField(m, "name"))}</h4>
                <div class="gantt-model-org">${escapeHtml(orgName)}</div>
              </div>
              <span class="tomb-days">${escapeHtml(badgeText)}</span>
            </div>
            <div class="tomb-dates">${escapeHtml(ui("ret_launched"))} ${escapeHtml(m.lifecycle.released)} — ${escapeHtml(sunText)}</div>
            <p class="ev-summary" style="font-size:13.5px;margin-bottom:6px;">${escapeHtml(tField(m, "highlights"))}</p>
            ${succ ? `<div style="font-size:12.5px;color:var(--accent-blue);">${escapeHtml(ui("ret_successor"))}${escapeHtml(succ)}</div>` : ""}
            <div class="tomb-epitaph">“${escapeHtml(tField(m, "commentary"))}”</div>
          </article>
        `;
      })
      .join("");
  }

  /* ================= 视图 3：厂商与谱系（同屏双栏工作台 + 纯净 11 家血脉图 + 模型野史录） ================= */

  function renderLineageSvg() {
    const wrap = document.getElementById("lineageGraphWrap");
    if (!wrap) return;

    // 仅绘制真正存在师承裂变关系的 11 家核心派系（左→右：源头宗门 → 二代核心裂变 → 三代新锐）
    const layout = {
      // 第 1 列：源头宗门（4 家）
      "google-deepmind": { x: 112, y: 84,  col: "var(--accent-blue)" },
      "openai":          { x: 112, y: 238, col: "var(--accent-gold)" },
      "meta":            { x: 112, y: 392, col: "var(--accent-emerald)" },
      "stability-ai":    { x: 112, y: 500, col: "var(--accent-milestone)" },

      // 第 2 列：核心裂变新锐（7 家，按父源有序错落排开，零杂乱交叉）
      "cohere":            { x: 430, y: 56,  col: "var(--accent-blue)" },
      "xai":               { x: 430, y: 132, col: "var(--accent-gold)" },
      "anthropic":         { x: 430, y: 208, col: "var(--accent-gold)" },
      "ssi":               { x: 430, y: 284, col: "var(--accent-gold)" },
      "thinking-machines": { x: 430, y: 360, col: "var(--accent-gold)" },
      "mistral":           { x: 430, y: 434, col: "var(--accent-emerald)" },
      "black-forest-labs": { x: 430, y: 506, col: "var(--accent-milestone)" },
    };

    const boxW = 186;
    const boxH = 48;

    let edgesSvg = "";
    Object.keys(layout).forEach((cid) => {
      const child = ORGS_MAP[cid];
      if (!child) return;
      const cPos = layout[cid];
      (child.parents || []).forEach((pid) => {
        const pPos = layout[pid];
        if (!pPos) return;
        const x1 = pPos.x + boxW / 2;
        const y1 = pPos.y;
        const x2 = cPos.x - boxW / 2 - 5;
        const y2 = cPos.y;
        const midX = (x1 + x2) / 2;
        const isHl = state.selectedOrgId === cid || state.selectedOrgId === pid;
        const stroke = isHl ? "var(--accent-gold)" : "var(--svg-edge-muted)";
        const marker = isHl ? "url(#arrowActive)" : "url(#arrowMuted)";
        const width = isHl ? 2.2 : 1.2;
        const opacity = isHl ? 0.96 : 0.55;
        edgesSvg += `<path d="M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${width}" opacity="${opacity}" marker-end="${marker}" />`;
      });
    });

    let nodesSvg = "";
    Object.entries(layout).forEach(([oid, pos]) => {
      const org = ORGS_MAP[oid];
      if (!org) return;
      const isSel = state.selectedOrgId === oid;
      const isRelated =
        isSel ||
        (org.parents || []).includes(state.selectedOrgId) ||
        ((ORGS_MAP[state.selectedOrgId]?.parents) || []).includes(oid);
      const rx = pos.x - boxW / 2;
      const ry = pos.y - boxH / 2;
      const shortName = tField(org, "name").split("（")[0].split(" (")[0];
      const mCnt = DATA.models.filter((m) => m.org === oid).length;
      nodesSvg += `
        <g class="svg-org-node ${isSel ? "is-selected" : ""}" data-select-org="${escapeHtml(oid)}" style="cursor:pointer;opacity:${isRelated ? 1 : 0.72};">
          <rect x="${rx}" y="${ry}" width="${boxW}" height="${boxH}" rx="11"
            fill="${isSel ? "var(--accent-gold-soft)" : "var(--bg-elevated)"}"
            stroke="${isSel ? "var(--accent-gold)" : pos.col}"
            stroke-width="${isSel ? 2 : 1}" />
          <text x="${rx + 14}" y="${pos.y - 3}" text-anchor="start" fill="var(--text-primary)" font-size="12.5" font-weight="600">${escapeHtml(shortName)}</text>
          <text x="${rx + 14}" y="${pos.y + 13}" text-anchor="start" fill="var(--text-muted)" font-size="10" font-family="JetBrains Mono, monospace">${escapeHtml(org.founded)} · ${mCnt} models</text>
        </g>
      `;
    });

    const col1Lbl = state.locale === "en" ? "GEN 1 · FOUNDING LABS" : "第一代 · 源头宗门";
    const col2Lbl = state.locale === "en" ? "GEN 2 · FOUNDER SPINOFFS" : "第二代 · 核心团队裂变新锐";

    wrap.innerHTML = `
      <svg class="lineage-svg lineage-tree-svg" viewBox="0 0 560 554" role="img" aria-label="AI Labs Bloodline Tree">
        <defs>
          <marker id="arrowActive" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-gold)" />
          </marker>
          <marker id="arrowMuted" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--svg-edge-muted)" />
          </marker>
        </defs>
        <text x="20" y="20" fill="var(--text-muted)" font-size="10.5" font-family="JetBrains Mono, monospace" letter-spacing="0.08em">${escapeHtml(col1Lbl)}</text>
        <text x="338" y="20" fill="var(--text-muted)" font-size="10.5" font-family="JetBrains Mono, monospace" letter-spacing="0.08em">${escapeHtml(col2Lbl)}</text>
        ${edgesSvg}
        ${nodesSvg}
      </svg>
    `;
  }

  function renderOrgDetailHtml(org) {
    const oModels = DATA.models.filter((m) => m.org === org.id);
    const oEvents = [...DATA.events.filter((e) => (e.orgs || []).includes(org.id))].reverse();
    const oApoc = (DATA.apocrypha || []).filter((a) => a.org === org.id);
    const parents = (org.parents || []).map((pid) => ORGS_MAP[pid]).filter(Boolean);
    const children = DATA.orgs.filter((o) => (o.parents || []).includes(org.id));

    const pedigreeHtml =
      parents.length || children.length
        ? `
          <div class="org-pedigree-bar">
            ${parents.length ? `<div class="pedigree-group"><span class="pedigree-lbl">${escapeHtml(ui("orgs_pedigree_from"))}</span>${parents.map((p) => `<button type="button" class="chip-btn" data-select-org="${escapeHtml(p.id)}">← ${escapeHtml(tField(p, "name").split("（")[0])}</button>`).join("")}</div>` : ""}
            ${children.length ? `<div class="pedigree-group"><span class="pedigree-lbl">${escapeHtml(ui("orgs_pedigree_to"))}</span>${children.map((c) => `<button type="button" class="chip-btn" data-select-org="${escapeHtml(c.id)}">${escapeHtml(tField(c, "name").split("（")[0])} →</button>`).join("")}</div>` : ""}
          </div>
        `
        : "";

    const modelsHtml = oModels.length
      ? oModels
          .map(
            (m) => `
            <button type="button" class="chip-btn" data-open-model="${escapeHtml(m.id)}">
              ${statusDot(m.status)} ${escapeHtml(tField(m, "name"))} <span style="opacity:.6;font-family:JetBrains Mono,monospace;">${escapeHtml(m.lifecycle.released.slice(0, 7))}</span>
            </button>`
          )
          .join("")
      : `<span style="color:var(--text-muted);font-size:13px;">${escapeHtml(ui("org_no_models"))}</span>`;

    const apocHtml = oApoc.length
      ? `
        <h4 class="org-sub-hdr">${escapeHtml(ui("orgs_apoc_hdr", oApoc.length))}</h4>
        <div class="org-apoc-mini-list">
          ${oApoc
            .map((a) => {
              const title = state.locale === "en" && a.title_en ? a.title_en : a.title;
              const outcome = state.locale === "en" && a.outcome_en ? a.outcome_en : a.outcome;
              return `
                <div class="org-apoc-mini" data-jump-apoc="${escapeHtml(a.id)}">
                  <div class="org-apoc-mini-top">
                    <span class="apoc-code">${escapeHtml(a.codename)}</span>
                    <span class="pill pill-cred-${escapeHtml(a.credibility)}">${escapeHtml(ui("apoc_cred_" + a.credibility))}</span>
                  </div>
                  <div class="org-apoc-mini-title">${escapeHtml(title)}</div>
                  <div class="org-apoc-mini-out">${escapeHtml(outcome)}</div>
                </div>
              `;
            })
            .join("")}
        </div>
      `
      : "";

    const eventsHtml = oEvents
      .map(
        (e) => `
        <div class="org-ev-row" data-open-event="${escapeHtml(e.id)}" role="button" tabindex="0">
          <span class="org-ev-date">${escapeHtml(e.date)}</span>
          <span class="org-ev-title">${escapeHtml(tField(e, "title"))}</span>
          <span class="pill pill-${escapeHtml(e.tier)}">${escapeHtml(e.tier)}</span>
        </div>
      `
      )
      .join("");

    return `
      <div class="org-detail-head">
        <div>
          <span class="pill pill-A">${escapeHtml(tField(org, "region_label"))} · ${escapeHtml(ui("org_founded", org.founded))}</span>
          <h3 class="org-detail-name">${escapeHtml(tField(org, "name"))}</h3>
        </div>
        <a href="${escapeHtml(org.website)}" target="_blank" rel="noopener noreferrer" class="ghost-btn" style="text-decoration:none;flex-shrink:0;">${escapeHtml(ui("org_website"))}</a>
      </div>
      ${pedigreeHtml}
      <p class="org-detail-desc">${escapeHtml(tField(org, "description"))}</p>
      <div class="ev-commentary"><strong>${escapeHtml(ui("org_commentary"))}</strong>${escapeHtml(tField(org, "commentary"))}</div>

      <h4 class="org-sub-hdr">${escapeHtml(ui("org_models_hdr", oModels.length))}</h4>
      <div class="entity-chips">${modelsHtml}</div>

      ${apocHtml}

      <h4 class="org-sub-hdr">${escapeHtml(ui("org_events_hdr", oEvents.length))}</h4>
      <div class="org-ev-list">${eventsHtml || `<div style="color:var(--text-muted);font-size:13px;">${escapeHtml(ui("org_no_events"))}</div>`}</div>
    `;
  }

  function renderApocryphaView() {
    const grid = document.getElementById("apocGrid");
    if (!grid) return;
    const all = DATA.apocrypha || [];
    const list = all.filter((a) => {
      if (state.apocFilter === "all") return true;
      if (state.apocFilter === "leak_rumor") return a.kind === "leak" || a.kind === "rumor";
      return a.kind === state.apocFilter;
    });

    grid.innerHTML = list
      .map((a) => {
        const isEn = state.locale === "en";
        const title = isEn && a.title_en ? a.title_en : a.title;
        const story = isEn && a.story_en ? a.story_en : a.story;
        const outcome = isEn && a.outcome_en ? a.outcome_en : a.outcome;
        const org = ORGS_MAP[a.org];
        const orgName = org ? tField(org, "name").split("（")[0] : a.org;
        const srcs = (a.sources || [])
          .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(s.title)}</a>`)
          .join("");
        return `
          <article id="apoc-${escapeHtml(a.id)}" class="apoc-card cred-${escapeHtml(a.credibility)}">
            <div class="apoc-card-top">
              <span class="apoc-code">${escapeHtml(a.codename)}</span>
              <span class="pill pill-cred-${escapeHtml(a.credibility)}">${escapeHtml(ui("apoc_cred_" + a.credibility))}</span>
            </div>
            <h4 class="apoc-card-title">${escapeHtml(title)}</h4>
            <p class="apoc-card-story">${escapeHtml(story)}</p>
            <div class="apoc-outcome"><strong>${escapeHtml(ui("apoc_outcome_label"))}</strong>${escapeHtml(outcome)}</div>
            <div class="apoc-card-foot">
              <div class="apoc-meta-left">
                <span class="ev-date">${escapeHtml(a.date)}</span>
                ${org ? `<button type="button" class="chip-btn" data-open-org="${escapeHtml(org.id)}">${escapeHtml(orgName)}</button>` : ""}
              </div>
              <div class="ev-sources">${srcs}</div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderOrgsView() {
    const ws = document.getElementById("orgsWorkspace");
    const dirCol = document.getElementById("orgsDirColumn");
    const linCol = document.getElementById("orgsLineageColumn");
    const apocStage = document.getElementById("orgsApocryphaStage");

    const isApoc = state.orgsMode === "apocrypha";
    const isLineage = state.orgsMode === "lineage";

    if (ws) ws.classList.toggle("hidden", isApoc);
    if (apocStage) apocStage.classList.toggle("hidden", !isApoc);
    if (dirCol) dirCol.classList.toggle("hidden", isLineage);
    if (linCol) linCol.classList.toggle("hidden", !isLineage);
    if (ws) ws.classList.toggle("mode-lineage", isLineage);

    document.querySelectorAll("#orgsViewModeGroup .seg-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.omode === state.orgsMode);
    });

    if (isApoc) {
      renderApocryphaView();
      return;
    }

    if (isLineage) {
      renderLineageSvg();
    } else {
      const q = normalizeSearch(state.orgSearch);
      const filteredOrgs = DATA.orgs.filter((o) => {
        if (state.orgRegion === "us" && !(o.region === "us" || o.region === "us-uk")) return false;
        if (state.orgRegion === "cn" && o.region !== "cn") return false;
        if (state.orgRegion === "eu-uk" && !(o.region === "eu" || o.region === "uk" || o.region === "us-uk")) return false;
        if (q) {
          const enO = DATA.locales?.en?.[o.id] || {};
          const hay = normalizeSearch(`${o.id} ${o.name} ${enO.name || ""}`);
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      if (!filteredOrgs.some((o) => o.id === state.selectedOrgId) && filteredOrgs.length) {
        state.selectedOrgId = filteredOrgs[0].id;
      }

      const listEl = document.getElementById("orgsListGrid");
      listEl.innerHTML = filteredOrgs
        .map((o) => {
          const mCnt = DATA.models.filter((m) => m.org === o.id).length;
          const sel = o.id === state.selectedOrgId ? "selected" : "";
          const shortName = tField(o, "name").split("（")[0];
          return `
            <button type="button" class="org-dir-row ${sel}" data-select-org="${escapeHtml(o.id)}">
              <span class="org-dir-name">${escapeHtml(shortName)}</span>
              <span class="org-dir-meta">${escapeHtml(o.founded.slice(0, 4))} · ${mCnt}</span>
            </button>
          `;
        })
        .join("");
    }

    const detailEl = document.getElementById("orgDetailPane");
    const activeOrg = ORGS_MAP[state.selectedOrgId] || DATA.orgs[0];
    if (detailEl && activeOrg) detailEl.innerHTML = renderOrgDetailHtml(activeOrg);
  }

  /* ================= 视图 4：演进洞察 ================= */

  const BENCH_ORG_COLORS = {
    openai: "#e2e8f0",
    anthropic: "#d97757",
    "google-deepmind": "#34d399",
    deepseek: "#3b82f6",
    minimax: "#ec4899",
    "alibaba-qwen": "#f97316",
    moonshot: "#38bdf8",
    meta: "#60a5fa",
    zhipu: "#3b82f6",
    xai: "#a78bfa",
    mistral: "#ef4444",
    nvidia: "#84cc16",
    amazon: "#f59e0b",
    tencent: "#38bdf8",
    "thinking-machines": "#94a3b8",
    "oss-community": "#7c8ea6",
  };

  function computeParetoIds(items) {
    const sorted = [...items].sort((a, b) => a.cost - b.cost || b.score - a.score);
    const frontier = [];
    let bestScore = -Infinity;
    for (const m of sorted) {
      if (m.score > bestScore) {
        frontier.push(m);
        bestScore = m.score;
      }
    }
    return frontier;
  }

  function buildBenchCardHtml() {
    const bench = DATA.benchmarks;
    if (!bench || !Array.isArray(bench.models) || !bench.models.length) return "";
    const meta = bench.meta || {};
    const allModels = bench.models;
    const paretoList = computeParetoIds(allModels);
    const paretoNames = new Set(paretoList.map((m) => m.name));

    const filtered = allModels.filter((m) => {
      if (state.benchFilter === "frontier") return paretoNames.has(m.name);
      if (state.benchFilter === "open") return m.openness !== "closed";
      if (state.benchFilter === "closed") return m.openness === "closed";
      return true;
    });

    const W = 1040;
    const H = 400;
    const padL = 56;
    const padR = 32;
    const padT = 24;
    const padB = 54;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const minCost = 0.068;
    const maxCost = 44;
    const logMin = Math.log10(minCost);
    const logMax = Math.log10(maxCost);
    const maxScore = 70;

    const xOf = (c) => padL + ((Math.log10(Math.max(minCost, Math.min(maxCost, c))) - logMin) / (logMax - logMin)) * plotW;
    const yOf = (s) => padT + (1 - Math.max(0, Math.min(maxScore, s)) / maxScore) * plotH;

    const yTicks = [0, 10, 20, 30, 40, 50, 60, 70];
    const xTicks = [0.08, 0.1, 0.2, 0.3, 0.5, 0.8, 1, 2, 3, 5, 8, 10, 20, 40];

    const sweet = meta.sweet_spot || { min_score: 35, max_cost: 1.8 };
    const swX = padL;
    const swW = Math.max(0, xOf(sweet.max_cost) - padL);
    const swY = padT;
    const swH = Math.max(0, yOf(sweet.min_score) - padT);

    const gridSvg = yTicks
      .map((y) => {
        const py = yOf(y).toFixed(1);
        return `
          <line x1="${padL}" y1="${py}" x2="${W - padR}" y2="${py}" class="bench-grid-line" />
          <text x="${padL - 10}" y="${py}" text-anchor="end" dominant-baseline="middle" class="bench-axis-tick">${y}</text>
        `;
      })
      .join("");

    const xTicksSvg = xTicks
      .map((c) => {
        const px = xOf(c).toFixed(1);
        return `
          <line x1="${px}" y1="${H - padB}" x2="${px}" y2="${H - padB + 5}" class="bench-tick-mark" />
          <text x="${px}" y="${H - padB + 19}" text-anchor="middle" class="bench-axis-tick">$${c}</text>
        `;
      })
      .join("");

    const paretoVisible = computeParetoIds(filtered);
    const paretoPoints = paretoVisible.map((m) => `${xOf(m.cost).toFixed(1)},${yOf(m.score).toFixed(1)}`).join(" ");

    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    // 8 方位包围盒自动防碰撞排版（帕累托前沿优先 → 高分优先，彻底消灭任何标签重叠）
    const occupied = filtered.map((m) => {
      const cx = xOf(m.cost);
      const cy = yOf(m.score);
      return { x1: cx - 7, y1: cy - 7, x2: cx + 7, y2: cy + 7 };
    });

    const estTextW = (txt) => {
      let w = 0;
      for (const ch of txt) w += /[\u4e00-\u9fff]/.test(ch) ? 10.5 : 6.1;
      return w + 6;
    };
    const overlaps = (box) =>
      occupied.some((o) => box.x1 < o.x2 && box.x2 > o.x1 && box.y1 < o.y2 && box.y2 > o.y1);

    const orderedIdx = filtered
      .map((m, idx) => ({ idx, isPareto: paretoNames.has(m.name), score: m.score }))
      .sort((a, b) => Number(b.isPareto) - Number(a.isPareto) || b.score - a.score);

    const labelPlacements = new Map();
    for (const item of orderedIdx) {
      const m = filtered[item.idx];
      const cx = xOf(m.cost);
      const cy = yOf(m.score);
      const tw = estTextW(m.name);
      const th = 13.5;

      const candidates = [
        { lx: cx + 9, ly: cy + 0.5, anchor: "start", x1: cx + 8, x2: cx + 8 + tw, y1: cy - th / 2, y2: cy + th / 2 },
        { lx: cx - 9, ly: cy + 0.5, anchor: "end", x1: cx - 8 - tw, x2: cx - 8, y1: cy - th / 2, y2: cy + th / 2 },
        { lx: cx + 7, ly: cy - 11, anchor: "start", x1: cx + 6, x2: cx + 6 + tw, y1: cy - 11 - th / 2, y2: cy - 11 + th / 2 },
        { lx: cx - 7, ly: cy - 11, anchor: "end", x1: cx - 6 - tw, x2: cx - 6, y1: cy - 11 - th / 2, y2: cy - 11 + th / 2 },
        { lx: cx + 7, ly: cy + 12, anchor: "start", x1: cx + 6, x2: cx + 6 + tw, y1: cy + 12 - th / 2, y2: cy + 12 + th / 2 },
        { lx: cx - 7, ly: cy + 12, anchor: "end", x1: cx - 6 - tw, x2: cx - 6, y1: cy + 12 - th / 2, y2: cy + 12 + th / 2 },
        { lx: cx, ly: cy - 13, anchor: "middle", x1: cx - tw / 2, x2: cx + tw / 2, y1: cy - 13 - th / 2, y2: cy - 13 + th / 2 },
        { lx: cx, ly: cy + 15, anchor: "middle", x1: cx - tw / 2, x2: cx + tw / 2, y1: cy + 15 - th / 2, y2: cy + 15 + th / 2 },
      ];

      let chosen = null;
      for (const c of candidates) {
        if (c.x1 < padL + 2 || c.x2 > W - padR - 2 || c.y1 < padT + 1 || c.y2 > H - padB - 2) continue;
        if (!overlaps(c)) {
          chosen = c;
          break;
        }
      }
      if (!chosen && item.isPareto) {
        chosen = candidates.find((c) => c.x1 >= padL && c.x2 <= W - padR && c.y1 >= padT && c.y2 <= H - padB) || candidates[0];
      }
      if (chosen) {
        occupied.push({ x1: chosen.x1 - 2, y1: chosen.y1 - 1, x2: chosen.x2 + 2, y2: chosen.y2 + 1 });
        labelPlacements.set(item.idx, chosen);
      }
    }

    const nodesSvg = filtered
      .map((m, idx) => {
        const cx = xOf(m.cost);
        const cy = yOf(m.score);
        const isPareto = paretoNames.has(m.name);
        let fill = BENCH_ORG_COLORS[m.org] || "#60a5fa";
        if (m.org === "openai" && isLight) fill = "#18181b";
        const r = isPareto ? 6.2 : 5.2;

        const lp = labelPlacements.get(idx);
        const hasModel = m.model_id && MODELS_MAP[m.model_id];
        const liveStatus = (hasModel ? MODELS_MAP[m.model_id].status : m.status) || "active";
        return `
          <g class="bench-node ${isPareto ? "is-pareto" : ""} ${hasModel ? "is-clickable" : ""} ${liveStatus === "sunset" ? "is-sunset" : ""}"
             data-bench-idx="${idx}"
             data-bench-name="${escapeHtml(m.name)}"
             data-bench-org="${escapeHtml(m.org_label || m.org)}"
             data-bench-score="${escapeHtml(m.score)}"
             data-bench-cost="${escapeHtml(m.cost)}"
             data-bench-status="${escapeHtml(liveStatus)}"
             data-bench-pareto="${isPareto ? "1" : "0"}"
             ${hasModel ? `data-open-model="${escapeHtml(m.model_id)}"` : ""}>
            ${isPareto ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(r + 4.5).toFixed(1)}" fill="${fill}" opacity="0.18" class="bench-halo" />` : ""}
            <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r}" fill="${fill}" class="bench-dot" />
            ${lp ? `<text x="${lp.lx.toFixed(1)}" y="${lp.ly.toFixed(1)}" text-anchor="${lp.anchor}" dominant-baseline="middle" class="bench-label ${isPareto ? "is-pareto" : ""}">${escapeHtml(m.name)}</text>` : ""}
          </g>
        `;
      })
      .join("");

    const xAxisTitle = state.locale === "en" ? (meta.metric_x_en || "Cost per Task (USD, Log Scale)") : (meta.metric_x || "单任务成本（美元，对数刻度）");
    const yAxisTitle = meta.metric_y || "Artificial Analysis Intelligence Index";

    const filterBtns = [
      { k: "all", lbl: ui("bench_all") },
      { k: "frontier", lbl: ui("bench_frontier") },
      { k: "open", lbl: ui("bench_open") },
      { k: "closed", lbl: ui("bench_closed") },
    ]
      .map((f) => `<button type="button" class="seg-btn ${state.benchFilter === f.k ? "active" : ""}" data-bench-filter="${f.k}">${escapeHtml(f.lbl)}</button>`)
      .join("");

    return `
      <div class="insight-card hud-box full-span bench-card">
        <div class="bench-card-head">
          <div>
            <h4>${escapeHtml(ui("bench_title"))}</h4>
            <p class="insight-sub">${escapeHtml(ui("bench_sub", meta.source || "Artificial Analysis", meta.updated || "—", allModels.length))}</p>
          </div>
          <div class="bench-head-actions">
            <div class="segmented-group" id="benchFilterGroup" role="group">${filterBtns}</div>
            ${meta.source_url ? `<a class="mini-hud-btn" href="${escapeHtml(meta.source_url)}" target="_blank" rel="noopener noreferrer">Artificial Analysis ↗</a>` : ""}
          </div>
        </div>
        <div class="bench-svg-wrap">
          <svg id="benchParetoSvg" class="bench-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(ui("bench_title"))}">
            <rect x="${swX}" y="${swY}" width="${swW.toFixed(1)}" height="${swH.toFixed(1)}" class="bench-sweet-rect" rx="4" />
            <text x="${(swX + 12).toFixed(1)}" y="${(swY + 18).toFixed(1)}" class="bench-sweet-label">${escapeHtml(ui("bench_sweet"))}</text>
            ${gridSvg}
            <line x1="${padL}" y1="${H - padB}" x2="${W - padR}" y2="${H - padB}" class="bench-axis-line" />
            ${xTicksSvg}
            ${paretoVisible.length > 1 ? `<polyline points="${paretoPoints}" fill="none" class="bench-pareto-line" />` : ""}
            ${nodesSvg}
            <text x="${((padL + W - padR) / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="bench-axis-title">${escapeHtml(xAxisTitle)}</text>
            <text x="16" y="${((padT + H - padB) / 2).toFixed(1)}" text-anchor="middle" transform="rotate(-90 16 ${((padT + H - padB) / 2).toFixed(1)})" class="bench-axis-title">${escapeHtml(yAxisTitle)}</text>
          </svg>
        </div>
      </div>
    `;
  }

  function buildRadarCardHtml() {
    const r = DATA.radar;
    if (!r) return "";
    const stats = r.stats || {};
    const signals = (r.signals || [])
      .map((s) => {
        const title = s.url
          ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.title)} ↗</a>`
          : escapeHtml(s.title);
        return `<div class="radar-signal"><div class="radar-signal-title">${title}</div><div class="radar-signal-insight">${escapeHtml(s.insight)}</div></div>`;
      })
      .join("");
    return `
      <div class="insight-card hud-box full-span radar-card">
        <div class="radar-card-head">
          <div>
            <h4 class="radar-title-row">
              <svg class="radar-title-svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>
              <span>${escapeHtml(ui("ins_radar_title"))}</span>
            </h4>
            <p class="insight-sub">${escapeHtml(ui("ins_radar_sub", r.date || "—", r.added_models || 0, r.added_events || 0, r.updated_entities || 0))}</p>
          </div>
          ${r.report_url ? `<a class="mini-hud-btn" href="${escapeHtml(r.report_url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ui("ins_radar_full"))}</a>` : ""}
        </div>
        ${r.headline ? `<p class="radar-headline">${escapeHtml(r.headline)}</p>` : ""}
        ${signals ? `<div class="radar-signals">${signals}</div>` : `<p class="insight-sub">${escapeHtml(ui("ins_radar_empty"))}</p>`}
        <div class="radar-stats">${escapeHtml(ui("ins_radar_stats", stats.openrouter || 0, stats.huggingface || 0, stats.rss || 0, stats.hackernews || 0))}</div>
      </div>
    `;
  }

  function renderInsights() {
    const grid = document.getElementById("insightsGrid");

    const minY = DATA.meta?.min_year || 2017;
    const maxY = DATA.meta?.max_year || 2026;
    const years = [];
    for (let y = minY; y <= maxY; y++) years.push(String(y));
    const yearStats = years.map((y) => {
      const evs = DATA.events.filter((e) => e.date.startsWith(y));
      const llmCnt = evs.filter((e) => e.tracks.includes("llm")).length;
      const beyondCnt = evs.filter((e) => !e.tracks.includes("llm") && e.tracks.includes("beyond-llm")).length;
      return { year: y, total: evs.length, llm: llmCnt, beyond: beyondCnt };
    });
    const maxYearTotal = Math.max(1, ...yearStats.map((s) => s.total));

    const yearBarsHtml = yearStats
      .map((s) => {
        const llmH = Math.round((s.llm / maxYearTotal) * 155);
        const beyondH = Math.round((s.beyond / maxYearTotal) * 155);
        return `
          <div class="vbar-col">
            <div class="vbar-plot">
              <div class="vbar-val">${s.total}</div>
              <div class="vbar-stack">
                <div class="vbar-seg-llm" style="height:${llmH}px" title="${escapeHtml(ui("badge_llm"))}: ${s.llm}"></div>
                <div class="vbar-seg-beyond" style="height:${beyondH}px" title="${escapeHtml(ui("badge_beyond"))}: ${s.beyond}"></div>
              </div>
            </div>
            <div class="vbar-year">${s.year}</div>
          </div>
        `;
      })
      .join("");

    const openLabels = I18N[state.locale]?.open_bars || I18N["zh-CN"].open_bars;
    const openGroups = [
      { key: "closed", label: openLabels.closed, color: "var(--accent-blue)" },
      { key: "open-weights", label: openLabels["open-weights"], color: "var(--accent-gold)" },
      { key: "open-source", label: openLabels["open-source"], color: "var(--accent-emerald)" },
    ];
    const openBarsHtml = openGroups
      .map((g) => {
        const cnt = DATA.models.filter((m) => m.openness === g.key).length;
        const pct = ((cnt / DATA.models.length) * 100).toFixed(1);
        return `
          <div>
            <div class="hbar-item-top">
              <span>${escapeHtml(g.label)}</span>
              <strong>${cnt} ${escapeHtml(ui("ins_unit_models"))} (${pct}%)</strong>
            </div>
            <div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;background:${g.color};"></div></div>
          </div>
        `;
      })
      .join("");

    const lifespanModels = DATA.models
      .filter((m) => m.lifespan_days != null)
      .sort((a, b) => a.lifespan_days - b.lifespan_days);
    const maxDays = Math.max(1, ...lifespanModels.map((m) => m.lifespan_days));

    const lifespanHtml = lifespanModels
      .map((m) => {
        const pct = ((m.lifespan_days / maxDays) * 100).toFixed(1);
        return `
          <div style="cursor:pointer;" data-open-model="${escapeHtml(m.id)}">
            <div class="hbar-item-top">
              <span>${MONOLITH_SVG} ${escapeHtml(tField(m, "name"))}</span>
              <strong>${m.lifespan_days} ${escapeHtml(ui("ins_unit_days"))}</strong>
            </div>
            <div class="hbar-track"><div class="hbar-fill" style="width:${pct}%;background:var(--accent-rose);"></div></div>
          </div>
        `;
      })
      .join("");

    const yearSpan = (DATA.meta?.max_year || 2026) - (DATA.meta?.min_year || 2017) + 1;
    const bentoKpiHtml = `
      <div class="bento-kpi-row full-span">
        <div class="bento-kpi-card">
          <div class="bento-kpi-val">${yearSpan}<span class="bento-kpi-unit">Y</span></div>
          <div class="bento-kpi-label">${escapeHtml(ui("kpi_years"))} · ${DATA.meta?.min_year || 2017}–${DATA.meta?.max_year || 2026}</div>
        </div>
        <div class="bento-kpi-card">
          <div class="bento-kpi-val">${DATA.models.length}</div>
          <div class="bento-kpi-label">${escapeHtml(ui("kpi_models"))}</div>
        </div>
        <div class="bento-kpi-card">
          <div class="bento-kpi-val">${DATA.events.length}</div>
          <div class="bento-kpi-label">${escapeHtml(ui("kpi_events"))}</div>
        </div>
        <div class="bento-kpi-card">
          <div class="bento-kpi-val">${DATA.orgs.length}</div>
          <div class="bento-kpi-label">${escapeHtml(ui("kpi_orgs"))}</div>
        </div>
      </div>
    `;

    grid.innerHTML = `
      ${bentoKpiHtml}

      ${buildBenchCardHtml()}

      ${buildRadarCardHtml()}

      <div class="insight-card hud-box full-span">
        <h4>${escapeHtml(ui("ins_yearly_title"))}</h4>
        <p class="insight-sub">${escapeHtml(ui("ins_yearly_sub"))}</p>
        <div class="bar-chart-vertical">${yearBarsHtml}</div>
      </div>

      <div class="insight-card hud-box">
        <h4>${escapeHtml(ui("ins_open_title"))}</h4>
        <p class="insight-sub">${escapeHtml(ui("ins_open_sub", DATA.models.length))}</p>
        <div class="hbar-list">${openBarsHtml}</div>
      </div>

      <div class="insight-card hud-box">
        <h4>${escapeHtml(ui("ins_life_title"))}</h4>
        <p class="insight-sub">${escapeHtml(ui("ins_life_sub"))}</p>
        <div class="hbar-list">${lifespanHtml}</div>
      </div>
    `;
  }

  /* ================= 侧滑详情抽屉 ================= */

  function openModelDrawer(modelId) {
    const m = MODELS_MAP[modelId];
    if (!m) return;
    const org = ORGS_MAP[m.org];
    const succ = m.successor ? MODELS_MAP[m.successor] : null;
    const relEvents = DATA.events.filter((e) => (e.models || []).includes(m.id));

    document.getElementById("drawerKicker").textContent = ui("drawer_model_kicker");
    document.getElementById("drawerBody").innerHTML = `
      <div style="margin-bottom:12px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div>
          <span class="pill pill-cat">${formatStatusLabel(m.status)}</span>
          <span class="pill pill-A">${escapeHtml(getOpennessLabel(m.openness))}</span>
        </div>
        <button type="button" class="mini-hud-btn" data-locate-universe="md:${escapeHtml(m.id)}">${escapeHtml(ui("uni_focus_in_universe"))}</button>
      </div>
      <h3 style="margin:0 0 6px;font-size:21px;color:var(--text-primary);">${escapeHtml(tField(m, "name"))}</h3>
      <div style="font-size:13.5px;color:var(--text-secondary);margin-bottom:16px;">
        ${escapeHtml(ui("drawer_org_label"))}<button type="button" class="chip-btn" data-open-org="${escapeHtml(m.org)}">${escapeHtml(org ? tField(org, "name") : m.org)}</button>
      </div>

      <div class="gantt-card" style="padding:14px;margin-bottom:16px;">
        <div style="font-size:12.5px;font-family:JetBrains Mono,monospace;display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div><span style="color:var(--text-muted);">${escapeHtml(ui("drawer_announced"))}</span><br/><strong style="color:var(--text-primary);">${escapeHtml(m.lifecycle.announced || "—")}</strong></div>
          <div><span style="color:var(--text-muted);">${escapeHtml(ui("drawer_released"))}</span><br/><strong style="color:var(--text-primary);">${escapeHtml(m.lifecycle.released)}</strong></div>
          <div><span style="color:var(--text-muted);">${escapeHtml(ui("drawer_deprecated"))}</span><br/><strong style="color:var(--text-primary);">${escapeHtml(m.lifecycle.deprecated || "—")}</strong></div>
          <div><span style="color:var(--text-muted);">${escapeHtml(ui("drawer_sunset"))}</span><br/><strong style="color:var(--text-primary);">${escapeHtml(m.lifecycle.sunset || "—")}${m.lifespan_days != null ? ` (${ui("gantt_days", m.lifespan_days)})` : ""}</strong></div>
        </div>
      </div>

      <p style="font-size:14px;color:var(--text-secondary);"><strong style="color:var(--text-primary);">${escapeHtml(ui("drawer_highlights"))}</strong>${escapeHtml(tField(m, "highlights"))}</p>
      <div class="ev-commentary"><strong>${escapeHtml(ui("drawer_commentary"))}</strong>${escapeHtml(tField(m, "commentary"))}</div>

      ${succ ? `<div style="margin:14px 0;font-size:13.5px;color:var(--text-secondary);"><strong style="color:var(--text-primary);">${escapeHtml(ui("drawer_successor"))}</strong> <button type="button" class="chip-btn" data-open-model="${escapeHtml(succ.id)}">${statusDot(succ.status)} ${escapeHtml(tField(succ, "name"))}</button></div>` : ""}

      <h4 style="margin:18px 0 8px;font-size:14px;color:var(--text-primary);">${escapeHtml(ui("drawer_sources"))}</h4>
      <div class="ev-sources">
        ${(m.sources || []).map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(s.title)}</a>`).join("")}
      </div>

      ${
        relEvents.length
          ? `<h4 style="margin:20px 0 8px;font-size:14px;color:var(--text-primary);">${escapeHtml(ui("drawer_rel_events", relEvents.length))}</h4>` +
            relEvents.map((e) => `<div style="padding:8px 0;border-bottom:1px dashed var(--border-subtle);font-size:13px;color:var(--text-secondary);"><strong style="color:var(--accent-blue);font-family:JetBrains Mono,monospace;">${escapeHtml(e.date)}</strong> — ${escapeHtml(tField(e, "title"))}</div>`).join("")
          : ""
      }
    `;
    activeDrawerHash = `model=${encodeURIComponent(m.id)}`;
    showDrawer();
  }

  function openEventDrawer(eventId) {
    const ev = EVENTS_MAP[eventId];
    if (!ev) return;
    const catName = getCategoryLabel(ev.category);
    const isSunset = ev.category === "sunset";
    const commentary = tField(ev, "commentary");
    const orgChips = (ev.orgs || [])
      .map((oid) => {
        const o = ORGS_MAP[oid];
        if (!o) return "";
        return `<button type="button" class="chip-btn" data-open-org="${escapeHtml(oid)}">${escapeHtml(tField(o, "name"))}</button>`;
      })
      .join("");
    const modelChips = (ev.models || [])
      .map((mid) => {
        const m = MODELS_MAP[mid];
        if (!m) return "";
        return `<button type="button" class="chip-btn" data-open-model="${escapeHtml(mid)}">${statusDot(m.status)} ${escapeHtml(tField(m, "name"))}</button>`;
      })
      .join("");
    const sourcesHtml = (ev.sources || [])
      .map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(s.title)}</a>`)
      .join("");

    document.getElementById("drawerKicker").textContent = `${ev.date} · ${tierLabel(ev.tier)}`;
    document.getElementById("drawerBody").innerHTML = `
      <div style="margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <span class="pill pill-${escapeHtml(ev.tier)}">${escapeHtml(tierLabel(ev.tier))}</span>
          <span class="pill ${isSunset ? "pill-sunset" : "pill-cat"}">${escapeHtml(catName)}</span>
        </div>
        <button type="button" class="mini-hud-btn" data-locate-universe="ev:${escapeHtml(ev.id)}">${escapeHtml(ui("uni_focus_in_universe"))}</button>
      </div>
      <h3 style="margin:0 0 14px;font-size:20px;line-height:1.4;color:var(--text-primary);">${escapeHtml(tField(ev, "title"))}</h3>
      <p style="margin:0 0 16px;font-size:14.5px;line-height:1.8;color:var(--text-secondary);">${escapeHtml(tField(ev, "summary"))}</p>
      ${commentary ? `<div class="ev-commentary"><strong>${escapeHtml(ui("commentary_prefix"))}</strong>${escapeHtml(commentary)}</div>` : ""}
      ${orgChips || modelChips ? `<div class="entity-chips" style="margin:18px 0;">${orgChips}${modelChips}</div>` : ""}
      ${sourcesHtml ? `<h4 style="margin:20px 0 8px;font-size:13px;color:var(--text-muted);letter-spacing:0.06em;text-transform:uppercase;">${escapeHtml(ui("drawer_sources"))}</h4><div class="ev-sources">${sourcesHtml}</div>` : ""}
    `;
    activeDrawerHash = `event=${encodeURIComponent(ev.id)}`;
    showDrawer();
  }

  function openOrgDrawer(orgId) {
    const org = ORGS_MAP[orgId];
    if (!org) return;
    document.getElementById("drawerKicker").textContent = ui("drawer_org_kicker");
    document.getElementById("drawerBody").innerHTML = renderOrgDetailHtml(org);
    activeDrawerHash = `org=${encodeURIComponent(org.id)}`;
    showDrawer();
  }

  function showDrawer() {
    if (cruiseState.playing) pauseChronoCruise();
    document.getElementById("drawerBackdrop").classList.remove("hidden");
    const drawer = document.getElementById("detailDrawer");
    drawer.classList.remove("hidden");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    document.getElementById("drawerBackdrop").classList.add("hidden");
    const drawer = document.getElementById("detailDrawer");
    drawer.classList.add("hidden");
    drawer.setAttribute("aria-hidden", "true");
    activeDrawerHash = null;
    if (window.location.hash) updateUrlHash("");
  }

  /* ================= 全局快捷搜索指令面板（/ 或 Ctrl/⌘+K） ================= */

  function openCmdPalette() {
    const bd = document.getElementById("cmdPaletteBackdrop");
    const modal = document.getElementById("cmdPaletteModal");
    const input = document.getElementById("cmdSearchInput");
    if (!bd || !modal || !input) return;
    bd.classList.remove("hidden");
    modal.classList.remove("hidden");
    input.value = "";
    cmdActiveIndex = 0;
    renderCmdResults("");
    requestAnimationFrame(() => input.focus());
  }

  function closeCmdPalette() {
    const bd = document.getElementById("cmdPaletteBackdrop");
    const modal = document.getElementById("cmdPaletteModal");
    if (bd) bd.classList.add("hidden");
    if (modal) modal.classList.add("hidden");
  }

  function executeCmdItem(item) {
    if (!item) return;
    closeCmdPalette();
    if (item.kind === "model") {
      if (state.view === "universe" && universeCtrl) {
        universeCtrl.selectNode(`md:${item.id}`);
      } else {
        openModelDrawer(item.id);
      }
    } else if (item.kind === "event") {
      if (state.view === "universe" && universeCtrl) {
        universeCtrl.selectNode(`ev:${item.id}`);
      } else {
        jumpFromUniverseToChronicle(item.id);
      }
    } else if (item.kind === "org") {
      openOrgDrawer(item.id);
    }
  }

  function renderCmdResults(query) {
    const listEl = document.getElementById("cmdResultsList");
    if (!listEl || !DATA) return;
    const q = normalizeSearch(query);
    const groups = [];

    if (!q) {
      const quickIds = [
        { kind: "model", id: "minimax/minimax-m4" },
        { kind: "model", id: "openai/gpt-6.1" },
        { kind: "model", id: "deepseek/deepseek-r1" },
        { kind: "model", id: "openai/sora" },
        { kind: "event", id: "2026-11-19-anthropic-historic-ipo" },
        { kind: "event", id: "2024-10-08-nobel-prizes-ai" },
      ];
      const featured = quickIds
        .map((x) => {
          if (x.kind === "model" && MODELS_MAP[x.id]) {
            const m = MODELS_MAP[x.id];
            return {
              kind: "model",
              id: m.id,
              title: tField(m, "name"),
              sub: `${m.lifecycle.released} · ${tField(ORGS_MAP[m.org], "name")}`,
              tag: ui("uni_kind_model"),
            };
          }
          if (x.kind === "event" && EVENTS_MAP[x.id]) {
            const e = EVENTS_MAP[x.id];
            return {
              kind: "event",
              id: e.id,
              title: tField(e, "title"),
              sub: e.date,
              tag: ui("uni_kind_event"),
            };
          }
          return null;
        })
        .filter(Boolean);
      groups.push({ label: ui("cmd_group_featured"), items: featured });
    } else {
      const mHits = DATA.models
        .filter((m) => {
          const enM = DATA.locales?.en?.[m.id] || {};
          const hay = normalizeSearch(`${m.id} ${m.name} ${m.highlights} ${enM.name || ""} ${enM.highlights || ""}`);
          return hay.includes(q);
        })
        .slice(0, 6)
        .map((m) => ({
          kind: "model",
          id: m.id,
          title: tField(m, "name"),
          sub: `${m.lifecycle.released} · ${tField(ORGS_MAP[m.org], "name")}`,
          tag: ui("st_" + m.status),
        }));

      const eHits = DATA.events
        .filter((e) => {
          const enE = DATA.locales?.en?.[e.id] || {};
          const hay = normalizeSearch(`${e.id} ${e.date} ${e.title} ${e.summary} ${enE.title || ""} ${enE.summary || ""}`);
          return hay.includes(q);
        })
        .slice(0, 6)
        .map((e) => ({
          kind: "event",
          id: e.id,
          title: tField(e, "title"),
          sub: e.date,
          tag: `Tier ${e.tier}`,
        }));

      const oHits = DATA.orgs
        .filter((o) => {
          const enO = DATA.locales?.en?.[o.id] || {};
          const hay = normalizeSearch(`${o.id} ${o.name} ${enO.name || ""}`);
          return hay.includes(q);
        })
        .slice(0, 4)
        .map((o) => ({
          kind: "org",
          id: o.id,
          title: tField(o, "name"),
          sub: `${tField(o, "region_label")} · ${o.founded}`,
          tag: ui("cmd_group_orgs"),
        }));

      if (mHits.length) groups.push({ label: ui("cmd_group_models"), items: mHits });
      if (eHits.length) groups.push({ label: ui("cmd_group_events"), items: eHits });
      if (oHits.length) groups.push({ label: ui("cmd_group_orgs"), items: oHits });
    }

    cmdFlatItems = [];
    if (!groups.length) {
      listEl.innerHTML = `<div class="cmd-empty">${escapeHtml(ui("cmd_empty"))}</div>`;
      return;
    }

    let html = "";
    groups.forEach((g) => {
      html += `<div class="cmd-group-label">${escapeHtml(g.label)}</div>`;
      g.items.forEach((it) => {
        const idx = cmdFlatItems.length;
        cmdFlatItems.push(it);
        html += `
          <button type="button" class="cmd-item ${idx === cmdActiveIndex ? "active" : ""}" data-cmd-idx="${idx}">
            <div class="cmd-item-main">
              <div class="cmd-item-title">${escapeHtml(it.title)}</div>
              <div class="cmd-item-sub">${escapeHtml(it.sub)}</div>
            </div>
            <span class="cmd-item-tag">${escapeHtml(it.tag)}</span>
          </button>
        `;
      });
    });
    listEl.innerHTML = html;
  }

  function applyInitialHashRoute() {
    const rawHash = (window.location.hash || "").replace(/^#/, "");
    if (!rawHash) {
      switchView("universe");
      return;
    }
    const [kind, ...rest] = rawHash.split("=");
    const val = decodeURIComponent(rest.join("="));
    if (kind === "view" && ["universe", "chronicle", "lifecycle", "orgs", "insights"].includes(val)) {
      switchView(val);
    } else if (kind === "model" && MODELS_MAP[val]) {
      switchView("universe");
      updateUrlHash("");
      requestAnimationFrame(() => {
        if (universeCtrl) universeCtrl.selectNode(`md:${val}`);
      });
    } else if (kind === "event" && EVENTS_MAP[val]) {
      switchView("universe");
      updateUrlHash("");
      requestAnimationFrame(() => {
        if (universeCtrl) universeCtrl.selectNode(`ev:${val}`);
      });
    } else if (kind === "org" && ORGS_MAP[val]) {
      state.selectedOrgId = val;
      updateUrlHash("");
      switchView("orgs");
    } else {
      updateUrlHash("");
      switchView("universe");
    }
  }

  /* ================= 视图切换与全局事件绑定 ================= */

  function switchView(viewName) {
    if (viewName !== "chronicle") {
      stopChronoCruise();
      document.body.classList.remove("chrono-stage-active");
    } else {
      document.body.classList.add("chrono-stage-active");
    }
    state.view = viewName;
    const isUni = viewName === "universe";
    document.body.setAttribute("data-active-view", viewName);

    const mainEl = document.getElementById("archiveMain");
    const footEl = document.getElementById("siteFooter");
    if (mainEl) mainEl.classList.toggle("hidden", isUni);
    if (footEl) footEl.classList.toggle("hidden", isUni);

    document.querySelectorAll(".main-tabs .tab-btn").forEach((btn) => {
      const active = btn.dataset.view === viewName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".view-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `view-${viewName}`);
    });

    if (universeCtrl) universeCtrl.setActive(isUni);
    if (viewName === "chronicle") renderChronicle();
    if (viewName === "lifecycle") renderLifecycle();
    if (viewName === "orgs") renderOrgsView();
    if (viewName === "insights") renderInsights();
  }

  function jumpFromUniverseToChronicle(eventId) {
    // 清理可能屏蔽该事件的过滤条件，确保必定定位成功
    state.selectedEpoch = null;
    state.trackMode = "all";
    state.tierFilter = "ALL";
    state.orgFilter = "ALL";
    state.catFilter = "ALL";
    state.searchQuery = "";
    document.getElementById("eventSearchInput").value = "";
    document.getElementById("orgFilterSelect").value = "ALL";
    document.getElementById("categoryFilterSelect").value = "ALL";
    document.querySelectorAll("#trackModeGroup .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.track === "all"));
    document.querySelectorAll("#tierGroup .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.tier === "ALL"));

    switchView("chronicle");
    requestAnimationFrame(() => {
      jumpToEventCard(eventId);
    });
  }

  function updateSidebarWorkspaceClass() {
    const ws = document.getElementById("chronicleWorkspace");
    const sb = document.getElementById("chronoSidebar");
    const strip = document.getElementById("sidebarExpandStrip");
    const dockBtn = document.getElementById("sidebarDockBtn");

    ws.classList.toggle("dock-left", state.sidebarDock === "left");
    ws.classList.toggle("dock-right", state.sidebarDock === "right");
    ws.classList.toggle("is-collapsed", state.sidebarCollapsed);

    sb.classList.toggle("hidden", state.sidebarCollapsed);
    strip.classList.toggle("hidden", !state.sidebarCollapsed);
    dockBtn.textContent = state.sidebarDock === "left" ? `⇄ ${ui("sb_dock_right")}` : `⇄ ${ui("sb_dock_left")}`;
  }

  function bindEvents() {
    document.querySelectorAll(".main-tabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    const SUN_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2.2M12 19.8V22M4.93 4.93l1.56 1.56M17.51 17.51l1.56 1.56M2 12h2.2M19.8 12H22M4.93 19.07l1.56-1.56M17.51 6.49l1.56-1.56"/></svg>';
    const MOON_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    document.getElementById("themeToggle").addEventListener("click", () => {
      const root = document.documentElement;
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      document.getElementById("themeIcon").innerHTML = next === "dark" ? SUN_SVG : MOON_SVG;
      if (state.view === "insights") renderInsights();
    });

    document.getElementById("localeSelect").addEventListener("change", (e) => {
      state.locale = e.target.value;
      try { localStorage.setItem("modelepoch_locale", state.locale); } catch (_) {}
      applyStaticTranslations();
      if (universeCtrl) universeCtrl.refreshLocale();
      switchView(state.view);
    });

    document.getElementById("sidebarModeGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-smode]");
      if (!btn) return;
      state.sidebarMode = btn.dataset.smode;
      document.querySelectorAll("#sidebarModeGroup .smode-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderChronoSidebar(currentFilteredEvents);
    });

    document.getElementById("sidebarTierToggle").addEventListener("click", (e) => {
      state.sidebarOnlyS = !state.sidebarOnlyS;
      e.currentTarget.classList.toggle("only-s", state.sidebarOnlyS);
      e.currentTarget.textContent = state.sidebarOnlyS ? ui("sb_tier_s") : ui("sb_tier_all");
      renderChronoSidebar(currentFilteredEvents);
    });

    document.getElementById("sidebarDockBtn").addEventListener("click", () => {
      state.sidebarDock = state.sidebarDock === "left" ? "right" : "left";
      updateSidebarWorkspaceClass();
    });

    document.getElementById("sidebarCollapseBtn").addEventListener("click", () => {
      state.sidebarCollapsed = true;
      updateSidebarWorkspaceClass();
    });

    document.getElementById("sidebarExpandStrip").addEventListener("click", () => {
      state.sidebarCollapsed = false;
      updateSidebarWorkspaceClass();
      renderChronoSidebar(currentFilteredEvents);
    });

    document.getElementById("jumpGenesisBtn").addEventListener("click", () => {
      if (!currentFilteredEvents.length) return;
      const target = state.sortOrder === "asc" ? currentFilteredEvents[0] : currentFilteredEvents[currentFilteredEvents.length - 1];
      jumpToEventCard(target.id);
    });

    document.getElementById("jumpLatestBtn").addEventListener("click", () => {
      if (!currentFilteredEvents.length) return;
      const target = state.sortOrder === "asc" ? currentFilteredEvents[currentFilteredEvents.length - 1] : currentFilteredEvents[0];
      jumpToEventCard(target.id);
    });

    const sidebarBody = document.getElementById("chronoSidebarBody");
    const tooltip = document.getElementById("radarTooltip");

    const insightsGridEl = document.getElementById("insightsGrid");
    if (insightsGridEl) {
      insightsGridEl.addEventListener("mousemove", (e) => {
        const bNode = e.target.closest(".bench-node");
        if (!bNode) {
          tooltip.classList.add("hidden");
          return;
        }
        const isPareto = bNode.dataset.benchPareto === "1";
        const clickable = bNode.classList.contains("is-clickable");
        const st = bNode.dataset.benchStatus || "active";
        const stBadge = st !== "active" ? `<span class="pill ${st === "sunset" ? "pill-sunset" : "pill-cat"}">${escapeHtml(ui("st_" + st))}</span>` : "";
        tooltip.innerHTML = `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:4px;">
            <strong style="color:var(--text-primary);font-size:13px;">${escapeHtml(bNode.dataset.benchName)}</strong>
            <div style="display:inline-flex;gap:4px;">${stBadge}${isPareto ? `<span class="pill pill-S">${escapeHtml(ui("bench_pareto_tag"))}</span>` : ""}</div>
          </div>
          <div style="font-size:12px;color:var(--text-secondary);font-family:JetBrains Mono,monospace;">
            ${escapeHtml(bNode.dataset.benchOrg)} · Index <strong style="color:var(--accent-gold);">${escapeHtml(bNode.dataset.benchScore)}</strong> · $${escapeHtml(bNode.dataset.benchCost)}
          </div>
          ${clickable ? `<div style="margin-top:5px;font-size:11px;color:var(--accent-gold);">${escapeHtml(ui("bench_click_hint"))}</div>` : ""}
        `;
        tooltip.style.left = `${Math.min(window.innerWidth - 310, e.clientX + 16)}px`;
        tooltip.style.top = `${Math.max(12, e.clientY - 14)}px`;
        tooltip.classList.remove("hidden");
      });
      insightsGridEl.addEventListener("mouseleave", () => tooltip.classList.add("hidden"));
    }

    sidebarBody.addEventListener("mouseover", (e) => {
      const pt = e.target.closest(".radar-node-point");
      if (!pt) {
        tooltip.classList.add("hidden");
        return;
      }
      const ev = EVENTS_MAP[pt.dataset.evId];
      if (!ev) return;
      tooltip.innerHTML = `
        <div style="font-family:JetBrains Mono,monospace;font-size:11px;color:var(--accent-gold);font-weight:700;">${escapeHtml(ev.date)} · ${escapeHtml(tierLabel(ev.tier))}</div>
        <div style="font-weight:600;margin-top:3px;">${escapeHtml(tField(ev, "title"))}</div>
      `;
      tooltip.classList.remove("hidden");
    });

    sidebarBody.addEventListener("mousemove", (e) => {
      if (tooltip.classList.contains("hidden")) return;
      const tipW = tooltip.offsetWidth || 260;
      const tipH = tooltip.offsetHeight || 64;
      let left = state.sidebarDock === "left" ? e.clientX + 18 : e.clientX - tipW - 18;
      left = Math.max(10, Math.min(window.innerWidth - tipW - 10, left));
      let top = e.clientY - 14;
      if (top + tipH + 12 > window.innerHeight) {
        top = Math.max(10, e.clientY - tipH - 14);
      }
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    });

    sidebarBody.addEventListener("mouseleave", () => {
      tooltip.classList.add("hidden");
    });

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      if (state.view === "chronicle" && state.sidebarMode === "radar") {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => renderChronoSidebar(currentFilteredEvents), 180);
      }
    });

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollRafPending) {
          scrollRafPending = true;
          requestAnimationFrame(syncScrollSpy);
        }
      },
      { passive: true }
    );

    document.getElementById("epochRibbon").addEventListener("click", (e) => {
      const card = e.target.closest("[data-epoch-id]");
      if (!card) return;
      const eid = card.dataset.epochId;
      state.selectedEpoch = eid === "__ALL__" || state.selectedEpoch === eid ? null : eid;
      renderChronicle();
    });

    const brandHome = document.getElementById("brandHomeTrigger");
    if (brandHome) {
      brandHome.addEventListener("click", () => switchView("universe"));
    }

    document.getElementById("globalSearchBtn").addEventListener("click", openCmdPalette);
    document.getElementById("cmdPaletteBackdrop").addEventListener("click", closeCmdPalette);
    document.getElementById("cmdSearchInput").addEventListener("input", (e) => {
      cmdActiveIndex = 0;
      renderCmdResults(e.target.value);
    });
    document.getElementById("cmdSearchInput").addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (cmdFlatItems.length) {
          cmdActiveIndex = (cmdActiveIndex + 1) % cmdFlatItems.length;
          renderCmdResults(e.target.value);
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (cmdFlatItems.length) {
          cmdActiveIndex = (cmdActiveIndex - 1 + cmdFlatItems.length) % cmdFlatItems.length;
          renderCmdResults(e.target.value);
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (cmdFlatItems[cmdActiveIndex]) executeCmdItem(cmdFlatItems[cmdActiveIndex]);
      }
    });
    document.getElementById("cmdResultsList").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cmd-idx]");
      if (!btn) return;
      executeCmdItem(cmdFlatItems[Number(btn.dataset.cmdIdx)]);
    });

    const drawerShareBtn = document.getElementById("drawerShareBtn");
    if (drawerShareBtn) {
      drawerShareBtn.addEventListener("click", () => {
        if (activeDrawerHash) copyDirectLink(activeDrawerHash);
      });
    }

    document.getElementById("trackModeGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-track]");
      if (!btn) return;
      state.trackMode = btn.dataset.track;
      document.querySelectorAll("#trackModeGroup .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderChronicle();
    });

    document.getElementById("tierGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tier]");
      if (!btn) return;
      state.tierFilter = btn.dataset.tier;
      document.querySelectorAll("#tierGroup .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderChronicle();
    });

    document.getElementById("eventSearchInput").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderChronicle();
    });

    document.getElementById("orgFilterSelect").addEventListener("change", (e) => {
      state.orgFilter = e.target.value;
      renderChronicle();
    });

    document.getElementById("categoryFilterSelect").addEventListener("change", (e) => {
      state.catFilter = e.target.value;
      renderChronicle();
    });

    const cruiseBtn = document.getElementById("chronoCruiseBtn");
    if (cruiseBtn) cruiseBtn.addEventListener("click", toggleChronoCruise);
    const cruiseDockToggle = document.getElementById("cruiseDockToggle");
    if (cruiseDockToggle) cruiseDockToggle.addEventListener("click", toggleChronoCruise);
    const cruiseDockSpeed = document.getElementById("cruiseDockSpeed");
    if (cruiseDockSpeed) {
      const cSpeeds = [1, 2, 3];
      cruiseDockSpeed.addEventListener("click", () => {
        cruiseState.speed = cSpeeds[(cSpeeds.indexOf(cruiseState.speed) + 1) % cSpeeds.length];
        syncCruiseUi();
      });
    }
    const cruiseDockTop = document.getElementById("cruiseDockTop");
    if (cruiseDockTop) {
      cruiseDockTop.addEventListener("click", () => {
        const stage = getChronoStageEl();
        if (stage) stage.scrollTo({ top: 0, behavior: "smooth" });
        cruiseState.lockedId = null;
      });
    }

    document.getElementById("sortOrderBtn").addEventListener("click", (e) => {
      state.sortOrder = state.sortOrder === "asc" ? "desc" : "asc";
      e.currentTarget.textContent = state.sortOrder === "asc" ? ui("sort_asc") : ui("sort_desc");
      renderChronicle();
    });

    const toggleFilterBtn = document.getElementById("toggleFilterDrawerBtn");
    const filterPanel = document.getElementById("chronicleFilterPanel");
    if (toggleFilterBtn && filterPanel) {
      toggleFilterBtn.addEventListener("click", () => {
        const open = filterPanel.classList.toggle("hidden") === false;
        toggleFilterBtn.setAttribute("aria-expanded", String(open));
        toggleFilterBtn.classList.toggle("active", open);
      });
    }

    document.getElementById("clearFiltersBtn").addEventListener("click", () => {
      state.selectedEpoch = null;
      state.tierFilter = "ALL";
      state.orgFilter = "ALL";
      state.catFilter = "ALL";
      state.searchQuery = "";
      document.getElementById("eventSearchInput").value = "";
      document.getElementById("orgFilterSelect").value = "ALL";
      document.getElementById("categoryFilterSelect").value = "ALL";
      syncAllCustomSelects();
      document.querySelectorAll("#tierGroup .seg-btn").forEach((b) => b.classList.toggle("active", b.dataset.tier === "ALL"));
      renderChronicle();
    });

    ["lcTrackSelect", "lcStatusSelect", "lcOpennessSelect"].forEach((id) => {
      document.getElementById(id).addEventListener("change", (e) => {
        if (id === "lcTrackSelect") state.lcTrack = e.target.value;
        if (id === "lcStatusSelect") state.lcStatus = e.target.value;
        if (id === "lcOpennessSelect") state.lcOpenness = e.target.value;
        renderLifecycle();
      });
    });

    const orgsModeGroup = document.getElementById("orgsViewModeGroup");
    if (orgsModeGroup) {
      orgsModeGroup.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-omode]");
        if (!btn) return;
        state.orgsMode = btn.dataset.omode;
        renderOrgsView();
      });
    }

    const orgSearchInput = document.getElementById("orgSearchInput");
    if (orgSearchInput) {
      orgSearchInput.addEventListener("input", (e) => {
        state.orgSearch = e.target.value;
        renderOrgsView();
      });
    }

    const apocFilterGroup = document.getElementById("apocFilterGroup");
    if (apocFilterGroup) {
      apocFilterGroup.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-akind]");
        if (!btn) return;
        state.apocFilter = btn.dataset.akind;
        apocFilterGroup.querySelectorAll(".seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderApocryphaView();
      });
    }

    document.getElementById("regionFilterGroup").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-region]");
      if (!btn) return;
      state.orgRegion = btn.dataset.region;
      document.querySelectorAll("#regionFilterGroup .seg-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderOrgsView();
    });

    document.body.addEventListener("click", (e) => {
      const locateUni = e.target.closest("[data-locate-universe]");
      if (locateUni && universeCtrl) {
        closeDrawer();
        switchView("universe");
        requestAnimationFrame(() => universeCtrl.selectNode(locateUni.dataset.locateUniverse));
        return;
      }
      const jumpEv = e.target.closest("[data-jump-event]");
      if (jumpEv) {
        jumpToEventCard(jumpEv.dataset.jumpEvent);
        return;
      }
      const jumpYr = e.target.closest("[data-jump-year]");
      if (jumpYr) {
        jumpToYearAnchor(jumpYr.dataset.jumpYear);
        return;
      }
      const modelTrigger = e.target.closest("[data-open-model]");
      if (modelTrigger) {
        openModelDrawer(modelTrigger.dataset.openModel);
        return;
      }
      const orgDrawerTrigger = e.target.closest("[data-open-org]");
      if (orgDrawerTrigger) {
        openOrgDrawer(orgDrawerTrigger.dataset.openOrg);
        return;
      }
      const eventTrigger = e.target.closest("[data-open-event]");
      if (eventTrigger) {
        openEventDrawer(eventTrigger.dataset.openEvent);
        return;
      }
      const focusTrigger = e.target.closest("[data-focus-event]");
      if (focusTrigger && !e.target.closest("a, button")) {
        const evId = focusTrigger.dataset.focusEvent;
        // 再次点击当前已定格的条目即可丝滑恢复滚动；点任意其他条目则立刻停在当前条目
        if (!cruiseState.playing && cruiseState.lockedId === evId) {
          startChronoCruise();
          return;
        }
        pauseChronoCruise();
        cruiseState.lockedId = evId;
        setSpotlightCard(focusTrigger);
        const stage = getChronoStageEl();
        if (stage) {
          const sRect = stage.getBoundingClientRect();
          const cRect = focusTrigger.getBoundingClientRect();
          const delta = (cRect.top + cRect.height * 0.5) - (sRect.top + sRect.height * 0.44);
          stage.scrollBy({ top: delta, behavior: "smooth" });
        }
        return;
      }
      const benchFilterBtn = e.target.closest("[data-bench-filter]");
      if (benchFilterBtn) {
        state.benchFilter = benchFilterBtn.dataset.benchFilter;
        renderInsights();
        return;
      }
      const jumpApoc = e.target.closest("[data-jump-apoc]");
      if (jumpApoc) {
        state.orgsMode = "apocrypha";
        state.apocFilter = "all";
        renderOrgsView();
        const target = document.getElementById(`apoc-${jumpApoc.dataset.jumpApoc}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
          target.classList.remove("flash-highlight");
          void target.offsetWidth;
          target.classList.add("flash-highlight");
        }
        return;
      }
      const orgSelectTrigger = e.target.closest("[data-select-org]");
      if (orgSelectTrigger) {
        state.selectedOrgId = orgSelectTrigger.dataset.selectOrg;
        renderOrgsView();
      }
    });

    document.getElementById("drawerCloseBtn").addEventListener("click", closeDrawer);
    document.getElementById("drawerBackdrop").addEventListener("click", closeDrawer);
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".cselect")) closeAllCustomSelects(null);
    });
    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openCmdPalette();
        return;
      }
      if (!isTyping && e.key === "/") {
        e.preventDefault();
        openCmdPalette();
        return;
      }
      if (e.key === "Escape") {
        closeCmdPalette();
        closeDrawer();
        closeAllCustomSelects(null);
      }
    });
  }

  async function bootstrap() {
    try {
      DATA = await loadData();
      indexMaps();
      MIN_ARCHIVE_MS = Date.UTC(DATA.meta?.min_year || 2017, 0, 1);
      MAX_ARCHIVE_MS = Date.UTC(DATA.meta?.max_year || 2026, 11, 31);

      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      let savedLang = null;
      try { savedLang = localStorage.getItem("modelepoch_locale"); } catch (_) {}
      const initLang = urlLang || savedLang || "zh-CN";
      state.locale = I18N[initLang] ? initLang : "zh-CN";
      document.getElementById("localeSelect").value = state.locale;

      bindEvents();
      applyStaticTranslations();
      updateSidebarWorkspaceClass();

      if (window.ModelEpochUniverse) {
        universeCtrl = window.ModelEpochUniverse.create({
          getData: () => DATA,
          getLocale: () => state.locale,
          getTheme: () => document.documentElement.getAttribute("data-theme") || "dark",
          getOrg: (id) => ORGS_MAP[id],
          getModel: (id) => MODELS_MAP[id],
          tField,
          ui,
          escapeHtml,
          statusDot,
          onJumpChronicle: jumpFromUniverseToChronicle,
          onSelectNode: (key) => {
            if (!key && window.location.hash) updateUrlHash("");
          },
          onShareNode: (key) => {
            if (key.startsWith("md:")) copyDirectLink(`model=${encodeURIComponent(key.slice(3))}`);
            else if (key.startsWith("ev:")) copyDirectLink(`event=${encodeURIComponent(key.slice(3))}`);
          },
        });
        universeCtrl.init();
      }

      applyInitialHashRoute();
    } catch (err) {
      console.error(err);
      document.getElementById("timelineContainer").innerHTML =
        `<div class="gantt-card" style="color:var(--accent-rose);">Failed to load archive data. Run <code>python scripts/build.py</code> first.</div>`;
    }
  }

  bootstrap();
})();
