# 外篇 · 跨模态与前沿科学模型编年（Beyond LLM）

> 大语言模型并非 AI 时代的唯一叙事。本卷独立记录图像生成、视频生成、语音与音乐、AI for Science（生命与物质科学）以及交互式世界模型的演进脉络，并标注与通用大模型合流共振的历史拐点。
> 返回导航：[README 总序](../README.md) ｜ [本纪 · 大模型主线](./LLM_TIMELINE.md) ｜ [生死簿 · 模型生命周期](./MODEL_LIFECYCLE.md) ｜ [世家 · 全球厂商志](./ORGS_CHRONICLE.md)

**当前收录**：共 **43** 条跨模态与科学节点（视频生成 **9** ｜ 科学智能 **8** ｜ 图像生成 **8** ｜ 语音与音乐 **5** ｜ 世界模型与具身 **5** ｜ 模型发布 **3** ｜ 范式论文 **2** ｜ 破圈与法规 **1** ｜ 能力标尺 **1** ｜ 模型退役 **1**）。

## 多模态与科学前沿演进脉络

```mermaid
flowchart TD
    T["2017 Transformer 自注意力底座"] --> SCI["科学智能: AlphaFold 2 (2020) → AlphaFold 3 (2024) → AlphaGenome (2026)"]
    T --> IMG["视觉生成: DALL-E/CLIP (2021) → SD/Midjourney (2022) → FLUX.1/2 (2024-25) → Nano Banana 1-2.1 (2025-26)"]
    T --> AUD["语音与音乐: Whisper 开源 (2022) → Suno v3 (2024) → MiniMax Music3 (2026)"]
    T --> VID["视频与具身世界: Sora 兴衰终结 (2024-26) → Veo 3 / Seedance 2.0 → FLUX.3 机器人 & Kling 4.0 4K (2026)"]
```

---

## 2017 年

#### `2017-06-12` ｜ Google 发表《Attention Is All You Need》，提出 Transformer 架构
- **定位**：🔥 **S级 · 纪元拐点** · `范式论文` · `🔗 主副双线共振`
- **相关主体**：Google DeepMind
- **史实**：Google Brain 与 Google Research 的八位研究者发表论文，摒弃循环神经网络（RNN）与卷积结构，完全依靠自注意力机制实现高度并行化序列建模，成为后续几乎全部大语言模型与现代多模态模型的共同地基。

> **史评**：现代 AI 的『创世纪』。讽刺又充满宿命感的是，论文的八位作者后来陆续离开 Google，亲手创办或主导了多家颠覆行业的新实验室。

