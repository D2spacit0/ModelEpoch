# 录史体例与贡献指南（Contributing）

**ModelEpoch（模型纪元）** 致力于以开源协作的方式，记录大模型与生成式 AI 时代的编年史。为保证内容兼具**信史公信力**与**史评可读性**，所有新增或修订条目请遵循以下体例。

---

## 一、 架构约定：单一事实源

- **`data/`**：唯一需要手工维护的目录，所有史料以 YAML 格式存放。
- **`chronicle/` 与 `docs/data.*`**：均由 `scripts/build.py` 自动生成，请勿手工修改。

修改 `data/` 后，在仓库根目录运行：

```bash
python scripts/build.py
```

脚本会自动完成 Schema 校验、时间排序、交叉引用检查（确保关联的 `orgs`、`models` ID 存在），并重新生成四册 Markdown 史书与交互式可视化数据。

---

## 二、 史实与点评铁律

1. **史论分离**
   - `summary` 字段**只记录可核验的客观事实**（时间、主体、关键能力/参数/价格/范围变化、客观影响）。
   - `commentary` 字段为**编者史评**，在页面与 Markdown 中独立标注，允许剖析技术本质、商业博弈与时代反差，但严禁编造事实或无依据传闻。
2. **信源必附**
   - 每条事件与模型生命周期记录必须至少附带一条**一手权威信源**（官方博客、arXiv 论文、官方 API Changelog、GitHub Release 或 Wayback Machine 归档链接）。
3. **日期精度**
   - 优先使用 `YYYY-MM-DD` 精确到日；若早期事件或未公开确切日期的历史节点仅精确到月，允许使用 `YYYY-MM`（脚本会自动兼容排序）。
4. **详略得当**
   - **S 级（纪元拐点）**：重塑行业范式、大众认知或技术路线的标志性事件。
   - **A 级（重要里程碑）**：旗舰模型发布/开源/退役、关键厂商震荡、顶级基准刷新、重要算力与基础设施节点。
   - **B 级（常规记录）**：常规版本迭代、重要 API 调价、阶段性能力补充。
   - 常规小版本弃用与下线优先记录在 `data/models/*.yaml` 中汇总至《生死簿》，仅标志性模型退役才额外收录进编年主线。

---

## 三、 双时间线与分类定义

### 1. 时间线（`tracks`）
- `llm`：**本纪 · 大模型主线**（通用大语言模型、原生多模态模型、推理模型、Agent、底层架构论文、算力与推理生态、厂商格局、行业监管）。
- `beyond-llm`：**外篇 · 跨模态与前沿科学模型**（图像生成、视频生成、语音与音乐、AI for Science、世界模型与具身智能）。
- 若某一事件同时深刻影响两条主副线（如原生多模态冲击文生图、Sora 引发算力与世界模型讨论），可填 `["llm", "beyond-llm"]`，脚本会自动在两条时间线中呈现。

### 2. 事件类别（`category`）
| 分类代码 | 中文名称 | 适用范围 |
| :--- | :--- | :--- |
| `model` | 模型发布与迭代 | 新模型发布、开源、重大能力更新 |
| `sunset` | 模型弃用与退役 | 标志性模型宣布弃用或正式停服下线 |
| `org` | 厂商与组织大事 | 创立裂变、高层变动、战略结盟、重大融资、路线转向 |
| `paper` | 架构与范式论文 | 奠基性论文、关键算法与范式突破 |
| `infra` | 算力、工具与成本 | GPU/TPU 硬件代际、推理框架、价格战节点 |
| `benchmark` | 基准与能力标尺 | 重要评测基准发布、被刷新或退役 |
| `society` | 破圈与监管法规 | 大众破圈事件、版权诉讼、政策法规与出口管制 |
| `image` | 图像生成 | 独立文生图 / 图像编辑模型里程碑 |
| `video` | 视频生成 | 文生视频 / 图生视频模型里程碑 |
| `audio` | 语音与音乐 | 语音识别/合成、AI 音乐生成里程碑 |
| `science` | 科学智能（AI4S） | 生物、气象、数学、材料等科学模型突破 |
| `embodied` | 世界模型与具身 | 交互式世界模型、机器人具身智能基座 |

---

## 四、 数据字段 Schema 说明

### 1. 编年事件（`data/events/<track>/*.yaml`）

```yaml
- id: "2022-11-30-chatgpt"       # 全局唯一 ID（后续多语言翻译以此为锚点，定稿后勿改）
  date: "2022-11-30"             # YYYY-MM-DD 或 YYYY-MM
  tracks: ["llm"]                # 至少包含 llm 或 beyond-llm 其一
  category: "model"              # 见上表
  tier: "S"                      # S | A | B
  title: "事件标题"
  orgs: ["openai"]               # 对应 data/orgs.yaml 中的 id
  models: ["openai/gpt-3.5"]     # 可选，对应 data/models/*.yaml 中的 id
  summary: "客观史实摘要。"
  commentary: "编者史评（可选，但建议 S/A 级均配备）。"
  sources:
    - title: "信源标题"
      url: "https://example.com"
```

### 2. 模型生命周期（`data/models/<org>.yaml`）

```yaml
- id: "openai/gpt-4-0314"        # 建议格式：<org_id>/<slug>
  name: "GPT-4 (0314)"
  org: "openai"
  family: "GPT-4"
  track: "llm"                   # llm | beyond-llm
  modality: "text"               # text | multimodal | reasoning | image | video | audio | science | world
  openness: "closed"             # closed | open-weights | open-source
  status: "sunset"               # preview | active | deprecated | sunset
  lifecycle:
    announced: "2023-03-14"      # 可选：预告/论文日期
    released: "2023-03-14"       # 正式上线或开源日期
    deprecated: "2023-06-13"     # 可选：宣布弃用日期
    sunset: "2026-03-26"         # 可选：正式下线日期（计划中也可在 note 说明）
  successor: "openai/gpt-4-turbo" # 可选：继任模型 id 或说明
  highlights: "一句话客观定位或关键规格。"
  commentary: "一句史评或退役墓志铭。"
  sources:
    - title: "官方公告或文档"
      url: "https://example.com"
```

---

## 五、 多语言扩展约定（预留）

为了保持当前阶段轻量易维护，所有条目 ID（`id`）保持永久稳定。后续扩展英文（`en`）或其他语言时，只需在 `data/locales/<lang>.yaml` 中按 `id` 提供译文覆盖，无需破坏现有中文史料文件结构。
