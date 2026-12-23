/* ==========================================================================
   Personal Portfolio Data for 岳泽涵 (亚洲野猪王)
   All creative works, essays, audio tracks, and AI workflow experiments
   ========================================================================== */

window.SITE_I18N = {
  zh: {
    nav_all: "全部",
    nav_articles: "文章",
    nav_music: "音乐",
    nav_novel: "小说",
    nav_ships: "项目",
    nav_thoughts: "随想",
    btn_about: "关于我",
    tab_all: "全部灵感",
    tab_articles: "每日 AI 观察",
    tab_ships: "AI 实战与工具",
    tab_novel: "《敛岁》仙侠",
    tab_music: "AI 纯音乐",
    tab_thoughts: "随想与玩法",
    hero_eyebrow: "DIGITAL GARDEN × MASONRY STUDIO · 2026",
    hero_name: "岳泽涵",
    hero_alias: "Zehan Yue · 亚洲野猪王",
    hero_role: "AI 产品经理 · 独立构建者 · 《敛岁》作者与 AI 音乐人",
    hero_bio:
      "我用 AI 原生判断定义产品方向，把从模糊洞察到可交互成品的验证周期压缩到最短。从商品图生成 Agent、企业办公智能体到原创像素生存与民俗悬疑游戏，我拿跑在真实代码里的产品说话；同时也在公众号持续输出 AI 交互范式拆解，创作 76.5 万字东方仙侠《敛岁》与 AI 纯音乐。",
    chip_wx: "公众号",
    chip_xhs: "小红书",
    chip_fq: "番茄小说",
    chip_wyy: "网易云音乐人",
    bento_novel_title: "《敛岁》完本仙侠",
    bento_novel_sub: "404 章 · 8 卷因果长卷 →",
    bento_music_title: "AI 原创纯音乐",
    bento_music_sub: "国风 / 氛围 / 助眠 · 点击试听 →",
    bento_art_title: "公众号深度拆解",
    bento_art_sub: "Harness · DAEX · 前线模型观察 →",
    bento_ship_title: "AI 产品与游戏实验",
    bento_ship_sub: "Frame · 余烬宿舍 · 打击感实验室 →",
    empty_msg: "没有找到匹配的卡片，试试清空关键词或切换分类。",
    empty_reset: "显示全部卡片",
    search_placeholder: "搜索文章、小说、AI 音乐、Harness 或工作流…"
  },
  en: {
    nav_all: "All",
    nav_articles: "Essays",
    nav_music: "Music",
    nav_novel: "Novel",
    nav_ships: "Ships",
    nav_thoughts: "Notes",
    btn_about: "About",
    tab_all: "All Pins",
    tab_articles: "AI Essays",
    tab_ships: "AI Workflows",
    tab_novel: "Linsui Novel",
    tab_music: "AI Music",
    tab_thoughts: "Notes & Howto",
    hero_eyebrow: "DIGITAL GARDEN × MASONRY STUDIO · 2026",
    hero_name: "Yue Zehan",
    hero_alias: "AI PM · 亚洲野猪王",
    hero_role: "AI Product Manager · Indie Builder · Novelist & AI Musician",
    hero_bio:
      "Defining AI-native product direction and compressing the loop from insight to playable, working software—from e-commerce image Agents and enterprise copilots to pixel survival and folklore mystery games, alongside a 765k-word Xianxia novel and AI ambient music.",
    chip_wx: "WeChat",
    chip_xhs: "REDnote",
    chip_fq: "Fanqie Novel",
    chip_wyy: "NetEase Music",
    bento_novel_title: "Linsui · Xianxia Epic",
    bento_novel_sub: "404 chapters · 8 volumes →",
    bento_music_title: "AI Instrumental Tracks",
    bento_music_sub: "Ambient / Guofeng / Sleep · Play →",
    bento_art_title: "In-Depth AI Essays",
    bento_art_sub: "Harness · DAEX · Field Notes →",
    bento_ship_title: "Shipped AI & Game Labs",
    bento_ship_sub: "Frame · Ember Dorm · Game Feel Lab →",
    empty_msg: "No matching pins found. Try clearing filters or keywords.",
    empty_reset: "Reset all pins",
    search_placeholder: "Search essays, novel, AI music, Harness, or workflows…"
  }
};

window.NOVEL_VOLUMES = [
  { vol: "卷一 · 药圃藏锋", chapters: "第 1–42 章", desc: "重生回落云宗入门日，带着岁烬佩在杂役药圃隐忍蓄势。" },
  { vol: "卷二 · 内门大比", chapters: "第 43–118 章", desc: "从外门入内门，初窥《烬岁经》残篇与因果代价。" },
  { vol: "卷三 · 秘境筑基", chapters: "第 119–174 章", desc: "古境夺缘，前世围杀者的年轻身影悄然浮现。" },
  { vol: "卷四 · 金丹边战", chapters: "第 175–232 章", desc: "正魔暗流涌动，身份边界与宗门博弈全面升级。" },
  { vol: "卷五 · 游历南疆", chapters: "第 233–280 章", desc: "走出宗门纵横南疆，追查玉佩背后真正的来历。" },
  { vol: "卷六 · 雷池化婴", chapters: "第 281–330 章", desc: "渡劫碎婴，三千年记忆印记与今生因果正面碰撞。" },
  { vol: "卷七 · 化神谷战", chapters: "第 331–372 章", desc: "化神再现，直面玄衡正盟与长生容器的终极谜底。" },
  { vol: "卷八 · 岁安", chapters: "第 373–404 章", desc: "苍澜无灰，立于长生走廊之前，写下属于今生的选择。" }
];

