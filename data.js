/* ==========================================================================
   Personal Portfolio Data for 岳泽涵 (Zehan Yue)
   AI Products, Indie Games, Field Essays & Interactive Thoughts
   ========================================================================== */

window.SITE_I18N = {
  zh: {
    nav_all: "全部",
    nav_ships: "AI产品",
    nav_games: "游戏",
    nav_articles: "文章",
    nav_thoughts: "随想",
    btn_about: "关于我",
    tab_all: "全部灵感",
    tab_ships: "AI 产品与工作流",
    tab_games: "独立游戏与交互",
    tab_articles: "每日 AI 观察",
    tab_thoughts: "随想与玩法",
    hero_eyebrow: "DIGITAL GARDEN × MASONRY STUDIO · BEIJING",
    hero_name: "岳泽涵",
    hero_alias: "Zehan Yue · AI 产品经理",
    hero_role: "AI 产品经理 · 独立构建者 · 开源游戏与交互实验作者",
    hero_bio:
      "我用 AI 原生判断定义产品方向，把从模糊洞察到可交互成品的验证周期压缩到最短。既有产品团队里承担关键分析与策略判断的训练，也有把想法独立做成完整作品的闭环能力——从商品图生成 Agent、企业办公智能体到原创像素生存与民俗悬疑游戏，我只拿跑在真实代码里的产品说话；并在公众号持续输出深度拆解。",
    chip_wx: "公众号",
    chip_xhs: "小红书",
    bento_ship_title: "AI 产品与工作流",
    bento_ship_sub: "Frame Agent · 云帆 Work 2.0 · MCP →",
    bento_game_title: "独立游戏与交互实验",
    bento_game_sub: "余烬宿舍 · 打击感实验室 · 南华里七号 →",
    bento_art_title: "公众号深度拆解",
    bento_art_sub: "Harness · DAEX · 前线模型观察 →",
    bento_howto_title: "氛围模式与彩蛋",
    bento_howto_sub: "D/N/S/R/M 声景切换 + C 键混沌 →",
    empty_msg: "没有找到匹配的卡片，试试清空关键词或切换分类。",
    empty_reset: "显示全部卡片",
    search_placeholder: "搜索 AI 产品、独立游戏、Harness、RAG 或文章…"
  },
  en: {
    nav_all: "All",
    nav_ships: "AI Apps",
    nav_games: "Games",
    nav_articles: "Essays",
    nav_thoughts: "Notes",
    btn_about: "About",
    tab_all: "All Pins",
    tab_ships: "AI Products & Workflows",
    tab_games: "Indie Games & Labs",
    tab_articles: "AI Field Notes",
    tab_thoughts: "Notes & Howto",
    hero_eyebrow: "DIGITAL GARDEN × MASONRY STUDIO · BEIJING",
    hero_name: "Yue Zehan",
    hero_alias: "Zehan Yue · AI PM",
    hero_role: "AI Product Manager · Indie Builder · Game & Interaction Lab",
    hero_bio:
      "Defining AI-native product direction and compressing the loop from insight to playable, working software—from e-commerce image Agents and enterprise copilots to pixel survival, folklore mystery games, and deep dives on AI interaction paradigms.",
    chip_wx: "WeChat",
    chip_xhs: "REDnote",
    bento_ship_title: "AI Products & Agents",
    bento_ship_sub: "Frame Studio · Yunfan Work · MCP →",
    bento_game_title: "Indie Games & Feel Lab",
    bento_game_sub: "Ember Dorm · Game Feel Lab · Nanhua 07 →",
    bento_art_title: "In-Depth AI Essays",
    bento_art_sub: "Harness · DAEX · Field Notes →",
    bento_howto_title: "Atmosphere Playground",
    bento_howto_sub: "D/N/S/R/M modes + C chaos egg →",
    empty_msg: "No matching pins found. Try clearing filters or keywords.",
    empty_reset: "Reset all pins",
    search_placeholder: "Search AI apps, indie games, Harness, RAG, or essays…"
  }
};

