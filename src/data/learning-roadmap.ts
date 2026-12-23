export interface LessonPlan {
  number: number;
  slug: string;
  title: string;
  summary: string;
  day: number;
  frontierTag?: string;
}

export interface LearningStage {
  id: string;
  number: string;
  label: string;
  englishLabel: string;
  daysLabel: string;
  goal: string;
  lessons: LessonPlan[];
}

export const LEARNING_STAGES: LearningStage[] = [
  {
    id: "overview",
    number: "00",
    label: "开篇总览",
    englishLabel: "Orientation & Map",
    daysLabel: "Day 1 序言",
    goal: "先建立全局地图：搞清 AI、深度学习与大模型的宏观边界，看懂一颗前沿 LLM 从原始语料到 Agent 落地的全生命周期与学习路径。",
    lessons: [
      {
        number: 0,
        slug: "00-llm-learning-roadmap-overview",
        title:
          "开篇综述：大模型到底是什么？深度学习与 LLM 完整知识地图与学习指南",
        summary:
          "用一张全景图理清 Pretrain、Mid-Training、SFT、RLVR、推理部署与 Agent 的真实分工，并明确 8 大阶段、56 讲的学习顺序与 2025–2026 前沿技术坐标。",
        day: 1,
        frontierTag: "全景导论",
      },
    ],
  },
  {
    id: "math-foundations",
    number: "01",
    label: "深度学习数学地基",
    englishLabel: "Mathematical Foundations",
    daysLabel: "Day 1–4 · 8 讲",
    goal: "用几何直觉与小数字手算代替枯燥背公式，把支撑大模型运行的线性代数、微积分、概率信息论与优化器一次打通。",
    lessons: [
      {
        number: 1,
        slug: "01-vectors-matrices-and-linear-transformations",
        title: "向量、矩阵与线性变换：大模型里一切数据为什么都是张量？",
        summary:
          "理解标量、向量、矩阵与 [B, T, d] 高维张量，看懂词嵌入几何与矩阵作为“空间变形器”的直观物理意义。",
        day: 1,
        frontierTag: "张量与几何",
      },
      {
        number: 2,
        slug: "02-matrix-multiplication-dot-product-and-projection",
        title:
          "矩阵乘法、点积与投影几何：从向量夹角直接看懂 Attention 的核心运算",
        summary:
          "掌握矩阵乘法的三种视角（内积、列组合、秩-1 外积），手算 3 词 QKᵀ 矩阵并提前看懂高维点积方差放大之谜。",
        day: 1,
        frontierTag: "Attention 前置",
      },
      {
        number: 3,
        slug: "03-eigenvalues-svd-and-low-rank-intuition",
        title:
          "特征值、奇异值分解（SVD）与低秩直觉：为什么 LoRA 能用极少参数微调大模型？",
        summary:
          "直观理解矩阵的“主干方向”与有效秩，看穿低秩分解如何压缩权重并直接催生现代 LoRA 与 MLA 压缩机制。",
        day: 2,
        frontierTag: "LoRA / MLA 数学根基",
      },
      {
        number: 4,
        slug: "04-derivatives-gradients-and-matrix-calculus",
        title: "导数、偏导与矩阵求导：把梯度、雅可比与链式法则一次讲透",
        summary:
          "用“微调输入看输出怎么变”的灵敏度视角，零恐惧掌握多元函数梯度、向量-雅可比积（VJP）与形状对齐法则。",
        day: 2,
      },
      {
        number: 5,
        slug: "05-probability-entropy-and-cross-entropy",
        title:
          "概率分布、信息熵与交叉熵：语言模型“预测下一个词”的损失函数怎么来的？",
        summary:
          "从猜词游戏与编码长度出发，彻底搞懂 Softmax、信息熵、交叉熵与困惑度（PPL / BPB）之间的等价关系。",
        day: 3,
        frontierTag: "PPL & BPB",
      },
      {
        number: 6,
        slug: "06-kl-divergence-conditional-probability-and-bayes",
        title: "KL 散度、条件概率与贝叶斯视角：为什么对齐训练离不开 KL 约束？",
        summary:
          "看懂正向 KL 与反向 KL 的“覆盖 vs 锁峰”行为差异，理解为什么 RLHF、蒸馏和策略稳定全靠它拉住缰绳。",
        day: 3,
        frontierTag: "RLHF / 蒸馏核心",
      },
      {
        number: 7,
        slug: "07-gradient-descent-momentum-and-loss-landscape",
        title:
          "梯度下降的几何直觉：SGD、Momentum 与高维地形里的鞍点和平坦极小值",
        summary:
          "为什么高维神经网络里“局部极小值”并不可怕、真正的拦路虎是鞍点与狭长峡谷？直观解析动量法的滚球物理。",
        day: 4,
      },
      {
        number: 8,
        slug: "08-adaptive-optimizers-adamw-and-lr-schedules",
        title:
          "自适应优化器全景：从 AdaGrad、RMSProp 到 AdamW、Muon 与学习率调度",
        summary:
          "拆解 AdamW 的解耦权重衰减、Warmup + Cosine / WSD（梯形）退火调度，以及 2025–2026 兴起的正交化更新 Muon 思路。",
        day: 4,
        frontierTag: "AdamW / WSD / Muon",
      },
    ],
  },
  {
    id: "deep-learning-core",
    number: "02",
    label: "神经网络与深度学习核心机制",
    englishLabel: "Neural Network Fundamentals",
    daysLabel: "Day 5–8 · 8 讲",
    goal: "把深度学习如何从“一层线性变换”进化为“百层稳定可训练的语言表征网络”的每一个积木块拆开讲透。",
    lessons: [
      {
        number: 9,
        slug: "09-mlp-and-activation-functions-swiglu",
        title: "感知机、MLP 与激活函数演进：从 ReLU、GELU 到大模型标配 SwiGLU",
        summary:
          "为什么没有非线性激活函数叠 100 层也等价于 1 层？详解门控线性单元 SwiGLU 的结构与参数配比。",
        day: 5,
        frontierTag: "SwiGLU",
      },
      {
        number: 10,
        slug: "10-backpropagation-by-hand",
        title:
          "反向传播（Backpropagation）手算推演：计算图里梯度到底怎么往回传？",
        summary:
          "画出一张微型计算图，用具体数字一步步完成前向缓存与反向求导，并关联 PyTorch Autograd 的真实实现。",
        day: 5,
      },
      {
        number: 11,
        slug: "11-vanishing-gradients-and-initialization",
        title:
          "梯度消失/爆炸与权重初始化：Xavier、Kaiming 与深层网络的信号守恒",
        summary:
          "连乘 80 层矩阵如何引发指数级坍塌或上溢？看懂初始化方差设计怎样守护信号穿越深层网络。",
        day: 6,
      },
      {
        number: 12,
        slug: "12-normalization-rmsnorm-and-prenorm",
        title:
          "归一化层进化论：BatchNorm、LayerNorm、RMSNorm 与 Pre-Norm / QK-Norm",
        summary:
          "为什么 NLP 抛弃了 BatchNorm？解析现代 LLM 标配 Pre-RMSNorm 乃至抑制注意力爆炸的 QK-Norm。",
        day: 6,
        frontierTag: "RMSNorm / QK-Norm",
      },
      {
        number: 13,
        slug: "13-residual-connections-and-residual-stream",
        title: "残差连接与“残差流”视角：为什么能把网络稳定堆到上百层？",
        summary:
          "不止是防止梯度消失——从现代机械可解释性视角把 Transformer 看作多组件读写同一条“残差总线”的架构。",
        day: 7,
        frontierTag: "Residual Stream",
      },
      {
        number: 14,
        slug: "14-regularization-dropout-and-generalization",
        title: "正则化、Dropout 与泛化现象：过拟合、权重衰减与现代过参数化直觉",
        summary:
          "为什么传统机器学习严防过参数化，而百亿参数大模型却在几乎不用 Dropout 的预训练里越训越泛化？",
        day: 7,
      },
      {
        number: 15,
        slug: "15-sequence-modeling-rnn-lstm-to-attention",
        title:
          "序列建模演进史：从 RNN、LSTM、Seq2Seq 到 Attention 诞生的必然性",
        summary:
          "亲历隐状态压缩瓶颈与串行计算天花板，理解 Bahdanau Attention 与 Transformer 革命为何势不可挡。",
        day: 8,
      },
      {
        number: 16,
        slug: "16-tokenization-bpe-and-embeddings",
        title:
          "分词原理（Tokenization）与词嵌入：BPE 手演、词表大小与中文压缩率",
        summary:
          "手演 Byte-level BPE 合并全过程，解释为什么现代大模型词表扩大到 128K–152K 以及分词引发的奇怪 Bug。",
        day: 8,
        frontierTag: "Byte-level BPE",
      },
    ],
  },
  {
    id: "transformer-architecture",
    number: "03",
    label: "Transformer 与现代大模型架构",
    englishLabel: "Transformer & Frontier Architectures",
    daysLabel: "Day 9–12 · 8 讲",
    goal: "从原始 Attention 一步步进化到 2025–2026 最新的 MLA、SWA、MoE、SSM 混合架构与原生多模态底座。",
    lessons: [
      {
        number: 17,
        slug: "17-self-attention-qkv-and-scaling",
        title:
          "Self-Attention 逐行拆解：Q / K / V 从何而来？为什么必须除以 √d_k？",
        summary:
          "用数据库软查询类比与手算矩阵把 Scaled Dot-Product Attention 彻底拆开，证明 √d_k 如何救活 Softmax 梯度。",
        day: 9,
      },
      {
        number: 18,
        slug: "18-multi-head-attention-and-causal-mask",
        title:
          "Multi-Head Attention 与因果掩码：并行训练与自回归生成如何统一？",
        summary:
          "多个注意力头如何在不同子空间分工协作？解析上三角 -∞ 掩码怎样防止训练时“偷看未来词”。",
        day: 9,
      },
      {
        number: 19,
        slug: "19-positional-encoding-and-rope",
        title:
          "位置编码演进：从正弦编码、ALiBi 到旋转位置编码（RoPE）与长上下文外推",
        summary:
          "用二维复数旋转直观讲透 RoPE 如何用绝对位置编码出相对距离，以及 YaRN / NTK 长上下文缩放原理。",
        day: 10,
        frontierTag: "RoPE / YaRN",
      },
      {
        number: 20,
        slug: "20-decoder-only-modern-llm-blueprint",
        title:
          "Decoder-Only 为何统一大模型？GPT / LLaMA / Qwen 完整架构逐层解剖",
        summary:
          "对照 Encoder-Decoder 与 Decoder-Only 的历史胜负，手绘一个现代 Qwen3 / Llama-3 风格 Block 的完整数据流与参数账。",
        day: 10,
        frontierTag: "Llama / Qwen 拓扑",
      },
      {
        number: 21,
        slug: "21-efficient-attention-mha-gqa-mla-swa",
        title:
          "注意力加速与 KV 瘦身：MHA → MQA → GQA → DeepSeek MLA 与 SWA 混合窗口",
        summary:
          "KV Cache 为何卡死长文本推理？逐代剖析 GQA、低秩联合压缩 MLA 以及 4:1 滑动窗口（SWA）混合架构。",
        day: 11,
        frontierTag: "GQA / MLA / SWA",
      },
      {
        number: 22,
        slug: "22-mixture-of-experts-moe",
        title: "混合专家架构（MoE）：路由门控、稀疏激活、负载均衡与细粒度专家",
        summary:
          "如何让 600B 总参数模型每次只用 30B 算力推理？拆解 Top-k Router、共享专家与无辅助损失负载均衡（DeepSeekMoE）。",
        day: 11,
        frontierTag: "DeepSeekMoE",
      },
      {
        number: 23,
        slug: "23-post-transformer-ssm-linear-and-hybrid",
        title:
          "Transformer 之外的新架构：Mamba / SSM、线性注意力与混合架构（Hybrid）",
        summary:
          "突破 O(L²) 复杂度的前沿探索：理解状态空间模型、Gated DeltaNet 等线性循环注意力以及为何主流走向 Hybrid 混搭。",
        day: 12,
        frontierTag: "Mamba / DeltaNet / Hybrid",
      },
      {
        number: 24,
        slug: "24-multimodal-llm-vit-clip-and-native",
        title:
          "视觉与多模态大模型原理：ViT、CLIP、动态分辨率与原生多模态统一建模",
        summary:
          "图片、音频如何变成 Token 与文字一起过 Transformer？对比“外挂视觉编码器”与原生统一多模态的演进路线。",
        day: 12,
        frontierTag: "原生多模态",
      },
    ],
  },
  {
    id: "pretrain-and-systems",
    number: "04",
    label: "Pretrain 预训练原理与系统工程",
    englishLabel: "Pretraining & Distributed Systems",
    daysLabel: "Day 13–16 · 8 讲",
    goal: "揭开万亿 Token 预训练的黑箱：从数据配方、Scaling Laws、训练排雷到千卡并行切分与 FlashAttention 底层硬件账本。",
    lessons: [
      {
        number: 25,
        slug: "25-pretrain-next-token-prediction-essence",
        title:
          "Pretrain 的本质（Next-Token Prediction）：压缩即智能？知识存在网络哪里？",
        summary:
          "为什么简简单单的“猜下一个字”竟能涌现出代码、数学与世界模型？直观解读语言建模与信息压缩的深层联系。",
        day: 13,
      },
      {
        number: 26,
        slug: "26-pretrain-data-engineering-and-synthetic",
        title:
          "预训练数据工程全景：抓取、MinHash 去重、质量打分、领域配比与合成改写",
        summary:
          "Garbage in, garbage out：剖析现代数十万亿 Token 语料流水线，以及为什么“用大模型重写预训练语料”成为新趋势。",
        day: 13,
        frontierTag: "合成数据重写",
      },
      {
        number: 27,
        slug: "27-scaling-laws-kaplan-chinchilla-overtraining",
        title:
          "Scaling Laws（缩放定律）：Kaplan、Chinchilla 最优配比与推理期过训练",
        summary:
          "算力预算固定时模型该做大还是多喂数据？推演 Chinchilla 20× 法则与现代小模型狂喂 15T–36T Token 的推理成本账。",
        day: 14,
        frontierTag: "Over-training",
      },
      {
        number: 28,
        slug: "28-pretrain-stability-loss-spikes-and-fp8",
        title:
          "预训练稳定性与排雷实务：Loss Spike 成因、梯度裁剪、Z-Loss 与 BF16 / FP8",
        summary:
          "训到一半 Loss 突然飙升怎么办？拆解数值精度（FP32/BF16/FP8）动态范围与工业界常用防炸炉组合拳。",
        day: 14,
        frontierTag: "FP8 / Loss Spike",
      },
      {
        number: 29,
        slug: "29-hyperparameter-transfer-and-mup",
        title:
          "超参迁移与 μP（最大更新参数化）：小模型调参如何直接用到千亿大模型？",
        summary:
          "大模型没钱网格搜参怎么办？直观讲透 μP 如何保证不同宽度下每层特征更新幅度恒定，实现跨尺度学习率零重调。",
        day: 15,
        frontierTag: "μP 迁移",
      },
      {
        number: 30,
        slug: "30-mid-training-annealing-and-long-context",
        title:
          "Mid-Training 与长上下文扩展：高质量退火（Annealing）与百万窗口配方",
        summary:
          "为什么 2025–2026 的顶级模型都在 Pretrain 与 SFT 之间加了关键的 Mid-Training 阶段？详解学习率退火与长文本分阶段拉长。",
        day: 15,
        frontierTag: "Mid-Training",
      },
      {
        number: 31,
        slug: "31-distributed-training-5d-parallelism",
        title:
          "分布式训练 5D 并行体系：DP、ZeRO / FSDP、TP、PP、CP 与 EP 全景图解",
        summary:
          "一张单卡装不下一个大模型时怎么切？用清晰的矩阵切块图一次分清数据、张量、流水线、上下文与专家并行。",
        day: 16,
        frontierTag: "5D Parallelism",
      },
      {
        number: 32,
        slug: "32-gpu-memory-flops-and-flashattention",
        title:
          "GPU 算力与显存账本：6ND 估算、显存四巨头、重计算与 FlashAttention 原理",
        summary:
          "算清训练一次 7B/70B 模型究竟要多少卡时与显存；理解为什么 FlashAttention 没少算 FLOPs 却能把速度提数倍（IO-Aware）。",
        day: 16,
        frontierTag: "FlashAttention",
      },
    ],
  },
  {
    id: "sft-and-peft",
    number: "05",
    label: "SFT 监督微调与参数高效微调",
    englishLabel: "Supervised Fine-Tuning & PEFT",
    daysLabel: "Day 17–19 · 6 讲",
    goal: "看懂预训练出来的“续写机器”如何通过 SFT、LoRA 与蒸馏蜕变为听懂指令、结构清晰、可用可控的对话与推理助手。",
    lessons: [
      {
        number: 33,
        slug: "33-sft-principles-chat-template-and-loss-masking",
        title:
          "SFT（监督微调）核心原理：Chat Template、Loss Masking 与表面对齐假说",
        summary:
          "SFT 到底是在教新知识还是在“激发已有格式”？拆解多轮对话模板、只对 Assistant 回复算损失的掩码机制。",
        day: 17,
      },
      {
        number: 34,
        slug: "34-sft-data-engineering-rejection-sampling-cot",
        title:
          "SFT 数据工程艺术：多样性优先、拒绝采样（RFT）与长思维链（CoT）蒸馏",
        summary:
          "为什么 1 万条精炼多样性指令常胜过 100 万条垃圾数据？解析用强模型 + 验证器批量生产高质量思维链轨迹。",
        day: 17,
        frontierTag: "CoT 合成与 RFT",
      },
      {
        number: 35,
        slug: "35-peft-lora-qlora-and-dora",
        title: "参数高效微调（PEFT）：LoRA、QLoRA 与 DoRA 的数学直觉与实战选型",
        summary:
          "呼应第 03 讲的 SVD 低秩直觉，拆解 ΔW = BA 的秩 r、缩放 α、注入模块选择，以及 4-bit 冻结底座上的 QLoRA。",
        day: 18,
        frontierTag: "LoRA / QLoRA / DoRA",
      },
      {
        number: 36,
        slug: "36-sft-failure-modes-forgetting-and-debugging",
        title:
          "SFT 常见病与排错手册：灾难性遗忘、复读模板、过度拒答与 Epoch 控制",
        summary:
          "为什么微调多跑了两个 Epoch 模型反而变傻？系统整理 SFT 阶段学习率、配比、混入通用数据防遗忘的实用经验。",
        day: 18,
      },
      {
        number: 37,
        slug: "37-knowledge-distillation-for-llms",
        title:
          "知识蒸馏（Knowledge Distillation）：Logits 软标签、离线序列蒸馏与小模型逆袭",
        summary:
          "教师模型的概率分布里藏着什么“暗知识”？对比白盒 KL 蒸馏与黑盒推理轨迹蒸馏如何造就强悍端侧小模型。",
        day: 19,
        frontierTag: "推理蒸馏",
      },
      {
        number: 38,
        slug: "38-domain-adaptation-rag-vs-cpt-vs-sft",
        title:
          "领域知识注入决策树：什么时候用 RAG、什么时候做 CPT 继续预训练或 SFT？",
        summary:
          "直面业务落地最常被问到的架构抉择：把知识更新频率、风格约束、幻觉容忍度与算力成本做成清晰决策矩阵。",
        day: 19,
      },
    ],
  },
  {
    id: "rl-and-posttraining",
    number: "06",
    label: "强化学习与后训练对齐（RLHF / DPO / RLVR）",
    englishLabel: "RL, Alignment & Reasoning Post-Training",
    daysLabel: "Day 20–23 · 8 讲",
    goal: "从最基础的马尔可夫决策过程讲起，一路推演到 PPO、DPO 与 2025–2026 引爆推理革命的 GRPO / RLVR 长思维链自演化范式。",
    lessons: [
      {
        number: 39,
        slug: "39-rl-fundamentals-mdp-value-and-bellman",
        title: "强化学习核心直觉：MDP、策略、价值函数、折扣回报与贝尔曼方程",
        summary:
          "彻底分清监督学习与强化学习的本质差别，把大语言模型生成每一个 Token 精准映射到状态、动作与稀疏奖励框架里。",
        day: 20,
      },
      {
        number: 40,
        slug: "40-policy-gradient-and-reinforce",
        title:
          "策略梯度（Policy Gradient）与 REINFORCE：如何用不可导的离散奖励更新网络？",
        summary:
          "推导神奇的 Log-Derivative Trick（∇log π）：为什么只要拉高好回答的对数概率、压低坏回答的概率就等价于最大化期望奖励？",
        day: 20,
      },
      {
        number: 41,
        slug: "41-actor-critic-advantage-and-gae",
        title:
          "Actor-Critic、优势函数（Advantage）与 GAE：如何大幅压低策略梯度方差？",
        summary:
          "为什么直接用原始得分做 REINFORCE 会剧烈抖动？看懂基线减法、优势函数与广义优势估计（GAE）的偏差-方差平衡。",
        day: 21,
      },
      {
        number: 42,
        slug: "42-ppo-and-classic-rlhf-pipeline",
        title:
          "PPO 原理全解：重要性采样、Ratio Clip 截断与经典 RLHF 四模型架构",
        summary:
          "一步步拆开 PPO 目标函数里的每一个符号，搞清 Actor、Critic、Reference、Reward 四大角色为何协同又为何昂贵。",
        day: 21,
        frontierTag: "PPO / RLHF",
      },
      {
        number: 43,
        slug: "43-reward-models-prm-and-reward-hacking",
        title:
          "奖励模型（RM）：Bradley-Terry 偏好建模、过程奖励（PRM）与 Reward Hacking",
        summary:
          "模型怎么学会“讨好裁判而不是答对题”？剖析结果奖励（ORM）vs 过程奖励（PRM）以及 Goodhart 定律下的过优化陷阱。",
        day: 22,
        frontierTag: "PRM / Reward Hacking",
      },
      {
        number: 44,
        slug: "44-dpo-simpo-kto-and-offline-alignment",
        title:
          "无在线采样的偏好优化：DPO 推导、SimPO / KTO / ORPO 与在线 vs 离线之争",
        summary:
          "不用显式训奖励模型也能做 RLHF？手推 DPO 解析闭式解，并讲清为什么离线偏好优化在分布偏移面前仍有上限。",
        day: 22,
        frontierTag: "DPO / SimPO",
      },
      {
        number: 45,
        slug: "45-rlvr-grpo-and-reasoning-models",
        title:
          "RLVR 与推理模型崛起（o1 / R1 范式）：GRPO 无 Critic 算法与长思维链涌现",
        summary:
          "2025–2026 最核心的范式转移：用数学/代码等可验证奖励 + 组内相对优势（GRPO）砍掉 Critic，激发出自我反思与回溯能力。",
        day: 23,
        frontierTag: "RLVR / GRPO",
      },
      {
        number: 46,
        slug: "46-rl-entropy-collapse-and-stabilization",
        title:
          "后训练探索与熵坍塌治理：Entropy Collapse、Clip-Higher 与多阶段 RL 稳定配方",
        summary:
          "为什么大模型做着做着 RL 就变得死板不敢探索？结合 DAPO Clip-Higher、等温投影等最新思想，掌握长程 RL 保鲜方法。",
        day: 23,
        frontierTag: "DAPO / 熵坍塌治理",
      },
    ],
  },
  {
    id: "inference-eval-scaling",
    number: "07",
    label: "推理部署、量化与大模型评测",
    englishLabel: "Inference, Quantization & Evaluation",
    daysLabel: "Day 24–26 · 6 讲",
    goal: "打通模型“练完之后怎么跑得快、省显存、测得准”三大工业命脉，理解推理加速与科学评测的底层原理。",
    lessons: [
      {
        number: 47,
        slug: "47-autoregressive-decoding-kv-cache-and-speculative",
        title:
          "自回归推理与解码策略：Prefill vs Decode、KV Cache、Top-p 与投机解码",
        summary:
          "为什么首字延迟（TTFT）受算力限制而吐字速度（TPOT）卡死在显存带宽？看懂小模型打草稿、大模型并行验收的投机解码。",
        day: 24,
        frontierTag: "Speculative Decoding",
      },
      {
        number: 48,
        slug: "48-inference-engines-pagedattention-and-pd-disagg",
        title:
          "现代推理引擎核心原理：PagedAttention、Continuous Batching 与 PD 分离",
        summary:
          "vLLM 与 SGLang 凭什么把吞吐拉高十倍？借操作系统的虚拟内存分页类比 PagedAttention，并拆解 Prefill/Decode 分离部署。",
        day: 24,
        frontierTag: "vLLM / SGLang / PD 分离",
      },
      {
        number: 49,
        slug: "49-quantization-ptq-gptq-awq-and-fp8",
        title:
          "模型量化原理与实战：PTQ、GPTQ、AWQ、INT4 / FP8 与激活异常值处理",
        summary:
          "把 16-bit 权重压到 4-bit 为什么模型还没崩？揭示大模型中极少数“离群激活通道”的存在及 AWQ 保护机制。",
        day: 25,
        frontierTag: "AWQ / FP8",
      },
      {
        number: 50,
        slug: "50-llm-evaluation-benchmarks-contamination-irt",
        title: "大模型评测科学：PPL/BPB、基准设计、数据污染审计与 IRT 能力标定",
        summary:
          "别再被刷榜数字骗了：讲清预训练困惑度 vs 下游基准、数据污染检测、随机种子噪声以及项目反应理论（IRT）的科学排榜。",
        day: 25,
        frontierTag: "污染审计 / IRT",
      },
      {
        number: 51,
        slug: "51-llm-as-a-judge-calibration-and-safety-eval",
        title:
          "LLM-as-a-Judge 与安全对齐评测：裁判偏差校准、越狱攻防与幻觉检测",
        summary:
          "当大模型给大模型打分时如何防位置偏见与“虚假自信”？同时拆解安全对齐评测中的过度拒答与隐式路由脆弱性。",
        day: 26,
        frontierTag: "Judge 校准 / 安全评测",
      },
      {
        number: 52,
        slug: "52-test-time-compute-scaling",
        title:
          "Test-Time Compute（测试时计算扩展）：Best-of-N、Majority Voting 与搜索验证",
        summary:
          "当预训练缩放放缓，多花推理时间思考就是新的 Scaling 曲线：剖析采样投票、过程验证重排与长思维链预算权衡。",
        day: 26,
        frontierTag: "Test-Time Scaling",
      },
    ],
  },
  {
    id: "agents-and-engineering",
    number: "08",
    label: "Agent 智能体与大模型应用工程",
    englishLabel: "Agents, RAG & Harness Engineering",
    daysLabel: "Day 27–28 · 4 讲",
    goal: "把静态大模型升级为能检索、会用工具、有记忆、可自纠错的可靠智能体系统，并收束整套知识图谱。",
    lessons: [
      {
        number: 53,
        slug: "53-rag-hybrid-retrieval-and-reranking",
        title:
          "RAG 检索增强生成原理：向量嵌入、BM25+Dense 混合检索、RRF 与重排",
        summary:
          "为什么纯向量检索常漏掉专有名词？手把手拆解分块策略、混合召回、倒数排序融合（RRF）与上下文注入技巧。",
        day: 27,
        frontierTag: "Hybrid RAG / RRF",
      },
      {
        number: 54,
        slug: "54-tool-calling-react-memory-and-mcp-skills",
        title:
          "Tool Calling 与 Agent 运行循环：ReAct、记忆系统与 MCP / Skill 生态协议",
        summary:
          "模型是如何学会调用外部 API 与终端的？深入理解 ReAct 思考-行动闭环，以及 2025–2026 成为事实标准的 MCP 与 Skill 体系。",
        day: 27,
        frontierTag: "MCP / Skill",
      },
      {
        number: 55,
        slug: "55-agent-harness-context-and-reliability",
        title:
          "Agent Harness 与工程可靠性：上下文管理、沙盒隔离、错误恢复与多智能体协同",
        summary:
          "好模型配烂框架照样失败：拆解生产级 Agent 的上下文压缩、工具沙盒、状态检查点与确定性护栏设计。",
        day: 28,
        frontierTag: "Agent Harness",
      },
      {
        number: 56,
        slug: "56-llm-full-stack-synthesis-and-paper-reading",
        title:
          "终章复盘：把 56 讲串成一张大模型全景图，以及高效精读前沿论文的方法论",
        summary:
          "回顾从一条向量到推理 Agent 的全部核心主线，并给出后续持续精读 arXiv 顶会论文与独立动手实践的进阶地图。",
        day: 28,
        frontierTag: "全局收官",
      },
    ],
  },
];

export const ALL_LESSONS: (LessonPlan & {
  stageNumber: string;
  stageLabel: string;
  stageId: string;
})[] = LEARNING_STAGES.flatMap(stage =>
  stage.lessons.map(lesson => ({
    ...lesson,
    stageNumber: stage.number,
    stageLabel: stage.label,
    stageId: stage.id,
  }))
);

export const TOTAL_LESSONS = ALL_LESSONS.length;
