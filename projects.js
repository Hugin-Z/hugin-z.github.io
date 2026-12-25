const projects = [
  {
    slug: 'trip-decider', group: 'agent',
    name: ['Trip Decider', 'Trip Decider'],
    label: ['旅行决策', 'Travel planning'],
    intro: ['查车次、票价和当地路线，也能替你核对一份已有的行程。', 'Checks train times, fares and local routes for a new or existing itinerary.'],
    question: ['照着攻略去车站，能赶上车吗？', 'Will you actually make that train?'],
    text: ['Trip Decider 向 12306 查询列车时刻和票价，用高德地图核对地点与换乘路线。每项信息都能看到来源，估算值、相互矛盾的记录和暂时查不到的内容会分开标注。', 'Trip Decider checks schedules and fares with China Railway’s 12306 service and looks up places and transfers on Amap. It distinguishes sourced facts from estimates, conflicting records and missing information.'],
    example: ['2026 年 8 月 4 日的一次核验中，攻略写着 G1992 从上饶出发的时间是 15:35，12306 当时返回 15:02，相差 33 分钟。另三条记录查无依据，保留为“未知”。这是历史记录，出发前需重新查询。', 'On August 4, 2026, an itinerary listed train G1992 leaving Shangrao at 15:35. The railway returned 15:02, a 33-minute difference. Three other claims remained unverified. This was a historical check. Look up current times before traveling.'],
    link: 'blob/main/docs/field-reports/verify-2026-08-04-third-party-vs-12306.md',
    more: ['阅读核验记录', 'Field report']
  },
  {
    slug: 'evidence-runtime', group: 'agent',
    name: ['Evidence Runtime', 'Evidence Runtime'],
    label: ['证据审计', 'Evidence review'],
    intro: ['把方案里的事实逐句对回原始材料，标出缺少依据的段落。', 'Traces factual claims in a proposal back to the original project files.'],
    question: ['方案改了，之前的审核还算数吗？', 'What happens when someone edits an approved draft?'],
    text: ['写作前，系统先检查材料能支持哪些章节。成稿后，人或 Agent 逐条判断证据是否支持原文，程序再检查引文、覆盖范围和稿件版本。正文改动后，旧审核报告自动失效。', 'The workflow checks source coverage before writing. A reviewer or agent then assesses each claim, and the software checks citations, coverage and the document version. Editing the text invalidates the previous audit.'],
    example: ['仓库里有两套模拟案例。缺少材料的案例只能生成标有“待补充”的草稿。材料齐备且审核通过后，另一套案例才会输出可交付的 Word 文档。', 'Two examples show the difference. Missing evidence yields a draft with visible gaps. The complete example produces a Word document after review.'],
    link: 'tree/main/examples', more: ['对照示例', 'View examples']
  },
  {
    slug: 'agentic-kb-lite', group: 'agent',
    name: ['agentic-kb-lite', 'agentic-kb-lite'],
    label: ['本地知识库', 'Local search'],
    intro: ['在本地文件中多轮搜索，找回当时的决定和对应的原文。', 'Searches local files to recover past decisions and the passages behind them.'],
    question: ['忘了文件名，还记得当时为什么这样选吗？', 'Can you find a decision without remembering the filename?'],
    text: ['资料按项目、领域、参考资源和归档分类。Agent 先判断去哪里找，再用 ripgrep 搜索正文，根据命中内容改换关键词。找到答案后，一并给出原文和文件路径。', 'Files are organized by project, area, resource and archive. An agent chooses where to look, searches with ripgrep and refines the query based on matches. It returns the passage and file path.'],
    example: ['例如，搜“国产化数据库适配”没有命中，可以拆开搜“达梦”或“金仓”。如果只找到了文件名，就说明目前只有目录线索，不能据此推断正文。', 'For example, a search for database compatibility might turn up nothing. The agent can try product names instead. If only filenames match, it flags that limit.'],
    link: 'blob/main/CLAUDE.md', more: ['查看检索规则', 'Search rules']
  },
  {
    slug: 'tender-writer-v4', group: 'doc',
    name: ['Tender Writer v4', 'Tender Writer v4'],
    label: ['技术标编写', 'Technical bids'],
    intro: ['从招标文件提取评分项，逐条对应到技术标的章节和应答。', 'Maps tender scoring criteria to the sections and responses in a technical bid.'],
    question: ['评审表上的每一项，正文都回答了吗？', 'Does the bid address every scoring criterion?'],
    text: ['先从招标文件提取关键要求，人工确认后再形成评分矩阵。提纲和各章应答都沿用这份矩阵，最后汇总检查有哪些漏项和前后矛盾的承诺。', 'The workflow extracts requirements for review, builds a scoring matrix and uses it to organize the outline and draft. A final check looks for gaps and inconsistent commitments across sections.'],
    example: ['仓库用一个培训项目演示从解析文件到组装初稿的过程。正式投标前，团队仍需逐条核对资质、工期和技术承诺。', 'A training project demonstrates the workflow from parsing to assembly. The bid team still needs to verify qualifications, deadlines and technical commitments before submission.'],
    link: 'tree/main/projects/demo_cadre_training', more: ['查看示例项目', 'Sample bid']
  },
  {
    slug: 'solution-drafter', group: 'doc',
    name: ['Solution Drafter', 'Solution Drafter'],
    label: ['政企方案', 'Proposal writing'],
    intro: ['从聊天、邮件和会议纪要中提取需求，按模板整理成 Word 方案。', 'Turns notes, messages and emails into structured Word proposals.'],
    question: ['同一份会议纪要，怎么写出不同用途的文档？', 'How do the same notes become different documents?'],
    text: ['把文档大纲、行业材料和排版规则分开处理。先提取已知事实，请人确认关键信息，再按选定模板逐章生成正文，最后由 Python 工具组装 Word 文件。', 'Document outlines, domain material and formatting rules live separately. A reviewer confirms key details before drafting begins. Python tools then assemble the sections into a Word file.'],
    example: ['需求方案侧重业务问题，实施方案还要说明任务与安排。切换文档模板就能调整写作重点。仓库中的公司和项目均为虚构示例。', 'A requirements brief focuses on business needs. An implementation plan also covers tasks and timing. The sample organizations and projects are fictional.'],
    link: 'tree/main/examples', more: ['查看方案样例', 'Sample proposals']
  },
  {
    slug: 'jijing', group: 'play',
    name: ['几境', 'Nine Realms'],
    label: ['交互自测', 'Self-assessment'],
    intro: ['用九重修仙境界和一张能力雷达图，看看自己怎样与 AI 协作。', 'Explore how you collaborate with AI through a nine-level self-assessment.'],
    question: ['什么时候可以放手让 AI 做，什么时候该自己检查？', 'When can you delegate to AI, and when should you step in?'],
    text: ['「几境」把日常使用 AI 的习惯写成九重境界。转动罗盘，可以查看每一境的判断标准和常见误区。做完自测，还可以到藏经阁找对应的阅读材料。', 'Nine Realms turns everyday AI habits into a cultivation story. Spin the compass to explore each level, its criteria and its pitfalls, then find suggested reading in the library.'],
    example: ['6 题快测适合先找一个练习方向，24 题深测会画出八个维度的雷达图。结果来自个人自评，适合用来反思自己的工作习惯。', 'A six-question check suggests a starting point. The longer 24-question version maps eight skills on a radar chart. Results reflect your own answers.'],
    link: 'blob/main/index.html', more: ['查看交互实现', 'Interface code']
  }
];