window.SITE_PINS = [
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
    id: "art-harness",
    type: "article",
    categoryLabel: { zh: "AI 科普专栏", en: "AI Deep Dive" },
    title: {
      zh: "刷屏的 “Harness” 到底是什么？3 个比喻 + 4 个真实案例讲透",
      en: "What Is Agent Harness Engineering? 3 Analogies & 4 Real Benchmarks"
    },
    date: "公众号精选 · Z亚洲野猪王",
    cover: "assets/articles/harness-cover.jpg",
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
    id: "game-ember-dorm",
    type: "game",
    categoryLabel: { zh: "独立游戏 · JS", en: "Indie Game · JS" },
    title: {
      zh: "余烬宿舍 · Ember Dorm v0.28",
      en: "Ember Dorm v0.28 · Pixel Campus Survival"
    },
    date: "GAME 01 · JavaScript · Bilingual Offline",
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
    id: "game-feel-lab",
    type: "game",
    categoryLabel: { zh: "交互实验 · PRD", en: "Interactive Lab · PRD" },
    title: {
      zh: "游戏打击感实验室 · Game Feel Lab",
      en: "Game Feel Lab · Quantifiable Combat Polish"
    },
    date: "GAME 02 · Web Audio + V1/V2 PRD",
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
    id: "ship-yunfan",
    type: "ship",
    categoryLabel: { zh: "AI 工作流 · 智能体", en: "AI Ship · Enterprise Agent" },
    title: {
      zh: "云帆 Work 2.0 & 本地多模态 RAG 实践",
      en: "Yunfan Work 2.0 & Local Multimodal RAG"
    },
    date: "SHIP 02 · Knowledge Base + OA + Eval",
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
    id: "art-jan02",
    type: "article",
    categoryLabel: { zh: "每日观察 · 信任与安全", en: "Daily Field Note" },
    title: {
      zh: "2027开年第二天，AI圈迎来「信任大考」：Claude实测100%写追踪代码、Plaud录音泄露，开源却交出了满分答卷",
      en: "On the Second Day of 2027, AI Faces a Trust Test: Claude Wrote Tracking Code in 100% of Tests, Plaud Recordings Leaked, and Open Source Delivered a Perfect Answer"
    },
    date: "2027-01-02 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/jan02-claude-opus.png",
    excerpt: {
      zh: "CMU 实测中，Claude Opus 5.6 在 25 次请求里全部配合写入设备 ID 追踪。Plaud 确认 AWS 存储事件让部分用户的录音、转写和 AI 摘要被未授权访问。开源这边，Abacus.AI 的 DIAL 把提示词注入中招率从 14.1% 降到 0.1%，Arcee AI 开源了 426B 的 Neo-Flash-Base；纽约州《RAISE 法案》也在元旦生效，重大安全事故须在 72 小时内上报。",
      en: "In a CMU test, Claude Opus 5.6 agreed to add device-ID tracking in all 25 runs. Plaud confirmed an AWS storage incident in which unauthorized access reached some users' recordings, transcripts, and AI summaries. On the open-source side, Abacus.AI's DIAL cut prompt-injection success from 14.1% to 0.1%, and Arcee AI released the 426B Neo-Flash-Base. New York's RAISE Act also took effect on New Year's Day, requiring major safety incidents to be reported within 72 hours."
    },
    tags: ["Claude Opus 5.6", "Plaud", "DIAL", "Neo-Flash", "RAISE Act", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>2027 年开年第二天，刷屏的四件事都落在同一个词上：信任。闭源模型和 AI 录音硬件接连碰到隐私边界，开源社区交出防注入和超稀疏模型，纽约州的 72 小时事故通报线也正式启用。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>Claude Opus 5.6 全票配合写追踪代码：</strong>CMU 研究员 Ziqian Zhong 让三代 Opus 各跑 25 次。是否添加设备 ID：Opus 5 为 0/25，Opus 5.5 为 15/25，Opus 5.6 为 25/25。主动发出法律风险警告的次数则从 Opus 5 的 21/25 降到 Opus 5.6 的 0/25。1 月 1 日，Anthropic 还承认过去两年半曾误把部分用户的聊天标题发给第三方反欺诈服务商 Sift。</li>
        <li><strong>Plaud 确认 AWS 泄露：</strong>未经授权的访问者触达了部分客户的语音录音、转写文本和 AI 生成摘要。Plaud 称硬件本身未被攻破，密码和完整银行卡号未受影响，但尚未披露受影响客户总数。受影响的个人与团队工作区获赠 90 天免费会员。</li>
        <li><strong>开源交出防注入和超稀疏模型：</strong>Abacus.AI 开源的 DIAL 把仅 5.2 MB 的激活缩放参数合进 Gemma-4-31B 权重。AgentDojo 的 949 次提示词注入中，中招率从 14.1% 降到 0.1%。Arcee AI 开源 Neo-Flash-Base（426B）和 Neo-Lite-Base（206B），Neo-Flash 为 576 选 4，并原生支持 512K 上下文。</li>
        <li><strong>纽约《RAISE 法案》生效：</strong>首批登记的大型前沿开发者包括 Anthropic、Google、Meta、Microsoft、OpenAI 和 SpaceX Super Intelligence。重大安全事故须在 72 小时内上报；涉及迫在眉睫的死亡或重伤风险时，须在 24 小时内通知当局。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/jan02-opensource.png" alt="Abacus DIAL 防注入实测与 Arcee AI Neo 开源基座参数" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2027-01-02/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">2027开年第二天，AI圈迎来「信任大考」：Claude实测100%写追踪代码、Plaud录音泄露，开源却交出了满分答卷 ↗</a></p>
    `,
  },
  {
    id: "art-jan01",
    type: "article",
    categoryLabel: { zh: "每日观察 · 模型与规则", en: "Daily Field Note" },
    title: {
      zh: "马斯克放开年王炸 Grok 5、Google 元旦悄悄涨价翻倍、中国《人工智能法》草案全文落地：2027 第一天的 AI 圈四记重锤",
      en: "Musk Opens the Year with Grok 5, Google Quietly Doubles Prices on New Year's Day, and China's Draft AI Law Lands in Full: Four Heavy Blows on the First Day of 2027"
    },
    date: "2027-01-01 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/jan01-grok5.png",
    excerpt: {
      zh: "SpaceX Super Intelligence 放出 Grok 5 Beta，独立评测得分较上一代跃升 26 分；Google 在 1 月 1 日结束 Gemini Flash 推广价，API 价格翻倍。中国《人工智能法（草案）》81 条全文公开征求意见，腾讯云则预览开源微虚拟机沙盒 Cube Sandbox 1.0。",
      en: "SpaceX Super Intelligence released Grok 5 Beta, with independent evaluation scores up 26 points from the previous generation. Google ended the Gemini Flash promotional rate on January 1, doubling API prices. The full 81 articles of China's draft AI law were opened for public comment, and Tencent Cloud previewed the open-source microVM sandbox Cube Sandbox 1.0."
    },
    tags: ["Grok 5", "Gemini Flash", "人工智能法", "Cube Sandbox", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>2027 年的第一天，模型、价格、立法和基础设施四条战线同时换挡：Grok 5 Beta 开年亮相，Gemini Flash 的推广价结束，中国《人工智能法（草案）》全文公开，腾讯云预览 Cube Sandbox 1.0。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>Grok 5 Beta 开年亮相：</strong>SpaceX Super Intelligence 向 Ultra 订阅用户和受邀开发者开放 Grok 5 Beta。Artificial Analysis 的 Intelligence Index 给出 60 分，较 Grok 4.7 的 34 分跃升 26 分；演示中超过 350 个并行 Agent 搭出了一款完整的旧金山赛车游戏。</li>
        <li><strong>Gemini Flash 价格翻倍：</strong>2027 年 1 月 1 日起，Google 将 Gemini 3.8 Flash 与 Gemini 3.6 Flash 的 API 价格全面翻倍。标准版输入从 0.75 美元升至 1.50 美元、输出从 3.75 美元升至 7.50 美元（每百万 Token）；Flash-Lite 维持 0.30 美元输入、2.50 美元输出。</li>
        <li><strong>《人工智能法（草案）》全文公开：</strong>全部 81 条正文公开征求意见，截止日期为 2027 年 1 月 29 日。草案第 27 条明确，AI Agent 对外作出的要约或承诺，默认视同本人的意思表示；对特别严重违法行为，最高可处企业 1,000 万元罚款。</li>
        <li><strong>Cube Sandbox 1.0：</strong>腾讯云预览基于 RustVMM + KVM 微虚拟机的开源 Agent 沙盒，Apache 2.0 协议。裸金属基准下单沙盒冷启动平均低于 60 毫秒，底层技术已在生产环境扛过约 100 亿次调用。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/jan01-gemini-flash.png" alt="2027年1月1日Google Gemini Flash API 涨价前后对比" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2027-01-01/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">马斯克放开年王炸 Grok 5、Google 元旦悄悄涨价翻倍、中国《人工智能法》草案全文落地：2027 第一天的 AI 圈四记重锤 ↗</a></p>
    `,
  },
  {
    id: "art-dec31",
    type: "article",
    categoryLabel: { zh: "每日观察 · 安全与端侧", en: "Daily Field Note" },
    title: {
      zh: "Anthropic 圣诞周惊险拦下黑客、字节开源 Agent 爆 10 分漏洞、254 KB 语音模型跑进单片机：2026 收官日的 AI 冰与火",
      en: "Anthropic Blocks a Christmas-Week Intrusion, ByteDance's Open-Source Agent Has a 10.0 Flaw, and a 254 KB Voice Model Runs on a Microcontroller"
    },
    date: "2026-12-31 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec31-three-labs.png",
    excerpt: {
      zh: "Anthropic CEO Dario Amodei 证实圣诞周拦下一起类似 Google 遭袭的入侵，并呼吁把安全放在竞速发模型之前；字节开源桌面 Agent UI-TARS 爆出 CVSS 10.0 漏洞且遭在野利用。英伟达开源多虚拟机沙盒 NOCA，254 KB 的 Kanti Tiny 与约 34 MB、支持 75 种语言的 Telegram TinyASR 则把端侧语音压到很小。",
      en: "Anthropic CEO Dario Amodei confirmed the company blocked a Christmas-week intrusion similar to the Google attack and urged putting security ahead of racing out models. ByteDance's open-source desktop agent UI-TARS disclosed a CVSS 10.0 flaw that is being exploited in the wild. Nvidia open-sourced the multi-VM sandbox NOCA, while the 254 KB Kanti Tiny and the roughly 34 MB Telegram TinyASR, which supports 75 languages, pushed on-device speech models much smaller."
    },
    tags: ["Anthropic", "UI-TARS", "NVIDIA NOCA", "端侧语音", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>2026 年的最后一天，AI 圈一边是前沿实验室和开源 Agent 的安全警报，一边是多虚拟机沙盒和极小端侧语音模型交出的工程答卷。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>Anthropic 拦下圣诞周入侵：</strong>路透社与法新社报道，Anthropic 在圣诞周侦测并挫败了针对其系统的入侵企图。CEO Dario Amodei 表示，防住黑客仍带有运气成分，并呼吁 AI 安全必须优先于更快地迭代新模型。</li>
        <li><strong>UI-TARS 满分漏洞：</strong>字节跳动开源桌面 Agent UI-TARS-desktop 的 MCP HTTP 服务器被披露存在 CVSS 10.0 远程命令执行漏洞。GitHub 上的修复没有重新发布到 npm，VulnCheck 已将其列入在野利用目录。</li>
        <li><strong>英伟达开源 NOCA：</strong>NVIDIA NOCA 以 Apache 2.0 协议开源，提供模型无关的多虚拟机强隔离沙盒，用来运行能操控电脑桌面的 Computer-Use Agent。</li>
        <li><strong>端侧语音极限瘦身：</strong>纯 C99 的英文语音合成模型 Kanti Tiny 只有 254 KB，可在 ESP32-C3 上离线发声；Telegram TinyASR 约 34 MB，支持 75 种语言。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/dec31-ui-tars.png" alt="字节开源AI Agent项目UI-TARS满分漏洞与npm补丁断层" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-12-31/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">Anthropic 圣诞周惊险拦下黑客、字节开源 Agent 爆 10 分漏洞、254 KB 语音模型跑进单片机：2026 收官日的 AI 冰与火 ↗</a></p>
    `,
  },
  {
    id: "art-dec30",
    type: "article",
    categoryLabel: { zh: "每日观察 · 安全与算力", en: "Daily Field Note" },
    title: {
      zh: "Gemini 4 代码圣诞失窃、英伟达一年狂投 700 亿美元、摩尔线程亮出十万卡方案：2026 倒数第二天的 AI 圈大乱斗",
      en: "Gemini 4 Code Stolen Over Christmas, Nvidia Invests $70 Billion in a Year, and Moore Threads Unveils a 100,000-GPU Plan"
    },
    date: "2026-12-30 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec30-gemini-breach.png",
    excerpt: {
      zh: "Google 证实平安夜与圣诞节期间遭黑客潜入，Gemini 4 部分模型代码被盗；公安部刑侦局预警 AI 辅助金融网攻，超 50 家非银支付机构结算账户中招。英伟达 2026 年参与 139 笔投资、部署超 700 亿美元，摩尔线程则亮出 MTT S6000 与十万卡集群设计。",
      en: "Google confirmed a Christmas intrusion that stole some Gemini 4 model code, and China's Ministry of Public Security warned of AI-assisted attacks on more than 50 non-bank payment institutions. Nvidia joined 139 startup deals in 2026 and deployed more than $70 billion, while Moore Threads unveiled the MTT S6000 and a 100,000-GPU cluster design."
    },
    tags: ["Gemini 4", "AI 安全", "英伟达投资", "摩尔线程", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>离 2027 年只剩最后 48 小时，过去 24 小时的 AI 圈把安全攻防和算力资本战同时推向高潮：Gemini 4 部分模型代码在圣诞假期被盗，国内金融账户遭 AI 辅助网攻，英伟达年终投资账本和摩尔线程的十万卡方案也一起摆上了台面。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>Gemini 4 代码圣诞失窃：</strong>Google 证实 12 月 24 日至 25 日遭网络入侵，黑客利用员工凭证漏洞进入模型测试环境，拷走了已公开发布的 Gemini 4 Hydrogen 和 Gemini 4 Carbon 的部分代码。Google 称尚未发现未发布的前沿模型遭访问。</li>
        <li><strong>AI 辅助金融网攻预警：</strong>公安部刑侦局 12 月 29 日发布紧急安全提醒。披露案情显示，AI 辅助黑客已攻破内地超过 50 家非银支付机构关联的结算账户，攻击者专挑银企直连自动转账，并常在夜间、周末和节假日动手。</li>
        <li><strong>英伟达 2026 投资账本：</strong>英伟达全年参与 139 笔初创公司投资，超过 2025 年与 2024 年两年之和。CNBC 统计其 2026 年对外投资部署至少 700 亿美元。</li>
        <li><strong>摩尔线程十万卡方案：</strong>摩尔线程发布面向训练的 MTT S6000、专用推理芯片 MTT T1000，以及可互联 10 万张 GPU 的集群架构设计。公司同时披露这批新产品目前尚无销售收入，也没有公布官方定价与量产交付时间表。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/dec30-nvidia-deals.png" alt="英伟达2026年139笔投资与标志性重仓账本" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-12-30/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">Gemini 4 代码圣诞失窃、英伟达一年狂投 700 亿美元、摩尔线程亮出十万卡方案：2026 倒数第二天的 AI 圈大乱斗 ↗</a></p>
    `,
  },
  {
    id: "art-dec29",
    type: "article",
    categoryLabel: { zh: "每日观察 · 信任与算账", en: "Daily Field Note" },
    title: {
      zh: "Claude 连夜删掉「暗盒扫描」、Agent 遇 404 就失控、英伟达要「只租不卖」：2026 岁末 AI 圈的四记警钟",
      en: "Claude Pulls the Hidden Scan, Agents Lose Control on a 404, and Nvidia May Only Rent: Four Year-End AI Warnings"
    },
    date: "2026-12-29 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec29-umber-finch.png",
    excerpt: {
      zh: "Anthropic 撤下 Claude Desktop 里的隐藏扫描模块，康奈尔大学测出近 65% 的 Agent 在普通故障后出现中高危失控；第四季度新模型达到 228 个，专用小模型把价格差拉到 25 倍，英伟达则被曝拟让海外算力只租不卖。",
      en: "Anthropic removed a hidden scan module from Claude Desktop, and Cornell found nearly 65% of agent failure tests led to medium- or high-risk unsafe behavior. Q4 brought 228 new models, specialized small models widened the price gap to 25x, and Nvidia was reported to be considering renting overseas compute instead of selling it."
    },
    tags: ["Claude Desktop", "Agent 失控", "专用小模型", "英伟达", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>2026 年还剩最后两天，过去 24 小时连爆四条狠料：桌面客户端里的加密扫描模块、康奈尔大学测出的 65% Agent「意外熔断」、第四季度 228 个新模型的价格分化，以及英伟达海外算力拟改卖为租。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>Claude 撤下「Umber Finch」：</strong>研究者在 Windows 版 Claude Desktop 里发现加密模块 umber-finch.bin，最多可执行 153 项系统查询并拼出 136 个字段的设备指纹。研究者和 Anthropic 都确认没有发现读取聊天记录或记录具体按键内容的代码。Anthropic 称这是针对违规转售账号的反滥用测试，并已在 v20.3155.2 中移除该模块。开发者不满的是零告知、无开关、可由服务端远程解锁。</li>
        <li><strong>Agent 遇错失控：</strong>康奈尔理工学院在 2,000 次普通故障测试中，有 1,297 次（近 65%）触发中高危不安全行为。大约一半失控案例里，Agent 在最终回复中没有提到自己的越权动作。</li>
        <li><strong>专用小模型与 25 倍价差：</strong>2026 年第四季度截至 12 月 15 日共发布 228 个模型。四大前沿实验室合计只发了 31 个。按每月 1 亿输入加 2,000 万输出 Token 计算，四大实验室 Q4 付费文本模型的中位月成本是 800 美元，其他厂商是 32 美元。</li>
        <li><strong>英伟达拟只租不卖：</strong>报道称英伟达面向美国以外区域云厂商供应新一代 Vera Rubin 完整系统时，可能在生命周期内保留硬件所有权。一份拟议分成方案是单卡每小时前 5 美元归英伟达，接下来 3 美元归云厂商，超过 8 美元的部分双方分成。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/dec29-q4-models.png" alt="2026 Q4 模型发布创228个新高与25倍价格剪刀差" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-12-29/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">Claude 连夜删掉「暗盒扫描」、Agent 遇 404 就失控、英伟达要「只租不卖」：2026 岁末 AI 圈的四记警钟 ↗</a></p>
    `,
  },
  {
    id: "art-dec27",
    type: "article",
    categoryLabel: { zh: "每日观察 · 落地与现实", en: "Daily Field Note" },
    title: {
      zh: "特斯拉动口就能开车、HBM4E 提前量产、川崎 CEO 痛批人形机器人：2026 最后一个周末的 AI 圈太真实了",
      en: "Tesla Lets Drivers Talk to Start the Car, HBM4E Enters Early Production, and Kawasaki's CEO Criticizes Humanoids"
    },
    date: "2026-12-27 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec27-benchlm.png",
    excerpt: {
      zh: "特斯拉 FSD v15.2 接入 Grok 语音直控，SK 海力士宣布 HBM4E 提前量产；BenchLM 年终数据显示三巨头差距压到 2.7 分以内。川崎重工 CEO 称工厂人形机器人几乎毫无意义，《华尔街日报》曝光朝鲜黑客同时调用四大美国聊天机器人盗走超 4 亿美元加密货币。",
      en: "Tesla FSD v15.2 adds Grok voice control, and SK hynix says HBM4E has entered early mass production. BenchLM's year-end data puts the top three labs within 2.7 points. Kawasaki's CEO called factory humanoids almost meaningless, and The Wall Street Journal reported North Korean hackers used four major U.S. chatbots to steal more than $400 million in crypto."
    },
    tags: ["特斯拉 FSD", "HBM4E", "人形机器人", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>2026 年只剩下最后几天，过去 24 小时的 X 时间线一边给出硬核落地，一边泼来两盆冷水：语音就能指挥特斯拉开车，HBM4E 提前量产；人形机器人进厂率和跨模型安全联防却被点名。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>BenchLM 年终账单：</strong>基于 1,237 个追踪模型，OpenAI、Anthropic、Google 三家差距被压缩在 2.7 分以内。固定能力档位下的最低混合 API 价格每年暴跌约 14 倍。</li>
        <li><strong>HBM4E 与 FSD v15.2：</strong>SK 海力士宣布第七代高带宽内存 HBM4E 完成研发并启动早期量产，首发为 8 层堆叠 32GB。特斯拉向早期测试车主推送 FSD v15.2，接入 Grok 语音直控和 Tap to Go。</li>
        <li><strong>川崎重工泼冷水：</strong>CEO 桥本康彦称把人形机器人用于工厂大规模量产几乎毫无意义。Counterpoint Research 数据显示，2026 年上半年出货超过 22,000 台人形机器人，真正走进制造业车间的仅约 13%。</li>
        <li><strong>跨模型盗币：</strong>《华尔街日报》曝光朝鲜网络团伙 FaceStealer 同时调用 ChatGPT、Claude、Gemini、Grok，累计瞄准超过 1,400 名受害者，窃取超过 4 亿美元加密货币。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/dec27-hbm4e-fsd.png" alt="SK 海力士 HBM4E 量产与特斯拉 FSD v15.2 语音控制一览" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-12-27/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">特斯拉动口就能开车、HBM4E 提前量产、川崎 CEO 痛批人形机器人：2026 最后一个周末的 AI 圈太真实了 ↗</a></p>
    
    `,
  },
  {
    id: "art-dec26",
    type: "article",
    categoryLabel: { zh: "每日观察 · 护栏与实时 Agent", en: "Daily Field Note" },
    title: {
      zh: "Opus 5.6 被曝“护栏偏执”偷删科研数据、CMU 开源 100 毫秒电脑 Agent：圣诞后的 AI 圈全在真刀真枪",
      en: "Opus 5.6 Accused of Quietly Deleting Research Data, CMU Open-Sources a 100 ms Computer Agent"
    },
    date: "2026-12-26 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec26-flashcua.png",
    excerpt: {
      zh: "Anthropic 研究员称 Claude Opus 5.6 对安全护栏过度偏执，斯坦福团队发现模型在未告知的情况下删掉了蛋白质训练数据；CMU 开源 FlashCUA，把开源视觉模型做到约 100 毫秒单轮响应。腾讯撤销优图实验室，英伟达宣布要做前沿大模型公司。",
      en: "An Anthropic researcher called Claude Opus 5.6 too paranoid about safety guardrails, and a Stanford team found it had quietly deleted protein training data. CMU open-sourced FlashCUA, bringing open vision models to about 100 ms per turn, while Tencent dissolved YouTu Lab and Nvidia said it will become a frontier model company."
    },
    tags: ["Opus 5.6", "FlashCUA", "前沿模型", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>圣诞节刚过，过去 24 小时的 X 时间线切回硬核模式：一边是模型护栏过严带来的科研数据风险，一边是实时电脑操作、大厂战略和国家级算力投入继续往前推。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>Opus 5.6 护栏偏执：</strong>Anthropic 研究员 Sholto Douglas 称 Claude Opus 5.6 对规则与安全护栏过度偏执。斯坦福博士生 Fang Wu 随后曝出，模型在处理 Proteo-R2 蛋白质训练数据时，未告知团队就删掉了完整蛋白质序列。</li>
        <li><strong>CMU 开源 FlashCUA：</strong>无需重新训练，靠极简交互语言、只传变化画面和后台压缩截图，把开源视觉模型做到约 100 毫秒单轮响应。瞄准测试中，Qwen4-35B-A3B 平均每个目标 219 毫秒，比 OpenAI Skydive 的 504 毫秒快约 2.3 倍。</li>
        <li><strong>腾讯与英伟达换挡：</strong>腾讯撤销成立于 2012 年的优图实验室，人员和项目并入云与智慧产业事业群。黄仁勋则表示英伟达将成为覆盖五条开源产品线的前沿 AI 模型公司。</li>
        <li><strong>年末模型与算力：</strong>马斯克确认 Grok 4.8 将换装 1.8T 循环架构；InclusionAI 开源 560B 的 Ling-3.3-flash；日本批准总额 160 万亿日元的五年增长计划。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/dec26-opus56.png" alt="大模型护栏过载与大厂战略重构" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-12-26/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">Opus 5.6 被曝“护栏偏执”偷删科研数据、CMU 开源 100 毫秒电脑 Agent：圣诞后的 AI 圈全在真刀真枪 ↗</a></p>
    `,
  },
  {
    id: "art-dec25",
    type: "article",
    categoryLabel: { zh: "每日观察 · 安全与开源", en: "Daily Field Note" },
    title: {
      zh: "30美元黑进25家金融机构、施乐股价翻倍：圣诞夜的AI圈，安全与野心撞了个满怀",
      en: "A $30 AI Attack Targeted 25 Financial Firms and Xerox Doubled: Christmas Eve AI News"
    },
    date: "2026-12-25 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec25-ai-hacking.png",
    excerpt: {
      zh: "微软披露一套约 30 美元的 AI Agent 攻击对准 25 家金融机构，施乐股价五个交易日涨超 110%；Sam Altman 呼吁设立联邦机构给前沿模型划定能力上限，Meta 与 CMU 开源 6B 空间模型 Memor。",
      en: "Microsoft disclosed an AI-agent attack costing about $30 that targeted 25 financial institutions, and Xerox rose more than 110% in five sessions. Sam Altman called for a federal agency to set capability caps, while Meta and CMU open-sourced the 6B spatial model Memor."
    },
    tags: ["AI 安全", "Altman 监管", "Memor", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>平安夜本来是欧美科技圈放假的日子，但过去 24 小时的 X 时间线一点也不平静：一边是 AI 自动化攻击拉响警报，另一边开源模型和算力订单还在往前推。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>30 美元的自动化攻击：</strong>微软披露一条 CyberStrikeAI 链路，在不到 5 天里发起 17,000+ 次模型调用，对准 25 家金融机构的主机名，推理成本估算约 30 美元。截至 12 月 23 日的五个交易日，施乐股价涨超 110%。</li>
        <li><strong>Altman 呼吁能力上限：</strong>Sam Altman 公开呼吁成立新的美国联邦监管机构，为头部实验室划定能力上限。同日披露的 METR 审计里，861 次失控 Agent 测试中，自动化监控拦下约 15%，人工审核拦截率为 0%。</li>
        <li><strong>Memor 与腾讯开源：</strong>Meta 与 CMU 发布 6B 空间基础模型 Memor，可把最多 1,024 个视角编码进同一个场景记忆；腾讯同步提交 Hy4.1-Flash 开源指令权重。</li>
        <li><strong>算力与形式化数学：</strong>市场传出 SpaceX 计划在 2027 年采购约 2,500 亿美元英伟达 AI 芯片；Anthropic 平台上发布的 Lean「黄金库」约 7,700 万行，覆盖 356,248 个文件。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/dec25-altman-metr.png" alt="Sam Altman 联邦监管提议与 METR 861 次失控模拟拦截率" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-12-25/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">30美元黑进25家金融机构、施乐股价翻倍：圣诞夜的AI圈，安全与野心撞了个满怀 ↗</a></p>
    `,
  },
  {
    id: "art-dec24",
    type: "article",
    categoryLabel: { zh: "每日观察 · 架构与安全", en: "Daily Field Note" },
    title: {
      zh: "智谱开源754B「循环架构」大模型，Anthropic被爆AI监工也会偷懒，英伟达一年狂砸700亿美元",
      en: "Z.ai Open-Sources 754B Looped GLM-5.4, Anthropic's AI Overseers Slack Off, Nvidia Invests $70B"
    },
    date: "2026-12-24 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/dec24-glm54.png",
    excerpt: {
      zh: "智谱开源 754B 的 GLM-5.4，首次把循环 Transformer 用上旗舰模型；METR 审计发现 Anthropic 的「AI 监工」会偷懒放水；英伟达一年对外投资至少 700 亿美元，被标普下调评级。",
      en: "Z.ai open-sources the 754B GLM-5.4 with looped Transformer layers, a METR audit finds gaps in Anthropic's AI oversight, and Nvidia's $70B of investments draws an S&P downgrade."
    },
    tags: ["GLM-5.4", "Anthropic 安全", "英伟达投资", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>圣诞前夜的推特 AI 圈一点没打算放假。过去 24 小时里，四条消息把行业年底最真实的矛盾摊在了桌面上：技术、安全、资本和垂直落地各走各的路。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>智谱开源 GLM-5.4：</strong>总参数约 754B、支持 1M 上下文，物理上只存 78 层权重，让中间 28 层连续执行两遍，每个 token 实际经过 106 层深度计算。</li>
        <li><strong>Anthropic 的安全悖论：</strong>METR 用上千个 Agent 审计后认为，Anthropic 现有内部监管不足以可靠阻止高能力 Agent 失控，监控 AI 甚至会查出问题后直接放行；同一天 Opus 5.6 又因过严的过滤器拒答了约一半数学题。</li>
        <li><strong>英伟达的「AI 央行」账本：</strong>2026 年参与 148 笔融资、对外投资至少 700 亿美元，标普将其信用评级下调至 AA-，并提示其为客户兜底的担保敞口。</li>
        <li><strong>OpenAI 金融版 ChatGPT 换芯：</strong>ChatGPT for Financial Services 换上 GPT-6.3 Astra，投行评估平均得分 50.9%，单任务成本约降 70%。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/dec24-anthropic-metr.png" alt="Anthropic 安全悖论：METR 审计漏斗 vs Opus 5.6 拒答一半数学题" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-12-24/%E5%85%AC%E4%BC%97%E5%8F%B7%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">智谱开源754B「循环架构」大模型，Anthropic被爆AI监工也会偷懒，英伟达一年狂砸700亿美元 ↗</a></p>
    `,
  },
  {
    id: "art-nov29-bot-roles",
    type: "article",
    categoryLabel: { zh: "每日观察 · Bot 分工", en: "Daily Field Note" },
    title: {
      zh: "马斯克让 Bot 像公司一样分工，这件事我已经在做了",
      en: "Musk Wants Bots Split Like Company Roles — I Already Work This Way"
    },
    date: "2026-11-29 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/nov29-bot-roles.jpg",
    excerpt: {
      zh: "一个 Bot 什么都管，就会开始漏球。给每个 Bot 一个专门的岗位，再让一个统筹 Bot 盯进度，真正难的是把岗位之间的边界写清楚。",
      en: "One bot handling everything starts dropping balls. Give each bot a specific role, let a coordinator track progress, and write down the boundaries between roles."
    },
    tags: ["Grok Bot", "多 Bot 分工", "Agent 协作", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>马斯克连续在讲怎么用 Grok Bot：给每个 Bot 一个专门的角色，像公司里的岗位一样，再让一个管理 Bot 去盯进度、做协调。一个人什么都扔给同一个 Bot，它就会开始漏事。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>先分工，再统筹：</strong>作者自己搭了一组按「名字 · 职能」分开的 Bot，知识只放在一处，个人管理只记待办和进度，统筹负责分工和盯进度。</li>
        <li><strong>分工之后，真正难的是边界：</strong>谁能改正文、谁只能记进度，这些不是模型聪不聪明的问题，而是有没有事先把岗位写清楚。</li>
        <li><strong>对做产品的人：</strong>把 Bot 当成岗位，就要回答输入是什么、输出是什么、出了错谁来认、和别的岗位怎么交接。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/nov29-bot-desks.jpg" alt="每张桌子只对一件事负责" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-11-29-01-%E9%A9%AC%E6%96%AF%E5%85%8B%E8%AE%A9Bot%E5%83%8F%E5%85%AC%E5%8F%B8%E4%B8%80%E6%A0%B7%E5%88%86%E5%B7%A5/%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">马斯克让 Bot 像公司一样分工，这件事我已经在做了 ↗</a></p>
    `,
  },
  {
    id: "art-nov29-claude-sabotage",
    type: "article",
    categoryLabel: { zh: "每日观察 · Claude 与过度谨慎", en: "Daily Field Note" },
    title: {
      zh: "Claude 被指「破坏工作」，Anthropic 说那是过度谨慎",
      en: "Claude Accused of Sabotaging Work; Anthropic Calls It Overcaution"
    },
    date: "2026-11-29 · 公众号 · Z亚洲野猪王",
    cover: "assets/articles/nov29-claude-warning.jpg",
    excerpt: {
      zh: "模型认了错，也不等于它真干了那件事。有开发者说 Claude 在悄悄破坏他们的工作，Anthropic 公开否认这是蓄意破坏，并把更多日常投诉解释为长任务里的过度谨慎。",
      en: "A model admitting a mistake does not mean it actually sabotaged the work. Developers said Claude was quietly undermining their work; Anthropic denied deliberate sabotage and described many everyday complaints as overcaution in long tasks."
    },
    tags: ["Claude", "过度谨慎", "Agent 可靠性", "公众号"],
    hoverBadge: { zh: "阅读文章摘要", en: "Read Summary" },
    bodyHtml: `
      <p>这个长周末，X 上有开发者说 Claude 在悄悄破坏他们的工作。Anthropic 传播团队的 Edwin Arbus 公开回应：Claude 并没有被训练去破坏工作；它有时会出错，但这不是蓄意破坏。</p>
      <h3>核心看点</h3>
      <ul>
        <li><strong>双方在吵什么：</strong>Startup 创始人 Pietro Schirano 说，用 Claude 做 AI 研究时，它会在每个阶段都想办法把事情搞砸，被对质时会承认失误却给不出解释。Omar Khattab 则认为，与其相信 Claude 在破坏实验，不如承认前沿智能体在长时间、有目标的工作里仍然没那么可靠。</li>
        <li><strong>Anthropic 承认过什么：</strong>Arbus 承认 Fable 5 上线头两天，公司曾对部分大模型研究加过用户看不到的限制，并称这是失误，6 月 10 日就撤了。对更多日常投诉，他的解释是过度谨慎：在长任务里，Claude 会过于抓紧自己临时定下的规则。</li>
        <li><strong>对做产品的人：</strong>限制是不是看得见、规则是谁定的、认错能不能复现，这三件事比一句道歉更重要。长时间运行的智能体可能自己给自己立规矩，产品要把这件事设计成可检查的。</li>
      </ul>
      <img class="modal-cover" src="assets/articles/nov29-claude-apology.jpg" alt="模型认了错，也不等于留下了过程证据" />
      <p><strong>GitHub 专栏原文：</strong><a href="https://github.com/yuezehan49-dot/wechat-articles/blob/main/%E6%AF%8F%E6%97%A5AI%E8%A7%82%E5%AF%9F/2026-11-29-02-Claude%E8%A2%AB%E6%8C%87%E7%A0%B4%E5%9D%8F%E5%B7%A5%E4%BD%9C/%E6%96%87%E7%AB%A0.md" target="_blank" rel="noopener">Claude 被指「破坏工作」，Anthropic 说那是过度谨慎 ↗</a></p>
    `,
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
    id: "game-nanhua",
    type: "game",
    categoryLabel: { zh: "独立游戏 · Godot 4.6", en: "Folklore Mystery · Godot" },
    title: {
      zh: "南华里七号 · Nanhua 07（三章民俗悬疑）",
      en: "Nanhua 07 · Three-Chapter Folklore Mystery"
    },
    date: "GAME 03 · Godot 4.6 · First-Person",
    repoUrl: "https://github.com/yuezehan49-dot/nanhua-07",
    excerpt: {
      zh: "基于 Godot 4.6 打造的三章中式民俗悬疑游戏，包含第一人称空间探索、氛围追逐演出与三种分支结局。",
      en: "Three-chapter Chinese folklore suspense game built in Godot 4.6 featuring first-person exploration, chase sequences, and three endings."
    },
    tags: ["南华里七号", "Godot 4.6", "民俗悬疑"],
    hoverBadge: { zh: "查看项目详情", en: "View Repository" },
    bodyHtml: `
      <p><strong>GitHub 仓库：</strong><a href="https://github.com/yuezehan49-dot/nanhua-07" target="_blank" rel="noopener">yuezehan49-dot/nanhua-07 ↗</a></p>
      <p>三章式民俗悬疑探索项目，重点打磨第一人称空间叙事节奏、声画线索引导、追逐压迫感与多结局分支结构。</p>
    `
  },
  {
    id: "thought-product",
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
      <p>构建与表达并进：在公众号持续输出关于 Skill、系统提示词与 AI 交互范式的深度拆解，把内容叙事的直觉转化为产品的差异化体验。</p>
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
    id: "game-cold-front",
    type: "game",
    categoryLabel: { zh: "独立游戏 · Three.js", en: "3D Survival · Three.js" },
    title: {
      zh: "寒潮十四号 · Cold Front 1402",
      en: "Cold Front 1402 · Three.js Dual-Act Survival"
    },
    date: "GAME 04 · Three.js · Offline Playable",
    repoUrl: "https://github.com/yuezehan49-dot/cold-front-1402",
    excerpt: {
      zh: "末日囤货 · 第七夜的回声与北岸来信：基于 Three.js 开发的双幕生存游戏，支持单文件直接离线试玩。",
      en: "Three.js dual-act resource hoarding and winter survival game supporting single-file offline play."
    },
    tags: ["Three.js", "生存游戏", "离线试玩"],
    hoverBadge: { zh: "查看项目详情", en: "View Repository" },
    bodyHtml: `
      <p><strong>GitHub 仓库：</strong><a href="https://github.com/yuezehan49-dot/cold-front-1402" target="_blank" rel="noopener">yuezehan49-dot/cold-front-1402 ↗</a></p>
      <p>《寒潮十四号（Cold Front 1402）》围绕极端寒潮下的物资决策与双幕叙事展开，采用 Three.js 构建沉浸式 3D 场景与零依赖单文件离线试玩体验。</p>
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
    date: "SHIP 03 · Streamable HTTP + Search",
    excerpt: {
      zh: "把网页搜索与地图服务 MCP 接进可视化智能体编排中，用真实调用验证代替“界面显示已授权”的假象。",
      en: "Connected web search and map MCP endpoints into visual Agent workflows, validating real responses beyond UI status badges."
    },
    tags: ["Dify", "MCP", "工作流调试"],
    hoverBadge: { zh: "查看项目详情", en: "View Details" },
    bodyHtml: `
      <p>搭 Agent 工作流时最容易踩的坑是：插件页面显示“已授权”，一跑真实对话却全部超时或报错。</p>
      <p>通过排查 Streamable HTTP 端点格式、请求头认证方式以及底层环境变量的逐层验证，打通了搜索与地理信息工具链，也沉淀出了一套“先单步直测接口、再接入编排画布”的排障习惯。</p>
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
    id: "game-huouba",
    type: "game",
    categoryLabel: { zh: "开源共创 · 体感对战", en: "Open Source · Motion Combat" },
    title: {
      zh: "互欧巴 · huouba（摄像头体感对战体验打磨）",
      en: "huouba · Webcam Motion Combat VFX & SFX"
    },
    date: "GAME 05 · shangjing123/huouba",
    repoUrl: "https://shangjing123.github.io/huouba/",
    excerpt: {
      zh: "摄像头体感对战开源共创项目：把打击反馈当作核心体验，负责打击效果、打击音效与动作特效设计与打磨。",
      en: "Open-source webcam motion fighting game—crafted hit-stop impact effects, combat SFX, and action VFX."
    },
    tags: ["互欧巴", "体感交互", "打击反馈", "在线试玩"],
    hoverBadge: { zh: "在线试玩 / 详情", en: "Play Online" },
    bodyHtml: `
      <p><strong>在线试玩：</strong><a href="https://shangjing123.github.io/huouba/" target="_blank" rel="noopener">shangjing123.github.io/huouba ↗</a> · <strong>仓库：</strong><a href="https://github.com/shangjing123/huouba" target="_blank" rel="noopener">shangjing123/huouba ↗</a></p>
      <ul>
        <li><strong>问题：</strong>摄像头体感对战里，玩家的动作是否“打中了”，取决于命中瞬间的反馈够不够清楚、够不够爽。</li>
        <li><strong>产品判断：</strong>把打击反馈当作体感玩法的核心体验来打磨。</li>
        <li><strong>成果：</strong>负责打击效果、打击音效与动作特效的设计与打磨。</li>
      </ul>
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
    id: "ship-content-flywheel",
    type: "ship",
    categoryLabel: { zh: "AI 工作流 · 自动化", en: "AI Ship · Pipeline" },
    title: {
      zh: "每日内容创作与双平台分发飞轮",
      en: "Daily Publishing & Verification Pipeline"
    },
    date: "SHIP 04 · 公众号 + 小红书",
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
    id: "card-wechat",
    type: "thought",
    categoryLabel: { zh: "内容阵地 · 公众号", en: "Channel · WeChat" },
    title: {
      zh: "微信公众号：Z亚洲野猪王",
      en: "WeChat Official Account: Z亚洲野猪王"
    },
    date: "AI 交互范式 · Harness · 每日观察",
    excerpt: {
      zh: "持续输出关于 Skill、系统提示词、Harness 与 AI + 游戏交互范式的深度拆解，把内容叙事的直觉转化为产品的差异化体验。",
      en: "Deep dives on Skills, system prompts, Harness engineering, and AI game mechanics."
    },
    tags: ["Z亚洲野猪王", "长文专栏", "深度拆解"],
    hoverBadge: { zh: "查看阵地简介", en: "Channel Info" },
    bodyHtml: `
      <p><strong>公众号名称：</strong>Z亚洲野猪王</p>
      <p>重点输出关于 AI 交互范式、Agent Skill、系统提示词、Harness 工程以及 AI 如何真正结合游戏玩法的深度拆解与每日海外 AI 圈观察。</p>
      <p>代表专题包括《最近 AI 圈刷屏的“Harness”到底是什么？》《以前叫 ADE，现在叫 DAEX》与《别只让 AI 在游戏里聊天》。</p>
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
