// Each chapter holds two scenes. Screen text, controls, links and the physical
// model all use the same side. Dates identify the activity, not separate jobs.
export const entries = [
 {
  id:'bridge', side:'voice', dates:['2023.10 – 2024.02','Oct 2023 – Feb 2024'],
  name:['AGI Playground','AGI Playground'], role:['黑客松参赛者 · 声桥','Hackathon participant · Voice Bridge'],
  tab:['参赛','First hack'], mark:'2023', icon:'waveform',
  scenes:[
   {
    story:[
      '大三那年，我和一位有听力障碍的队友组队打黑客松。聊需求时他跟我说，一个人在家练发音，没人帮忙听，根本不知道哪个音没念准。',
      'Junior year of college, I teamed up with a classmate who has hearing loss for a hackathon. Practicing speech alone at home has a frustrating catch: with nobody listening, you cannot tell which syllable went off.'
    ],
    action:['按下橙色键','Press the orange key'], object:['语音练习机','Speech trainer'], links:[]
   },{
    story:[
      '我们一起做了「声桥」：对着麦克风念完就能看到评分，同一个词多念几遍就能比出哪次更准。我参与把语音评估模型跑通，和前端队友一起压低出分延迟。那回拿了生产力赛道第一，第一次真切觉得代码能帮到一个具体的人。',
      'We built Voice Bridge so you can read a word into the mic, get a score right away, and compare attempts side by side. I helped get the speech-scoring model running and worked with our frontend teammate to trim the wait. Winning the productivity track felt great—it was the first time code I touched helped one specific person.'
    ],
    action:['松开按键','Release the key'], object:['练习机上出现了声音的波形','A waveform on the speech trainer'], links:[['jam/bridge','看「声桥」','See Voice Bridge']]
   }
  ]
 },{
  id:'internlm', side:'notes', dates:['2024.02 – 2024.07','Feb – Jul 2024'],
  name:['书生·浦语','InternLM'], role:['训练营助教 · OpenCompass','Teaching assistant · OpenCompass'],
  tab:['助教','Teaching'], mark:'2024', icon:'book-open',
  scenes:[
   {
    story:[
      '在书生·浦语大模型实战营当助教那半年，群里三四百号人，问得最多的永远是同一句：「我自己训的模型，怎么用 OpenCompass 跑评测？」',
      'For six months as a TA at the InternLM boot camp, three or four hundred students kept running into the exact same wall: “I finished training my model—how do I actually run OpenCompass on it?”'
    ],
    action:['翻开笔记','Turn the page'], object:['写着问号的笔记本','A notebook with a question mark'], links:[]
   },{
    story:[
      '一开始我在群里一条条手把手答，答到第十遍实在顶不住了，索性把配环境、跑评测的坑全写成一篇公开笔记。再有人卡住，甩链接过去就能跑通。也是从那会儿明白，一篇好文档能省掉一百个人的折腾。',
      'At first I answered everyone one by one in the group chat. By the tenth time, I wrote down every setup quirk and evaluation command in one public guide. After that, dropping the link unblocked people in minutes—my first real lesson in how much pain one honest doc can save.'
    ],
    action:['翻回封面','Close the notebook'], object:['打开的 OpenCompass 笔记','The open OpenCompass guide'], links:[]
   }
  ]
 },{
  id:'hackathon', side:'staff', dates:['2024.11 – 2026.04','Nov 2024 – Apr 2026'],
  name:['百度飞桨','Baidu · PaddlePaddle'], role:['开源社区建设 · DevRel','Open-source community · DevRel'],
  tab:['飞桨','Paddle'], mark:'2024–26', icon:'arrows-clockwise',
  scenes:[
   {
    story:[
      '2024 年春天，我还是个对着飞桨黑客松任务单挑题的大学生。挑了个 PaddleOCR 训练算精度就报错的 bug，翻半天源码主要是为了稳定复现和归因，最后提了人生第一个被合入的“大”PR（#12140），其实核心改动很克制。',
      'In spring 2024 I was still a student picking tasks off the PaddlePaddle hackathon list. I grabbed a PaddleOCR training bug, spent hours digging through source code just to reproduce it reliably and trace the root cause, and landed my first “big” PR (#12140)—even if the final diff was tiny.'
    ],
    action:['翻过参赛证','Flip the pass'], object:['飞桨黑客松参赛证','A hackathon participant pass'], links:['ocr']
   },{
    story:[
      '半年后我到百度实习、第二年六月转正，一头扎进了飞桨开源社区建设。第九期黑客松办到一半，换我来写那张任务单；到了第十期，从征题、盯 PR 验收到看大家上台答辩，全程都在。看着台下紧张的大学生，总觉得像在看两年前的自己。',
      'Six months later I interned at Baidu, joined full-time the next June, and jumped into building the PaddlePaddle open-source community. Midway through the ninth hackathon I took over the task list; for the tenth I ran the whole arc from call-for-tasks to final demos, watching nervous students who looked a lot like me two years earlier.'
    ],
    action:['翻回参赛证','Flip the pass back'], object:['飞桨黑客松工作人员证','A hackathon staff pass'], links:['event',['mic/wave','那场开放麦','At the open mic']]
   }
  ]
 },{
  id:'agent', side:'test', dates:['2026.03 – 至今','Mar 2026 – Now'],
  name:['百度','Baidu'], role:['PaddlePaddle DevRel · 模型游戏开发能力评估','PaddlePaddle DevRel · Model game-dev evaluation'],
  tab:['评估','Eval'], mark:'2026', icon:'toggle-right',
  scenes:[
   {
    story:[
      '现在除了继续做飞桨开发者关系，我也在做大模型游戏开发能力的评估。让模型写一款小游戏，代码能编出来、第一屏画面看着还挺像样，前两关很容易就过。',
      'Alongside PaddlePaddle DevRel, I evaluate how well LLMs build games. Ask a model to code a small game and the first two checks pass easily: it builds cleanly and the opening screen looks right.'
    ],
    action:['拉下手柄，上手试玩','Pull the lever to playtest'], object:['前两项打勾的测试机','A tester with two green checks'], links:[]
   },{
    story:[
      '可一上手真玩，问题就全冒出来了——角色穿墙、碰撞判定对不上、玩两分钟状态就卡死。我的工作就是把这些只有真玩才能撞出来的翻车点做成评测题，一版一版盯着模型往前改，也顺手给评测框架 Harbor 修修补补。',
      'Actually play it and the cracks show up fast: characters clip through walls, hitboxes miss, or game state freezes two minutes in. I turn real playtest failures like these into evaluation tasks to track each new model, and patch eval tooling like Harbor along the way.'
    ],
    action:['推回手柄','Reset the lever'], object:['第三项出现了红叉','A red cross on the playtest'], links:['harbor',['jam/agent','看 RiskChainBench','RiskChainBench']]
   }
  ]
 },{
  id:'aaif', side:'floor', dates:['2026 – 至今','2026 – Now'],
  name:['开源社区','Open source'], role:['AAIF 大使 · OMDSH DevRel','AAIF ambassador · OMDSH DevRel'],
  tab:['社区','Community'], mark:'2026+', icon:'microphone-stage',
  scenes:[
   {
    story:[
      '工作之外，我最喜欢的还是在线下见到活生生的开发者。在 AAIF（开放智能体标准社区），我先和几位志愿者搭起第一版中英文社区站；2026 年 12 月 12 日北京站办第一场线下聚会时，我拿着话筒主持了整个下午场。',
      'Outside work, I still care most about meeting real builders in person. As an AAIF ambassador, I helped volunteers launch our bilingual Chinese community site, and hosted the afternoon session at our first Beijing meetup on December 12, 2026.'
    ],
    action:['把话筒递出去','Pass the mic'], object:['主持人的话筒','The host’s microphone'], links:['meetup','aaifcc']
   },{
    story:[
      '在 OMDSH（DeepSeek Harness 开源插件社区）办首场线上见面会时，我们故意把前 45 分钟全留给新人自我介绍——每人一分钟，没写过插件也没关系，聊聊想做什么就行。我一直觉得，有「人味」的交流，比任何精美的 PPT 都有力量。',
      'For our first online OMDSH meetup, we deliberately reserved the first 45 minutes for newcomers—one minute each, no plugin required, just say what you want to build. Honest human conversation always beats a glossy slide deck.'
    ],
    action:['收回话筒','Take the mic back'], object:['话筒转向新来的朋友','The mic turns to the newcomers'], links:['agenda',['jam/dsh','看 DSH 无障碍','Keyboard navigation']]
   }
  ]
 }
]

