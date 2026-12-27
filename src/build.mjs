import { writeFileSync,readFileSync,mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import {fileURLToPath} from 'node:url'
import {entries} from './archive.mjs'
import {links,mail} from './links.mjs'
process.chdir(fileURLToPath(new URL('..',import.meta.url)))
const mods=process.env.MODS||'./node_modules'
const esbuild=createRequire(import.meta.url)((mods.startsWith('/')?mods:process.cwd()+'/'+mods)+'/esbuild')
const symbols=readFileSync('src/symbols.svg','utf8').trim()
const icon=n=>`<svg class="i" aria-hidden="true"><use href="#i-${n}"></use></svg>`
const ticks=`<g id="dial-ticks" fill="none" stroke="currentColor">${Array.from({length:40},(_,i)=>`<path transform="rotate(${i*9})" d="M0 -30v${i%5?3.5:5.5}" stroke-width="${i%5?1:1.65}"/>`).join('')}<path d="M-3 -31h6l-3 9Z" fill="var(--orange)" stroke="none"/></g>`
const dialIcon=`<svg class="mini-dial" viewBox="-32 -32 64 64" fill="none" aria-hidden="true">
 <use class="ticks" href="#dial-ticks"/>
 <circle class="dial-face" cx="0" cy="0" r="21" fill="currentColor"/>
 <path class="dial-hand" d="M-9 0H9M1 -8l8 8-8 8" stroke="var(--base)" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
const brand=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-32 -32 64 64" fill="none" stroke="#fa4c19" stroke-width="4.8">
 <g transform="rotate(-33)" stroke-width="5.5"><ellipse rx="29" ry="12.8"/><ellipse rx="18.3" ry="26.8"/><circle r="5" stroke="none" fill="#fa4c19"/></g>
</svg>`
writeFileSync('docs/img/orbit.svg',brand)
for(const cn of [true,false]){
 const t=(zh,en)=>cn?zh:en
 const dir=cn?'../':'./'
 const topic=[
 ['about',t('关于我','About')],['code',t('贡献者','Credits')],['mic',t('开放麦','Open mic')],['jam',t('作品','Projects')],['photos',t('照片','Photos')]]
 const shortcut=topic.map(([k,label],i)=>`<a href="#${k}" data-open="${k}"><span>0${i+1}</span>${label}</a>`).join('')
 const archive=entries.map(({name,role,dates,scenes})=>`<details><summary><time>${t(...dates)}</time><span>${t(...name)}</span>${icon('plus')}</summary>
 <p><strong>${t(...role)}</strong></p>${scenes.map(({story,links:items})=>`<p>${t(...story)}</p><div class="refs">${items.filter(k=>typeof k==='string').map(k=>`<a target="_blank" rel="noopener noreferrer" href="${links[k][2]}">${links[k][cn?0:1]} ${icon('arrow-up-right')}</a>`).join('')}</div>`).join('')}</details>`).join('')
 const blurb=t('我是刘卓鑫（Leon），在百度做飞桨（PaddlePaddle）开发者关系，也在做模型游戏开发能力的评估。这里记录我走过的开源路、做过的小工具，还有相机里的几张照片。','I’m Leon Liu. I work on PaddlePaddle DevRel and evaluate how models build games in Beijing. Explore the stories, open-source projects, and photos on my desk.')
 const page=`<!doctype html>
<html lang="${t('zh-CN','en')}">
<head>
  <meta charset="utf-8">
  <title>${t('刘卓鑫 · ','')}Leon Liu — Open Source &amp; DevRel</title>
  <meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
  <meta name="description" content="${blurb}">
  <link rel="canonical" href="https://mattheliu.github.io/${cn?'zh/':''}">
  <link rel="alternate" hreflang="en" href="https://mattheliu.github.io/">
  <link rel="alternate" hreflang="zh-CN" href="https://mattheliu.github.io/zh/">
  <meta property="og:title" content="${t('刘卓鑫 · ','')}Leon Liu — Open Source &amp; DevRel">
  <meta property="og:description" content="${blurb}">
  <meta property="og:image" content="https://mattheliu.github.io/img/desk.jpg">
  <meta name="theme-color" content="#f6f5f0">
  <link rel="icon" href="${dir}img/orbit.svg">
  <link rel="preload" href="${dir}fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${dir}fonts/newsreader-italic.woff2" as="font" type="font/woff2" crossorigin>${cn?`\n  <link rel="preload" href="${dir}fonts/song.woff2" as="font" type="font/woff2" crossorigin>`:''}
  <link rel="stylesheet" href="${dir}style.css">
</head>
<body>
 <svg xmlns="http://www.w3.org/2000/svg" class="symbols" width="0" height="0" aria-hidden="true">${symbols}${ticks}</svg>
 <a class="skip" href="#archive" data-open="archive">${t('直接阅读经历','Skip to experience')}</a>
 <button id="quickMotion" class="skip" type="button">${t('暂停动画','Pause motion')}</button>
 <div id="folio"><span id="home" aria-hidden="true"></span>
  <header>
    <a class="signature" aria-label="${t('刘卓鑫，首页','Zhuoxin Liu, home')}" href="#home" data-home><img alt="" src="${dir}img/orbit.svg" width="42" height="42"><span>${t('刘卓鑫','Zhuoxin Liu')}</span><b>${t('回首页','Home')}</b></a>
    <nav aria-label="${t('导航','Main')}">
     <a href="#archive" data-open="archive" class="to-dial">${t('经历盘','Experience')}</a>
     <a href="#contact" data-open="contact">${t('联系我','Contact')} ${icon('arrow-up-right')}</a>
     <a class="switch" href="${cn?'../index.html':'./zh/index.html'}" lang="${cn?'en':'zh-CN'}">${t('EN','中文')}</a>
    </nav>
  </header>
  <main>
    <section class="hero" aria-label="${t('个人工作台','Personal desk')}">
     <div class="lede">
       <div class="field" lang="en">Open Source <i>&amp;</i> DevRel</div>
       <h1 id="name" lang="en">Leon <span>Liu</span><b aria-hidden="true">.</b></h1>
       <p class="intro">${t('我在百度做飞桨（PaddlePaddle）开发者关系，也做模型游戏开发能力的评估。','I work on PaddlePaddle DevRel in Beijing and evaluate how models build games.')}</p>
       <a href="#contact" class="invite" data-open="contact"><span>${t('想一起做开源，或聊聊 AI 写游戏？','Want to build or talk AI games?')}${icon('arrow-up-right')}</span><span class="sr">${t(' 联系我',' Contact me')}</span></a>
       <div class="actions">
        <a href="#archive" class="begin" data-open="archive">${dialIcon}${t('转动经历盘','Spin the dial')}</a>
       </div>
     </div>
     <div id="exhibit">
       <div class="display">
        <picture class="preview-wrap">
          <source data-studio type="image/avif" srcset="${dir}img/studio-640.avif 640w, ${dir}img/studio-1000.avif 1000w, ${dir}img/studio.avif 1494w" sizes="(max-width:760px) 92vw, 56vw">
          <source data-studio type="image/webp" srcset="${dir}img/studio-640.webp 640w, ${dir}img/studio-1000.webp 1000w, ${dir}img/studio.webp 1494w" sizes="(max-width:760px) 92vw, 56vw">
          <img id="preview" src="${dir}img/studio-1000.webp" width="1494" height="1379" alt="" fetchpriority="high" decoding="async">
        </picture>
        <canvas id="model" tabindex="0" role="group" aria-label="${t('三维工作台。左右方向键选择物件，回车键打开。也可以从下方列表选择。','3D desk. Use the arrow keys to select, Enter to open, or the links below.')}"></canvas>
        <nav class="neighbors" aria-label="${t('展台两侧','Beside the turntable')}" hidden></nav>
        <div class="tag" aria-hidden="true"></div>
        <div class="sr" id="deskChoice" role="status"></div>
       </div>
       <div class="gestures">
         <button class="reset" aria-label="${t('重置视角','Reset view')}" title="${t('重置视角','Reset view')}">${icon('arrows-clockwise')}</button>
         <span>${t('拖动旋转，点一下打开','Drag to turn, tap to open')}</span>
         <b class="hi" hidden>${t('点我打个招呼','Tap to say hi')}</b>
         <button id="handle" hidden></button>
       </div>
     </div>
    </section>
    <section id="reader" hidden aria-label="${t('正文','Details')}">
     <div class="reader-top">
       <span id="position"></span>
       <button id="contents" hidden>${icon('list')}${t('目录','Index')}</button>
       <button id="back" hidden>${icon('arrow-left')}${t('回到经历盘','Back to timeline')}</button>
     </div>
     <article role="none">
        <h1 id="title" tabindex="-1"></h1>
        <div id="content"></div>
     </article>
     <div id="turn"></div>
    </section>
  </main>
  <footer>
    <nav class="index" aria-label="${t('工作台物件','Desk objects')}">${shortcut}</nav>
    <div id="settings">
     <button id="lighting" aria-label="${t('夜间灯光','Evening light')}" title="${t('夜间灯光','Evening light')}">${icon('sun-dim')}</button>
     <button id="sound" aria-label="${t('播放音乐','Play music')}" title="${t('播放音乐','Play music')}" aria-pressed="false">${icon('speaker-simple-slash')}</button>
     <button id="motion" aria-label="${t('暂停动画','Pause motion')}" title="${t('暂停动画','Pause motion')}">${icon('pause')}</button>
    </div>
  </footer>
 </div>
 <section id="archive" class="plain">
   <h2>${t('经历','Experience')}</h2>
   <p>${blurb}</p>
   <div class="timeline">${archive}</div>
   <div id="contact"><a href="mailto:${mail}">${mail}</a></div>
 </section>
 <div role="status" id="notice" hidden></div>
 <script type="module" src="${dir}app.js"></script>
</body>
</html>`
 mkdirSync('docs/zh',{recursive:true})
 writeFileSync('docs/'+(cn?'zh/':'')+'index.html',page+'\n')
}
await esbuild.build({
  entryPoints:{app:'src/main.js',scene:'src/scene.js'},
  outdir:'docs',
  bundle:true,
  splitting:true,
  format:'esm',
  minify:true,
  target:'es2022',
  logLevel:'warning',
  nodePaths:[mods]
})
await esbuild.build({
  entryPoints:['src/style.css'],
  outfile:'docs/style.css',
  bundle:false,
  minify:true,
  logLevel:'warning'
})
