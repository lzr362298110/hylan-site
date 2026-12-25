// 宏雷 HyLan 个人网站与 AI 免费资料库数据源
// 以后每新增一期视频，只需在 episodes 数组最前面添加一条对象即可自动更新全站
window.HYLAN_DATA = {
  site: {
    brand: "宏雷 HyLan",
    title: "AI 免费资料库",
    subtitle: "ComfyUI 特调工作流 · 开源模型网盘 · AI 视频硬核实测 · 独家一键 Skill，按视频期数整理，免费公开直达。",
    rangeLabel: "【48】–【56】",
    latestLabel: "第【56】期 · SU 全自动效果图",
    latestId: "ep56"
  },

  flagship: {
    monogram: "ZZ",
    name: "贞贞画廊 / 真真 AI",
    badge: "全网最低价 · 推荐首选",
    caption: "无消费门槛 · 无需会员 · 注册即领免费额度",
    headline: "全网最低价 HappyWan，直降 76%",
    points: [
      { bold: "HappyWan 降价 76%", text: "无任何消费门槛、无需开会员即可体验" },
      { bold: "MiniMax H3 每秒 ¥0.02", text: "视频工作流高性价比直跑" },
      { bold: "免费送图额度", text: "5 张免费 GPT Image 2.6 + 5 张免费 Nano Banana 3（1K）" }
    ],
    ctaSub: "无消费门槛 · 无需会员 · 注册即享",
    ctaText: "立即前往体验最低价 HappyWan",
    url: "https://api.seedance.nz/?s=VOKy.x",
    metrics: [
      { k: "HappyWan 视频", v: "降价 76%", note: "全网最低 · 无消费门槛", tone: "gold" },
      { k: "MiniMax H3", v: "¥0.02 / 秒", note: "高性价比视频工作流", tone: "cyan" },
      { k: "GPT Image 2.6", v: "免费 5 张", note: "注册即送体验额度", tone: "emerald" },
      { k: "Nano Banana 3", v: "免费 5 张", note: "1K 图片免费生成", tone: "violet" }
    ]
  },

  platforms: [
    {
      name: "RunningHub 在线工作流",
      desc: "免本地配置，国内 / 国际站工作流同步",
      tone: "blue",
      icon: "layers",
      links: [
        {
          label: "国内站（【54】SenseNova U1.6 工作流）",
          tag: "国内线路",
          url: "https://www.runninghub.cn/post/2132317097811337217/?inviteCode=cn-v1060"
        },
        {
          label: "国际站（海外线路）",
          tag: "海外线路",
          url: "https://www.runninghub.ai/zh-cn/post/2132378560493387777/?inviteCode=rh-v1142"
        }
      ]
    },
    {
      name: "晨羽智云 AI 平台",
      desc: "云端 GPU 算力 & Skill API 调用入口",
      tone: "cyan",
      icon: "cloud",
      links: [
        {
          label: "平台注册 / 登录入口",
          tag: "在线注册",
          url: "https://www.chenyu.cn/console/login?invitationCode=7TPAYA"
        },
        {
          label: "【54】SenseNova U1.6 工作流",
          tag: "云端直跑",
          url: "https://www.chenyu.cn/console/workflowDetail?id=wf_6227029e15f0d5b86149&invitationCode=7TPAYA"
        }
      ]
    }
  ],

  categories: [
    { id: "all", label: "全部" },
    { id: "skill", label: "一键 Skill" },
    { id: "img", label: "文生图 / 海报" },
    { id: "vid", label: "AI 视频" },
    { id: "qual", label: "画质优化 / 实测" }
  ],

  episodes: [
    {
      id: "ep56",
      num: "【56】",
      isNew: true,
      cats: ["skill", "img"],
      catTone: "skill",
      catLabel: "一键 Skill / 建筑室内",
      title: "全网最强！SU全自动 建筑室内AI效果图 【独家SKILL】",
      shortDesc: "免导图免手写提示词，D5 Arco + Blender 阴天漫反射底图 + Material ID + SU 画幅插件，1 张参考图直出 4K 效果图",
      chips: ["独家 Skill", "夸克网盘", "D5 Arco"],
      summary: "本期带来一套专为建筑与室内设计打造的 SketchUp（SU）全自动 AI 效果图流程——无需手动在 SU 里导图，也无需手写复杂提示词，只要定好视角、挑一张风格参考图，即可全自动生成高精度 AI 效果图，并支持继续对话微调直到满意。",
      highlights: [
        { bold: "全自动底层链路", text: "在 SU 中定好标准画幅与视角 → D5 Arco 智能体自动读取模型，后台调用开源 Blender 渲染无杂线阴天漫反射底图与 Material ID 通道图 → 结合底图与参考图自动撰写高密度提示词 → 推送画布一键生图。" },
        { bold: "为什么不直接用 SU 导图？", text: "资料包附带 SU 标准图幅锁定插件（支持 16:9 等整数比例 + 九宫格构图辅助线），用整数标准比例配合 Blender 阴天漫反射底图（去除 SU 黑色杂线），能牢牢锁住原始透视与构图，生图质感大幅超越传统 SU 导图。" },
        { bold: "建筑 & 室内双场景覆盖", text: "Skill 内置室外建筑与室内空间两套提示词指南，高度还原参考图的色调与光影氛围。" },
        { bold: "零门槛开箱即用", text: "视频演示基于 D5 Arco 桌面智能体（自带 Agent + 画布生图、支持导入个人 Skill、无需额外网络环境），对新手非常友好；同时支持将思路与独立版 Skill 用于个人 AI Agent（如 Codex、Antigravity 等）。" }
      ],
      resources: [
        {
          name: "夸克网盘（D5 Arco 免费版 Skill + SU 插件）",
          desc: "包含 D5 Arco 专属出图 Skill 压缩包（直接整包拖入导入）与 extra 目录下的 SU 标准图幅锁定插件，免费自取（本期无在线工作流）",
          urls: ["https://pan.quark.cn/s/b659d3690c01"]
        },
        {
          name: "个人 AI Agent 独立版 Skill",
          desc: "适用于 Codex、Antigravity 等个人本地 AI Agent 的独立版 Skill",
          note: "B 站充电 30 元档位进充电会员群领取"
        }
      ],
      stepsTitle: "D5 Arco 全自动出图实操步骤",
      steps: [
        { bold: "安装 SU 标准图幅插件并存盘", text: "从网盘资料包的 extra 目录找到插件，在 SketchUp 中依次点击 扩展程序 → 扩展程序管理器 → 安装扩展程序 完成安装。选择标准整数比例（推荐 16:9，可配合九宫格辅助线构图）并选定角度后，点击绿色 save 保存场景，再按 Ctrl + S 将模型存盘（取消画框点击 off）。" },
        { bold: "导入 D5 Arco 专属 Skill", text: "打开 D5 Arco → 点击左侧 技能 → 右上角 创建技能 → 导入 → 直接拖入网盘下载的 .zip 压缩包（注意：必须拖入压缩包本身，不要拖入解压后的文件夹）。" },
        { bold: "选择对话模型并启动环境检测", text: "进入新画布并点击右上角 展开聊天，推荐切换为 GPT 6.2（追求极致丝滑可选 6.3 Astra；默认为 DeepSeek V4.1 Flash）。在输入框键入 / 并输入 HY 选中本 Skill 发送，首次运行会自动检测电脑中的 SketchUp、Blender 与脚本环境，缺少组件按提示授权安装即可。" },
        { bold: "发送模型路径、场景名与参考图", text: "环境就绪后，复制粘贴 SU 模型文件路径给智能体，注明要出图的场景名称（如「场景 4」），再拖入一张目标风格参考图发送。" },
        { bold: "后台自动出图并上画布渲染", text: "等待后台全自动完成底图渲染与提示词撰写后，按提示回复「放到画布」，画布会自动摆好阴天底图、参考图、Material ID 与提示词。点击底图右侧 + 号新建编辑/生图节点，连入参考图并粘贴提示词，选择 Nano Banana 3 4K（或 Seedream 5.0 Pro）及对应画幅（如 16:9），点击生图即可。" }
      ],
      tips: [
        "导入 Skill 避坑：向 D5 Arco 导入时请直接拖入原始压缩包，解压后的文件夹无法识别导入。",
        "模型搭配建议：对话模型越聪明，自动生成的提示词出图效果越好（推荐 GPT 6.2 / 6.3 Astra）；生图模型同一套提示词在不同模型上质感各有差异，当前实测个人更推荐 Nano Banana 3（4K），也可对比 Seedream 5.0 Pro。",
        "局部微调 & Material ID 后期：出图后如有局部不满意，可手动修改提示词或直接对话让 Agent 帮你迭代改词；同步生成的 Material ID 通道图可直接用于后期 PS 精准选区调整建筑局部明暗。",
        "免费版与会员版区分：网盘内的 D5 Arco 专属 Skill 完全免费分享，新手开箱即用；如需在自己的个人 AI Agent（Codex、Antigravity 等）中运行独立版 Skill，可在 B 站充电 30 元档位后进入充电会员群领取。"
      ]
    },
    {
      id: "ep55",
      num: "【55】",
      isNew: false,
      cats: ["vid", "skill"],
      catTone: "vid",
      catLabel: "AI 视频 / Skill",
      title: "可灵4.5打戏 已杀疯！全网最简AI打戏工作流 独家Skill+1张图直接开打！",
      shortDesc: "1 张首帧图直出 45 秒电影级打斗，支持真人/游戏 CG/日漫 3 大画风、18–22 镜节奏与 480P 省积分实测",
      chips: ["独家 Skill", "夸克网盘", "RH 画布"],
      summary: "刚发布的可灵 4.5（Kling 4.5 Preview）虽然目前仍是 Preview 版本、仅支持单图图生视频（首帧），但打戏表现已稳超 SD 2.5，无论是打斗逻辑、招式多样性还是画面冲击力都非常出众；RH 平台 480P · 45 秒仅 1,350 积分、1080P · 45 秒为 5,400 积分，成本比 SD 便宜不止一半。",
      highlights: [
        { bold: "1 张首帧图直出 45 秒电影级打斗", text: "经过多轮实测迭代，针对性规避原地发呆、跑动过慢、武器戳自己脸等常见翻车问题。" },
        { bold: "3 大视觉画风独立体系", text: "支持真人打斗 / 游戏 CG 类 / 日漫类，先锁定风格再按对应标杆设计动作逻辑，避免风格串味。" },
        { bold: "黄金分镜节奏（18–22 镜）", text: "45 秒建议控制在 18–22 镜，镜数太少容易呆板，过多会提高打斗逻辑错乱概率。" },
        { bold: "克制光效 & 画面张力", text: "遵循「1 主 2 副」光效原则（避免满屏杂乱特效），内置招牌大招库、画面张力增强技巧与战斗逻辑规范；默认无台词，如有需要可在生成提示词时指定（含台词、背景音乐等特殊要求）。" }
      ],
      resources: [
        {
          name: "夸克网盘（独家可灵 4.5 打斗 Skill）",
          desc: "宏雷自研迭代的可灵 4.5 专用打斗 Skill 压缩包，下载后直接交给智能体安装即可使用",
          urls: ["https://pan.quark.cn/s/965942323aab"]
        },
        {
          name: "RH TV 实测画布（国内站）",
          desc: "本期可灵 4.5 打戏实测的完整素材与提示词案例，点击即可查看自取",
          urls: ["https://rhtv.runninghub.cn/projects/camp/view/2133891526699671554/?inviteCode=rh-v1142"]
        }
      ],
      stepsTitle: "独家 Skill 的 3 种使用姿势",
      steps: [
        { bold: "1 张图全自动开打", text: "直接上传 1 张首帧图、无需多言，智能体自动分析画面并套用 Skill 内置条件编排整场 45 秒打斗。" },
        { bold: "带剧本定向策划", text: "若有明确想法，可补充引导（谁打谁、怎么打、释放什么技能、什么颜色的大招特效、打赢还是打输、是否加台词或背景音乐等），智能体按需求定制分镜。" },
        { bold: "480P 样片迭代精修", text: "先用 480P 跑低成本样片，哪里不满意直接让智能体在原提示词基础上定向修改，再切 1080P 出成片。" }
      ],
      tips: [
        "推荐搭配 Gemini 生成提示词：实测对比下 Gemini 输出的打斗分镜提示词更有画面张力与导演感（GPT 风格相对偏理性工整），可按需对比测试。",
        "480P 抽卡 + 1080P 成片省积分策略：RH 上 480P · 45 秒仅需 1,350 积分、1080P · 45 秒为 5,400 积分（不同档位会员折算价格不同），建议先 480P 验证节奏与动作逻辑再升清。",
        "自定义需求直说即可：默认无台词；若需加台词、指定招式配色或不要背景音乐，发图生成提示词时直接提出即可。"
      ]
    },
    {
      id: "ep54",
      num: "【54】",
      isNew: false,
      cats: ["img"],
      catTone: "img",
      catLabel: "文生图 / 海报",
      title: "国产开源模型 SenseNova U1.6 实测：自带校正，一次搞定海报、信息图、插画和摄影",
      shortDesc: "2K 直出、5 轮自主校正、50 步/8 步加速工作流、6 大品类海报提示词模板与网盘",
      chips: ["夸克网盘", "RH 国内/国际", "晨羽智云"],
      summary: "本期介绍由商汤开源的 SenseNova U1.6 统一多模态图像模型——兼具美学创造力与原生自修正能力，同时支持文生图和图像编辑，原生支持 2K 直出，尤其擅长创意海报、商业信息图、风格插画，摄影人像也很能打。",
      highlights: [
        { bold: "原生自主校正模式（最多 5 轮循环）", text: "开启后模型会自动检查出图结果与提示词的匹配度，发现不匹配就自动重绘（最多 5 轮），非常适合文字较多、排版复杂的海报与信息图。日常默认关闭即可，遇到错别字或文字不清楚时再开启。" },
        { bold: "工作流默认参数与加速选项", text: "在官方工作流基础上做了分区整理，默认关闭提示词强化与自校正，走标准 50 步 / CFG 4 保证最高画质；可选 8 步加速 LoRA（8 步 / CFG 1），速度更快但画面质量会略有下降。" },
        { bold: "本地模型放置与按需下载", text: "本次底模为 Checkpoint 格式，需放入 models/checkpoints 目录（网盘默认放 INT8 版本，高配可选 BF16）；8 步加速 LoRA 和内置提示词强化 PE 模型（Text Encoders）均按需下载，不用对应功能可不下载。" },
        { bold: "专属海报 & 信息图提示词强化模板", text: "配套整理了一套可搭配任意智能体使用的提示词模板，覆盖商业海报、自媒体封面、科普信息图、产品电商、人像插画、品牌视觉 6 大品类，直接拉高出图审美下限。" }
      ],
      resources: [
        {
          name: "夸克网盘",
          desc: "整理好的 ComfyUI 工作流、INT8 底模（放 models/checkpoints）、可选加速 LoRA / PE 模型与海报提示词强化模板",
          urls: ["https://pan.quark.cn/s/0cd78143c580"]
        },
        {
          name: "RH 工作流 · 国内站",
          desc: "在线运行 SenseNova U1.6 工作流，免本地部署，国内线路",
          urls: ["https://www.runninghub.cn/post/2132317097811337217/?inviteCode=cn-v1060"]
        },
        {
          name: "RH 工作流 · 国际站",
          desc: "同上，海外线路",
          urls: ["https://www.runninghub.ai/zh-cn/post/2132378560493387777/?inviteCode=rh-v1142"]
        },
        {
          name: "晨羽智云工作流",
          desc: "云端算力在线运行工作流",
          urls: ["https://www.chenyu.cn/console/workflowDetail?id=wf_6227029e15f0d5b86149&invitationCode=7TPAYA"]
        }
      ],
      tips: [
        "本地运行请先将 ComfyUI 更新至最新版本（也可在 ComfyUI 官方模板中搜索 sens 找到原版文生图与图像编辑工作流）。",
        "底模必须放在 models/checkpoints 文件夹中（不是 diffusion_models）；不开启 8 步加速和内部提示词强化时，对应的 LoRA 与 Text Encoders 模型均可跳过不下载。",
        "图像编辑工作流逻辑与文生图一致，但图像编辑并非 SenseNova U1.6 最突出的强项，重点推荐用于海报、信息图、插画与人像文生图。"
      ]
    },
    {
      id: "ep53",
      num: "【53】",
      isNew: false,
      cats: ["vid"],
      catTone: "vid",
      catLabel: "AI 视频",
      title: "30000+ 积分实测阿里新王牌 HappyWan：15 个案例全拆解，翻车还是封神？",
      shortDesc: "480P 抽卡攻略、45 秒长叙事与一镜到底、vs Seedance 对比、RH 画布与提示词 Skill",
      chips: ["HappyWan 最低价", "RH 画布", "Skill"],
      summary: "阿里推出的全新视频模型 HappyWan（HappyHorse 与通义万象合体后的首版闭源模型），在 Higgsfield 上力压 SD 2.5 登顶。本期在 RunningHub（RH）上消耗 30,000+ 积分，一次性无剪辑直出 15 条真实案例，全面检验其真实能力边界。",
      highlights: [
        { bold: "省算力攻略", text: "480P / 720P / 1080P 的画面调度、合理性与提示词遵循度几乎无明显差别；Prime 与 Standard 画质一致，仅差速度与积分。建议先用 480P + Standard 抽卡，定稿后再切 720P / 1080P 出成片。" },
        { bold: "极简提示词与脑补能力", text: "单张高密度插画、海报或电商详情长图 + 一句话即可直出（含 45 秒商品展示），适合快速找灵感做初稿；若要精准控图，仍需搭配结构化分镜、优质资产图与精细提示词。" },
        { bold: "45 秒长叙事直出（强项）", text: "16 宫格分镜响应出色且人物一致性稳；纯文字驱动即可完成 9 次画风无缝转场的一镜到底；带时间戳的提示词响应也很精准。" },
        { bold: "横向对比（vs Seedance）", text: "对比 Seedance 2.5，HappyWan 的物理动作与节奏极其真实；对比 Seedance 2.0 高密打斗非常吃提示词格式，强烈推荐搭配官方提示词 Skill。" }
      ],
      resources: [
        {
          name: "贞贞画廊 / 真真 AI（HappyWan 最低价）",
          desc: "全网最低价 HappyWan，降价 76%，无任何消费门槛，无需会员！另享 MiniMax H3 每秒 ¥0.02，注册送 5 张免费 GPT Image 2.6 + 5 张免费 Nano Banana 3（1K）",
          urls: ["https://api.seedance.nz/?s=VOKy.x"]
        },
        {
          name: "RH TV 实测画布（国内站）",
          desc: "本期 15 条实测案例的完整提示词与资产图，点击即可查看自取",
          urls: ["https://rhtv.runninghub.cn/projects/camp/view/2130956322223464449/?inviteCode=rh-v1142"]
        },
        {
          name: "HappyWan 模型使用指南",
          desc: "官方模型能力、参数规范与详细使用说明",
          urls: ["https://alidocs.dingtalk.com/i/nodes/gvNG4YZ7Jnxop15OCoMx7Ye7W2LD0oRE?utm_scene=team_space"]
        },
        {
          name: "HappyWan 提示词 Skill",
          desc: "官方提示词智能体技能包，自动将创意与参考素材整理为 HappyWan 专用提示词",
          urls: ["https://www.skills.sh/site/happywan.cn/happywan-pe"]
        }
      ],
      tips: [
        "建议遵循「480P + Standard 抽卡 → 720P / 1080P 出成片」的省积分流程；复杂长镜头和打斗场景较吃提示词格式，推荐先安装官方提示词 Skill，或直接参考本期 RH 画布中的 15 套实测提示词与资产图。"
      ]
    },
    {
      id: "ep52",
      num: "【52】",
      isNew: false,
      cats: ["img"],
      catTone: "img",
      catLabel: "文生图 / 反推",
      title: "这才是 MOSS 正确用法！自用特调工作流分享（文生 + 可控反推）",
      shortDesc: "BASE + SFT 底模混合、观澜 LoRA、QWEN3.5 可控反推与一采放大方案",
      chips: ["夸克网盘", "RH 文生/反推"],
      summary: "分享宏雷自用特调的 MOSS 图像工作流，结合 BASE + SFT 底模混合、观澜 LoRA、QWEN3.5 可控反推与一采放大方案，全面拉升文生图与反推生图的质感上限。",
      resources: [
        {
          name: "夸克网盘",
          desc: "本期配套文件",
          urls: ["https://pan.quark.cn/s/53b89b1040ab"]
        },
        {
          name: "RH 国内站 · 文生图",
          desc: "文生图工作流",
          urls: ["https://www.runninghub.cn/post/2127352260190625794/?inviteCode=cn-v1060"]
        },
        {
          name: "RH 国内站 · 反推生图",
          desc: "反推生图工作流",
          urls: ["https://www.runninghub.cn/post/2127420100138594306/?inviteCode=cn-v1060"]
        },
        {
          name: "RH 国际站 · 文生图",
          desc: "文生图工作流（海外线路）",
          urls: ["https://www.runninghub.ai/zh-cn/post/2127418879629713410/?inviteCode=rh-v1142"]
        },
        {
          name: "RH 国际站 · 反推生图",
          desc: "反推生图工作流（海外线路）",
          urls: ["https://www.runninghub.ai/zh-cn/post/2127424919542038530/?inviteCode=rh-v1142"]
        }
      ]
    },
    {
      id: "ep51",
      num: "【51】",
      isNew: false,
      cats: ["vid"],
      catTone: "vid",
      catLabel: "AI 视频",
      title: "国产 4800 亿参数模型 MAGI-2 硬核解析与实测",
      shortDesc: "MagiMoE 架构解析、1080P 低成本方案及与闭源头部模型横向实测对比",
      chips: ["Sand.ai", "RH TV 画布"],
      summary: "深度解析并实测国产 4800 亿参数视频模型 MAGI-2（MagiMoE 架构），拆解 1080P 低成本生成方案及与闭源头部模型的横向对比表现。",
      resources: [
        {
          name: "Sand.ai 官网",
          desc: "MAGI-2 的官方站点，模型信息与公告都在这",
          urls: ["https://sand.ai/"]
        },
        {
          name: "RH TV 画布",
          desc: "本期实测使用的画布",
          urls: ["https://rhtv.runninghub.ai/projects/camp/view/2126281845519339521/?inviteCode=rh-v1142"]
        },
        {
          name: "真真 AI（ZHENZHEN）",
          desc: "站点入口，注册后可用",
          urls: ["https://api.seedance.nz/?s=VOKy.bilibili"]
        }
      ]
    },
    {
      id: "ep50",
      num: "【50】",
      isNew: false,
      cats: ["skill"],
      catTone: "skill",
      catLabel: "一键 Skill",
      title: "闭眼二创！MiniMax H3 超稳定的角色替换『一键Skill』小白实操教程",
      shortDesc: "自动拆镜、17n+5 帧数补帧、拼合与原声回贴，本地便携包 + 3 大云端途径",
      chips: ["一键 Skill", "RH 单/双人", "夸克网盘"],
      summary: "通过一键 Skill 全自动完成视频拆镜、17n+5 帧数补帧、角色替换、拼合与原声回贴，覆盖本地极简便携包 + RunningHub / 晨羽智云 / 真真 AI 三大云端途径。",
      resources: [
        {
          name: "夸克网盘",
          desc: "Skill 包、本地极简便携包、工作流和模型，解压即用",
          urls: ["https://pan.quark.cn/s/542e938e8e17"]
        },
        {
          name: "RH 工作流 · 国内站",
          desc: "单人和双人的工作流本体，可自己搭或改",
          urls: ["https://www.runninghub.cn/post/2123255366627713026/?inviteCode=cn-v1060"]
        },
        {
          name: "RH 应用 · 国内站 · 单人",
          desc: "免搭环境直接跑，单人替换",
          urls: ["https://www.runninghub.cn/run/ai-app/2123400066793820161"]
        },
        {
          name: "RH 应用 · 国内站 · 双人",
          desc: "双人替换",
          urls: ["https://www.runninghub.cn/run/ai-app/2123400346566483969"]
        },
        {
          name: "RH 应用 · 海外站 · 单人",
          desc: "同上，海外线路",
          urls: ["https://www.runninghub.ai/run/ai-app/2123400399880265730"]
        },
        {
          name: "RH 应用 · 海外站 · 双人",
          desc: "同上，海外线路",
          urls: ["https://www.runninghub.ai/run/ai-app/2123400400698155010"]
        },
        {
          name: "晨羽智云",
          desc: "填 API Key 直接调用，单双人工作流地址已内置在 Skill 里",
          urls: ["https://www.chenyu.cn/console/login?invitationCode=7TPAYA"]
        },
        {
          name: "真真 AI",
          desc: "高性价比 H3 替换流 API，注册后拿 Key",
          urls: ["https://api.seedance.nz/?s=VOKy.bilibili"]
        }
      ]
    },
    {
      id: "ep49",
      num: "【49】",
      isNew: false,
      cats: ["qual"],
      catTone: "qual",
      catLabel: "画质优化",
      title: "神医来了：Minimax H3 Image 这下真有救了？画质提升太明显！",
      shortDesc: "采样器/调度器优化、尘星 LoRA 双分支对比与 SeedVR2 二次提质工作流",
      chips: ["夸克网盘", "RH 文生图"],
      summary: "针对 Minimax H3 Image 画面质感优化的特调方案，涵盖采样器/调度器参数调优、尘星 LoRA 与无 LoRA 双分支对比，以及 SeedVR2 二次提质工作流。",
      resources: [
        {
          name: "贞贞画廊",
          desc: "免费额度：GPT-IMAGE 2.6 五张、MOSS IMAGE 五张",
          urls: ["https://api.seedance.nz/?s=VOKy.bilibili"]
        },
        {
          name: "RH 工作流 · 国内站 · 文生图",
          desc: "官方底层 + 优化后的采样器/调度器，含尘星 LoRA 与无 LoRA 两个分支，打开即用",
          urls: ["https://www.runninghub.cn/post/2120326054731673601/?inviteCode=cn-v1060"]
        },
        {
          name: "RH 工作流 · 海外站 · 文生图",
          desc: "同上，海外线路",
          urls: ["https://www.runninghub.ai/zh-cn/post/2120523442788597762/?inviteCode=rh-v1142"]
        },
        {
          name: "夸克网盘",
          desc: "本期工作流、模型、尘星 LoRA 与 SeedVR2 文件",
          urls: ["https://pan.quark.cn/s/28cee07df4df"]
        },
        {
          name: "晨羽智云 AI 平台",
          desc: "云端算力（每个用户 ID 限使用 3～5 次）",
          urls: [
            "https://www.chenyu.cn/console/login?invitationCode=7TPAYA",
            "https://hpo724hww7.feishu.cn/wiki/ChI1wvNzHivbnakMmxKcLREmnjf"
          ]
        }
      ]
    },
    {
      id: "ep48",
      num: "【48】",
      isNew: false,
      cats: ["qual"],
      catTone: "qual",
      catLabel: "画质优化 / 实测",
      title: "MiniMax H3 Image 全面多图实测对比：工作流讲解与使用技巧保姆级教程",
      shortDesc: "本地 + 云端文生图与图片编辑工作流、多平台实测与配套素材",
      chips: ["夸克网盘", "RH 国内/海外"],
      summary: "MiniMax H3 Image 本地 + 云端保姆级入门与多图实测对比，提供文生图与图片编辑全套工作流及配套素材。",
      resources: [
        {
          name: "贞贞画廊",
          desc: "免费额度：GPT-IMAGE 2.6 五张、MOSS IMAGE 五张",
          urls: ["https://api.seedance.nz/?s=VOKy.bilibili"]
        },
        {
          name: "RH 工作流 · 国内站 · 文生图",
          desc: "文生图工作流，打开即用",
          urls: ["https://www.runninghub.cn/post/2120326054731673601/?inviteCode=cn-v1060"]
        },
        {
          name: "RH 工作流 · 国内站 · 图片编辑",
          desc: "图片编辑工作流，打开即用",
          urls: ["https://www.runninghub.cn/post/2120326075690602497/?inviteCode=cn-v1060"]
        },
        {
          name: "RH 工作流 · 海外站 · 文生图",
          desc: "同上，海外线路",
          urls: ["https://www.runninghub.ai/zh-cn/post/2120523442788597762/?inviteCode=rh-v1142"]
        },
        {
          name: "RH 工作流 · 海外站 · 图片编辑",
          desc: "同上，海外线路",
          urls: ["https://www.runninghub.ai/zh-cn/post/2120692557789736962/?inviteCode=rh-v1142"]
        },
        {
          name: "夸克网盘",
          desc: "本期素材与文件",
          urls: ["https://pan.quark.cn/s/190e96006606"]
        },
        {
          name: "晨羽智云 AI 平台",
          desc: "云端算力（每个用户 ID 限使用 3～5 次）",
          urls: [
            "https://www.chenyu.cn/console/login?invitationCode=7TPAYA",
            "https://hpo724hww7.feishu.cn/wiki/ChI1wvNzHivbnakMmxKcLREmnjf"
          ]
        }
      ]
    }
  ]
};