- **信源**：[Attention Is All You Need (arXiv:1706.03762)](https://arxiv.org/abs/1706.03762)

---

## 2020 年

#### `2020-11-30` ｜ DeepMind 凭借 AlphaFold 2 攻克困扰学界 50 年的蛋白质折叠难题
- **定位**：🔥 **S级 · 纪元拐点** · `科学智能`
- **相关主体**：Google DeepMind ｜ **关联模型**：`AlphaFold 2`
- **史实**：AlphaFold 2 在 CASP14 蛋白质结构预测竞赛中达到接近实验测定的原子级精度，随后于 2021 年 7 月发表 Nature 论文并开源代码与数据库；2024 年 10 月，Demis Hassabis 与 John Jumper 因此荣获诺贝尔化学奖。

> **史评**：在大语言模型还没破圈的 2020 年，AI 就已经在生命科学皇冠上摘下了最耀眼的一颗明珠。

- **信源**：[AlphaFold: a solution to a 50-year-old grand challenge in biology](https://deepmind.google/discover/blog/alphafold-a-solution-to-a-50-year-old-grand-challenge-in-biology/)

---

## 2021 年

#### `2021-01-05` ｜ OpenAI 发布 DALL-E 与 CLIP，打通文本与视觉的跨模态语义桥梁
- **定位**：⭐ **A级 · 重要里程碑** · `图像生成`
- **相关主体**：OpenAI
- **史实**：DALL-E 展示了根据天马行空文字描述（如『牛油果形状的扶手椅』）直接合成图像的魔力；同期开源的对比学习模型 CLIP 则成为此后几乎所有扩散文生图模型的视觉-文本对齐基石。

> **史评**：大众记住了会画画的 DALL-E，而真正悄悄改变整个计算机视觉江湖的，是同日发布的配角 CLIP。

- **信源**：[DALL·E: Creating images from text - OpenAI](https://openai.com/index/dall-e/)

#### `2021-06-17` ｜ 微软发表 LoRA 论文，用『低秩适配』让消费级显卡也能微调百亿大模型
- **定位**：⭐ **A级 · 重要里程碑** · `范式论文` · `🔗 主副双线共振`
- **相关主体**：Microsoft
- **史实**：Edward Hu 等微软研究者提出低秩自适应（Low-Rank Adaptation），冻结原模型权重、仅训练极小规模低秩矩阵即可逼近全参微调效果，将微调显存占用削减数倍至上万倍，日后成为开源大模型与扩散视觉微调的通用标准。

> **史评**：没有 LoRA，开源大语言模型与 Stable Diffusion / FLUX 社区就不会有今天百花齐放的百万定制衍生生态。

- **信源**：[LoRA: Low-Rank Adaptation of Large Language Models (arXiv:2106.09685)](https://arxiv.org/abs/2106.09685)

---

## 2022 年

#### `2022-07-12` ｜ Midjourney 开启公开测试，用极致审美率先引爆 AI 绘画创作浪潮
- **定位**：⭐ **A级 · 重要里程碑** · `图像生成`
- **相关主体**：Midjourney ｜ **关联模型**：`Midjourney (V1 → V6+)`
- **史实**：Midjourney 通过 Discord 机器人向全球开放公测，迅速凭借极具电影感与插画质感的美学输出席卷艺术、游戏与设计界，并在同年 8 月因一幅参赛画作夺得科罗拉多州博览会头奖引发全球艺术版权激辩。

> **史评**：比 ChatGPT 早四个月，Midjourney 先一步让创意从业者感受到了生成式 AI 的震撼与职业焦虑。

- **信源**：[Midjourney Official](https://www.midjourney.com/)

#### `2022-08-22` ｜ Stability AI 公开释放 Stable Diffusion 权重，点燃全球开源视觉生态
- **定位**：🔥 **S级 · 纪元拐点** · `图像生成`
- **相关主体**：Stability AI、Runway、全球开源社区（llama.cpp / vLLM 等） ｜ **关联模型**：`Stable Diffusion 1.4 / 1.5`
- **史实**：基于慕尼黑大学与 Runway 提出的潜扩散模型（Latent Diffusion），Stability AI 向全球公开发布 Stable Diffusion 1.4 权重，首次让普通玩家在消费级显卡上自由生成高清图像，衍生出 WebUI、LoRA、ControlNet 与 ComfyUI 等庞大社区。

> **史评**：开源视觉革命的真正起点——它把图像生成从大厂黑盒里解放了出来，交到了百万独立开发者与艺术家手上。

- **信源**：[Stable Diffusion Public Release](https://stability.ai/news/stable-diffusion-public-release)

#### `2022-09-21` ｜ OpenAI 开源语音识别模型 Whisper，多语种转写跨入免费高精度时代
- **定位**：⭐ **A级 · 重要里程碑** · `语音与音乐`
- **相关主体**：OpenAI ｜ **关联模型**：`Whisper`
- **史实**：OpenAI 开源基于 68 万小时弱监督音频数据训练的端到端语音识别与翻译模型 Whisper，在复杂噪声与多口音场景下接近人类水平，迅速席卷全球字幕、会议与播客工具链。

> **史评**：极其罕见的一步到位型开源神器：发布几年后，它依然是无数本地语音工作流里雷打不动的默认组件。

- **信源**：[Introducing Whisper - OpenAI](https://openai.com/index/whisper/)

---

## 2023 年

#### `2023-03-20` ｜ Runway 发布 Gen-2，开启商用『文本直接生成视频』先河
- **定位**：⭐ **A级 · 重要里程碑** · `视频生成`
- **相关主体**：Runway ｜ **关联模型**：`Runway Gen-2 → Gen-4`
- **史实**：继 Gen-1 实现视频风格迁移后，Runway 公布可仅凭文本提示词或单张图片直接合成视频片段的 Gen-2 模型，并于同年 6 月向全球用户开放，迈出 AI 视频商用化关键一步。

> **史评**：从早年恐怖谷般的『威尔·史密斯吃意大利面』到真正能剪进广告片的镜头，Runway 替行业撑过了最艰难的冷启动期。

- **信源**：[Gen-2: The Next Step Forward for Generative AI](https://runwayml.com/research/gen-2)

---

## 2024 年

#### `2024-02-15` ｜ OpenAI 公布文生视频模型 Sora 预览，『世界模拟器』概念震动影视与 AI 界
- **定位**：🔥 **S级 · 纪元拐点** · `视频生成` · `🔗 主副双线共振`
- **相关主体**：OpenAI ｜ **关联模型**：`Sora / Sora 2`
- **史实**：OpenAI 公布采用 Diffusion Transformer（DiT）架构的 Sora 研究预览，展示长达 60 秒、镜头连贯且具有初步三维物理一致性的高清视频片段，引发全球影视行业震动与『视频即世界模拟器』的路线大讨论；正式版于 2024 年 12 月向订阅用户开放。

> **史评**：一条东京街头漫步的 60 秒演示片，硬生生把整个视频生成赛道催熟了一年半——即使它直到十个月后才真正端上餐桌。

- **信源**：[Video generation models as world simulators - OpenAI](https://openai.com/index/video-generation-models-as-world-simulators/)

#### `2024-03-21` ｜ Suno 发布 v3 版本，开启广播级人声 AI 音乐创作破圈时刻
- **定位**：⭐ **A级 · 重要里程碑** · `语音与音乐`
- **相关主体**：Suno ｜ **关联模型**：`Suno v3`
- **史实**：Suno 面向全体用户开放 v3 音乐生成模型，几秒内即可生成包含词曲、编曲与情感人声的 2 分钟完整歌曲；同年 6 月，环球、索尼、华纳三大唱片集团联合对 Suno 与 Udio 提起版权诉讼。

> **史评**：听觉艺术的防线也在这一年被攻破，创作者狂喜与版权巨头起诉几乎同步抵达。

- **信源**：[Introducing v3 - Suno](https://suno.com/blog/v3)

#### `2024-05-08` ｜ Google DeepMind 发布 AlphaFold 3，拓展至全部生命分子相互作用预测
- **定位**：🔥 **S级 · 纪元拐点** · `科学智能`
- **相关主体**：Google DeepMind ｜ **关联模型**：`AlphaFold 3`
- **史实**：Google DeepMind 与 Isomorphic Labs 在 Nature 发表 AlphaFold 3，引入扩散模型架构将预测范围从单一蛋白质扩展到蛋白质与 DNA、RNA、小分子药物的联合三维复合物，药物靶点结合预测精度大幅跃升。

> **史评**：从读懂单个蛋白到模拟整套分子互动，AI 正实打实把新药研发从『十年十亿美元的试错游戏』推向『可计算设计』。

- **信源**：[AlphaFold 3 predicts the structure and interactions of all of life's molecules](https://blog.google/technology/ai/google-deepmind-isomorphic-alphafold-3-ai-model/)

#### `2024-05-13` ｜ OpenAI 发布原生多模态旗舰 GPT-4o，开启实时语音与视觉交互时代
- **定位**：🔥 **S级 · 纪元拐点** · `模型发布` · `🔗 主副双线共振`
- **相关主体**：OpenAI ｜ **关联模型**：`GPT-4o (Omni)`
- **史实**：GPT-4o（Omni）用单一神经网络端到端处理文本、音频与图像，语音响应延迟低至数百毫秒并能捕捉语气情感，同时将旗舰级能力免费向普通 ChatGPT 用户开放。

> **史评**：演示会上那段近似电影《Her》的实时语音对话，瞬间让全世界感受到 AI 从『冷冰冰的文本框』变成了『有温度的同行者』。

- **信源**：[Hello GPT-4o - OpenAI](https://openai.com/index/hello-gpt-4o/)

#### `2024-05-13` ｜ 宇树科技发布 1.6 万美元级人形机器人 G1，大幅拉低全球具身智能真机门槛
- **定位**：⭐ **A级 · 重要里程碑** · `世界模型与具身`
- **相关主体**：宇树科技（Unitree Robotics） ｜ **关联模型**：`宇树 Unitree G1 人形机器人平台`
- **史实**：杭州宇树科技（Unitree Robotics）推出极具性价比的普及型双足人形机器人 G1，迅速成为全球高校与具身大模型实验室的首选硬件测试载体；2025 年初其人形机器人群舞登上春晚舞台，引发全球具身硬件破圈关注。

> **史评**：只有当人形机器人的售价从百万美元降到一辆普通轿车以下，具身智能的『软件算法飞轮』才真正有了大规模真实数据的落脚点。

- **信源**：[Unitree Robotics - Wikipedia](https://en.wikipedia.org/wiki/Unitree_Robotics)

#### `2024-06-06` ｜ 快手发布可灵（Kling）并率先开放公测，抢跑 Sora 级视频落地
- **定位**：⭐ **A级 · 重要里程碑** · `视频生成`
- **相关主体**：快手（可灵 Kling） ｜ **关联模型**：`可灵（Kling 1.0 → 4.0）`
- **史实**：在 Sora 仍处于封闭红队测试期间，快手推出自研 3D 时空联合注意力视频模型可灵并迅速开放全球创作者实测，支持长镜头、1080p 与复杂大幅度人体运动，成为中国 AI 出海破圈代表作。

> **史评**：Sora 赢了发布会，可灵赢了可用性——无数全球海外创作者人生中第一条高水准 AI 短片，正是用可灵生成的。

- **信源**：[Kling AI Official](https://klingai.com/)

#### `2024-08-01` ｜ Stable Diffusion 原班人马创立 Black Forest Labs 并发布 FLUX.1
- **定位**：⭐ **A级 · 重要里程碑** · `图像生成`
- **相关主体**：Black Forest Labs、Stability AI ｜ **关联模型**：`FLUX.1 & FLUX.2`
- **史实**：离开 Stability AI 的核心架构作者们在德国组建 Black Forest Labs，首秀即推出 120 亿参数流匹配架构模型 FLUX.1（Pro / Dev / Apache 2.0 开源的 Schnell），一举攻克手部畸形与精准英文排版渲染难题。

> **史评**：开源图像生成社区苦 Stability AI 内耗久矣，FLUX.1 的横空出世瞬间完成了王权交接。

- **信源**：[Announcing Black Forest Labs & FLUX.1](https://blackforestlabs.ai/announcing-black-forest-labs/)

#### `2024-10-08` ｜ 史无前例：AI 两天内包揽 2024 年诺贝尔物理学奖与化学奖
- **定位**：🔥 **S级 · 纪元拐点** · `科学智能` · `🔗 主副双线共振`
- **相关主体**：Google DeepMind ｜ **关联模型**：`AlphaFold 2`
- **史实**：2024 年 10 月 8 日，John Hopfield 与『深度学习教父』Geoffrey Hinton 因奠基人工神经网络获颁诺贝尔物理学奖；次日（10 月 9 日），Google DeepMind CEO Demis Hassabis 与 John Jumper 因 AlphaFold 2 获颁诺贝尔化学奖（与 David Baker 共享）。

> **史评**：传统科学界最高殿堂在 48 小时内向人工智能连献两顶桂冠——标志着 AI 彻底越过『工程工具』范畴，晋升为改写人类科学发现范式的基础方法论。

- **信源**：[The Nobel Prize in Physics 2024](https://www.nobelprize.org/prizes/physics/2024/summary/) · [The Nobel Prize in Chemistry 2024](https://www.nobelprize.org/prizes/chemistry/2024/summary/)

#### `2024-12-04` ｜ Google DeepMind 发布 Genie 2 基础世界模型，单图生成可交互 3D 环境
- **定位**：⭐ **A级 · 重要里程碑** · `世界模型与具身`
- **相关主体**：Google DeepMind ｜ **关联模型**：`Genie 2 / Genie 3`
- **史实**：Genie 2 能够仅根据一张概念提示图实时生成长达一分钟、可用键盘鼠标自由探索的 3D 虚拟世界，具备基础物理规律、光影反射与记忆一致性，为具身智能体训练提供无限模拟环境。

> **史评**：从生成静态图、到生成被动播放的视频、再到生成可以走进去交互的 3D 世界，生成式 AI 正在逐层逼近对物理现实的建模。

- **信源**：[Genie 2: A large-scale foundation world model](https://deepmind.google/discover/blog/genie-2-a-large-scale-foundation-world-model/)

#### `2024-12-26` ｜ 8200 万参数开源语音黑马 Kokoro-82M 爆红，重塑本地 TTS 语音合成生态
- **定位**：⭐ **A级 · 重要里程碑** · `语音与音乐`
- **相关主体**：全球开源社区（llama.cpp / vLLM 等） ｜ **关联模型**：`Kokoro-82M (开源轻量语音)`
- **史实**：仅 82M 参数的 Apache 2.0 开源文本转语音模型 Kokoro-82M 在 Hugging Face 迅速收获逾 7,400 星标，以极低算力开销实现逼近 ElevenLabs 等顶流闭源服务的自然人声合成。

> **史评**：继 Whisper 开源终结付费语音转写后，Kokoro-82M 把高拟真语音合成也彻底拉进了零成本本地时代。

- **信源**：[hexgrad/Kokoro-82M - Hugging Face](https://huggingface.co/hexgrad/Kokoro-82M)

---

## 2025 年

#### `2025-02-20` ｜ Figure AI 发布通用具身大模型 Helix（及后续 Helix 02），双足机器人走进真实家庭与白宫
- **定位**：🔥 **S级 · 纪元拐点** · `世界模型与具身`
- **相关主体**：Figure AI ｜ **关联模型**：`Figure Helix 01 / 02 (具身 VLA)`
- **史实**：估值飙升至 390 亿美元的美国人形机器人先锋 Figure AI 推出端到端视觉-语言-动作（VLA）模型 Helix 01/02，可同时协同控制两台机器人完成开放指令下的精细家庭与物流操作；2026 年第三代 Figure 03 更受邀亮相白宫。

> **史评**：从只会按预设程序翻跟头，到听懂自然语言并自主整理未知厨房桌面——Helix 标志着大语言模型的泛化灵魂正式注入钢铁之躯。

- **信源**：[Figure AI - Helix VLA & Figure 03 (Wikipedia)](https://en.wikipedia.org/wiki/Figure_AI)

#### `2025-03-25` ｜ Google 发布 Gemini 2.5 Pro 强势登顶，同日 GPT-4o 原生生图引爆『吉卜力』全球刷屏
- **定位**：🔥 **S级 · 纪元拐点** · `模型发布` · `🔗 主副双线共振`
- **相关主体**：Google DeepMind、OpenAI ｜ **关联模型**：`Gemini 2.5 Pro`、`GPT-4o (Omni)`
- **史实**：Google DeepMind 推出默认内建思考能力的 Gemini 2.5 Pro，在编程与长上下文评测中横扫榜单；同日 OpenAI 为 GPT-4o 开放原生多模态图像生成，因高度可控的风格迁移掀起全球『吉卜力化』病毒传播，顺势冲击独立文生图赛道。

> **史评**：极具象征意义的一天：一边是 Google 靠全栈硬实力打出久违的漂亮翻身仗，另一边是通用大模型直接『吞并』了原本独立的图像生成战场。

- **信源**：[Gemini 2.5: Our most intelligent AI model](https://blog.google/technology/google-deepmind/gemini-model-thinking-updates-march-2025/) · [Introducing 4o Image Generation - OpenAI](https://openai.com/index/introducing-4o-image-generation/)

#### `2025-04-04` ｜ Midjourney 发布 V7（次年 3 月推 V8 Alpha），深化个性化审美与草稿模式
- **定位**：⭐ **A级 · 重要里程碑** · `图像生成`
- **相关主体**：Midjourney ｜ **关联模型**：`Midjourney (V1 → V6+)`
- **史实**：Midjourney 推出全面重构的 V7 图像模型，大幅增强提示词语义理解、默认个性化偏好与高速 Draft 交互模式；2026 年 3 月 17 日与 4 月 14 日相继开放 V8 / V8.1 Alpha 演进测试。

> **史评**：在通用多模态大模型纷纷自带生图功能的围剿下，Midjourney 依然凭借独树一帜的艺术质感与创作者社区稳守精品赛道。

- **信源**：[Midjourney - Model Versions (V7 / V8)](https://en.wikipedia.org/wiki/Midjourney)

#### `2025-05-14` ｜ Google DeepMind 发布进化编程智能体 AlphaEvolve，自主刷新 56 年矩阵乘法算法纪录
- **定位**：🔥 **S级 · 纪元拐点** · `科学智能` · `🔗 主副双线共振`
- **相关主体**：Google DeepMind ｜ **关联模型**：`AlphaEvolve`
- **史实**：DeepMind 公布基于 Gemini 与进化搜索的通用算法发现系统 AlphaEvolve，通过自动编写、评测与迭代代码，不仅优化了 Google 全球数据中心调度与芯片电路设计，还在数十个公开数学难题上刷新已知最优解，包括改进 Strassen 1969 年以来的 4×4 复数矩阵乘法算法。

> **史评**：当 AI 能够不依赖人类启发而自主发现更优基础算法并用它反向加速下一代 AI 芯片，『AI 改进 AI』的递归飞轮第一次真实转动起来。

- **信源**：[AlphaEvolve - Wikipedia / Google DeepMind](https://en.wikipedia.org/wiki/AlphaEvolve)

#### `2025-05-20` ｜ Google 发布 Veo 3，AI 视频首次实现高清画面与原生音轨对白同步直出
- **定位**：🔥 **S级 · 纪元拐点** · `视频生成`
- **相关主体**：Google DeepMind ｜ **关联模型**：`Veo 3`
- **史实**：在 Google I/O 2025 上，DeepMind 推出 Veo 3，一举打破此前 AI 视频只能生成无声画面、需后期配音的瓶颈，同步生成自然环境音、音效与精确匹配口型的人物对白；此前 3 月 Runway 亦推出跨镜头角色一致的 Gen-4。

> **史评**：AI 视频的『有声电影时刻』——当虚拟角色不仅动作逼真还能自然开口讲段子，互联网内容真实性的共识防线迎来前所未有的考验。

- **信源**：[Veo 3 - Google DeepMind](https://deepmind.google/models/veo/)

#### `2025-06-11` ｜ 好莱坞三大片厂重拳围剿：迪士尼、环球与华纳兄弟接连起诉 Midjourney 侵权
- **定位**：⭐ **A级 · 重要里程碑** · `破圈与法规`
- **相关主体**：Midjourney ｜ **关联模型**：`Midjourney (V1 → V6+)`
- **史实**：2025 年 6 月 11 日，迪士尼与环球影业率先起诉 Midjourney 并痛斥其为『无底抄袭深渊』；9 月 4 日华纳兄弟探索频道亦加入诉讼阵营，指控其未经授权生成超人、蝙蝠侠等标志性影视形象。

> **史评**：传统影视工业与原生视觉生成模型彻底撕破脸——但耐人寻味的是，半年后迪士尼转身就向 OpenAI Sora 投下了 10 亿美元正版授权大单。

- **信源**：[Midjourney - Copyright Lawsuits (2025)](https://en.wikipedia.org/wiki/Midjourney)

#### `2025-07-19` ｜ 国际数学奥赛历史时刻：Google DeepMind 与 OpenAI 宣称在 IMO 2025 达金牌水平
- **定位**：🔥 **S级 · 纪元拐点** · `能力标尺` · `🔗 主副双线共振`
- **相关主体**：Google DeepMind、OpenAI ｜ **关联模型**：`Gemini 2.5 Pro`
- **史实**：在 2025 年国际数学奥林匹克（IMO）期间，Google DeepMind（Gemini Deep Think）与 OpenAI 均宣布其通用推理模型在无需专用形式化证明语言的情况下解出 6 题中的 5 题达到金牌分数线；陶哲轩等数学家亦就评测规范与实验可复现性发起严谨学术讨论。

> **史评**：距 AlphaProof 拿到银牌仅仅过去一年，通用自然语言推理模型便敲开了 IMO 金牌大门——数学推理的跃升速度远远超出了多数人的直觉。

- **信源**：[International Mathematical Olympiad - 2025 AI Gold Claims](https://en.wikipedia.org/wiki/International_Mathematical_Olympiad)

#### `2025-07-28` ｜ 阿里云开源通义万相 Wan2.2 全栈视频基座，引爆全球开源视频创作社区
- **定位**：⭐ **A级 · 重要里程碑** · `视频生成`
- **相关主体**：阿里云（通义千问 Qwen） ｜ **关联模型**：`通义万相 Wan2.2 (开源视频家族)`
- **史实**：阿里云开源采用 MoE 架构的 Wan2.2 视频生成模型家族（覆盖图生视频 I2V-A14B、语音驱动 S2V 及角色动画 Animate），配合同年 11 月开源的爆款生图模型 Z-Image-Turbo，全面接管全球 ComfyUI 视觉工作流。

> **史评**：就像 Qwen 在大语言开源圈的地位一样，通义万相把高质量视频生成从昂贵的云端算力抽卡拉进了全球创作者自己的工作站。

- **信源**：[Wan-AI/Wan2.2-I2V-A14B - Hugging Face](https://huggingface.co/Wan-AI/Wan2.2-I2V-A14B-Diffusers)

#### `2025-08-05` ｜ Google DeepMind 发布 Genie 3，实现 720p 24fps 实时连续交互世界
- **定位**：⭐ **A级 · 重要里程碑** · `世界模型与具身`
- **相关主体**：Google DeepMind ｜ **关联模型**：`Genie 2 / Genie 3`
- **史实**：Genie 3 将交互式世界模拟推升至 720p 分辨率、每秒 24 帧实时渲染，能够在数分钟连续交互中保持场景几何记忆，并支持通过自然语言提示动态改变天气与世界事件。

> **史评**：神经渲染引擎开始正面叩击传统游戏引擎与机器人仿真器的大门。

- **信源**：[Genie 3: A new frontier for world models](https://deepmind.google/discover/blog/genie-3-a-new-frontier-for-world-models/)

#### `2025-08-26` ｜ Google 发布『Nano Banana』原生图像编辑模型，凭惊人主体一致性风靡全网
- **定位**：🔥 **S级 · 纪元拐点** · `图像生成` · `🔗 主副双线共振`
- **相关主体**：Google DeepMind ｜ **关联模型**：`Nano Banana (1 → 2.1)`
- **史实**：匿名霸榜 LMArena 的神秘模型『Nano Banana』正式揭晓为 Gemini 2.5 Flash Image 并向全网开放，以极强的人物一致性与多图自然融合迅速反超对手；随后于 11 月推 Pro 版，2026 年 2 月推 Nano Banana 2、10 月升级 2.1。

> **史评**：GPT-4o 生图开启了原生多模态图像时代，而『小香蕉』则把它磨成了人人每天都能零门槛精修合影的国民魔法。

- **信源**：[Gemini - Nano Banana](https://en.wikipedia.org/wiki/Gemini_(language_model))

#### `2025-09-30` ｜ OpenAI 发布 Sora 2 社交应用，12 月获迪士尼 10 亿美元角色授权投资
- **定位**：⭐ **A级 · 重要里程碑** · `视频生成`
- **相关主体**：OpenAI ｜ **关联模型**：`Sora / Sora 2`
- **史实**：OpenAI 推出支持音画同步与人物客串的 Sora 2 及独立视频信息流 App；12 月 11 日迪士尼宣布向 OpenAI 投资 10 亿美元并达成三年期协议，授权逾 200 个皮克斯、漫威与星战角色用于 Sora 创作，一度引爆好莱坞演员工会抗议。

> **史评**：彼时看似视频社交与好莱坞联姻的巅峰时刻，谁也没料到仅仅三个多月后，OpenAI 便会亲手按下 Sora 的终止键。

- **信源**：[Sora (text-to-video model) - Sora 2 & Disney Deal](https://en.wikipedia.org/wiki/Sora_(text-to-video_model))

#### `2025-11-07` ｜ Meta 开源万物分割第三代基座 SAM 3，视觉理解迈向开放概念级视频分割
- **定位**：⭐ **A级 · 重要里程碑** · `图像生成`
- **相关主体**：Meta（Superintelligence Labs） ｜ **关联模型**：`SAM 3 (Segment Anything 3)`
- **史实**：Meta 发布第三代 Segment Anything Model（SAM 3），在 Hugging Face 迅速斩获近 8,000 点赞，大幅增强对复杂视频与开放语义概念的像素级实时追踪分割能力。

> **史评**：视觉领域最稳固的开源基础设施之一：无论上层生成模型如何更迭，精准理解并拆解画面像素永远绕不开 SAM。

- **信源**：[facebook/sam3 - Hugging Face](https://huggingface.co/facebook/sam3)

#### `2025-11-25` ｜ Black Forest Labs 发布 FLUX.2 系列并开源 Apache 2.0 Klein，获 4.5 亿美元融资
- **定位**：⭐ **A级 · 重要里程碑** · `图像生成`
- **相关主体**：Black Forest Labs ｜ **关联模型**：`FLUX.1 & FLUX.2`
- **史实**：德国 Black Forest Labs 推出大幅强化多参考图控制与真实摄影质感的 FLUX.2（含 Pro/Flex/Dev 与 Apache 2.0 开源 Klein 及 VAE），同期获 Adobe、三星、Canva 等巨头联合注资 4.5 亿美元。

> **史评**：一家不到百人的欧洲研究团队，硬是靠极客审美和开放生态让 Adobe 和 Canva 排队递支票。

- **信源**：[Flux (text-to-image model) - FLUX.2](https://en.wikipedia.org/wiki/Flux_(text-to-image_model))

---

## 2026 年

#### `2026-01-28` ｜ Google DeepMind 发表 AlphaGenome，以深度学习破译人类 DNA 非编码调控密码
- **定位**：🔥 **S级 · 纪元拐点** · `科学智能`
- **相关主体**：Google DeepMind ｜ **关联模型**：`AlphaGenome`
- **史实**：Google DeepMind 公布重磅基因组深度学习模型 AlphaGenome，能够从超长 DNA 序列直接预测基因变异跨多种调控模态的功能影响，极大深化人类对非编码区致病机制的理解。

> **史评**：AlphaFold 读懂了生命积木的形状，AlphaGenome 则开始读懂写满整本基因说明书的『注释与开关』。

- **信源**：[2026 in science - AlphaGenome](https://en.wikipedia.org/wiki/2026_in_science)

#### `2026-02` ｜ 字节跳动发布视频生成模型 Seedance 2.0，影视级表现引发美国电影协会交锋
- **定位**：⭐ **A级 · 重要里程碑** · `视频生成`
- **相关主体**：字节跳动（Seed / 豆包） ｜ **关联模型**：`Seedance 2.0`
- **史实**：字节跳动推出升级版图生/文生视频旗舰 Seedance 2.0，在复杂动态运镜与电影质感上迅速席卷海内外创作社区，并遭到美国电影协会（MPA）公开指控版权侵权。

> **史评**：中国视频生成双子星（可灵与 Seedance）在 2026 年初全面打出世界级声势，连好莱坞行业协会也不得不正眼迎战。

- **信源**：[ByteDance - Seedance 2.0](https://en.wikipedia.org/wiki/ByteDance)

#### `2026-03-24` ｜ 震撼急刹：OpenAI 官宣全面关停 Sora，9 月停服 API 宣告 Sora 品牌彻底终结
- **定位**：🔥 **S级 · 纪元拐点** · `模型退役` · `🔗 主副双线共振`
- **相关主体**：OpenAI ｜ **关联模型**：`Sora / Sora 2`
- **史实**：OpenAI 宣布停止运营 Sora 移动应用与开发者 API，同步终止与迪士尼的 10 亿美元角色授权合作；Sora App 于 2026 年 4 月 26 日关闭，API 于 9 月 24 日正式停服，这个曾引爆全球视频赛道的标志性品牌就此谢幕。

> **史评**：2024 年 2 月凭一条演示片引爆全球，2026 年 9 月彻底熄火清盘——Sora 的大起大落给全行业上了一课：当算力烧钱速度与版权阻力远超消费级变现，即便是行业旗手也会果断断臂求生。

- **信源**：[Sora (text-to-video model) - Discontinuation (2026)](https://en.wikipedia.org/wiki/Sora_(text-to-video_model))

#### `2026-03-30` ｜ Google 发布百万上下文音乐模型 Lyria 3 Pro，正版生态切入生成式音乐赛道
- **定位**：⭐ **A级 · 重要里程碑** · `语音与音乐`
- **相关主体**：Google DeepMind ｜ **关联模型**：`Google Lyria 3 Pro`
- **史实**：Google DeepMind 推出 Lyria 3 Pro / Clip 预览版，将超长上下文结构编排引入高保真音乐创作，在音频与影视全模态管线中补齐专业级配乐拼图。

> **史评**：依托 YouTube 与正版音乐授权体系，Google 试图走出一条比早期音乐初创公司更稳健的商业化坦途。

- **信源**：[Google: Lyria 3 Pro Preview - OpenRouter](https://openrouter.ai/google/lyria-3-pro-preview)

#### `2026-07-23` ｜ Black Forest Labs 发布 FLUX.3，跨界视频生成并驱动机器人进驻奥迪汽车产线
- **定位**：🔥 **S级 · 纪元拐点** · `世界模型与具身`
- **相关主体**：Black Forest Labs ｜ **关联模型**：`FLUX.3 (Image / Video / Action)`
- **史实**：Black Forest Labs 发布横跨图像、视频与具身控制的 FLUX.3 家族，其中与 mimic 合作的 FLUX.3 Action 视频-动作模型已实际部署于奥迪汽车生产线执行柔性体抓取操作；10 月 15 日同步释放开源轻量版 FLUX.3 Klein，12 月 4 日再推新模型 flung-8b。

> **史评**：曾专注画图的德国黑森林团队，用 FLUX.3 证明了视频预测与物理动作控制本就是一枚硬币的两面——生成式 AI 正式走进汽车制造总装线。

- **信源**：[Flux (text-to-image model) - FLUX.3 & Audi Robotics](https://en.wikipedia.org/wiki/Flux_(text-to-image_model))

#### `2026-07-23` ｜ Lightricks 开源 LTX-2.5 视频大模型，以 14,500+ 星标登顶全球开源视频赞榜
- **定位**：🔥 **S级 · 纪元拐点** · `视频生成`
- **相关主体**：全球开源社区（llama.cpp / vLLM 等） ｜ **关联模型**：`Lightricks LTX-2.5 (开源视频爆款)`
- **史实**：以色列视觉科技公司 Lightricks 开源高效视频模型 LTX-2.5 及系列 IC-LoRA 精细控制插件（慢动作、重打光、布局转渲染与 HDR 转换），在 Hugging Face 狂揽 14,500+ Likes 冲入全站历史总榜前三，甚至超过 DeepSeek-R1。

> **史评**：开源社区的投票最诚实：比起只能看不能改的闭源盲盒，一款高速、可插 LoRA 精细掌控每一帧的开源视频模型才是创作者的终极梦想。

- **信源**：[Lightricks/LTX-2.5 - Hugging Face](https://huggingface.co/Lightricks/LTX-2.5)

#### `2026-10` ｜ 快手可灵 Kling 4.0 全球上线，原生 30 秒 4K 10-bit HDR 与立体声刷新影视上限
- **定位**：⭐ **A级 · 重要里程碑** · `视频生成`
- **相关主体**：快手（可灵 Kling） ｜ **关联模型**：`可灵（Kling 1.0 → 4.0）`
- **史实**：继年初发布 Kling 3.0 与 9 月 28 日推出 Flash 抢先体验后，快手在 2026 年 10 月全球正式推出旗舰 Kling 4.0，一举实现原生 30 秒单镜头、4K 超高清 10-bit HDR 输出及双声道立体声音频同步生成。

> **史评**：就在 Sora API 关停的次月，可灵 4.0 把 30 秒 4K HDR 立体声端上了全球导演的剪辑台——视频赛道的马拉松，笑到最后的是最懂工程与创作者的长期主义者。

- **信源**：[Kling AI - Kling 4.0 (October 2026)](https://en.wikipedia.org/wiki/Kling_AI)

#### `2026-11` ｜ 叩击数学圣杯与失控警钟：Claude 协作提交黎曼猜想 Lean 证明，Meta 呼吁禁绝递归自我改进
- **定位**：🔥 **S级 · 纪元拐点** · `科学智能` · `🔗 主副双线共振`
- **相关主体**：Anthropic、OpenAI、Meta（Superintelligence Labs） ｜ **关联模型**：`Claude Fable 5.2`
- **史实**：2026 年下半年 AI 密集闯入纯数学最深水区：Anthropic 数学家 Levent Alpöge 借助 Claude 先后发表雅可比猜想反例（7 月）、霍普夫问题构造（8 月），并于 11 月公布黎曼猜想 Lean 形式化证明（引发学界严格核验）；同期 OpenAI 亦宣布外力 N-S 方程进展及 372 道难题解答。同月，METR 评估 Anthropic 能力增速近乎翻倍，Meta 首席 AI 官 Alexandr Wang 公开警示失控风险并呼吁立即禁止递归自我改进。

> **史评**：无论黎曼猜想的证明最终经受住多少年的人类同行审查，2026 年 11 月注定载入文明史册：人类第一次真切感受到，自己或许不再是地球上唯一能开拓数学边界的物种。

- **信源**：[Claude (AI) - Mathematical Proofs & METR Assessment (2026)](https://en.wikipedia.org/wiki/Claude_(AI)) · [Meta Superintelligence Labs - Recursive Self-Improvement Warning](https://en.wikipedia.org/wiki/Meta_Superintelligence_Labs)

#### `2026-12-10` ｜ OpenAI发布AI重构分子结构工具
- **定位**：⭐ **A级 · 重要里程碑** · `科学智能`
- **相关主体**：OpenAI
- **史实**：OpenAI发布了使用AI重构分子结构的工具，该工具能从现有数据中预测分子行为。

> **史评**：这项工作展示了AI在科学发现中的潜力，加速了材料和药物设计。

- **信源**：[Reconstructing molecular structures with AI](https://openai.com/index/reconstructing-molecular-structures-with-ai)

#### `2026-12-11` ｜ OpenAI 发布原生音视频旗舰 GPT-6.3 Astra，同日披露 GPT-6 Cyber 助 Mozilla 发现 146 个漏洞
- **定位**：🔥 **S级 · 纪元拐点** · `模型发布` · `🔗 主副双线共振`
- **相关主体**：OpenAI ｜ **关联模型**：`GPT-6.3 Astra`
- **史实**：OpenAI 正式推出 1050K 上下文旗舰 GPT-6.3 Astra，首次在 GPT-6 架构上实现原生视频与音频联合理解，强化自主编码与物理工程能力；同日披露 Mozilla 借助安全专用模型 GPT-6 Cyber 在 Firefox 浏览器中发现了 146 个安全漏洞。

> **史评**：三周前 GPT-6.2 还被吐槽微调敷衍，三周后 OpenAI 便用原生音视频理解与 146 个真实浏览器漏洞战绩强势回击。

- **信源**：[Introducing GPT-6.3 Astra - OpenAI](https://openai.com/index/introducing-gpt-6-3-astra) · [How Mozilla used GPT-6 Cyber to find 146 Firefox bugs](https://openai.com/business/customer-stories/mozilla-firefox-security)

#### `2026-12-16` ｜ Caramel 2 开源语音模型发布
- **定位**：📌 **B级 · 常规记录** · `语音与音乐`
- **相关主体**：全球开源社区（llama.cpp / vLLM 等） ｜ **关联模型**：`Caramel 2`
- **史实**：开源文本转语音模型 Caramel 2 发布，Hugging Face likes 达 423，进入当周趋势榜。

> **史评**：语音合成正从云 API 转向可下载权重；Caramel 2 的热度说明开发者对低延迟、可私有化语音栈的需求在上升。

- **信源**：[naklecha/caramel-2](https://huggingface.co/naklecha/caramel-2)

#### `2026-12-21` ｜ OpenAI 推出 GPT-Ada，助力物理学家攻克数十年悬而未决难题
- **定位**：⭐ **A级 · 重要里程碑** · `科学智能`
- **相关主体**：OpenAI ｜ **关联模型**：`GPT-Ada`
- **史实**：OpenAI 公布科研模型 GPT-Ada 与物理学界的最新合作成果：两篇预印本论文描述了物理学家如何借助 GPT-Ada 对加速膨胀的宇宙进行建模，并向实时模拟粒子物理标准模型迈出关键一步。

> **史评**：继数学竞赛与蛋白质折叠之后，理论物理成为前沿模型验证高阶科学推理能力的新试金石。

- **信源**：[OpenAI: GPT-Ada helps physicists make progress on decades-old problems](https://openai.com/index/gpt-ada-physics)

---
