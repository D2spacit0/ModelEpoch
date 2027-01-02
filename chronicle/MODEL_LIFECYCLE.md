# 生死簿 · 全球模型全生命周期与退役墓碑（Model Lifecycle）

> 追踪标志性基础模型从「预告/开源/上线」到「宣布弃用」直至「正式停服退役」的完整生命轨迹。
> 返回导航：[README 总序](../README.md) ｜ [本纪 · 大模型主线](./LLM_TIMELINE.md) ｜ [外篇 · 跨模态与科学](./BEYOND_LLM.md) ｜ [世家 · 全球厂商志](./ORGS_CHRONICLE.md)

**全库概览**：共收录 **132** 款代表性模型 —— 🟢 现役 **92** ｜ 🟡 弃用过渡 **20** ｜ 🪦 已退役 **16** ｜ 🔵 预览 **4**  
**开放度分布**：闭源商用 **68** ｜ 开放权重 **41** ｜ 标准开源 **23**

## 标志性模型服役周期全景（Mermaid 甘特图）

```mermaid
gantt
    title 代表性大模型发布与退役时间跨度
    dateFormat YYYY-MM-DD
    axisFormat %Y-%m
    section OpenAI
    GPT-3 / text-davinci-003 :done, 2020-06-11, 2024-01-04
    GPT-4 （0314 初代旗舰） :done, 2023-03-14, 2026-03-26
    GPT-4o （Omni） :done, 2024-05-13, 2026-02-13
    GPT-4.5 Preview （Orion） :done, 2025-02-27, 2025-07-14
    Sora / Sora 2 :done, 2024-12-09, 2026-09-24
    GPT-5 :crit, 2025-08-07, 2027-01-02
    GPT-6 （Astra / Sol / Luna / Cyber） :active, 2026-09-04, 2027-01-02
    section Anthropic
    Claude 1 :done, 2023-03-14, 2024-11-06
    Claude 2 / 2.1 :done, 2023-07-11, 2025-07-21
    Claude 3 Opus :done, 2024-03-04, 2026-01-05
    Claude 3.5 Sonnet :done, 2024-06-20, 2025-10-22
    Claude Mythos 5 & Fable 5 :active, 2026-06-09, 2027-01-02
    Claude 5.5 （Opus / Sonnet / Haiku） :active, 2026-09-22, 2027-01-02
    section Google & 开源旗舰
    Gemini 1.0 （Ultra / Pro / Nano） :done, 2023-12-06, 2025-04-29
    Gemini 1.5 Pro :done, 2024-04-09, 2025-09-29
    Gemini 4 Argon :done, 2026-10-13, 2026-11-10
    Gemini 4 （Carbon / Hydrogen / Neon） :active, 2026-11-10, 2027-01-02
    DeepSeek-V4 （Flash 284B / Pro 1.6T） :active, 2026-07-31, 2027-01-02
    Kimi K3 （2.8T） & K3.1 Pro :active, 2026-07-16, 2027-01-02
    Qwen4-35B-A3B :active, 2026-12-03, 2027-01-02
```

---

## 🪦 退役模型墓碑录（Sunset Hall）

这里陈列着已经完成历史使命、正式从官方 API 或核心产品退役（或完成代际封存）的功勋模型：

### 🪦 Gemini 4 Argon（Google DeepMind）
- **生卒节点**：上线 `2026-10-13` → 宣布弃用 `—` → 退役 `2026-11-10` （服役 **28** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`Gemini 4 (Carbon / Hydrogen / Neon)`
- **历史定位**：Gemini 4 系列首发架构，一举将单次输出上限从 64K 拉升至惊人的 100 万 Token；公开发布仅四周即因 Carbon 上线而迅速停产退场。

> **墓志铭**：服役不到一个月便光速退位的先遣型号——但『单次输出百万 Token』这道大门一旦推开，代码与长报告生成便再也回不到过去了。

