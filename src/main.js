import {reader as localReader} from './reader'
import {nearbyLinks} from './nearby.mjs'
import {library} from './library.mjs'
import {entries as appointments,related,photos} from './archive.mjs'
import {links,mail} from './links.mjs'
const modulo=n=>((n%appointments.length)+appointments.length)%appointments.length
const $=s=>document.querySelector(s)
const $$=s=>Array.from(document.querySelectorAll(s))
const cn=document.documentElement.lang.startsWith('zh')
const t=(zh,en)=>cn?zh:en
const img=name=>(cn?'../img/':'./img/')+name
const ico=name=>`<svg class="i" aria-hidden="true"><use href="#i-${name}"></use></svg>`
// The homepage and each object share one engraved ring. The face indicates the action.
const knob=icon=>`<svg class="mini-dial" viewBox="-32 -32 64 64" aria-hidden="true">
 <use class="ticks" href="#dial-ticks"/><circle class="dial-face" r="21" fill="currentColor"/>
 <use href="#i-${icon}" x="-12" y="-12" width="24" height="24" fill="var(--base)"/>
</svg>`
const ref=(id,text='')=>{
 const [a,b,href]=links[id]
 return `<a href="${href}" target="_blank" rel="noopener noreferrer">${text||t(a,b)} ${ico('arrow-up-right')}</a>`
}
const go=(key,text)=>`<a href="#${key}" data-open="${key}">${text} ${ico('arrow-right')}</a>`
const sections=['about','code','mic','jam','photos']
const index=$$('.index a')
const labels=index.map(el=>el.lastChild.textContent)
const name=key=>labels[sections.indexOf(key)]||({archive:t('经历','Experience'),contact:t('联系我','Contact'),plant:t('叶子上有什么？','What’s on the leaf?'),light:t('切换光线','Change lighting')})[key]
const canvas=$('#model'),reader=$('#reader'),title=$('#title'),paper=$('#content'),turn=$('#turn')
const deskHint=canvas.getAttribute('aria-label')
const small=matchMedia('(max-width:760px),(max-aspect-ratio:11/10)')
const reduce=matchMedia('(prefers-reduced-motion:reduce)')
const body=document.body
const language=$('.switch'), alternate=location.protocol==='file:'?language.href:(cn?'../':'./zh/')
const pauseKey='leon.desk.paused'
function savedPause(){
 try{return localStorage.getItem(pauseKey)==='1'}catch{return false}
}
let still=reduce.matches||savedPause(),bright=true,render=null,current='',lastLink=null
let allCredits=false,pic=0,question=0,timer,track=-1
let requestedDisk=-1,commitDisk=null,hotDisk=-1,loadingDisk=false
const topics=['wave','v100','aaif']
let requested=-1,heldCard=-1,hotCard=-1
let chosenPhoto=-1,heldPhoto=-1,hotPhoto=-1
let selection='about'
const selectable=['about','code','mic','jam','photos','plant','light','archive']
let fallback=false
let reverse=false,goggles=false,at=0,backTo='',closeup=false,requestedMoment=''
const two=n=>String(n).padStart(2,'0')
const sectionMark=(i,label)=>`<span class="mark-index">${two(i+1)}</span><span class="mark-text">${label}</span>`
// Keep the real title (including spaces) in the heading for selection and speech.
function heading(text,accent=''){
 const prefix=accent?text.slice(0,-accent.length):text
 title.replaceChildren(prefix)
 if(accent){
   const em=document.createElement('span')
   em.className=/[\u3400-\u9fff]/.test(accent)?'song':'slant'
   em.textContent=accent
   title.append(em)
 }
 title.classList.toggle('stop',!/[?？]$/.test(text))
 title.classList.toggle('latin',!/[\u3400-\u9fff]/.test(text))
}
function objectTitle(label){
 const endings={'书生·浦语':'浦语','百度飞桨':'飞桨','开源社区':'社区','软盘盒':'软盘盒','绘梦未来':'未来','OpenAIGames':'Games','DSH 无障碍':'无障碍','RiskChainBench':'Bench'}
 const tail=endings[label]||(/^[a-zA-Z].* /.test(label)?label.slice(label.lastIndexOf(' ')+1):'')
 heading(label,tail)
}
const inDial=id=>appointments.findIndex(x=>x.id===id)
const chapter=()=>appointments[at]
const curId=()=>chapter().id
const chapterPath=()=>curId()+(reverse?'/'+chapter().side:'')
function resolvePath(path){
 const [key]=path.split('/')
 if(inDial(key)>=0)return path
 return related[key]||chapterPath()
}
const route=()=>current==='archive'?'archive/'+chapterPath():current==='jam'&&track>=0?'jam/'+library[track].id:current==='photos'&&pic?'photos/'+photos[pic][0]:current==='mic'&&question?'mic/'+topics[question]:current
const deskStage=()=>sections.includes(current)||current==='archive'?current:current?'about':''
const syncLanguage=()=>language.href=alternate+(current?'#'+route():'')
function salute(){
 goggles=!goggles
 render?.respond('about',goggles)
 const el=$('#goggles')
 if(el)el.querySelector('span').textContent=goggles?t('把墨镜戴回去','Shades down'):t('推起墨镜打个招呼','Lift my shades')
 if(current==='about')$('.gestures span').textContent=goggles?t('点击放下墨镜','Tap to lower the shades'):t('点一下，推起墨镜','Tap to lift the shades')
}
function viewButtons(){
 const show=current==='archive'&&!fallback
 $('#handle').hidden=!show
 $('#back').hidden=current==='archive'?!closeup:!backTo
 $('#contents').hidden=current!=='archive'||closeup
 if(!show)return
 const caption=closeup?t('拖动旋转，点一下试试','Drag to turn, tap to try'):t('转外圈，点手里的物件','Spin rim, tap object')
 $('.gestures span').textContent=caption
 $('#handle').innerHTML=(closeup?ico('arrow-left'):'')+(closeup?t('回到经历盘','Back to timeline'):t('拿近看看','Closer look'))+(closeup?'':ico('arrow-up-right'))
 canvas.setAttribute('aria-label',caption+t('。左右键切换经历，回车键操作物件，空格键拿近或放回。','. Arrows change chapters, Enter plays the object, Space brings it closer or puts it down.'))
}
function inspect(){
 if(current!=='archive'||fallback)return
 closeup=!closeup
 render?.inspect(closeup)
 viewButtons()
}
$('#handle').onclick=inspect
$('#contents').onclick=openRegister
function greetPilot(){
 render?.respond('hello')
 if(!still)$('#deskChoice').textContent=t('小机器人朝你挥了挥手。','The robot waves at you.')
}
function dialRoute(){
 if(backTo)return backTo
 const id=({code:'opendal',mic:topics[question],jam:library[track]?.id,about:'contributors'})[current]
 return 'archive/'+resolvePath(id||chapterPath())
}
function setDialLink(){
 const nav=$('.to-dial'),path=dialRoute()
 nav.href='#'+path
 nav.dataset.open=path
}
function relate(){
 setDialLink()
 const link=$('#turn a[href^="#archive/"]')
 if(!link)return
 link.dataset.open=dialRoute()
 link.href='#'+link.dataset.open
}
function activate(key){
 if(key==='code')$('#creditsToggle')?.click()
 if(key==='photos')$('#nextPic')?.click()
 if(key==='mic')nextQuestion(1)
 if(key==='jam'){
   if(library[track]?.id==='past'&&!loadingDisk)location.assign(oldSite())
   else stepDisk(1)
 }
 if(key==='about'&&(current==='about'||current==='contact'))salute()
}
function openRegister(){
 const d=document.createElement('dialog')
 d.className='register'
 d.setAttribute('aria-labelledby','registerHeading')
 d.innerHTML='<div class="regTitle"><h2 id="registerHeading">'+t('所有<span class="song">经历</span>','All <span class="slant">chapters</span>')+'</h2><button class="dismiss" aria-label="'+t('关闭目录','Close index')+'">'+ico('x')+'</button></div><div class="regList">'+
 appointments.map(({dates,name,role},i)=>'<button data-index="'+i+'"'+(i===at?' aria-current="true"':'')+'><small>'+two(i+1)+'</small><span><time>'+t(...dates)+'</time><b>'+t(...name)+'</b>'+t(...role)+'</span>'+ico('arrow-right')+'</button>').join('')+'</div>'
 document.body.append(d)
 d.onclick=e=>{
   const btn=e.target.closest('[data-index]')
   if(btn){d.close();showMoment(+btn.dataset.index);title.focus({preventScroll:true})}
   else if(e.target.closest('.dismiss')||e.target===d)d.close()
 }
 d.onclose=()=>d.remove()
 d.showModal()
 d.querySelector('[aria-current]').scrollIntoView({block:'nearest'})
}
function openDiskPicker(){
 if(current!=='jam'||$('dialog[open]'))return
 const d=document.createElement('dialog')
 d.className='register disk-picker'
 const count=t(library.length+' 张软盘',library.length+' disks')
 d.setAttribute('aria-label',t('选一张盘，共 ','Pick a disk, ')+count)
 d.innerHTML=`<div class="regTitle"><h2 id="diskHeading" aria-live="polite" aria-atomic="true">${t('选一张<span class="song">盘</span>','Pick a <span class="slant">disk</span>')}</h2>
  <button class="dismiss" aria-label="${t('关闭选盘','Close disk picker')}">${ico('x')}</button></div>
  <div class="regList" role="group" aria-label="${count}">${library.map((item,i)=>
    `<button data-index="${i}" aria-pressed="${i===requestedDisk}">
      <small>${two(i+1)}</small><span><b>${projectName(i)}</b></span>
      ${i===requestedDisk?'<em>'+t('退盘','Eject')+'</em>':ico('arrow-right')}
    </button>`).join('')}</div>`
 d.onclick=e=>{
   const btn=e.target.closest('[data-index]')
   if(btn){
     if(current!=='jam'){d.close();return}
     d.close()
     pickDisk(+btn.dataset.index)
     title.focus()
     title.scrollIntoView({block:'nearest'})
   }else if(e.target.closest('.dismiss')||e.target===d)d.close()
 }
 d.onclose=()=>d.remove()
 document.body.append(d)
 d.showModal()
 // Let the activation finish before announcing the number of disks.
 setTimeout(()=>{
   if(!d.open||document.activeElement!==d.querySelector('.dismiss'))return
   const suffix=document.createElement('span')
   suffix.className='sr'
   suffix.textContent=t('，共 ', ', ')+count
   d.querySelector('h2').append(suffix)
 },320)
 d.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'})
}
function paintMoment(animate){
 const row=chapter()
 const state=row.scenes[+reverse]
 const story=t(...state.story)
 const caption=t(...state.action)
 const object=t(...state.object)
 $('#memory').textContent=story
 $('#speak').textContent=t(...row.name)+' · '+object+t('。','. ')+story
 $('#playMoment').innerHTML=knob(reverse?'arrow-counter-clockwise':row.icon)+'<span>'+caption+'</span>'
 $('#playMoment').setAttribute('aria-label',caption+' · '+object)
 if(row.id==='bridge')$('#playMoment').title=t('波形为演示，不会录音','Illustrated waveform. No audio is recorded.')
 else $('#playMoment').removeAttribute('title')
 $('#original').innerHTML=state.links.map(k=>typeof k==='string'?ref(k):go(k[0],t(k[1],k[2]))).join('')
 if(animate&&!still&&!fallback){
  const el=$('#memory')
  el.getAnimations().forEach(a=>a.cancel())
  el.animate([{opacity:.48,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'ease-out'})
 }
 history.replaceState({...history.state,at},'','#'+route())
 syncLanguage()
 setDialLink()
 if(fallback)flatScene('archive')
}
function playMoment(){
 if(current!=='archive')return
 reverse=!reverse
 render?.playMoment()
 paintMoment(true)
}
function showMoment(i,first=false,back=false){
 if(current!=='archive')return
 if(closeup&&!first)inspect()
 at=modulo(i)
 reverse=back
 const {dates,name,role}=chapter()
 objectTitle(t(...name))
 title.dataset.chapter=curId()
 $('#role').textContent=t(...role)
 $('#when').textContent=t(...dates)
 $('#step').textContent=two(at+1)+' / '+two(appointments.length)
 $$('.trackbar button').forEach((n,i)=>n.setAttribute('aria-current',i===at?'step':'false'))
 paintMoment(false)
 if(!first)render?.setIndex(at)
}

const queries=[
 [t('五分钟够讲什么？','What fits in five minutes?'),
  t('讲一个让你踩过坑的 bug 就够了。WAVE SUMMIT 那天，我拉了五位飞桨社区的朋友每人做五分钟闪电分享，不设评委也不打分。刚把话筒转向台下，真有两位听众举手上台——一位自称「老程序员」的大哥聊他从零转学 AI，另一位年轻同学笑着感谢带他入门的引路人。那是我主持过最松弛的一场活动。','One bug you wrestled with is plenty. At WAVE SUMMIT I invited five PaddlePaddle contributors to do five-minute lightning talks—no judges, no scores. When I opened the mic to the room, two attendees walked right up: a self-described “old-school programmer” learning AI from scratch, and a student thanking the mentor who got him started. Easily the most relaxed stage I have ever hosted.'),['talks']],
 [t('只有一张 V100，能打卡吗？','Can a V100 run the warmup?'),
  t('当时社区发起了 FastDeploy 编译热身打卡活动，想让新人先亲手把推理框架从源码编通。但不少同学手头只有老款 V100（SM70 架构），不支持新卡的那些特性，连热身第一步都跑不过。我干脆自己照着环境踩了一遍，改了 44 个文件补齐编译与运行时兼容（PR #6306），又写了份 V100 专用热身教程挂到打卡帖置顶，让老卡也能顺利打卡。','We ran a FastDeploy source-build warmup check-in so newcomers could compile the inference framework hands-on. Plenty of folks only had an older V100 (SM70), which lacks newer GPU features and broke on step one. I walked through the build myself, patched 44 files for compile and runtime fallback (PR #6306), and pinned a dedicated V100 warmup guide so older cards could finish the check-in too.'),['v100','v100Warmup','v100Guide']],
 [t('在北京怎么认出你？','How do I spot you in Beijing?'),
  t('我平时常泡在 AAIF 北京站和各种开源 Meetup、黑客松里——2026 年 12 月 12 日北京站首场线下聚会的下午场就是我主持的。下回在线下见到留长发的那个，直接过来打个招呼就行。','I hang out around AAIF Beijing, open-source meetups, and hackathons—I hosted the afternoon session at our first Beijing meetup on December 12, 2026. Next time you spot the guy with long hair in the room, come say hi.'),['aaif','meetup']]
]
const micPrompt=()=>t('挑一张，问我吧','Pick a question')
function questionHint(i=hotCard){
 hotCard=i
 if(current!=='mic')return
 $$('.questions button').forEach((el,k)=>el.classList.toggle('pointed',i===k))
 const hint=i>=0?(i===heldCard&&requested===i?t('点一下，放回桌上','Tap to put it back'):queries[i][0]):
   requested!==heldCard&&requested>=0?t('正在看第 '+(requested+1)+' 个问题','Reading question '+(requested+1)):micPrompt()
 const el=$('.gestures span')
 if(el.textContent!==hint)el.textContent=hint
}
const narration=localReader(cn,speaking=>{
 render?.speaking(speaking)
 updateListen()
},()=>notice(t('朗读暂时不可用，回答在下方。','Voice unavailable. The answer is on the page.')))
function updateListen(){
 const btn=$('#listen')
 if(!btn)return
 btn.hidden=!narration.active&&!narration.available
 btn.disabled=requested!==heldCard
 btn.innerHTML=knob(narration.active?'pause':'speaker-simple-high')+(narration.active?t('停止朗读','Stop reading'):t('听回答','Listen'))
}
function answerQuestion(i){
 if(current!=='mic'||requested!==i)return
 heldCard=i
 if(i>=0)question=i
 relate()
 $$('.questions button').forEach((el,k)=>{
   el.setAttribute('aria-pressed',k===question)
   el.classList.remove('pending')
 })
 const el=$('#answer')
 const [q,reply,urls]=queries[question]
 el.innerHTML=`<span class="sr">${q}</span><p>${reply}</p>`
 const list=Array.isArray(urls)?urls:[urls]
 $('#question-links').innerHTML=list.map(u=>ref(u)).join('')+go('contact',t('我也想问','Ask a question'))
 el.setAttribute('aria-busy','false')
 updateListen()
 questionHint()
 if(fallback)flatScene('mic')
 if(location.hash!=='#'+route())history.replaceState(history.state,'','#'+route())
 syncLanguage()
}
function ask(i,fromTable=true){
 if(current!=='mic')return
 if(i===heldCard&&i===requested&&fromTable)i=-1
 if((requested===i&&i!==heldCard)||(i<0&&requested<0))return
 narration.stop()
 requested=i
 $$('.questions button').forEach((el,k)=>el.classList.toggle('pending',k===i))
 $('#answer').setAttribute('aria-busy','true')
 updateListen()
 questionHint()
 if(fallback||!render)answerQuestion(i)
 else render.respond('mic',i)
}
function nextQuestion(n){
 ask(((requested<0?question:requested)+n+queries.length)%queries.length,false)
}
const oldSite=()=>{
 const dest=new URL((cn?'../':'./')+'then/',location.protocol==='file:'?'https://mattheliu.github.io/'+(cn?'zh/':''):location.href)
 if(!cn)dest.searchParams.set('from','en')
 if(still)dest.searchParams.set('still','1')
 return dest.href
}
const projectName=i=>i<0?t('软盘盒','Disk box'):t(library[i].cn,library[i].en)
const loadedDisk=i=>t('已打开第 '+(i+1)+' 张软盘，'+projectName(i)+'。','Opened disk '+(i+1)+' of '+library.length+', '+projectName(i)+'.')
const diskPrompt=()=>usingTouch?t('长按预览，轻点读盘','Hold to preview, tap to load'):t('悬停预览，点击读盘','Hover to preview, click to load')
function stepDisk(n){
 const count=library.length
 pickDisk(requestedDisk<0?(n>0?0:count-1):(requestedDisk+count+n)%count)
}
const photoPrompt=()=>t('点张照片，拿起来看','Pick a print to see it up close')
function photoHint(i=hotPhoto){
 hotPhoto=i
 if(current!=='photos')return
 const moving=chosenPhoto!==heldPhoto
 const target=i>=0?i:chosenPhoto
 const label=target<0?'':t(photos[target][3],photos[target][4])
 $('.gestures span').textContent=i>=0?
   (i===heldPhoto&&!moving?t('点一下看大图','Tap to enlarge'):two(i+1)+' · '+label):
   moving&&chosenPhoto>=0?t('正在拿 · ','Picking up · ')+(cn?label:two(chosenPhoto+1)):
   heldPhoto>=0?t('点手里的照片看大图','Tap the print in my hand to enlarge'):photoPrompt()
}
function showPhoto(i){
 if(current!=='photos'||chosenPhoto!==i)return
 heldPhoto=i
 if(i>=0)pic=i
 const [id,,,a,b,zh,en,zhStory,enStory]=photos[pic]
 const image=$('#enlarge img')
 image.alt=t(zh,en)
 if(image.getAttribute('src')!==img('life-'+id+'.jpg'))image.src=img('life-'+id+'.jpg')
 $('#caption').innerHTML=`<small>${two(pic+1)} / ${two(photos.length)}</small> <span class="voice">${t(a,b)}</span>`
 const note=$('#photo-story')
 if(note)note.textContent=t(zhStory||'',enStory||'')
 $('#caption').setAttribute('aria-busy','false')
 $('#enlarge').setAttribute('aria-label',t('看大图，','Enlarge ')+t(a,b))
 photoHint()
 if(fallback)flatScene('photos')
 if(location.hash!=='#'+route())history.replaceState(history.state,'','#'+route())
 syncLanguage()
}
function pickPhoto(i){
 if(current!=='photos'||i===chosenPhoto)return
 chosenPhoto=i
 $('#caption').setAttribute('aria-busy','true')
 photoHint()
 if(fallback||!render)showPhoto(i)
 else render.respond('photos',i)
}
function stepPhoto(delta){
 const count=photos.length
 pickPhoto(((chosenPhoto<0?pic:chosenPhoto)+delta+count)%count)
}
// The label may change on every hover. Only the drive's read callback can
// publish the story, URL and timeline destination for the new disk.
function diskHint(i=hotDisk){
 if(current!=='jam')return
 hotDisk=loadingDisk?-1:i
 if(hotDisk<0)$('#deskChoice').replaceChildren()
 const n=loadingDisk?requestedDisk:hotDisk>=0?hotDisk:track
 const item=library[n]
 const open=!loadingDisk&&track>=0&&n===track
 const state=loadingDisk?'loading':open?'read':item?'preview':'box'
 const story=$('#story'),lead=$('#disk-lead'),stamp=$('#position')
 if(story.dataset.disk!==String(n)||story.dataset.mode!==state){
   story.dataset.disk=n
   story.dataset.mode=state
   if(title.textContent!==projectName(n))objectTitle(projectName(n))
   title.dataset.disk=item?.id||'box'
   title.removeAttribute('aria-label')
   const intro=item?t(item.zhIntro,item.enIntro):t(
     '前十一张装着我做过的项目，点下面精选或直接抽盘都能读；最前面那张紫色的，是我以前的主页。',
     'Eleven projects in the box—pick a highlight below or pull any disk. The purple disk out front holds my old homepage.')
   if(lead.textContent!==intro)lead.textContent=intro
   stamp.innerHTML=item?
      `<i style="--shell:${item.color}" aria-hidden="true"></i><span>${two(n+1)} / ${library.length}</span><time>${item.year}</time>`:
      sectionMark(3,name('jam'))
   const active=document.activeElement
   if((!open&&$('#disk-detail').contains(active))||
      (state!=='box'&&$('#past-shortcut').contains(active)))title.focus()
   $('#disk-detail').hidden=!open
   $('#past-shortcut').hidden=state!=='box'
   story.setAttribute('aria-busy',String(loadingDisk))
 }
 const note=loadingDisk?(n<0?t('正在退盘','Ejecting'):t('正在读盘','Loading disk')+' '+two(n+1)):
   hotDisk>=0?(hotDisk===track?t('点空槽退盘','Tap the empty slot to eject'):
   usingTouch?t('松手放回，轻点读盘','Release to return, tap to load'):t('点击读盘','Click to load')):
   library[track]?.id==='past'?t('点电脑打开旧主页，点空槽退盘','Tap the computer to visit my old site, or the empty slot to eject'):
   track>=0?t('点另一张换盘，点空槽退盘','Choose another disk, or tap the empty slot to eject'):diskPrompt()
 const el=$('.gestures span')
 if(el.textContent!==note)el.textContent=note
 return hotDisk
}
function pickDisk(i){
 if(current!=='jam'||!commitDisk)return
 if(i>=0&&i===track&&requestedDisk===i)i=-1
 if(i===requestedDisk){
   if(!loadingDisk){render?.pointDisk(-1);diskHint(-1)}
   return
 }
 requestedDisk=i
 $('#diskStatus').textContent=''
 loadingDisk=true
 diskHint(-1)
 if(!render||fallback)commitDisk(i)
 else render.respond('jam',i)
}

// Native controls occupy the physical label positions. WebGL handles the
// mouse ray; focus, screen readers and the still image use the same slots.
function mountSlots(){
 const pad=document.createElement('div')
 pad.className='disk-slots'
 pad.setAttribute('role','group')
 pad.setAttribute('aria-label',t('软盘盒','Disk box'))
 const buttons=library.map((item,i)=>{
   const b=document.createElement('button')
   b.setAttribute('aria-label',two(i+1)+' · '+projectName(i))
   b.setAttribute('aria-controls','story')
   b.onclick=()=>pickDisk(i)
   const point=n=>{
     if(fallback)diskHint(n)
     else render?.pointDisk(n)
   }
   b.onpointerenter=e=>{if(fallback&&e.pointerType!=='touch')point(i)}
   b.onpointerleave=()=>{if(fallback)point(-1)}
   b.onfocus=()=>{if(b.matches(':focus-visible'))point(i)}
   b.onblur=()=>point(-1)
   pad.append(b)
   return b
 })
 // On a small still image, present the box as one control. A direct tap
 // on a printed label still works, and keyboard activation opens the list.
 const box=document.createElement('button')
 box.className='compact-box'
 box.setAttribute('aria-label',t('软盘盒，选一张盘','Disk box, pick a disk'))
 library.forEach((_,i)=>{
   const label=document.createElement('span')
   label.dataset.slot=i
   label.onpointerenter=e=>{if(e.pointerType!=='touch')diskHint(i)}
   label.onpointerleave=()=>diskHint(-1)
   box.append(label)
 })
 box.onclick=e=>{
   const slot=e.target.dataset.slot
   if(e.detail&&slot!=null)pickDisk(+slot)
   else openDiskPicker()
 }
 pad.append(box)
 $('.neighbors').after(pad)
 return buttons
}
function browseDisk(delta){
 const slots=$$('.disk-slots button[aria-controls]')
 const focused=slots.indexOf(document.activeElement)
 const start=focused>=0?focused:hotDisk>=0?hotDisk:requestedDisk
 const i=start<0?(delta>0?0:slots.length-1):(start+slots.length+delta)%slots.length
 if(slots[i].getClientRects().length)slots[i].focus()
 else $('#deskChoice').textContent=two(i+1)+' · '+projectName(i)
 // Focus can already be here after a pointer preview or a cancelled load.
 if(fallback)diskHint(i)
 else render?.pointDisk(i)
}
const cards={
 about(){
  heading(t('嗨，我是卓鑫','Hi, I’m Leon'),t('卓鑫','Leon'))
  paper.innerHTML=`<p>${t('以前我把个人主页叫《外星人的地球探索日志》，签名是「乱点技能树，什么都尝试」。爱拍重庆的老茶馆，自己在家调过一杯叫「冰与火之歌」的鸡尾酒，歌单里摇滚和古典挨着放，现实里留着一头长发。','My old site was called “An Alien’s Earth Log,” with a tagline about investing in a completely random skill tree. I photograph old teahouses in Chongqing, mix layered cocktails at home (my favorite is “A Song of Ice and Fire”), jump from rock to classical on the same playlist, and wear my hair long.')}</p>
  <p>${t('真正把我留进开源这行的，是大三那年的一件小事：我从飞桨黑客松任务单里挑了个训练报错，翻半天源码把问题稳定复现并归因，提了人生第一个被合入的“大”PR（#12140）。半年后进百度参与 PaddlePaddle 开源社区建设，从领任务单的新人，变成了写任务单、办黑客松、给别人递话筒的人。','What hooked me on open source started small in college: I picked a PaddleOCR training bug off the hackathon list, spent hours digging through source code to reproduce it reliably and trace the root cause, and landed my first “big” PR (#12140). Six months later I joined Baidu to help build the PaddlePaddle community—going from picking tasks to writing them, running hackathons, and handing newcomers the mic.')}</p>
  <p>${t('现在我主要做 PaddlePaddle DevRel 和大模型游戏开发能力的评估；工作之外和朋友运营北京开源社区（AAIF、OMDSH），顺手写点无障碍工具和小游戏展厅。说白了，我就喜欢把技术门槛拆低一点，让下一个刚来的人别像我当年一样卡住。','Today I focus on PaddlePaddle DevRel and evaluating how well models build games. Outside work I help run Beijing open-source communities (AAIF, OMDSH) and tinker with accessibility tools and web arcades. Mostly I like lowering the first step so the next newcomer does not get stuck where I did.')}</p>
  <button id="goggles" class="dial-action">${knob('sunglasses')}<span>${goggles?t('把墨镜戴回去','Shades down'):t('推起墨镜打个招呼','Lift my shades')}</span></button><div class="refs">${ref('git')}${ref('aaif')}${go('jam/past',t('以前的我','Past Me'))}${go('jam/openaigames',t('去游戏展厅','Visit the arcade'))}</div>`
  $('#goggles').onclick=salute
 },
 code(){
  heading(t('谁修好了这个 bug？','Who fixed the bug?'),t('bug？','the bug?'))
  const credits=[
   [t('代码提交','Commit'),t('提交补丁与共同作者（Commit & Co-author）','Submitted the patch & co-authored commits')],
   [t('问题报告','Issue'),t('稳定复现报错并写清 Issue 步骤','Reproduced the bug reliably & filed the issue')],
   [t('代码评审','Review'),t('逐行 Review，拦下漏掉的边界情况','Caught an edge case in pull-request review')],
   [t('社区答疑','Discuss'),t('在 Discussion 讨论区帮新人排雷','Unblocked people in community discussions')]
  ]
  const label=all=>all?t('只看代码提交','Show commits only'):t('展开全部四类署名','Show all four roles')
  const method=all=>all?t('按 OpenDAL 的方式署名','OpenDAL credits'):t('默认榜单 · 只看提交','Default · commits only')
  paper.innerHTML=`<p>${t('在开源社区待久了，我觉得 GitHub 默认的贡献者榜单有点偏心：有人花半天复现写了长长的 Issue，有人熬夜审了三轮 PR，有人在讨论区帮人排雷——可最后榜单上，往往只记了最后提 Commit 的那一个人。','Spend enough time in open source and the default contributor graph starts feeling lopsided: someone spends hours reproducing a bug, another reviews three drafts of the fix, someone else unblocks newcomers in discussions—yet only the final committer gets listed.')}</p>
   <div class="credits">
     <div class="codebar"><span>${t('署名的范围','Credited work')} · <span id="creditsMode">${method(false)}</span></span><span id="creditsCount">01 / 04</span></div>
     <ul id="creditsList" role="list">${credits.map(([who,what],i)=>`<li><span>${what}</span><b${i?' hidden':''}>${who}</b>${i?'<i aria-hidden="true">—</i>':''}</li>`).join('')}</ul>
     <button id="creditsToggle" aria-expanded="false" aria-controls="creditsList" class="dial-action">${knob('plus')}<span>${label(false)}</span></button>
     <span role="status" id="creditsStatus" class="sr"></span>
   </div>
   <p>${t('于是我给 Apache OpenDAL（一个开源数据访问层项目）提了 PR #9439，把这四类贡献全都请进了官网贡献者页——一人一张卡片，标出首次发版标签，不排第一第二。','So I built Apache OpenDAL’s contributors page (PR #9439) to credit all four—one card per person, tagged with their first release, with zero rankings.')}</p>
   <div class="refs">${ref('opendal')}${ref('cards')}</div>`
  const toggle=$('#creditsToggle')
  toggle.onclick=()=>{
    allCredits=!allCredits
    const all=allCredits
    toggle.setAttribute('aria-expanded',String(all))
    toggle.innerHTML=knob(all?'minus':'plus')+'<span>'+label(all)+'</span>'
    $('#creditsMode').textContent=method(all)
    $('#creditsCount').textContent=all?'04 / 04':'01 / 04'
    $$('#creditsList li + li b').forEach(node=>node.hidden=!all)
    $('#creditsStatus').textContent=method(all)+'. '+credits.slice(0,all?4:1).map(([who,what])=>who+' '+what).join(t('。','. '))
    if(fallback)flatScene("code")
    render?.credits(all)
    render?.respond('code',all)
  }
 },
 mic(){
  heading(t('聊聊社区','Community Q&A'),t('社区','Q&A'))
  paper.innerHTML=`<div class="questions" role="group" aria-label="${t('选一个问题','Choose a question')}">${queries.map(([q],i)=>`<button aria-controls="answer"><b aria-hidden="true">${two(i+1)}</b><span>${q}</span> ${ico('arrow-right')}</button>`).join('')}</div>
    <div id="answer" aria-live="polite" aria-atomic="true"></div><button id="listen" class="dial-action" hidden></button><div class="refs" id="question-links"></div>`
  $('#listen').onclick=()=>narration.toggle(queries[question][1])
  hotCard=-1
  requested=question>0?question:-1
  answerQuestion(requested)
  $$('.questions button').forEach((b,i)=>{
    b.onclick=()=>ask(i,false)
    b.onpointerenter=e=>{if(e.pointerType==='mouse')render?.pointQuestion(i)}
    b.onpointerleave=()=>render?.pointQuestion(-1)
    b.onfocus=()=>{if(b.matches(':focus-visible'))render?.pointQuestion(i)}
    b.onblur=()=>render?.pointQuestion(-1)
  })
 },
 jam(){
  const picks=[['bridge',t('声桥','Voice Bridge')],['silicon','silicon-ocr'],['ether','ETHER'],['opendal','OpenDAL']]
  paper.innerHTML=`<button id="pickDisk">${ico('list')}${t('选一张盘','Pick a disk')}</button><div id="diskStatus" class="sr" role="status" aria-live="polite" aria-atomic="true"></div><div id="story"><p id="disk-lead" class="voice"></p><div class="refs" id="past-shortcut">${picks.map(([id,lbl])=>go('jam/'+id,lbl)).join('')}${go('jam/past',t('第 12 张盘 · 以前的我','Disk 12 · Past Me'))}</div><div id="disk-detail" hidden></div></div>`
  $('#pickDisk').onclick=openDiskPicker
  let diskNotice
  const buttons=mountSlots(),status=$('#diskStatus')
  hotDisk=-1
  loadingDisk=false
  requestedDisk=track
  commitDisk=i=>{
    if(current!=='jam'||requestedDisk!==i)return
    const inserted=loadingDisk,previous=track
    loadingDisk=false
    track=i
    const record=library[i],detail=$('#disk-detail')
    relate()
    buttons.forEach((el,k)=>{
      el.setAttribute('aria-pressed',i===k)
      if(i===k)el.setAttribute('aria-description',t('再按一次退盘','Press again to eject'))
      else el.removeAttribute('aria-description')
    })
    if(record){
      const out=record.id==='past'?
       `<a class="earth-log" href="${oldSite()}">${t('翻翻地球探索日志','Open the Earth Log')} ${ico('arrow-right')}</a>`:
       record.links.map(k=>ref(k)).join('')
      detail.innerHTML=`<p>${t(record.zhBody,record.enBody)}</p><div class="refs">${out}</div>`
    }else detail.replaceChildren()
    diskHint(-1)
    // Announce only a completed drive operation, never a hover preview.
    if(inserted){
      const message=record?loadedDisk(i):
        previous>=0?t('已退出“'+projectName(previous)+'”，回到软盘盒。','Ejected '+projectName(previous)+'. Back to the disk box.'):t('已回到软盘盒。','Back to the disk box.')
      const origin=document.activeElement
      clearTimeout(diskNotice)
      diskNotice=setTimeout(()=>{
        if(!status.isConnected||loadingDisk||track!==i||document.activeElement!==origin)return
        // Safari may send a slot's activation through to the canvas.
        // Keep the result in reading order without taking focus back from another control.
        if(origin===canvas&&hotDisk<0){
          title.setAttribute('aria-label',message)
          title.focus({preventScroll:true})
        }else status.textContent=message
      },320)
    }
    if(inserted&&record&&!still&&!fallback){
      detail.animate([{opacity:.18,transform:'translateY(-5px)'},{opacity:1,transform:'translateY(0)'}],{duration:315,easing:'cubic-bezier(.16,.74,.28,1)'})
    }
    if(fallback)flatScene('jam')
    if(location.hash!=='#'+route())history.replaceState(history.state,'','#'+route())
    syncLanguage()
  }
  commitDisk(track)
 },
 photos(){
   heading(t('相机里有这几张','On my camera'),t('这几张','camera'))
   paper.innerHTML=`<figure class="photo"><button id="enlarge" title="${t('看大图','View larger')}" aria-label="${t('看大图','View larger')}"><img alt=""></button>
    <figcaption>
      <span id="caption" aria-live="polite"></span>
      <div><button id="prevPic" aria-label="${t('上一张','Previous photo')}">${ico('arrow-left')}</button>
      <button id="nextPic" aria-label="${t('下一张','Next photo')}">${ico('arrow-right')}</button></div>
    </figcaption></figure><p id="photo-story" class="photo-story"></p>`
   hotPhoto=-1
   chosenPhoto=pic>0?pic:-1
   showPhoto(chosenPhoto)
   $('#prevPic').onclick=()=>stepPhoto(-1)
   $('#nextPic').onclick=()=>stepPhoto(1)
   $('#enlarge').onclick=()=>{
    if($('dialog[open]'))return
    const d=document.createElement('dialog')
    d.setAttribute('aria-label',$('.photo img').alt)
    d.innerHTML=`<button aria-label="${t('关闭大图','Close photo')}">${ico('x')}</button>`
    d.append($('.photo img').cloneNode(true));body.append(d)
    d.showModal()
    d.onclick=()=>d.close()
    d.onclose=()=>d.remove()
   }
   let start=null
   const figure=$('.photo')
   figure.ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
   figure.ontouchend=e=>{
     if(!start)return
     const final=e.changedTouches[0],dx=final.clientX-start.clientX
     if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(final.clientY-start.clientY)*1.3){
       if(e.cancelable)e.preventDefault()
       stepPhoto(dx>0?-1:1)
     }
     start=null
   }
 },
 archive(){
   paper.innerHTML=`<span id="speak" class="sr" role="status"></span>
    <p id="role" class="voice"></p><p id="memory"></p>
    <div class="chapter-actions"><button id="playMoment" class="dial-action" aria-controls="memory"></button><div id="original" class="refs"></div></div>`
  $('#playMoment').onclick=playMoment
 },
 contact(){
   heading(t('给我写封信','Drop me a line'),t('写封信','a line'))
   paper.innerHTML=`<p>${t('想一起办场黑客松、聊聊开源社区或 AI 写游戏评估，或者有个好玩的项目想让我看看，直接发邮件就行。要是正好卡在某个 bug 上，顺手把仓库链接也贴过来。','Planning a hackathon, building open-source tools, or curious about AI game-dev evaluation? Send me a note—and if you are stuck on a bug, drop the repo link right in.')}</p>
    <div class="mail"><a href="mailto:${mail}" class="dial-action">${knob('envelope-simple')}<span class="slant">${mail}</span></a><button id="copy" aria-label="${t('复制邮箱','Copy email')}">${ico('copy')}</button></div>
    <div class="refs">${ref('git')}${ref('linkedin')}${ref('x')}${ref('aaif')}</div>`
   $('#copy').onclick=async e=>{
     try{await navigator.clipboard.writeText(mail);if($('#copy'))$('#copy').innerHTML=ico('check');notice(t('邮箱已复制','Email copied'))}
     catch{const r=document.createRange();r.selectNodeContents($('.mail a'));getSelection().removeAllRanges();getSelection().addRange(r);notice(t('已选中邮箱，请复制。','Address selected. Copy it to your clipboard.'))}
   }
 }
}
function notice(msg){
 clearTimeout(timer)
 $('#notice').textContent=msg;$('#notice').hidden=false
 timer=setTimeout(()=>$('#notice').hidden=true,3100)
}
function highlight(key){
 if(!key||!name(key)||current||$('.tag').dataset.key!==key) $('.tag').replaceChildren()
 index.forEach(el=>el.classList.toggle('active',(current||key)===el.dataset.open))
}
function describe(key){
 const line={
   plant:t('小机器人伸出手，一只蝴蝶落在它手心。','A butterfly lands on the robot’s outstretched hand.'),
   leaf:t('蝴蝶回到了叶子上。','The butterfly returns to the leaves.'),
   mic:t('小机器人走到麦克风旁，侧过头来听，电脑上跳出一个音符。','The robot walks over to the mic and leans in to listen. A note appears on the monitor.'),
   photos:t('小机器人走过去，双手举起相机，拍了一张照片。','The robot walks over, picks up the camera and takes a photo.'),
   jam:t('小机器人掀开了软盘盒的盖子。','The robot lifts the lid of the disk box.'),
   code:t('小机器人跑到键盘前，在屏幕上打了个 HI。','The robot runs to the keyboard and types HI.'),
   about:t('小机器人跳起来，挥了挥手。','The robot jumps up and waves.'),
   light:t('天暗了，小机器人闭上眼睛，伸了个懒腰。','The light dims and the robot stretches.'),
   day:t('天亮了，小机器人抬手挡了挡光。','Daylight returns. The robot lifts a hand to shade its eyes.'),
   archive:t('小机器人指向了转盘边缘。','The robot points at the rim of the desk.')
 }[key]
 if(line&&!current)$('#deskChoice').replaceChildren(line)
}
function showLabel(key){
 if(!key||current||!name(key))return
 const tag=$('.tag')
 if(tag.dataset.key!==key||!tag.textContent){
   tag.innerHTML=(key==='jam'?t('软盘盒 · '+library.length+' 张盘','Disk box · '+library.length+' disks'):name(key))+(['light','plant'].includes(key)?'':' '+ico('arrow-up-right'))
   tag.dataset.key=key
   tag.style.left=tag.style.top=''
 }
}
// Rapidly crossing the whole desk can alternate large, contrasting stills.
// Keep normal taps immediate. In a burst, show the last destination requested.
let pendingView
const recentViews=[]
function cancelPendingView(){clearTimeout(pendingView)}
for(const event of ['pointerdown','keydown','pagehide'])addEventListener(event,cancelPendingView,true)
function choose(key,fromHistory=false,initial=false){
 cancelPendingView()
 const [kind,slug]=key.split('/')
 if(!fromHistory&&kind&&kind!==current){
   const now=performance.now()
   while(recentViews.length&&now-recentViews[0]>=360)recentViews.shift()
   if(recentViews.length>=2){
     pendingView=setTimeout(()=>choose(key),Math.ceil(360-(now-recentViews[0])))
     return
   }
   recentViews.push(now)
 }
 if(kind==='mic'){
   if(slug||fromHistory||current!=='mic')question=Math.max(0,topics.indexOf(slug))
   key='mic'
 }
 if(kind==='photos'){
   if(slug||fromHistory||current!=='photos')pic=Math.max(0,photos.findIndex(e=>e[0]===slug))
   key='photos'
 }
 if(kind==='jam'){
   const target=library.findIndex(e=>e.id===slug)
   if(current==='jam'&&!fromHistory){
     if(target!==requestedDisk)pickDisk(target)
     return
   }
   track=target
   key='jam'
 }
 if(kind==='archive'){
    const dest=fromHistory&&requestedMoment?requestedMoment:key.slice(8)
    if(fromHistory)requestedMoment=''
    const [id,face]=resolvePath(dest||chapterPath()).split('/')
    at=inDial(id)
    reverse=face===chapter().side
    key=kind
    if(current===key&&!initial){if(closeup)inspect();showMoment(at,false,reverse);if(!fromHistory)window.scrollTo({top:0,behavior:'instant'});return}
 }
 if(current===key&&!fromHistory){if(!key)render?.reset();return}
 const previous=history.state||{}
 if(!Object.prototype.hasOwnProperty.call(cards,key))key=''
 if(!fromHistory){
   if(key===current)return
   const depth=previous.depth||0
   if(key==='archive'&&backTo&&previous.parent){
     if(slug&&'archive/'+chapterPath()!==backTo)requestedMoment=chapterPath()
     history.back()
     return
   }
   if(!key){
     if(depth>0&&previous.desk&&!previous.baseDeep){history.go(-depth);return}
     history.replaceState({desk:true,depth:0,at},'',location.href.split('#')[0])
     backTo=''
   }else{
     if(!current)lastLink=document.activeElement
     const start=!current||current==='archive'
     backTo=key==='archive'?'':current==='archive'?route():backTo
     const target=key==='archive'?key+'/'+chapterPath():key
     history[start?'pushState':'replaceState']({
       desk:true,parent:backTo,depth:depth+(start?1:0),at,baseDeep:!!current&&(previous.baseDeep||!depth)
     },'','#'+target)
   }
 }else{
   backTo=key&&key!=='archive'&&previous.parent||''
 }
 // Measure the old layout before changing either grid. Deep links and
 // reduced motion always render directly in the destination composition.
 const crossing=render&&!fallback&&!still&&!initial&&current!==key
 const source=crossing?render.measurePassage(deskStage()):null
 narration.stop()
 current=key
 $('#deskChoice').replaceChildren()
 $('.disk-slots')?.remove()
 const resetLabel=key==='jam'?t('退盘，重置视角','Eject and reset the view'):key==='mic'?t('放回卡片，重置视角','Put the card down and reset the view'):key==='photos'?t('放回照片，重置视角','Put the photo back and reset the view'):t('重置视角','Reset view')
 $('.reset').title=resetLabel
 $('.reset').setAttribute('aria-label',resetLabel)
 closeup=false
 const has=Boolean(key)
 body.classList.toggle('open',has)
 body.dataset.view=key
 for(const el of [...index,...$$('header [data-open]')]){
   if(key&&el.dataset.open.split('/')[0]===key)el.setAttribute('aria-current','page')
   else el.removeAttribute('aria-current')
 }
 $('.signature').setAttribute('aria-label',has?t('回首页','Home'):t('刘卓鑫，首页','Zhuoxin Liu, home'))
 syncLanguage()
 canvas.setAttribute('aria-label',key==='archive'?t('经历盘','Experience dial'):key?name(key)+t('，用左右方向键转动模型。',', use arrow keys to rotate.'):deskHint)
 reader.hidden=!has
 const id=sections.indexOf(key)
 const visual=deskStage()
 nearbyLinks(visual,$('.neighbors'),cn,key=>render?.pointNeighbor(key))
 if(has){
   if(['code','mic','jam','photos'].includes(key))canvas.setAttribute('aria-label',name(key)+t('。左右键旋转，回车操作物件，空格和机器人打招呼。','. Arrow keys rotate, Enter uses the object, Space greets the robot.'))
   if(key==='mic')canvas.setAttribute('aria-label',t('三张提问卡。左右键切换问题，回车拿起或放回，空格和机器人打招呼。','Three question cards. Use the arrow keys to choose one, Enter to pick it up or put it back, Space to wave.'))
   if(key==='photos')canvas.setAttribute('aria-label',t('桌上有三张照片。左右键选照片，回车拿起或放大，空格和机器人打招呼。','Three prints. Arrow keys select a photo, Enter picks it up or enlarges it, Space greets the robot.'))
   if(key==='jam')canvas.setAttribute('aria-label',t('软盘盒。左右键预览，回车读盘，再按一次退盘。','Disk box. Arrow keys preview a project. Press Enter to load or eject a disk.'))
   $('#position').innerHTML=id>=0?sectionMark(id,labels[id]):name(key)
   title.removeAttribute('aria-label')
   title.removeAttribute('data-disk')
   title.removeAttribute('data-chapter')
   allCredits=false
   cards[key]()
   const to=sections[(id+1)%5]
   turn.innerHTML=id>=0?go(to,t('下一件','Next')+' · '+name(to)):go(key==='archive'?'contact':'about',key==='archive'?t('联系我','Contact'):name('about'))
   const article=reader.querySelector('article')
   if(key==='archive'){
     $('#position').innerHTML='<span id="step" class="mark-index"></span><time class="mark-text" id="when"></time>'
     turn.innerHTML=`<div class="trackbar" role="group" aria-label="${t('五段经历','Five chapters')}">${appointments.map(({name,dates,tab},i)=>'<button aria-label="'+t(...tab)+' · '+t(...name)+' '+t(...dates)+'" data-number="'+i+'"><i></i>'+t(...tab)+'</button>').join('')}</div>
       <div class="nudge"><button id="prevEvent">${ico('arrow-left')}${t('上一段','Previous')}</button><button id="nextEvent">${t('下一段','Next')}${ico('arrow-right')}</button></div>`
     $$('.trackbar button').forEach((btn,i)=>btn.onclick=()=>showMoment(i))
     $('#prevEvent').onclick=()=>showMoment(at-1)
     $('#nextEvent').onclick=()=>showMoment(at+1)
     showMoment(at,true,reverse)
   }else if(id>=0){
     if(!backTo)turn.insertAdjacentHTML('beforeend',go(dialRoute(),t('转到经历盘','Go to timeline')))
   }
   article.scrollTop=0
   title.focus({preventScroll:true})
   if(!still&&!initial&&!crossing)paper.animate([{opacity:.35,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:450,easing:'ease-out'})
   $('.gestures span').textContent=({
     photos:photoPrompt(),
     code:t('点电脑，切换署名方式','Tap the computer to switch credits'),
     mic:micPrompt(),
     jam:diskPrompt(),
     about:goggles?t('点击放下墨镜','Tap to lower the shades'):t('点一下，推起墨镜','Tap to lift the shades'),
     archive:t('转外圈选经历，点中间看细节','Turn the rim, tap the object')
   })[key]||t('拖动查看细节','Drag to inspect')
   if(key==='photos')photoHint()
   if(key==='jam')diskHint()
 }else{
   if(lastLink?.isConnected)lastLink.focus({preventScroll:true})
   else if(!initial)$('.signature').focus({preventScroll:true})
   deskCaption()
 }
 if(document.scrollingElement.scrollTop>0)window.scrollTo({top:0,behavior:'instant'})
 if(fallback||!render)syncPreview(visual)
 setDialLink()
 viewButtons()
 if(render)render.choose(visual,initial,pic,track,allCredits,heldCard,source)
 else if(!fallback&&key)bootScene()
 highlight('')
}
function mark(id,icon,hint){
 const b=$(id);b.innerHTML=ico(icon);b.title=hint;b.setAttribute('aria-label',hint)
}
let changedAt=-1000
function toggleLight(){
 const now=performance.now()
 if(now-changedAt<680)return
 changedAt=now
 bright=!bright;body.classList.toggle('dark',!bright)
 render?.light(bright)
 mark('#lighting',bright?'sun-dim':'moon',bright?t('夜间灯光','Evening light'):t('日间灯光','Daylight'))
}
const pointerFine=matchMedia('(hover: hover) and (pointer: fine)')
let usingTouch=navigator.maxTouchPoints>0
function pointerHint(e){
 if(e.pointerType&&usingTouch!==(e.pointerType==='touch')){
   usingTouch=e.pointerType==='touch'
   if(current==='jam')diskHint()
   deskCaption()
 }
}
canvas.addEventListener('pointerenter',pointerHint)
canvas.addEventListener('pointerdown',pointerHint)
function deskCaption(){
 if(current)return
 $('.gestures span').textContent=pointerFine.matches&&!usingTouch&&!still?
    t('悬停预览，点击打开，拖动旋转','Hover to preview, click to open, drag to turn'):
    still?t('拖动旋转，点一下打开','Drag to turn, tap to open'):t('长按预览，轻点打开，拖动旋转','Hold to preview, tap to open, drag to turn')
}
pointerFine.onchange=deskCaption
function setMotion(v){
 still=v
 body.classList.toggle('still',still)
 if(v)for(const a of reader.getAnimations({subtree:true}))a.cancel()
 render?.pause(v)
 const log=$('.earth-log')
 if(log)log.href=oldSite()
 deskCaption()
 $('#quickMotion').textContent=still?t('开启动画','Resume motion'):t('暂停动画','Pause motion')
 mark('#motion',still?'play':'pause',still?t('开启动画','Resume motion'):t('暂停动画','Pause motion'))
}
const audio=new Audio()
audio.preload='none';audio.src=img('roof.m4a');audio.loop=true;audio.volume=.48
function sound(){
 const off=audio.paused
 mark('#sound',off?'speaker-simple-slash':'speaker-simple-high',off?t('播放音乐','Play music'):t('暂停音乐','Pause music'))
 $('#sound').setAttribute('aria-pressed',!off)
}
audio.onpause=audio.onplay=()=>{sound();render?.sound(!audio.paused)}
$('#sound').onclick=()=>{
 if(!audio.paused)audio.pause()
 else audio.play().then(()=>notice('Late Lights  ·  00:24')).catch(()=>notice(t('暂时无法播放音乐。','Audio unavailable.')))
}
addEventListener('pagehide',()=>audio.pause())
$('#quickMotion').onclick=$('#motion').onclick=()=>{
 setMotion(!still)
 try{
   if(still)localStorage.setItem(pauseKey,'1')
   else localStorage.removeItem(pauseKey)
 }catch{}
}
$('#lighting').onclick=toggleLight
const syncMotion=()=>setMotion(reduce.matches||savedPause())
reduce.onchange=syncMotion
addEventListener('pageshow',e=>{if(e.persisted)syncMotion()})
addEventListener('storage',e=>{if(!e.key||e.key===pauseKey)syncMotion()})
$('.reset').onclick=()=>{if(current==='jam')pickDisk(-1);if(current==='mic')ask(-1);if(current==='photos')pickPhoto(-1);render?.reset()}
$('#back').onclick=()=>{if(closeup)inspect();else choose(backTo)}
$('.signature').onclick=e=>{
 if(e.metaKey||e.ctrlKey||e.shiftKey)return
 e.preventDefault()
 if(current)choose('')
 else{render?.reset();window.scrollTo({top:0,behavior:'instant'})}
}
document.addEventListener('click',e=>{
 const go=e.target.closest('[data-open]')
 if(go&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){
   e.preventDefault()
   choose(go.dataset.open)
 }
})
addEventListener('popstate',()=>{
 $('dialog[open]')?.close()
 choose(location.hash.slice(1),true)
})
addEventListener('hashchange',()=>{if(location.hash.slice(1)!==route())choose(location.hash.slice(1),true)})
document.addEventListener('keydown',e=>{
 if(e.metaKey||e.altKey||e.ctrlKey)return
 // A held Enter must not activate a sequence of buttons as focus moves.
 if(e.repeat&&e.key==='Enter'&&e.target.closest('button,a[href]')){
   e.preventDefault()
   return
 }
 if($('dialog[open]'))return
 if(e.key==='Escape'){
   if(current==='jam'&&hotDisk>=0&&hotDisk!==track&&!loadingDisk){render?.pointDisk(-1);diskHint(-1);title.focus({preventScroll:true})}
   else if(closeup)inspect()
   else if(current)choose(backTo)
   else {render?.hover('');render?.cancel()}
   return
 }
 if(e.target.closest('.neighbors')){
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
     e.preventDefault()
     $('.neighbors').children[e.key==='ArrowLeft'?0:1]?.focus()
   }
   if(e.key===' '&&!e.repeat){e.preventDefault();e.target.click()}
   return
 }
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
   const n=e.key==='ArrowLeft'?-1:1
   const area={
     archive:'.trackbar,.nudge,#playMoment,#handle',
     photos:'#enlarge,#prevPic,#nextPic',
     mic:'.questions',
     jam:'.disk-slots button'
   }[current]
   if(e.shiftKey||area&&e.target!==title&&e.target!==canvas&&!e.target.closest(area))return
   // Keep single steps and free rotation, but never auto-cycle stills on hold.
   if(area&&e.repeat){e.preventDefault();return}
   if(current==='archive'){
     e.preventDefault()
     showMoment(at+n)
     if(e.target.closest('.trackbar'))$('.trackbar button[aria-current=step]').focus()
     return
   }
   if(current==='photos'){e.preventDefault();stepPhoto(n);return}
   if(current==='mic'){
     e.preventDefault()
     nextQuestion(n)
     if(e.target.closest('.questions'))$$('.questions button')[requested]?.focus()
     return
   }
   if(current==='jam'){
     e.preventDefault()
     if(fallback&&$('.compact-box').getClientRects().length)openDiskPicker()
     else browseDisk(n)
     return
   }
   if(fallback&&!current)return
   if(e.target===canvas||!current&&e.target===body){
     e.preventDefault()
     if(!current){
       selection=selectable[(selectable.indexOf(selection)+n+selectable.length)%selectable.length]
       $('#deskChoice').textContent=name(selection)
       render?.hover(selection)
     }else render?.rotate(n)
   }
 }else if(e.target===title&&current==='jam'&&(hotDisk>=0||track>=0)&&e.key==='Enter'){
   e.preventDefault()
   if(!e.repeat)pickDisk(hotDisk>=0?hotDisk:track)
 }else if(e.target===canvas&&['Enter',' '].includes(e.key)){
   e.preventDefault()
   if(e.repeat)return
   if(current==='archive')e.key===' '?inspect():playMoment()
   else if(current&&e.key===' '&&deskStage()!=='about')greetPilot()
   else if(current==='jam')pickDisk(hotDisk>=0?hotDisk:track>=0?track:0)
   else if(current==='mic')ask(question)
   else if(current==='photos'){
     if(heldPhoto<0&&chosenPhoto<0)pickPhoto(pic)
     else if(heldPhoto===chosenPhoto)$('#enlarge').click()
   }
   else if(current)activate(current)
   else render?.perform(selection)
 }
})
canvas.addEventListener('focus',()=>{if(canvas.matches(':focus-visible')&&!current){
 $('#deskChoice').textContent=name(selection)
 render?.hover(selection)
}})
canvas.addEventListener('blur',()=>render?.hover(''))
for(const target of [canvas,title]){
 target.addEventListener('blur',()=>{
   if(current==='jam'&&$('#deskChoice').textContent){
     render?.pointDisk(-1)
     diskHint(-1)
   }
 })
}
for(const link of [...index,$('.begin'),$('.to-dial')]){
 for(const event of ['pointerenter','focus'])link.addEventListener(event,e=>{
   if(current||e.pointerType==='touch'||event==='focus'&&!link.matches(':focus-visible'))return
   render?.hover(link.dataset.open.split('/')[0])
 })
 for(const event of ['pointerleave','blur'])link.addEventListener(event,()=>render?.hover(''))
}
function syncPreview(key){
 const preview=$('#preview')
 const stillKey=key==='mic'?'mic-'+(cn?'zh':'en')+'-'+(heldCard<0?'all':heldCard):key==='photos'&&heldPhoto>=0?'photo-'+heldPhoto:key==='jam'?'jam-'+(cn?'zh':'en')+'-'+(track<0?'all':track):key==='archive'?'moment-'+(cn?'zh-':'en-')+curId()+'-'+Number(reverse):key==='code'&&allCredits?'code-all':key||'studio'
 if(stillKey!=='studio'){
   preview.parentElement?.querySelectorAll('source[data-studio]').forEach(s=>s.remove())
   preview.removeAttribute('srcset')
   preview.removeAttribute('sizes')
 }
 const target=img(stillKey+'.webp')
 if(preview.getAttribute('src')!==target)preview.src=target
 preview.alt=key==='archive'?t(...chapter().scenes[+reverse].object):key?name(key):t('工作台上，戴蓝色护耳帽和墨镜的小机器人站在复古电脑、话筒、软盘和相机之间。','A little robot wearing a blue hat and shades stands next to a vintage computer, a mic, disks and a camera.')
}
function flatScene(key){
 if(!fallback){
   fallback=true
   $('#preview').removeAttribute('aria-hidden')
   canvas.hidden=true;$('.gestures').hidden=true
   body.classList.add('flat','ready')
   render?.clearPassage()
   render=null
 }
 const preview=$('#preview')
 const slots=$('.disk-slots')
 slots?.querySelector('.past-monitor')?.remove()
 if(key==='jam'&&slots&&library[track]?.id==='past'){
   const monitor=document.createElement('a')
   monitor.className='past-monitor'
   monitor.href=oldSite()
   monitor.setAttribute('aria-label',t('打开旧主页','Open my old homepage'))
   slots.append(monitor)
 }
 if(key==='archive'){
  preview.onclick=playMoment
  preview.style.pointerEvents='auto'
  preview.style.cursor='pointer'
 }else{
  preview.onclick=null
  preview.style.pointerEvents=preview.style.cursor=''
 }
 syncPreview(key)
}
let booting=false
async function bootScene(){
 if(booting||render||fallback)return
 booting=true
 try{
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'})
  if(!context){flatScene(deskStage());return}
  const {studio}=await import('./scene.js')
  if(fallback)return
  render=studio(canvas,{
   ask,answerQuestion,questionHint,prompts:queries.map(q=>q[0]),
   pickPhoto,showPhoto,photoHint,zoomPhoto:()=>$('#enlarge')?.click(),
   pickDisk,diskHint,readDisk:i=>commitDisk?.(i),still:()=>still,small:()=>small.matches,highlight,describe,label:showLabel,light:toggleLight,
   ready:()=>{
     $('#preview').setAttribute('aria-hidden','true')
     body.classList.add('ready')
   },
   friend:on=>{$('.hi').hidden=!on},
   cn,reverse:()=>reverse,playMoment,index:()=>at,tick:i=>showMoment(i),detail:activate,inspect,greetPilot,home:()=>choose(''),
   dockHint:(visible,x,y)=>{
     const el=$('.tag')
     if(!visible){if(el.dataset.key==='home')el.replaceChildren();return}
     el.dataset.key='home';el.textContent=t('回首页','Home')
     el.style.left=x+'px';el.style.top=(y-12)+'px'
   },
   enter:key=>{if(!current){choose(key);lastLink=canvas}}
  })
  if(!bright)render.light(false)
  render.choose(deskStage(),true,pic,track,allCredits,heldCard)
  canvas.addEventListener('webglcontextlost',()=>{
    flatScene(deskStage())
    if(current==='jam')commitDisk(requestedDisk)
    if(current==='photos')showPhoto(chosenPhoto)
    if(current==='mic')answerQuestion(requested)
  })
 }catch(error){console.error(error);flatScene(deskStage())}
}
function start(){
 setMotion(still)
 body.classList.add('ok')
 const hash=location.hash.slice(1)
 if(history.state?.at!=null)at=modulo(history.state.at)
 choose(hash,true,true)
 const conn=navigator.connection
 if(conn&&(conn.saveData||conn.effectiveType==='slow-2g'||conn.effectiveType==='2g')){
   flatScene(deskStage())
   return
 }
 const wake=()=>bootScene()
 $('#exhibit').addEventListener('pointerenter',wake,{once:true,passive:true})
 $('#exhibit').addEventListener('pointerdown',wake,{once:true,passive:true})
 // Defer heavy Three.js download/compile until after first paint & LCP image.
 const defer=()=>{
   if('requestIdleCallback' in window)requestIdleCallback(wake,{timeout:1200})
   else setTimeout(wake,400)
 }
 if(document.readyState==='complete')defer()
 else addEventListener('load',defer,{once:true})
}
start()
