// The order here matches the numbered slots in the disk box.
export const library = [
  {
    id: 'bridge', year: '2023', cn: '声桥', en: 'Voice Bridge', short: 'VOICE',
    zhIntro: '帮听障朋友在家练发音，念完立刻出评分。',
    enIntro: 'Speech practice for people with hearing loss, with instant pronunciation scores.',
    zhBody: '大三黑客松和一位听障队友一起做的口语练习工具。对着麦克风念完就能看到评分，同一个词多念几遍就能比出哪次更准。我参与把语音评估模型跑通，和前端队友一起尽量把出分等待压到最短，最后拿了生产力赛道第一。',
    enBody: 'Built at a junior-year hackathon with a teammate who has hearing loss. Read a word into the mic to get a score and compare attempts. I helped get the speech evaluation model running and worked with our frontend teammate to cut the wait between speaking and seeing the score. We won the productivity track.',
    links: []
  },
  {
    id: 'baidu', year: '2024', cn: '绘梦未来', en: 'Storybooks', short: 'STORY',
    zhIntro: '把睡前故事做成绘本，再拆成孩子能跟着画的简笔画。',
    enIntro: 'Turns bedtime stories into picture books and step-by-step drawing guides for kids.',
    zhBody: '百度第 29 届黑客松我和队友做的绘本小工具：先根据故事生成插画绘本，再把插画拆成一步步的简笔画教程，让小朋友翻到喜欢的那页就能真动手跟着画。那回拿了黑马奖。',
    enBody: 'Built with teammates at Baidu’s 29th hackathon. It turns a bedtime story into an illustrated picture book, then breaks each scene into step-by-step line-drawing lessons so kids know where to put the first stroke. We won the Dark Horse award.',
    links: []
  },
  {
    id: 'openaigames', year: '2026', cn: 'OpenAIGames', en: 'OpenAIGames', short: 'ARCADE',
    zhIntro: '一间线上小游戏展厅，挑张卡带就能试玩社区作品。',
    enIntro: 'A community web arcade where you pick a cartridge and play indie AI-built games.',
    zhBody: '我给 OpenAIGames 搭了这间社区游戏展厅。架上那款赛车游戏 NIGHTFURY 是社区朋友 Ziang-Chen 投来的，跑完一圈还能给作者留张纸条，顺手告诉他在哪个弯撞了墙。',
    enBody: 'I built the online arcade for OpenAIGames. The racing game NIGHTFURY on the shelf was submitted by Ziang-Chen—finish a lap and you can leave the creator a note about which corner sent you into the wall.',
    links: ['games', 'night']
  },
  {
    id: 'ether', year: '2026', cn: 'ETHER', en: 'ETHER', short: 'ETHER',
    zhIntro: '靠电脑扬声器和麦克风，在空气里挥手就能弹的特雷门琴。',
    enIntro: 'A browser theremin driven by sonar—wave your hand near the speakers to play.',
    zhBody: '某天刷到一段用声呐滚动网页的演示，评论区有人起哄问能不能做成特雷门琴，我就真动手试了试。打开 ETHER 授权麦克风，手往扬声器那边一靠，音高就跟着往上走——一把没有琴键的空气琴。',
    enBody: 'I saw a demo scrolling a webpage with ultrasonic sonar; someone in the comments asked if it could be a theremin, so I built one. Open ETHER, allow microphone access, and move your hand toward the speakers to bend the pitch.',
    links: ['playEther', 'ether']
  },
  {
    id: 'focus', year: '2026', cn: 'a11y-flow', en: 'a11y-flow', short: 'TAB KEY',
    zhIntro: '只靠 Tab 键逛网页时，把焦点走过的完整路线画出来。',
    enIntro: 'Visualizes the exact path keyboard focus takes as you Tab through a page.',
    zhBody: '把鼠标扔到一边、只靠 Tab 键逛网页，按十几下经常不知道焦点绕去哪儿了。我写了 a11y-flow，把键盘焦点走过的轨迹直接画在页面上帮开发者抓无障碍回归；还顺手整理了收录 715 个项目的无障碍全景图。',
    enBody: 'Set the mouse aside and Tab through a website—after a dozen presses it is easy to lose track of where focus wandered. I wrote a11y-flow to draw the focus path right onto the page and catch accessibility regressions, alongside an open accessibility landscape of 715 projects.',
    links: ['flow', 'landscape']
  },
  {
    id: 'silicon', year: '2026', cn: 'silicon-ocr', en: 'silicon-ocr', short: 'MAC OCR',
    zhIntro: '基于苹果芯片原生加速，让 PP-OCRv6 在 Mac 上跑得更快。',
    enIntro: 'Native Apple Silicon PP-OCRv6 engine built to run local OCR much faster on Mac.',
    zhBody: '用上 Apple Silicon 的 Mac 后，总觉得本地跑中英文 OCR 不该这么慢，也没必要为了识字装一整套 PyTorch 或把截图传到云端。于是我直接调苹果芯片的 ANE + GPU + CPU 写了 silicon-ocr——1.3 MB 的轻量包，在 Mac 上本地跑 PP-OCRv6 快得多。',
    enBody: 'After switching to an Apple Silicon Mac, local OCR still felt heavier and slower than it needed to be. I built silicon-ocr to run PP-OCRv6 natively across the Neural Engine, GPU, and CPU in a 1.3 MB wheel—no PyTorch, no ONNX Runtime, and no cloud uploads.',
    links: ['silicon', 'pypi']
  },
  {
    id: 'dsh', year: '2026', cn: 'DSH 无障碍', en: 'DSH Accessibility', short: 'DSH A11Y',
    zhIntro: '双手不离键盘，翻回上一条回复读完再回到原处接着写。',
    enIntro: 'Reread the previous reply and jump right back to your cursor without touching a mouse.',
    zhBody: '给开源终端工具 DeepSeek Harness 做键盘导航时，我给自己定了个死标准：消息写到一半，全程只用键盘翻回上一条回复读完再切回来，光标必须稳稳停在刚才写到的那个字后面。',
    enBody: 'While adding keyboard navigation to DeepSeek Harness, I kept testing one stubborn scenario: halfway through typing a reply, jump back to reread the previous message using only the keyboard, then return with the cursor on the exact character I left off.',
    links: ['dsh', 'omd']
  },
  {
    id: 'agent', year: '2026', cn: 'RiskChainBench', en: 'RiskChainBench', short: 'RISK',
    zhIntro: '给 AI 出带谐音和表情的谜题，答对还得找到能作证的网页原文。',
    enIntro: 'Hides clues in homophones and emoji—models must decode them and cite real web proof.',
    zhBody: '很多 AI 回答喜欢附一串链接，点开却根本找不到依据。我和同事做 RiskChainBench 时，把线索藏在谐音和表情符号里，模型得先读懂题，再去网上找出真正能支持结论的网页原文。',
    enBody: 'AI answers love citing links that do not actually back up the claim. For RiskChainBench, my coauthors and I hid clues inside homophones and emoji so models had to decode the prompt first, then track down verifiable web evidence.',
    links: ['risk']
  },
  {
    id: 'relay', year: '2026', cn: '接力集', en: 'Relay Atlas', short: 'ATLAS',
    zhIntro: '把记忆里的校园、老街和古建搭成 3D 模型，放到同一张开放地图上。',
    enIntro: 'A shared 3D map where people rebuild remembered campuses, streets, and landmarks.',
    zhBody: '我做了「接力集」，让大家把各地记忆里的校园、街道和古建搭成三维模型，放到同一张地图上公开校对与署名。你搭校门，我来认路——要是咱俩记得大门朝向不一样，还能把老同学叫来一起看。',
    enBody: 'I built Relay Atlas so anyone can contribute 3D models of remembered streets, campuses, and old buildings onto one shared map. You model the school gate, I check the route—and if we remember it differently, we can invite a classmate to settle it.',
    links: ['relay', 'atlas']
  },
  {
    id: 'opendal', year: '2026', cn: 'Apache OpenDAL', en: 'Apache OpenDAL', short: 'OPENDAL',
    zhIntro: '不搞排行榜，把提 Issue、审代码和讨论区答疑的人全请进贡献者页。',
    enIntro: 'A contributors page with no rankings—crediting commits, reviews, issues, and discussions.',
    zhBody: '一人报了 bug，一人审了三轮 PR，最后点合并的往往是第三个人。我给 Apache OpenDAL（开源数据访问层）做新版贡献者页面时，把提交（含 co-author）、Review、Issue 和讨论区答疑全算了进去，一人一张卡片，不排先后。',
    enBody: 'One person files the bug, another reviews three revisions, and a third lands the commit. When I built Apache OpenDAL’s contributors page (PR #9439), I included commits, co-authors, reviews, issues, and discussions—one card per person, no leaderboard.',
    links: ['opendal', 'cards']
  },
  {
    id: 'openrd', year: '2026', cn: 'OpenRD', en: 'OpenRD', short: 'OPENRD',
    zhIntro: '帮罕见病开源社区搭起公开任务看板，让热心新人知道怎么搭把手。',
    enIntro: 'A public task board for a rare-disease open community so newcomers know where to help.',
    zhBody: '很多热心人路过开源公益社区想帮忙，却不知道从哪下手。我帮 OpenRD（罕见病开源社区）把筹备期最需要人手的六件事拆成清晰的 Issue 放到公开看板上，挑一件点进去就能顺着链接加入讨论。',
    enBody: 'Plenty of volunteers want to help a rare-disease community but do not know where to start. I broke six early tasks for OpenRD into clear public issues on a shared board so anyone passing by can pick one up and jump straight into the thread.',
    links: ['openrd', 'checks']
  },
  {
    id: 'past', year: '2025', cn: '以前的我', en: 'Past Me', short: 'EARTH',
    zhIntro: '2025 年我的旧主页，自称是个来观察地球的外星人。',
    enIntro: 'My 2025 homepage, where I introduced myself as an alien studying Earth.',
    zhBody: '那会儿我的主页叫《外星人的地球探索日志》，签名写的是「乱点技能树，什么都尝试」。我还一本正经写过一篇观察报告，研究地球人为什么愿意排长队买奶茶。',
    enBody: 'Back in 2025 my site was called “An Alien’s Earth Log.” I even wrote a dead-serious field report investigating why humans line up for an hour to buy bubble tea.',
    links: []
  }
]

// Match the color of the reader’s disk number to the plastic shell.
const inks=['#ef9b11','#649ad2','#165761','#ec5635',
            '#38988a','#ed7142','#37557a','#be8dce',
            '#de6f84','#356f9d','#418c72','#8062cd']
library.forEach((item,i)=>item.color=inks[i])