// Preserve older bookmarks while keeping project details in the disk box.
export const related = {
 baidu:'hackathon/staff',contributors:'hackathon/staff',campus:'hackathon/staff',wave:'hackathon/staff',v100:'hackathon/staff',
 paddleocr:'hackathon',speech:'hackathon',silicon:'hackathon',opendal:'aaif/floor',dsh:'aaif/floor',
 focus:'aaif/floor',openrd:'aaif/floor',openaigames:'aaif',ether:'aaif',relay:'aaif'
}

// [id, w, h, zhTitle, enTitle, zhAlt, enAlt, zhStory, enStory]
export const photos = [
  [
    'teahouse', 1400, 933,
    '重庆，老茶馆', 'An old teahouse in Chongqing',
    '重庆老茶馆里，一位戴着圆眼镜的白胡子老人正抽着长烟杆。', 'An older man with round glasses and a white beard smokes a long pipe in a Chongqing teahouse.',
    '重庆那家特别火的老茶馆。光线从天井斜着落下来，白胡子老爷爷戴着圆眼镜，正不紧不慢抽着长烟杆。',
    'At that famously bustling old teahouse in Chongqing—light fell diagonally from the skylight onto an old man with round glasses and a long pipe.'
  ],
  [
    'cableway', 933, 1400,
    '重庆，长江索道', 'Chongqing, Yangtze River Cableway',
    '一节红色缆车从两排楼房之间穿过。', 'A red cable car crosses the gap between two buildings.',
    '在两排老楼的缝隙里抬头等了一会儿，一节红色缆车刚好晃悠悠从头顶穿过去。',
    'Looked up through the narrow gap between two old apartment blocks just as a red cable car drifted straight overhead.'
  ],
  [
    'cocktail', 1050, 1400,
    '自己调的「冰与火之歌」', '“A Song of Ice and Fire”',
    '一杯从蓝色渐变到红色的气泡长饮。', 'A fizzy blue and red layered drink.',
    '在家乱点技能树调出来的一杯气泡长饮，从海蓝一路渐变到火红，给它起名叫「冰与火之歌」。',
    'A fizzy layered cocktail I mixed at home while tinkering with hobbies—deep blue fading into crimson, so I named it “A Song of Ice and Fire.”'
  ]
]