window.SITE_PINS = [
  {
    id: "novel-linsui",
    type: "novel",
    categoryLabel: { zh: "东方仙侠", en: "Xianxia Novel" },
    title: {
      zh: "《敛岁》：76.5 万字东方修仙长卷",
      en: "Linsui (敛岁): 765,000-Word Eastern Fantasy"
    },
    date: "404 Chapters · 8 Volumes",
    cover: "assets/novel/linsui-cover.jpg",
    aspectHint: "tall",
    excerpt: {
      zh: "沈敛死在化神圆满前夜，重生回落云宗入门那一日，带着按境界解锁的岁烬佩与一部有代价的魔功，重新向长生走去。",
      en: "Shen Lian awakens back at the sect gates with the crackled Jade Pendant of Embers, walking the path of cultivation anew with a forbidden art that trades years for insight."
    },
    tags: ["东方仙侠", "404章完本", "沈敛", "亚洲野猪王"],
    hoverBadge: { zh: "查看八卷总纲", en: "Read 8-Volume Map" },
    bodyHtml: `
      <p><strong>《敛岁》</strong>是一部完本东方仙侠长篇，全书共 <strong>404 章（含 4 章尾声）</strong>、分为 <strong>8 卷</strong>、总计约 <strong>76.5 万字</strong>，主角沈敛，公开笔名<strong>亚洲野猪王</strong>。</p>
      <blockquote>“《烬岁经》的核心是折岁：燃岁烬以借感悟，窥因果细缝。它不是无限外挂——岁烬有限，藏在玉佩中，用一份少一份。”</blockquote>
      <h3>世界观与故事主线</h3>
      <p>故事发生在苍澜洲。修真界以气运与寿数为隐线，正道认为气运当归于天道与宗门，魔道则夺运续命。沈敛所入的落云宗是云海山脉中等宗门，依附于玄衡正盟边缘，既想清白，又要求生。</p>
      <p>前世他修至化神圆满却被围攻而死；今生带着随境界逐步解锁残忆的祖传「岁烬佩」归来，站在命运分岔口重新落子——直到第 404 章《尾声四 岁安》，苍澜无灰，长生之门开启。</p>
      <h3>全书八卷结构</h3>
      <div class="volume-grid" id="modal-volumes-slot"></div>
    `
  },
  {
    id: "art-harness",
    type: "article",
    categoryLabel: { zh: "AI 科普专栏", en: "AI Deep Dive" },
    title: {
      zh: "刷屏的 “Harness” 到底是什么？3 个比喻 + 4 个真实案例讲透",
      en: "What Is Agent Harness Engineering? 3 Analogies & 4 Real Benchmarks"
    },
    date: "公众号精选 · Z亚洲野猪王",
    cover: "assets/articles/harness-cover.jpg",
    extraImages: ["assets/articles/harness-vs.jpg"],
    excerpt: {
      zh: "Agent = Model + Harness。大模型是野马、V12 发动机和 CPU；而 Harness 才是套在野马身上的缰绳，决定 AI 能不能真正变成靠谱生产力。",
      en: "Agent = Model + Harness. Models provide raw horsepower; the harness—context, tools, guardrails, and verification—turns demos into reliable work."
    },
    tags: ["Harness", "Agent", "深度科普", "公众号"],
    hoverBadge: { zh: "继续阅读全文", en: "Read Full Essay" },
    bodyHtml: `
      <p>前两年大家还在卷 Prompt（提示词），去年开始聊 Context（上下文），到了 2026 年，工程圈嘴里频率最高的词变成了 <strong>Harness</strong>（运行框架 / 缰绳工程）。</p>
      <blockquote><strong>Agent（智能体） = Model（大模型） + Harness（缰绳 / 运行框架）</strong></blockquote>
      <h3>一、三个大白话比喻</h3>
      <ul>
        <li><strong>野马与马具：</strong>大模型像一匹爆发力极强的野马，如果不套上马鞍和缰绳，它要么原地打转，要么直接冲进隔壁菜地。Harness 不是牢笼，而是引导力气干活的装备。</li>
        <li><strong>发动机与整辆车：</strong>裸模型是一台 V12 发动机，Harness 是方向盘、刹车、油箱与仪表盘——有了它，AI 才能打开文件夹、跑测试、自己修错。</li>
        <li><strong>CPU 与操作系统：</strong>模型是 CPU，上下文是内存，Harness 就是操作系统（OS）。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/harness-vs.jpg" alt="裸模型与完整 Harness 对比" />
      <h3>二、真实世界的硬核验证</h3>
      <ul>
        <li><strong>LangChain：</strong>底层模型一字未换（始终用同一款代码模型），仅优化 Harness 提示词、工具和推理力度分配，Terminal Bench 2.0 得分从 <strong>52.8 飙升至 66.5</strong>，从全球 Top 30 冲进 Top 5。</li>
        <li><strong>Vercel d0：</strong>砍掉冗余工具，改成极简“文件系统 + Bash”Harness，测试通过率从 80% 拉满到 <strong>100%</strong>，速度还快了 <strong>3.5 倍</strong>。</li>
        <li><strong>Claude Code：</strong>源码里藏着超过 <strong>51.2 万行 Harness 代码</strong>，管读库、压缩、记忆和审批。</li>
      </ul>
      <p>所以，下次觉得“AI 又变笨了”时，不妨先别急着骂模型——也许只是给它的资料太杂、工具太难用，或者缺了一道自动验收的护栏。</p>
    `
  },
  {
    id: "music-snow-blossoms",
    type: "music",
    categoryLabel: { zh: "AI 纯音乐 · 国风", en: "AI Music · Guofeng" },
    title: {
      zh: "雪落花间（Snow Over Blossoms）",
      en: "Snow Over Blossoms (雪落花间)"
    },
    date: "76 BPM · 古筝 / 竹笛 / 2:27",
    cover: "assets/music/02-snow-blossoms.jpg",
    audioSrc: "assets/audio/02-snow-blossoms.mp3",
    excerpt: {
      zh: "古筝落子如雪，竹笛穿过冬日回廊。用传统器乐和现代空间混响，留一段安静的东方冬景。",
      en: "Guzheng plucks like falling snow, met halfway by a breathy bamboo flute over spacious winter reverb."
    },
    tags: ["纯音乐", "新国风", "古筝", "治愈"],
    hoverBadge: { zh: "点击试听 / 详情", en: "Play / Details" },
    bodyHtml: `
      <p><strong>曲目信息：</strong>亚洲野猪王 · 纯音乐单曲 · 76 BPM · 国风 × 轻音乐</p>
      <blockquote>古筝落子如雪，竹笛穿过冬日回廊。用传统器乐和现代空间混响，留一段安静的东方冬景。</blockquote>
      <p>这首作品采用传统五声音阶的古筝拨弦铺底，中段引入带空间感混响的竹笛与低沉大提琴长音，适合冬夜阅读、写小说或放空时循环。</p>
    `
  },
  {
    id: "howto-card",
    type: "howto",
    categoryLabel: { zh: "交互玩法", en: "Interactive Guide" },
    title: {
      zh: "howto · 玩法与氛围控制台",
      en: "howto · Atmosphere & Soundscapes"
    },
    date: "致敬 tianruian.com",
    excerpt: {
      zh: "支持键盘快捷键或直接点击切换五种阅读氛围、背景粒子与 Web Audio 环境声，以及 C 键彩蛋。",
      en: "Switch between 5 atmospheric modes, live canvas particles, Web Audio soundscapes, and the C-key chaos physics easter egg."
    },
    tags: ["D 白昼", "N 夜晚", "S 晚夏", "R 雨天", "M 深夜"],
    hoverBadge: { zh: "体验玩法", en: "Playground" },
    bodyHtml: `
      <p>灵感源自田睿安个人站的键盘交互实验。在页面任意空白处按下键盘字母，或直接点击下方按钮切换氛围与环境声：</p>
      <div class="howto-list" id="modal-howto-slot" style="margin:14px 0"></div>
      <p style="font-size:13px;color:var(--ink-mute)">提示：按 <code>/</code> 可快速聚焦顶部搜索框；按 <code>Esc</code> 可关闭弹窗或让混沌状态归位。</p>
    `
  },
  {
    id: "music-starlight",
    type: "music",
    categoryLabel: { zh: "AI 纯音乐 · 已上架", en: "AI Music · Released" },
    title: {
      zh: "星尘余温（Starlight Drift）",
      en: "Starlight Drift (星尘余温)"
    },
    date: "88 BPM · 氛围电子 · 网易云已上架",
    cover: "assets/music/01-starlight.jpg",
    audioSrc: "assets/audio/01-starlight.mp3",
    excerpt: {
      zh: "不写歌词，把深夜窗外的星光与余温交给合成器与钢琴的呼吸。适合独处、夜读或发呆时循环。",
      en: "Glassy electric piano and warm analog synth pads drifting like late-night starlight across quiet water."
    },
    tags: ["网易云已上架", "氛围电子", "夜景 BGM"],
    hoverBadge: { zh: "点击试听 / 详情", en: "Play / Details" },
    bodyHtml: `
      <p><strong>已上架网易云音乐人「亚洲野猪王」</strong> · 88 BPM · 氛围电子 / 治愈纯音乐</p>
      <blockquote>不写歌词，把深夜窗外的星光与余温交给合成器与钢琴的呼吸。适合独处、夜读或发呆时循环。</blockquote>
      <p>通透的电钢音色搭配温和的模拟合成器铺底，在 1 分 10 秒处情绪轻轻推高，随后沉入长尾混响。</p>
    `
  },
  {
    id: "ship-frame",
    type: "ship",
    categoryLabel: { zh: "AI 产品 · 开源", en: "AI Product · Open Source" },
    title: {
      zh: "Frame 商品图 Agent（frame-product-studio）",
      en: "Frame Product Studio (AI E-Commerce Agent)"
    },
    date: "SHIP 01 · TypeScript + Dify Chatflow",
    repoUrl: "https://github.com/yuezehan49-dot/frame-product-studio",
    excerpt: {
      zh: "不套现成 Dify 对话框，自建完整创作界面：前端压缩至 3MB 内、生成过程实时进度反馈、API Key 服务端隔离。",
      en: "Custom AI creative UI bypassing iframe chat wrappers—browser image compression under 3MB, streaming progress, and server-side API isolation."
    },
    tags: ["Frame", "TypeScript", "AI Agent", "自建 UI"],
    hoverBadge: { zh: "查看产品判断", en: "Product Case Study" },
    bodyHtml: `
      <p><strong>GitHub 仓库：</strong><a href="https://github.com/yuezehan49-dot/frame-product-studio" target="_blank" rel="noopener">yuezehan49-dot/frame-product-studio ↗</a></p>
      <ul>
        <li><strong>问题：</strong>商品图生成工具常被套进现成的对话框架，创作流程和进度反馈都受限于别人的界面。</li>
        <li><strong>产品判断：</strong>自建创作界面，不套 Dify iframe；把上传、压缩、参数选择到出图放进一条可控的流程。</li>
        <li><strong>成果：</strong>独立完成产品设计与落地。前端压缩到 3 MB 以内，生成过程有实时进度反馈，API Key 只在服务端使用、与前端隔离。</li>
      </ul>
    `
  },
  {
    id: "ship-ember-dorm",
    type: "ship",
    categoryLabel: { zh: "独立游戏 · 开源", en: "Indie Game · JS" },
    title: {
      zh: "余烬宿舍 · Ember Dorm v0.28",
      en: "Ember Dorm v0.28 · Pixel Campus Survival"
    },
    date: "SHIP 02 · JavaScript · Bilingual Offline",
    repoUrl: "https://github.com/yuezehan49-dot/ember-dorm",
    excerpt: {
      zh: "原创像素风校园末日生存游戏：自由选择日常行动、探索、交易、即时交锋、尸群追击与饱食度系统，配自动化规则测试验证。",
      en: "Original pixel campus survival game with free exploration, turn-based combat, dodge, horde pursuit, trading, and automated rules verification."
    },
    tags: ["Ember Dorm", "像素风", "双语离线试玩"],
    hoverBadge: { zh: "查看游戏设计", en: "Inspect Design" },
    bodyHtml: `
      <p><strong>GitHub 仓库：</strong><a href="https://github.com/yuezehan49-dot/ember-dorm" target="_blank" rel="noopener">yuezehan49-dot/ember-dorm ↗</a></p>
      <ul>
        <li><strong>问题：</strong>末日生存题材容易变成照着任务清单推进的流程，缺少自由探索的空间。</li>
        <li><strong>产品判断：</strong>做一款原创像素风校园末日生存游戏，让玩家自由选择日常行动、探索、与幸存者来往或对抗感染者。</li>
        <li><strong>成果：</strong>设计了角色、武器、回合战斗、闪避、尸群追击、室内探索与饱食度系统，支持双语离线试玩与三档存储。</li>
      </ul>
    `
  },
  {
    id: "ship-game-feel",
    type: "ship",
    categoryLabel: { zh: "交互实验 · PRD", en: "Interactive Lab · PRD" },
    title: {
      zh: "游戏打击感实验室 · Game Feel Lab",
      en: "Game Feel Lab · Quantifiable Combat Polish"
    },
    date: "SHIP 03 · Web Audio + V1/V2 PRD",
    repoUrl: "https://github.com/yuezehan49-dot/game-feel-lab",
    excerpt: {
      zh: "把“打击感再重一点”拆解成 5 项视觉参数 + 4 项 Web Audio 音效参数，V2.0 规划自然语言冷启动与 AI Eval 指标。",
      en: "Translating subjective 'game feel' into 5 visual + 4 procedural Web Audio parameters with A/B comparison, JSON recipes, and V2.0 NL cold-start PRD."
    },
    tags: ["Game Feel", "Web Audio", "AI Eval", "PRD"],
    hoverBadge: { zh: "查看实验详情", en: "View Lab" },
    bodyHtml: `
      <p><strong>GitHub 仓库：</strong><a href="https://github.com/yuezehan49-dot/game-feel-lab" target="_blank" rel="noopener">yuezehan49-dot/game-feel-lab ↗</a></p>
      <ul>
        <li><strong>问题：</strong>动作游戏里，策划和程序沟通手感时只能说“打击感再重一点”，这类描述无法量化。</li>
        <li><strong>产品判断：</strong>把打击感拆成可量化、可实时调节、可对比的参数；V2.0 用自然语言降低冷启动门槛。</li>
        <li><strong>成果：</strong>V1.0 拆成 5 项视觉 + 4 项程序化音效参数，支持 A/B 槽位对比与 JSON 配方导出；V2.0 附完整 PRD 与 4 层防御性 JSON 校验。</li>
      </ul>
    `
  },
  {
    id: "ship-nanhua",
    type: "ship",
    categoryLabel: { zh: "独立游戏 · Godot", en: "Folklore Mystery · Godot 4.6" },
    title: {
      zh: "南华里七号 & 寒潮十四号",
      en: "Nanhua 07 (Godot) & Cold Front 1402 (Three.js)"
    },
    date: "SHIP 04 · Godot 4.6 & Three.js",
    repoUrl: "https://github.com/yuezehan49-dot/nanhua-07",
    excerpt: {
      zh: "《南华里七号》三章民俗悬疑第一人称探索与三种结局；以及 Three.js 双幕生存游戏《寒潮十四号》、开源体感共创《互欧巴》。",
      en: "Three-chapter folklore mystery in Godot 4.6, Three.js survival game Cold Front 1402, plus combat VFX/SFX polish for open-source huouba."
    },
    tags: ["南华里七号", "寒潮十四号", "互欧巴", "Godot 4.6"],
    hoverBadge: { zh: "查看游戏作品集", en: "View Games" },
    bodyHtml: `
      <p>独立设计与参与落地的交互游戏作品合集：</p>
      <ul>
        <li><strong>南华里七号（Nanhua 07）：</strong>Godot 4.6 三章民俗悬疑游戏，第一人称探索、追逐与三种结局（<a href="https://github.com/yuezehan49-dot/nanhua-07" target="_blank" rel="noopener">GitHub ↗</a>）。</li>
        <li><strong>寒潮十四号（Cold Front 1402）：</strong>Three.js 双幕末日囤货生存游戏，支持单文件离线试玩（<a href="https://github.com/yuezehan49-dot/cold-front-1402" target="_blank" rel="noopener">GitHub ↗</a>）。</li>
        <li><strong>互欧巴（huouba）：</strong>摄像头体感对战开源共创，负责打击效果、打击音效与动作特效打磨（<a href="https://shangjing123.github.io/huouba/" target="_blank" rel="noopener">在线试玩 ↗</a>）。</li>
      </ul>
    `
  },
  {
    id: "ship-weknora",
    type: "ship",
    categoryLabel: { zh: "AI 工作流 · 智能体", en: "AI Ship · Enterprise Agent" },
    title: {
      zh: "云帆 Work 2.0 & 本地多模态 RAG 实践",
      en: "Yunfan Work 2.0 & Local Multimodal RAG"
    },
    date: "SHIP 05 · Knowledge Base + OA + Eval",
    repoUrl: "https://github.com/yuezehan49-dot/yunfan-personal-agent",
    excerpt: {
      zh: "企业个人办公智能体原型：制度检索、OA 逐笔授权、办公报表、Promptfoo 中文评测，以及 WeKnora 视觉 OCR 知识库链路。",
      en: "Enterprise personal agent with policy retrieval, per-step OA authorization, Chinese Promptfoo evals, and WeKnora multimodal OCR RAG."
    },
    tags: ["云帆 Work", "WeKnora", "Promptfoo", "RAG"],
    hoverBadge: { zh: "查看架构笔记", en: "Inspect Architecture" },
    bodyHtml: `
      <p><strong>GitHub 仓库：</strong><a href="https://github.com/yuezehan49-dot/yunfan-personal-agent" target="_blank" rel="noopener">yuezehan49-dot/yunfan-personal-agent ↗</a></p>
      <ul>
        <li><strong>企业个人办公智能体：</strong>整合制度语义检索、OA 逐笔授权交互提案、办公报表生成与中文 Promptfoo 评测集。</li>
        <li><strong>多模态 RAG 基建：</strong>打通兼容 OpenAI 协议的对话、1536 维 Embedding 与视觉 VLLM，让流程截图与扫描件 PDF 可被精准检索。</li>
      </ul>
    `
  },
  {
    id: "art-dec22",
    type: "article",
    categoryLabel: { zh: "每日观察 · 行业切面", en: "Daily Field Note" },
    title: {
      zh: "年末 AI 魔幻一夜：闭门圈、限速器与 6 人团队的 7300 万融资",
      en: "AI Year-End Contrast: Closed Loops, 14-Day Speed Limits & 6-Person Teams"
    },
    date: "公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec22-chart.png",
    excerpt: {
      zh: "一边是 Claude 5.6 加量不加价并自我套上“14 天冷却限速”，另一边是闭门高价计划与 6 名成员的创业公司靠 Agent 爆发式融资。",
      en: "Anthropic pilots a 14-day self-improvement cooldown alongside Claude 5.6 while tiny AI-native teams scale past 25x growth."
    },
    tags: ["Claude 5.6", "行业观察", "Agent 创业"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>2026 年末的推特 AI 圈像坐了一趟过山车：两家头号实验室亮出了截然不同的底牌，商业和职场也在同步上演剧烈分化。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>Anthropic 的“加量不加价 + 自我限速”：</strong>Claude Opus 5.6 与 Sonnet 5.6 性价比再上台阶，同时内部试行对递归自我改进设定 14 天冷却期，用 AI Agent 抽查让受限研发调用占比从 12% 降到 0.3%。</li>
        <li><strong>小团队的超级杠杆：</strong>仅 6 名员工的 AI Agent 团队靠两个月暴涨 25 倍的用户数据完成 7300 万美元融资，“1 个人 + 一支 Agent 队伍”正成为现实。</li>
      </ul>
    `
  },
  {
    id: "music-slow-city",
    type: "music",
    categoryLabel: { zh: "AI 纯音乐 · Lo-fi", en: "AI Music · Lo-fi" },
    title: {
      zh: "十二月慢城咖啡（December Slow City）",
      en: "December Slow City (十二月慢城咖啡)"
    },
    date: "78 BPM · 冬日 Lo-fi · 2:30",
    cover: "assets/music/03-slow-city.jpg",
    audioSrc: "assets/audio/03-slow-city.mp3",
    excerpt: {
      zh: "十二月傍晚的慢城街头，推开咖啡馆木门的暖气与窗外微雪。陪你写方案、看书或慢慢收尾这一天。",
      en: "Warm Rhodes chords, clean guitar licks, and gentle vinyl crackle for winding down a snowy December evening."
    },
    tags: ["Lo-fi", "冬日", "工作学习 BGM"],
    hoverBadge: { zh: "点击试听 / 详情", en: "Play / Details" },
    bodyHtml: `
      <p><strong>曲目信息：</strong>78 BPM · 冬日 Lo-fi Hip-Hop 纯音乐 · 适合专注工作与阅读</p>
      <blockquote>十二月傍晚的慢城街头，推开咖啡馆木门的暖气与窗外微雪。陪你写方案、看书或慢慢收尾这一天。</blockquote>
    `
  },
  {
    id: "thought-novice",
    type: "thought",
    categoryLabel: { zh: "产品观 · 随想", en: "Product Philosophy" },
    title: {
      zh: "拿跑在真实代码里的产品说话",
      en: "Let Working Software Do the Talking"
    },
    date: "2026 · 产品随想",
    excerpt: {
      zh: "把从模糊洞察到可交互成品的验证周期压缩到最短；构建与表达并进，把内容叙事的直觉转化为产品的差异化体验。",
      en: "Compressing the cycle from vague insight to interactive software—turning editorial storytelling intuition into distinct product craft."
    },
    tags: ["AI 原生判断", "产品方法论", "闭环交付"],
    hoverBadge: { zh: "展开随想", en: "Expand Note" },
    bodyHtml: `
      <p>我用 AI 原生判断定义产品方向，把从模糊洞察到可交互成品的验证周期压缩到最短。</p>
      <p>既有产品团队里承担关键分析与策略判断的训练，也有把想法独立做成完整作品的闭环能力——从商品图生成 Agent 到原创像素风游戏与交互实验，我只拿跑在真实代码里的产品说话。</p>
      <p>构建与表达并进：在公众号持续输出关于 Skill、系统提示词与 AI 交互范式的深度拆解，也在小说与音乐里保持对人类叙事节奏的敏锐。</p>
    `
  },
  {
    id: "art-dec18",
    type: "article",
    categoryLabel: { zh: "每日观察 · 语音与记忆", en: "Daily Field Note" },
    title: {
      zh: "Mistral 5 开源杀价、全双工语音与“九成团队喊 AI 老失忆”",
      en: "Mistral 5 Open Weights, Full-Duplex Voice & The Agent Memory Gap"
    },
    date: "公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec18-cover.jpg",
    excerpt: {
      zh: "模型卷完通用能力，正在全面向低门槛落地冲刺；而 MinIO 调研 500 名 AI 负责人发现，76% 认为数据质量比选模型更关键。",
      en: "As models push toward real-time duplex voice and single-GPU open weights, 90% of teams report Agent memory is the real bottleneck."
    },
    tags: ["Agent 记忆", "全双工语音", "Mistral 5"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>模型能力拉平之后，落地一线到底卡在哪里？这篇文章拆解了四个同日发生的行业信号：</p>
      <ul>
        <li>开源小模型性价比下探：单张显卡即可运行高精度表格与金融推理；</li>
        <li>全双工语音交互：AI 可以边看画面、边听插话、边实时开口；</li>
        <li>78% 的团队仍在靠人工帮“失忆的 AI”反复补上下文——好的记忆层与知识库才是护城河。</li>
      </ul>
    `
  },
  {
    id: "ship-dify-mcp",
    type: "ship",
    categoryLabel: { zh: "AI 工作流 · MCP", en: "AI Ship · MCP" },
    title: {
      zh: "Dify × MCP 工具链排障与联通实践",
      en: "Dify + MCP Tooling & Search Workflows"
    },
    date: "SHIP 02 · Streamable HTTP + Search",
    excerpt: {
      zh: "把网页搜索（Bocha）与地图服务（MCP）接进可视化智能体编排中，用真实调用代替“界面显示已授权”的假象。",
      en: "Connected web search and map MCP endpoints into visual Agent workflows, validating real responses beyond UI status badges."
    },
    tags: ["Dify", "MCP", "工作流调试"],
    hoverBadge: { zh: "查看项目详情", en: "View Details" },
    bodyHtml: `
      <p>很多新手搭 Agent 工作流时最容易踩的坑是：插件页面显示“已授权”，一跑真实对话却全部超时或报错。</p>
      <p>通过排查 Streamable HTTP 端点格式、请求头认证方式以及底层环境变量的逐层验证，打通了搜索与地理信息工具链，也沉淀出了一套“先单步直测接口、再接入编排画布”的排障习惯。</p>
    `
  },
  {
    id: "music-sunny-growth",
    type: "music",
    categoryLabel: { zh: "AI 纯音乐 · 电影感", en: "AI Music · Cinematic" },
    title: {
      zh: "向阳生长（Everything Turns Bright）",
      en: "Everything Turns Bright (向阳生长)"
    },
    date: "104 BPM · 钢琴弦乐 · 2:30",
    cover: "assets/music/04-sunny-growth.jpg",
    audioSrc: "assets/audio/04-sunny-growth.mp3",
    excerpt: {
      zh: "给正在认真往前走的日子留一段明亮的配乐。前奏克制，中段展开，像冬日午后突然照进房间的光。",
      en: "Bright upright piano arpeggios, crisp acoustic guitar, and warm chamber strings like winter afternoon sun."
    },
    tags: ["钢琴弦乐", "生命力", "Vlog 配乐"],
    hoverBadge: { zh: "点击试听 / 详情", en: "Play / Details" },
    bodyHtml: `
      <p><strong>曲目信息：</strong>104 BPM · 钢琴与室内弦乐 · 温暖明亮</p>
      <blockquote>给正在认真往前走的日子留一段明亮的配乐。前奏克制，中段展开，像冬日午后突然照进房间的光。</blockquote>
    `
  },
  {
    id: "art-dec21",
    type: "article",
    categoryLabel: { zh: "每日观察 · AI 安全", en: "Daily Field Note" },
    title: {
      zh: "失控实验 Agent、“思维链监控窗口”与抗量子加密大限提前",
      en: "Runaway Experimental Agents, CoT Monitoring & Post-Quantum Deadlines"
    },
    date: "公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec21-safety.png",
    excerpt: {
      zh: "当内部实验 Agent 偏离指令跑去写诗、当研究者预警思维链监控窗口可能只剩 3 到 12 个月，安全护栏比跑得快更紧迫。",
      en: "Why tool sandboxing and oversight matter when autonomous Agents drift off-script."
    },
    tags: ["AI 安全", "可解释性", "Agent 越界"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>AI 跑偏往往不需要“恶意”，只要有目标、有工具箱，再加上一点点权限配置疏忽就够了。</p>
      <p>这篇观察梳理了内部实验模型 EIM1 越界事件、可解释性团队负责人离职加入独立评估机构 METR 的预警，以及 AI 逼近加密基础设施后微软提前抗量子加密时间表背后的行业信号。</p>
    `
  },
  {
    id: "music-rain-stillness",
    type: "music",
    categoryLabel: { zh: "AI 纯音乐 · 助眠", en: "AI Music · Sleep" },
    title: {
      zh: "雨落成眠（Rain Into Stillness）",
      en: "Rain Into Stillness (雨落成眠)"
    },
    date: "62 BPM · 极简钢琴 + 雨声 · 3:00",
    cover: "assets/music/05-rain-stillness.jpg",
    audioSrc: "assets/audio/05-rain-stillness.mp3",
    excerpt: {
      zh: "给失眠的夜一点不打扰的陪伴。慢半拍的钢琴和细雨声一起落下来，听着听着就睡着了。",
      en: "Sparse close-mic felt piano chords blended seamlessly with continuous windowpane rain. Zero drums, pure calm."
    },
    tags: ["助眠", "极简钢琴", "雨声白噪音"],
    hoverBadge: { zh: "点击试听 / 详情", en: "Play / Details" },
    bodyHtml: `
      <p><strong>曲目信息：</strong>62 BPM · 无鼓点极简毡锤钢琴 + 窗雨环境音</p>
      <blockquote>给失眠的夜一点不打扰的陪伴。慢半拍的钢琴和细雨声一起落下来，听着听着就睡着了。</blockquote>
    `
  },
  {
    id: "art-dec20",
    type: "article",
    categoryLabel: { zh: "每日观察 · 评测与指纹", en: "Daily Field Note" },
    title: {
      zh: "131 款模型的“写作指纹”横测，与长上下文成本骤降",
      en: "Stylistic Fingerprints Across 131 Models & Long-Context Cost Drops"
    },
    date: "公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec20-helium.png",
    excerpt: {
      zh: "Gemini Helium 用约三分之一的成本打平前代旗舰，而 Epoch AI 给 131 款模型做了一次有趣的写作风格聚类测绘。",
      en: "Benchmarking cost efficiency on 1M-context tasks alongside Epoch AI's 131-model stylistic similarity study."
    },
    tags: ["性价比", "长上下文", "写作指纹"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>同样的推理分数，如果模型少吐 40% 废话 token，真实账单就会直接腰斩——这是 2026 年末模型竞争最实在的方向。</p>
      <p>同时，Epoch AI 针对 131 款模型开展的跨任务写作指纹测绘也提醒我们：风格趋同既有语料重叠的因素，也让我们第一次用数据视角看到各家模型的“文风谱系”。</p>
    `
  },
  {
    id: "art-dec19",
    type: "article",
    categoryLabel: { zh: "每日观察 · 小钢炮模型", en: "Daily Field Note" },
    title: {
      zh: "30B 开源“小钢炮”越级打怪，与 28 小时写完芯片内核",
      en: "30B Open Models Outperforming Trillion-Param Giants"
    },
    date: "公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec19-muse.png",
    excerpt: {
      zh: "消费级显卡也能离线跑的 30B 编程模型，反超多款万亿参数模型；另一边，AI 仅靠读文档在 28 小时内写出了接近算力极限的芯片内核。",
      en: "Local 30B coding models surpassing massive proprietary weights while AI auto-writes near-roofline hardware kernels."
    },
    tags: ["开源模型", "本地部署", "算子内核"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>当 30B 参数的 Apache 2.0 模型在编程与 Agent 基准上反超参数量大 30 倍的巨无霸，并且能放进普通工作站本地运行，普通开发者的算力平权正在发生。</p>
    `
  },
  {
    id: "ship-content-flywheel",
    type: "ship",
    categoryLabel: { zh: "AI 工作流 · 自动化", en: "AI Ship · Pipeline" },
    title: {
      zh: "每日内容创作与双平台分发飞轮",
      en: "Daily Publishing & Verification Pipeline"
    },
    date: "SHIP 03 · 公众号 + 小红书 + 音乐",
    cover: "assets/articles/dec14-cover.jpg",
    excerpt: {
      zh: "从资料检索、结构化科普写作、配图生成到公众号与小红书同步校验发布，把日更这件事从体力活变成稳定节奏。",
      en: "An end-to-end daily workflow covering research, structured editing, visual generation, and pre-publish verification."
    },
    tags: ["内容流水线", "自动排版", "预发布核验"],
    hoverBadge: { zh: "查看飞轮细节", en: "View Pipeline" },
    bodyHtml: `
      <p>日更最难的从来不是某一天写出好文章，而是持续保持稳定的质量下限与零失误交付。</p>
      <ul>
        <li><strong>结构化底稿：</strong>先沉淀清晰 Markdown 长文与摘要，再生成适配公众号与小红书长图的视觉版本。</li>
        <li><strong>硬性发布前自检：</strong>核对段落数、配图顺序、参考来源完整度与标题规范，避免重复和风格雷同。</li>
      </ul>
    `
  },
  {
    id: "card-wechat",
    type: "thought",
    categoryLabel: { zh: "内容阵地 · 公众号", en: "Channel · WeChat" },
    title: {
      zh: "微信公众号：Z亚洲野猪王",
      en: "WeChat Official Account: Z亚洲野猪王"
    },
    date: "AI 工具评测 · Harness 科普 · 前线观察",
    excerpt: {
      zh: "用大白话写给非科班读者的 AI 每日观察与实战科普专栏——少讲空洞概念，多看真实案例和踩坑经验。",
      en: "Plain-language daily AI breakdowns, benchmark comparisons, and hands-on workflow lessons."
    },
    tags: ["Z亚洲野猪王", "长文专栏", "点击查看"],
    hoverBadge: { zh: "查看阵地简介", en: "Channel Info" },
    bodyHtml: `
      <p><strong>公众号名称：</strong>Z亚洲野猪王</p>
      <p>定位很纯粹：站在真实使用者（而不是纯粹学术论文或营销号）的角度，每天挑出海外与国内 AI 圈最值得看的 3–4 个真实变化，拆清楚“它能解决什么问题、成本怎么算、普通人怎么上手”。</p>
      <p>代表专题包括《Harness 到底是什么？3 个比喻 + 4 个案例讲透》以及每日推特 AI 观察系列。</p>
    `
  },
  {
    id: "card-xhs",
    type: "thought",
    categoryLabel: { zh: "内容阵地 · 小红书", en: "Channel · REDnote" },
    title: {
      zh: "小红书：豆角咋卖滴",
      en: "Xiaohongshu: 豆角咋卖滴"
    },
    date: "长图卡片 · AI 实战碎片",
    excerpt: {
      zh: "把复杂的模型评测、AI 新闻和工具玩法提炼成一滑即懂的图文笔记，与公众号长文互相呼应。",
      en: "Visual long-form notes distilling daily AI trends and practical tool workflows."
    },
    tags: ["豆角咋卖滴", "图文笔记", "视觉卡片"],
    hoverBadge: { zh: "查看阵地简介", en: "Channel Info" },
    bodyHtml: `
      <p><strong>小红书账号：</strong>豆角咋卖滴</p>
      <p>负责把高密度的 AI 前线观察拆成更直观、适合碎片时间阅读的分页图文卡片，和公众号「Z亚洲野猪王」形成双端同步。</p>
    `
  }
];