- **档案信源**：[Gemini 4 Argon - Model Card](https://deepmind.google/models/model-cards/gemini-4-argon/)

### 🪦 Sora / Sora 2（OpenAI）
- **生卒节点**：上线 `2024-12-09` → 宣布弃用 `2026-03-24` → 退役 `2026-09-24` （服役 **654** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`—`
- **历史定位**：曾以 60 秒 DiT 演示片震动全球影视界并获迪士尼 10 亿美元授权合作；但在视频生成算力成本与版权泥潭夹击下，OpenAI 于 2026 年 4 月 26 日关闭 App、9 月 24 日彻底关停 API，Sora 品牌就此终结。

> **墓志铭**：高开到震动好莱坞，收尾到连同十亿美元迪士尼大单一起果断清盘——Sora 短短两年的兴衰，是独立视频模型商业经济学的最残酷样本。

- **档案信源**：[Sora (text-to-video model) - Discontinuation](https://en.wikipedia.org/wiki/Sora_(text-to-video_model))

### 🪦 GPT-4 (0314 初代旗舰)（OpenAI）
- **生卒节点**：上线 `2023-03-14` → 宣布弃用 `2023-06-13` → 退役 `2026-03-26` （服役 **1108** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`GPT-4 Turbo`
- **历史定位**：定义一代智力标杆的初代 GPT-4 快照；2023 年 6 月即宣布弃用，但因社区强烈依赖而屡次延期，最终定档 2026 年 3 月告别 API。

> **墓志铭**：开发者心中永远的『白月光满血版』——它被反复续命近三年，折射出人们对新版本『变懒』的集体焦虑。

- **档案信源**：[GPT-4 - OpenAI](https://openai.com/index/gpt-4/) · [OpenAI API Deprecations](https://platform.openai.com/docs/deprecations)

### 🪦 GPT-4o (Omni)（OpenAI）
- **生卒节点**：上线 `2024-05-13` → 宣布弃用 `—` → 退役 `2026-02-13` （服役 **641** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`GPT-5`
- **历史定位**：首个端到端统一文本、视觉与音频的原生多模态旗舰；2025 年 3 月原生生图引发全球刷屏，2026 年 2 月 13 日正式从 ChatGPT 消费端退役（API 独立维护）。

> **墓志铭**：因 GPT-5 上线被下架后，全球用户的怀旧抗议一度迫使它『复活返场』——它是人类历史上第一个让大众产生强烈告别情绪的 AI 模型。

- **档案信源**：[Hello GPT-4o - OpenAI](https://openai.com/index/hello-gpt-4o/) · [Retiring GPT-4o and legacy models in ChatGPT](https://openai.com/index/retiring-gpt-4o-and-older-models/)

### 🪦 Claude 3 Opus（Anthropic）
- **生卒节点**：上线 `2024-03-04` → 宣布弃用 `2025-06-30` → 退役 `2026-01-05` （服役 **672** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`Claude 4 (Opus 4 / Sonnet 4)`
- **历史定位**：首次在多项权威基准与人类盲测榜正面击败 GPT-4 的一代旗舰；2026 年 1 月 5 日正式从 API 退役。

> **墓志铭**：它亲手终结了『GPT-4 独孤求败』的一整年王朝，更因富有灵性与幽默感的表达，成了无数写作者的意难平。

- **档案信源**：[Introducing the next generation of Claude](https://www.anthropic.com/news/claude-3-family) · [Anthropic Model Deprecations](https://docs.anthropic.com/en/docs/about-claude/model-deprecations)

### 🪦 Claude 3.5 Sonnet（Anthropic）
- **生卒节点**：上线 `2024-06-20` → 宣布弃用 `2025-08-13` → 退役 `2025-10-22` （服役 **489** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`Claude 3.7 Sonnet`
- **历史定位**：以中杯之身全面超越自家大杯 Opus，搭配 Artifacts 与 2024 年 10 月更新的 Computer Use，引爆 Cursor 等 AI 编程革命。

> **墓志铭**：堪称 2024 年程序员圈的『一代神机』——是它让写代码从逐行手敲，真正转向了与 AI 结对重构。

- **档案信源**：[Claude 3.5 Sonnet - Anthropic](https://www.anthropic.com/news/claude-3-5-sonnet)

### 🪦 Gemini 1.5 Pro（Google DeepMind）
- **生卒节点**：上线 `2024-04-09` → 宣布弃用 `—` → 退役 `2025-09-29` （服役 **538** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`Gemini 2.5 Pro`
- **历史定位**：采用稀疏 MoE 架构，率先在生产环境实现 100 万（最高 200 万）Token 原生多模态超长上下文，可直接消化整部电影与代码库；2025 年 9 月起陆续停服。

> **墓志铭**：单枪匹马把大模型的『记忆容量』直接翻了近十倍，让 RAG 社区第一次认真思考『还要不要切片检索』。

- **档案信源**：[Our next-generation model: Gemini 1.5](https://blog.google/technology/ai/google-gemini-next-generation-model-february-2024/)

### 🪦 Claude 2 / 2.1（Anthropic）
- **生卒节点**：上线 `2023-07-11` → 宣布弃用 `2025-01-21` → 退役 `2025-07-21` （服役 **741** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`Claude 3.5 Sonnet`
- **历史定位**：率先将商用上下文窗口推向 100K（2.1 版本达 200K），2025 年 7 月 21 日与 Claude 3 Sonnet 一同正式退役。

> **墓志铭**：在大家都还在 4K/8K 上下文里精打细算的 2023 年，它第一个让用户敢把一整本小说直接甩进对话框。

- **档案信源**：[Claude 2 - Anthropic](https://www.anthropic.com/news/claude-2) · [Anthropic Model Deprecations](https://docs.anthropic.com/en/docs/about-claude/model-deprecations)

### 🪦 GPT-4.5 Preview (Orion)（OpenAI）
- **生卒节点**：上线 `2025-02-27` → 宣布弃用 `2025-04-14` → 退役 `2025-07-14` （服役 **137** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`GPT-4.1`
- **历史定位**：OpenAI 宣称的最后一个纯非推理超大规模预训练旗舰，API 定价极高，发布 46 天即宣布弃用，仅服役 137 天便退出 API。

> **墓志铭**：它是『纯靠把无监督预训练越做越大』旧路线的悲壮绝唱——极其聪慧细腻，却也贵到连创造者自己都不愿久留。

- **档案信源**：[Introducing GPT-4.5 - OpenAI](https://openai.com/index/introducing-gpt-4-5/)

### 🪦 Gemini 1.0 (Ultra / Pro / Nano)（Google DeepMind）
- **生卒节点**：上线 `2023-12-06` → 宣布弃用 `2025-02-15` → 退役 `2025-04-29` （服役 **510** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`Gemini 2.0 Flash`
- **历史定位**：Google Brain 与 DeepMind 合并后的首代原生多模态架构成果，涵盖云端旗舰到端侧 Nano；1.0 Pro 已于 2025 年 4 月停服。

> **墓志铭**：发布初期因演示剪辑争议背负质疑，但它打通的原生多模态与 TPU 全栈工程，为后来 Gemini 的逆袭埋下伏笔。

- **档案信源**：[Introducing Gemini: our largest and most capable AI model](https://blog.google/technology/ai/google-gemini-ai/)

### 🪦 Claude 1（Anthropic）
- **生卒节点**：上线 `2023-03-14` → 宣布弃用 `2024-09-04` → 退役 `2024-11-06` （服役 **603** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`Claude 3.5 Sonnet`
- **历史定位**：Anthropic 首代对外商用模型，基于宪法 AI（Constitutional AI）对齐，以自然温润的文风与低幻觉率崭露头角。

> **墓志铭**：选在与 GPT-4 同一天亮相，当时声量几乎被完全盖过，谁也没料到它背后的团队两年后会统治 AI 编程赛道。

- **档案信源**：[Introducing Claude - Anthropic](https://www.anthropic.com/news/introducing-claude) · [Anthropic Model Deprecations](https://docs.anthropic.com/en/docs/about-claude/model-deprecations)

### 🪦 GPT-3 / text-davinci-003（OpenAI）
- **生卒节点**：上线 `2020-06-11` → 宣布弃用 `2023-07-06` → 退役 `2024-01-04` （服役 **1302** 天）
- **开放属性**：闭源商用 ｜ **继任者**：`GPT-3.5 Turbo`
- **历史定位**：1750 亿参数展现上下文少样本涌现能力；其 RLHF 衍生版 text-davinci-003 于 2024 年 1 月 4 日正式停服下线。

> **墓志铭**：随 text-davinci-003 熄火落幕的，是开发者用文本续写硬拗 Prompt 的古典时代。

- **档案信源**：[GPT-4 API general availability and deprecation of older models](https://openai.com/index/gpt-4-api-general-availability/)

### 🪦 LLaMA (LLaMA 1)（Meta（Superintelligence Labs））
- **生卒节点**：上线 `2023-02-24` → 宣布弃用 `—` → 退役 `历史封存（开源/早期权重）` 
- **开放属性**：开放权重（含自定义许可） ｜ **继任者**：`Llama 2 (7B / 13B / 70B)`
- **历史定位**：涵盖 7B 至 65B 参数，原仅限学术研究申请；发布一周后磁力链接外泄，意外引爆全球开源微调与本地推理狂潮。

> **墓志铭**：人类开源史上最具戏剧性的『普罗米修斯盗火』事件——一个磁力链接，直接催生了整个开源 LLM 宇宙。

- **档案信源**：[Introducing LLaMA: A foundational, 65-billion-parameter large language model](https://ai.meta.com/blog/large-language-model-llama-meta-ai/)

### 🪦 GPT-2 (1.5B)（OpenAI）
- **生卒节点**：上线 `2019-11-05` → 宣布弃用 `—` → 退役 `历史封存（开源/早期权重）` 
- **开放属性**：开源（OSI 标准协议） ｜ **继任者**：`—`
- **历史定位**：15 亿参数，因担忧被滥用而分阶段发布；也是 OpenAI 在 2025 年之前最后一次公开完整模型权重。

> **墓志铭**：当年号称『危险到不敢开源』的 1.5B 模型，后来成了初学者在笔记本上复现训练的入门玩具。

- **档案信源**：[GPT-2: 1.5B release - OpenAI](https://openai.com/index/gpt-2-1-5b-release/)

### 🪦 BERT（Google DeepMind）
- **生卒节点**：上线 `2018-10-11` → 宣布弃用 `—` → 退役 `历史封存（开源/早期权重）` 
- **开放属性**：开源（OSI 标准协议） ｜ **继任者**：`—`
- **历史定位**：基于 Transformer Encoder 双向掩码语言建模，横扫 11 项 NLP 基准，统治搜索与传统自然语言理解数年。

> **墓志铭**：在生成式 Decoder-only 一统天下之前，BERT 才是那个把 NLP 工业界带入『预训练时代』的真正王者。

- **档案信源**：[BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805)

### 🪦 GPT-1（OpenAI）
- **生卒节点**：上线 `2018-06-11` → 宣布弃用 `—` → 退役 `历史封存（开源/早期权重）` 
- **开放属性**：开放权重（含自定义许可） ｜ **继任者**：`—`
- **历史定位**：1.17 亿参数，首次验证『大规模无监督生成式预训练 + 有监督微调』的 Decoder-only 路线。

> **墓志铭**：今天连手机里的输入法模型都比它大，但正是它定下了此后整个 GPT 家族的基因。

- **档案信源**：[Improving Language Understanding by Generative Pre-Training](https://openai.com/index/language-unsupervised/)

---

## 全量模型生命周期总表

| 模型名称 | 所属厂商 | 轨道 | 模态定位 | 开放程度 | 当前状态 | 发布/开源日 | 宣布弃用日 | 正式下线日 | 继任者 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **GPT-1** | OpenAI | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🪦 已退役下线 | `2018-06-11` | `—` | `—` | — |
| **BERT** | Google DeepMind | 本纪 | 文本语言 | 开源（OSI 标准协议） | 🪦 已退役下线 | `2018-10-11` | `—` | `—` | — |
| **GPT-2 (1.5B)** | OpenAI | 本纪 | 文本语言 | 开源（OSI 标准协议） | 🪦 已退役下线 | `2019-11-05` | `—` | `—` | — |
| **GPT-3 / text-davinci-003** | OpenAI | 本纪 | 文本语言 | 闭源商用 | 🪦 已退役下线 | `2020-06-11` | `2023-07-06` | `2024-01-04` | GPT-3.5 Turbo |
| **AlphaFold 2** | Google DeepMind | 外篇 | AI4Science | 开源（OSI 标准协议） | 🟢 现役 | `2021-07-15` | `—` | `—` | AlphaFold 3 |
| **Midjourney (V1 → V6+)** | Midjourney | 外篇 | 图像生成 | 闭源商用 | 🟢 现役 | `2022-07-12` | `—` | `—` | — |
| **Stable Diffusion 1.4 / 1.5** | Stability AI | 外篇 | 图像生成 | 开放权重（含自定义许可） | 🟡 已弃用（过渡期） | `2022-08-22` | `—` | `—` | FLUX.1 & FLUX.2 |
| **Whisper** | OpenAI | 外篇 | 语音/音乐 | 开源（OSI 标准协议） | 🟢 现役 | `2022-09-21` | `—` | `—` | — |
| **LLaMA (LLaMA 1)** | Meta（Superintelligence Labs） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🪦 已退役下线 | `2023-02-24` | `—` | `—` | Llama 2 (7B / 13B / 70B) |
| **GPT-3.5 Turbo** | OpenAI | 本纪 | 文本语言 | 闭源商用 | 🟡 已弃用（过渡期） | `2023-03-01` | `2024-07-18` | `—` | GPT-4o mini |
| **Claude 1** | Anthropic | 本纪 | 文本语言 | 闭源商用 | 🪦 已退役下线 | `2023-03-14` | `2024-09-04` | `2024-11-06` | Claude 3.5 Sonnet |
| **GPT-4 (0314 初代旗舰)** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🪦 已退役下线 | `2023-03-14` | `2023-06-13` | `2026-03-26` | GPT-4 Turbo |
| **ChatGLM-6B** | 智谱 AI（Z.ai / GLM） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟡 已弃用（过渡期） | `2023-03-14` | `—` | `—` | — |
| **文心一言 (ERNIE Bot)** | 百度（文心 ERNIE） | 本纪 | 文本语言 | 闭源商用 | 🟢 现役 | `2023-03-16` | `—` | `—` | — |
| **Runway Gen-2 → Gen-4** | Runway | 外篇 | 视频生成 | 闭源商用 | 🟢 现役 | `2023-06-07` | `—` | `—` | — |
| **Claude 2 / 2.1** | Anthropic | 本纪 | 文本语言 | 闭源商用 | 🪦 已退役下线 | `2023-07-11` | `2025-01-21` | `2025-07-21` | Claude 3.5 Sonnet |
| **Llama 2 (7B / 13B / 70B)** | Meta（Superintelligence Labs） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟡 已弃用（过渡期） | `2023-07-18` | `—` | `—` | Llama 3 & Llama 3.1 (最高 405B) |
| **Qwen-7B（通义千问初代开源）** | 阿里云（通义千问 Qwen） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟡 已弃用（过渡期） | `2023-08-03` | `—` | `—` | Qwen2.5 全系列 |
| **Mistral 7B** | Mistral AI | 本纪 | 文本语言 | 开源（OSI 标准协议） | 🟡 已弃用（过渡期） | `2023-09-27` | `—` | `—` | Mistral Small 4 & Large 3 |
| **Gemini 1.0 (Ultra / Pro / Nano)** | Google DeepMind | 本纪 | 原生多模态 | 闭源商用 | 🪦 已退役下线 | `2023-12-06` | `2025-02-15` | `2025-04-29` | Gemini 2.0 Flash |
| **Claude 3 Opus** | Anthropic | 本纪 | 原生多模态 | 闭源商用 | 🪦 已退役下线 | `2024-03-04` | `2025-06-30` | `2026-01-05` | Claude 4 (Opus 4 / Sonnet 4) |
| **Suno v3** | Suno | 外篇 | 语音/音乐 | 闭源商用 | 🟡 已弃用（过渡期） | `2024-03-21` | `—` | `—` | — |
| **Gemini 1.5 Pro** | Google DeepMind | 本纪 | 原生多模态 | 闭源商用 | 🪦 已退役下线 | `2024-04-09` | `—` | `2025-09-29` | Gemini 2.5 Pro |
| **GPT-4 Turbo** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🟡 已弃用（过渡期） | `2024-04-09` | `—` | `—` | GPT-4o (Omni) |
| **Llama 3 & Llama 3.1 (最高 405B)** | Meta（Superintelligence Labs） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2024-04-18` | `—` | `—` | — |
| **Microsoft Phi-3 → Phi-4 (含 Reasoning Vision)** | Microsoft | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2024-04-23` | `—` | `—` | — |
| **DeepSeek-V2** | DeepSeek（深度求索） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟡 已弃用（过渡期） | `2024-05-07` | `—` | `—` | DeepSeek-V3 / V3.1 / V3.2 |
| **AlphaFold 3** | Google DeepMind | 外篇 | AI4Science | 开放权重（含自定义许可） | 🟢 现役 | `2024-05-08` | `—` | `—` | — |
| **GPT-4o (Omni)** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🪦 已退役下线 | `2024-05-13` | `—` | `2026-02-13` | GPT-5 |
| **宇树 Unitree G1 人形机器人平台** | 宇树科技（Unitree Robotics） | 外篇 | 世界模型 | 开放权重（含自定义许可） | 🟢 现役 | `2024-05-13` | `—` | `—` | — |
| **可灵（Kling 1.0 → 4.0）** | 快手（可灵 Kling） | 外篇 | 视频生成 | 闭源商用 | 🟢 现役 | `2024-06-06` | `—` | `—` | — |
| **Claude 3.5 Sonnet** | Anthropic | 本纪 | 原生多模态 | 闭源商用 | 🪦 已退役下线 | `2024-06-20` | `2025-08-13` | `2025-10-22` | Claude 3.7 Sonnet |
| **GPT-4o mini** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2024-07-18` | `—` | `—` | — |
| **FLUX.1 & FLUX.2** | Black Forest Labs | 外篇 | 图像生成 | 开源（OSI 标准协议） | 🟢 现役 | `2024-08-01` | `—` | `—` | FLUX.3 (Image / Video / Action) |
| **Qwen2.5 全系列** | 阿里云（通义千问 Qwen） | 本纪 | 文本语言 | 开源（OSI 标准协议） | 🟢 现役 | `2024-09-19` | `—` | `—` | Qwen3 混合推理系列 |
| **OpenAI o1 (o1-preview / o1)** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2024-12-05` | `—` | `—` | OpenAI o3 & o4-mini |
| **Sora / Sora 2** | OpenAI | 外篇 | 视频生成 | 闭源商用 | 🪦 已退役下线 | `2024-12-09` | `2026-03-24` | `2026-09-24` | — |
| **DeepSeek-V3 / V3.1 / V3.2** | DeepSeek（深度求索） | 本纪 | 文本语言 | 开源（OSI 标准协议） | 🟢 现役 | `2024-12-26` | `—` | `—` | DeepSeek-V4 (Flash 284B / Pro 1.6T) |
| **Kokoro-82M (开源轻量语音)** | 全球开源社区（llama.cpp / vLLM 等） | 外篇 | 语音/音乐 | 开源（OSI 标准协议） | 🟢 现役 | `2024-12-26` | `—` | `—` | — |
| **DeepSeek-R1** | DeepSeek（深度求索） | 本纪 | 深度推理 | 开源（OSI 标准协议） | 🟢 现役 | `2025-01-20` | `—` | `—` | DeepSeek-V4 (Flash 284B / Pro 1.6T) |
| **Gemini 2.0 Flash** | Google DeepMind | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2025-02-05` | `—` | `—` | — |
| **Grok 3** | SpaceXSI（原 xAI） | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2025-02-17` | `—` | `—` | Grok 4 & Grok 4 Fast |
| **Figure Helix 01 / 02 (具身 VLA)** | Figure AI | 外篇 | 世界模型 | 闭源商用 | 🟢 现役 | `2025-02-20` | `—` | `—` | — |
| **Claude 3.7 Sonnet** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2025-02-24` | `—` | `—` | — |
| **GPT-4.5 Preview (Orion)** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🪦 已退役下线 | `2025-02-27` | `2025-04-14` | `2025-07-14` | GPT-4.1 |
| **Cohere Command A & Command A+** | Cohere | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2025-03-13` | `—` | `—` | — |
| **Llama 4 (Scout / Maverick)** | Meta（Superintelligence Labs） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟡 已弃用（过渡期） | `2025-04-05` | `—` | `—` | Muse Spark / Muse Wonder |
| **GPT-4.1** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2025-04-14` | `—` | `—` | — |
| **OpenAI o3 & o4-mini** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2025-04-16` | `—` | `—` | — |
| **Qwen3 混合推理系列** | 阿里云（通义千问 Qwen） | 本纪 | 深度推理 | 开源（OSI 标准协议） | 🟢 现役 | `2025-04-29` | `—` | `—` | Qwen3.5 / Qwen3.8-Max (2.4T) |
| **AlphaEvolve** | Google DeepMind | 外篇 | AI4Science | 闭源商用 | 🟢 现役 | `2025-05-14` | `—` | `—` | — |
| **Veo 3** | Google DeepMind | 外篇 | 视频生成 | 闭源商用 | 🟢 现役 | `2025-05-20` | `—` | `—` | — |
| **Claude 4 (Opus 4 / Sonnet 4)** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2025-05-22` | `—` | `—` | Claude 4.5 (Sonnet / Haiku / Opus) |
| **Gemini 2.5 Pro** | Google DeepMind | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2025-06-17` | `—` | `—` | — |
| **Grok 4 & Grok 4 Fast** | SpaceXSI（原 xAI） | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2025-07-09` | `—` | `—` | Grok 4.5 |
| **Kimi K2 / K2 Thinking / K2.5** | 月之暗面（Moonshot AI） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2025-07-11` | `—` | `—` | Kimi K3 (2.8T) & K3.1 Pro |
| **通义万相 Wan2.2 (开源视频家族)** | 阿里云（通义千问 Qwen） | 外篇 | 视频生成 | 开源（OSI 标准协议） | 🟢 现役 | `2025-07-28` | `—` | `—` | — |
| **Genie 2 / Genie 3** | Google DeepMind | 外篇 | 世界模型 | 闭源商用 | 🔵 研究预览 | `2025-08-05` | `—` | `—` | — |
| **gpt-oss-120b / 20b** | OpenAI | 本纪 | 深度推理 | 开源（OSI 标准协议） | 🟢 现役 | `2025-08-05` | `—` | `—` | — |
| **GPT-5** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2025-08-07` | `—` | `—` | GPT-5.1 / GPT-5.2 |
| **Nano Banana (1 → 2.1)** | Google DeepMind | 外篇 | 图像生成 | 闭源商用 | 🟢 现役 | `2025-08-26` | `—` | `—` | — |
| **Claude 4.5 (Sonnet / Haiku / Opus)** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2025-09-29` | `—` | `—` | Claude 4.6 (Opus 4.6 / Sonnet 4.6) |
| **SAM 3 (Segment Anything 3)** | Meta（Superintelligence Labs） | 外篇 | 图像生成 | 开放权重（含自定义许可） | 🟢 现役 | `2025-11-07` | `—` | `—` | — |
| **Gemini 3 (Pro / Deep Think / Flash)** | Google DeepMind | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2025-11-18` | `—` | `—` | Gemini 3.1 Pro & 3.5–3.8 Flash |
| **GPT-5.1 / GPT-5.2** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2025-12-11` | `—` | `—` | GPT-5.3-Codex & GPT-5.5 (Spud) |
| **AlphaGenome** | Google DeepMind | 外篇 | AI4Science | 开放权重（含自定义许可） | 🟢 现役 | `2026-01-28` | `—` | `—` | — |
| **Seedance 2.0** | 字节跳动（Seed / 豆包） | 外篇 | 视频生成 | 闭源商用 | 🟢 现役 | `2026-02-01` | `—` | `—` | — |
| **Claude 4.6 (Opus 4.6 / Sonnet 4.6)** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-02-05` | `—` | `—` | Claude Mythos 5 & Fable 5 |
| **GLM-5 → GLM-5.3 (743B)** | 智谱 AI（Z.ai / GLM） | 本纪 | 深度推理 | 开源（OSI 标准协议） | 🟢 现役 | `2026-02-12` | `—` | `—` | GLM-5.4 |
| **Gemini 3.1 Pro & 3.5–3.8 Flash** | Google DeepMind | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-02-19` | `—` | `—` | Gemini 4 (Carbon / Hydrogen / Neon) |
| **GPT-5.3-Codex & GPT-5.5 (Spud)** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2026-02-24` | `—` | `—` | GPT-5.4 / GPT-5.5 / GPT-5.6 |
| **Mistral Small 4 & Large 3** | Mistral AI | 本纪 | 原生多模态 | 开源（OSI 标准协议） | 🟢 现役 | `2026-03-01` | `—` | `—` | Mistral Large 4 (1T-A52B) |
| **GPT-5.4 / GPT-5.5 / GPT-5.6** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2026-03-05` | `—` | `—` | GPT-6 (Astra / Sol / Luna / Cyber) |
| **Google Lyria 3 Pro** | Google DeepMind | 外篇 | 语音/音乐 | 闭源商用 | 🟢 现役 | `2026-03-30` | `—` | `—` | Lyria 4 |
| **Gemma 4 (E2B / E4B / 12B / 26B MoE / 31B)** | Google DeepMind | 本纪 | 原生多模态 | 开源（OSI 标准协议） | 🟢 现役 | `2026-04-02` | `—` | `—` | — |
| **Muse Spark / Muse Wonder** | Meta（Superintelligence Labs） | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2026-04-08` | `—` | `—` | — |
| **MiniMax-M3 & MiniMax-H3** | MiniMax（稀宇科技） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-06-02` | `—` | `—` | MiniMax M4 (2.74T-A66B) |
| **NVIDIA Nemotron 3 Ultra & 3.5 Super VL** | NVIDIA | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-06-04` | `—` | `—` | — |
| **Claude Mythos 5 & Fable 5** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-06-09` | `—` | `—` | Claude Fable 5.2 |
| **Claude 5 (Opus 4.8 / Sonnet 5 / Opus 5)** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-06-30` | `—` | `—` | Claude 5.5 (Opus / Sonnet / Haiku) |
| **Grok 4.5** | SpaceXSI（原 xAI） | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2026-07-08` | `—` | `—` | Grok 4.6 & Grok 4.7 |
| **Inkling (975B) & Inkling-2** | Thinking Machines Lab | 本纪 | 原生多模态 | 开源（OSI 标准协议） | 🟢 现役 | `2026-07-15` | `—` | `—` | — |
| **Kimi K3 (2.8T) & K3.1 Pro** | 月之暗面（Moonshot AI） | 本纪 | 深度推理 | 开放权重（含自定义许可） | 🟢 现役 | `2026-07-16` | `—` | `—` | — |
| **FLUX.3 (Image / Video / Action)** | Black Forest Labs | 外篇 | 世界模型 | 开源（OSI 标准协议） | 🟢 现役 | `2026-07-23` | `—` | `—` | — |
| **Lightricks LTX-2.5 (开源视频爆款)** | 全球开源社区（llama.cpp / vLLM 等） | 外篇 | 视频生成 | 开放权重（含自定义许可） | 🟢 现役 | `2026-07-23` | `—` | `—` | — |
| **DeepSeek-V4 (Flash 284B / Pro 1.6T)** | DeepSeek（深度求索） | 本纪 | 深度推理 | 开源（OSI 标准协议） | 🟢 现役 | `2026-07-31` | `—` | `—` | DeepSeek-V4.1-Flash |
| **Qwen3.5 / Qwen3.8-Max (2.4T)** | 阿里云（通义千问 Qwen） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-08-03` | `—` | `—` | Qwen4-Max |
| **Muse Glimmer (30B) & Muse Spark Open (816B)** | Meta（Superintelligence Labs） | 本纪 | 原生多模态 | 开源（OSI 标准协议） | 🟢 现役 | `2026-08-10` | `—` | `—` | — |
| **ByteDance Seed 2.1 Turbo** | 字节跳动（Seed / 豆包） | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2026-08-12` | `—` | `—` | — |
| **Grok 4.6 & Grok 4.7** | SpaceXSI（原 xAI） | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-08-12` | `—` | `—` | Grok 5 |
| **GPT-6 (Astra / Sol / Luna / Cyber)** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-09-04` | `—` | `—` | GPT-6.1 (Sol / Terra) |
| **DeepSeek-V4.1-Flash** | DeepSeek（深度求索） | 本纪 | 原生多模态 | 开源（OSI 标准协议） | 🟢 现役 | `2026-09-10` | `—` | `—` | — |
| **Claude 5.5 (Opus / Sonnet / Haiku)** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-09-22` | `—` | `—` | Claude 5.6 (Opus 5.6 / Sonnet 5.6) |
| **GPT-6.1 (Sol / Terra)** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-09-29` | `—` | `—` | GPT-6.2 (Astra & Sol) |
| **Gemini 4 Argon** | Google DeepMind | 本纪 | 深度推理 | 闭源商用 | 🪦 已退役下线 | `2026-10-13` | `—` | `2026-11-10` | Gemini 4 (Carbon / Hydrogen / Neon) |
| **Mistral Large 4 (1T-A52B)** | Mistral AI | 本纪 | 深度推理 | 开放权重（含自定义许可） | 🟢 现役 | `2026-10-29` | `—` | `—` | — |
| **腾讯混元 Hy4 & Hy4 Flash** | 腾讯（混元 Hy / Hunyuan） | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-11-04` | `—` | `—` | — |
| **Claude Fable 5.2** | Anthropic | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-11-09` | `—` | `—` | — |
| **ERNIE-5.5 Flash (280B)** | 百度（文心 ERNIE） | 本纪 | 深度推理 | 开放权重（含自定义许可） | 🟢 现役 | `2026-11-10` | `—` | `—` | — |
| **Gemini 4 (Carbon / Hydrogen / Neon)** | Google DeepMind | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-11-10` | `—` | `—` | — |
| **Qwen4-Max** | 阿里云（通义千问 Qwen） | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2026-11-16` | `—` | `—` | — |
| **GPT-6.2 (Astra & Sol)** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🟡 已弃用（过渡期） | `2026-11-17` | `—` | `—` | GPT-6.3 Astra |
| **Step-5 (600B-A27B)** | 阶跃星辰（StepFun） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-11-30` | `—` | `—` | — |
| **Amazon Ergo 1.0 (1.1T-A55B)** | Amazon（AWS / Ergo） | 本纪 | 深度推理 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-01` | `—` | `—` | — |
| **GLM-5.4** | 智谱 AI（Z.ai / GLM） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-02` | `—` | `—` | — |
| **Qwen4-35B-A3B** | 阿里云（通义千问 Qwen） | 本纪 | 深度推理 | 开源（OSI 标准协议） | 🟢 现役 | `2026-12-03` | `—` | `—` | — |
| **MiniMax M4 (2.74T-A66B)** | MiniMax（稀宇科技） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-03` | `—` | `—` | — |
| **Magenta Realtime 3** | Google DeepMind | 外篇 | 语音/音乐 | 开源（OSI 标准协议） | 🟢 现役 | `2026-12-07` | `—` | `—` | — |
| **Dexter-1 0.8B** | 全球开源社区（llama.cpp / vLLM 等） | 外篇 | 世界模型 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-10` | `—` | `—` | — |
| **GPT-6.3 Astra** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2026-12-11` | `—` | `—` | — |
| **ACE-Music V1 Flash** | 全球开源社区（llama.cpp / vLLM 等） | 外篇 | 语音/音乐 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-11` | `—` | `—` | — |
| **FLiTo** | 全球开源社区（llama.cpp / vLLM 等） | 外篇 | 图像生成 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-14` | `—` | `—` | — |
| **Lyria 4** | Google DeepMind | 外篇 | 语音/音乐 | 闭源商用 | 🟢 现役 | `2026-12-15` | `—` | `—` | — |
| **Gemini Titanium** | Google DeepMind | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-12-16` | `—` | `—` | — |
| **NemoChonk Nano 95B-A7B / Flash 422B-A24B (Preview)** | Mistral AI | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🔵 研究预览 | `2026-12-16` | `—` | `—` | — |
| **Caramel 2** | 全球开源社区（llama.cpp / vLLM 等） | 外篇 | 语音/音乐 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-16` | `—` | `—` | — |
| **Loyal-6GB** | 全球开源社区（llama.cpp / vLLM 等） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-16` | `—` | `—` | — |
| **Mistral 5 Nano / Flash** | Mistral AI | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-12-17` | `—` | `—` | — |
| **Relic-Y2K-20B-Chat** | 全球开源社区（llama.cpp / vLLM 等） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-17` | `—` | `—` | — |
| **Gemini Helium** | Google DeepMind | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2026-12-18` | `—` | `—` | — |
| **Nemotron-Labs-Cascade-3-30B-A3B** | NVIDIA | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-18` | `—` | `—` | — |
| **GPT-Live-1.2** | OpenAI | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2026-12-18` | `—` | `—` | — |
| **Claude 5.6 (Opus 5.6 / Sonnet 5.6)** | Anthropic | 本纪 | 原生多模态 | 闭源商用 | 🟢 现役 | `2026-12-21` | `—` | `—` | — |
| **GPT-6.2 Cyber** | OpenAI | 本纪 | 深度推理 | 闭源商用 | 🔵 研究预览 | `2026-12-21` | `—` | `—` | — |
| **GPT-Ada** | OpenAI | 外篇 | AI4Science | 闭源商用 | 🔵 研究预览 | `2026-12-21` | `—` | `—` | — |
| **Kimi K3.2 Flash** | 月之暗面（Moonshot AI） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-22` | `—` | `—` | — |
| **腾讯混元 Hy4.1 Flash** | 腾讯（混元 Hy / Hunyuan） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-22` | `—` | `—` | — |
| **Neutrino-2** | 全球开源社区（llama.cpp / vLLM 等） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-23` | `—` | `—` | — |
| **Ling-3.3-Flash** | 全球开源社区（llama.cpp / vLLM 等） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-24` | `—` | `—` | — |
| **MiniCPM-o 5.5** | 全球开源社区（llama.cpp / vLLM 等） | 本纪 | 原生多模态 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-28` | `—` | `—` | — |
| **River-1-Base** | 全球开源社区（llama.cpp / vLLM 等） | 本纪 | 文本语言 | 开放权重（含自定义许可） | 🟢 现役 | `2026-12-31` | `—` | `—` | — |
| **Grok 5** | SpaceXSI（原 xAI） | 本纪 | 深度推理 | 闭源商用 | 🟢 现役 | `2026-12-31` | `—` | `—` | — |
