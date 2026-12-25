import * as T from 'three'
import {mat,mesh,place,pack,box,soft,cyl,disk,lathe,ball,knob,tube,group,print,stick,ink,chrome,metal,sand,brass,red,orange,white,cream,rubber,black,led,mint,navy} from './workshop'
const PI=Math.PI
// A moulded surface, not a colour texture. Keep the mean roughness constant
// across mip levels so the distant miniature never shimmers.
let grain
export function satin(color,roughness=.42,metalness=.04,depth=.0005) {
 if(!grain) {
  let seed=1024
  const n=256,data=new Uint8Array(n*n*4)
  for(let i=0;i<n*n;i++){
   seed=Math.imul(seed,1664525)+1013904223|0
   const sample=(seed>>>24)
   data.set([sample,172+(sample>>2),255,255],4*i)
  }
  grain=new T.DataTexture(data,n,n)
  grain.wrapS=grain.wrapT=T.RepeatWrapping
  grain.repeat.set(2,2)
  grain.magFilter=T.LinearFilter
  grain.minFilter=T.LinearMipmapLinearFilter
  grain.generateMipmaps=grain.needsUpdate=true
 }
 return new T.MeshStandardMaterial({color,roughness:roughness*1.25,metalness,bumpMap:grain,bumpScale:depth,roughnessMap:grain})
}
// Screen-printed enamel type carried by a dial, including radial tick marks.
function scaleFace(parent,radius,height,texts,background,inkColor,top=false){
 const can=document.createElement('canvas'),ct=can.getContext('2d')
 can.width=can.height=512
 ct.translate(256,256)
 ct.fillStyle=background
 ct.fillRect(-256,-256,512,512)
 ct.fillStyle=inkColor
 ct.textAlign='center';ct.textBaseline='middle'
 for(const [label,start,step,r,sz,col=inkColor] of texts){
   ct.font='bold '+sz+'px Arial'
   ct.fillStyle=col
   Array.from(label).forEach((letter,i)=>{
     ct.save()
     ct.rotate(start+(i-(label.length-1)*.5)*step)
     if(letter==='|')ct.fillRect(-2.5,-r-8,5,16)
     else {
       ct.translate(0,-r)
       if(step<0)ct.rotate(PI)
       ct.fillText(letter,0,0)
     }
     ct.restore()
   })
 }
 const map=new T.CanvasTexture(can);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const face=mesh(parent,new T.CircleGeometry(radius,72),mat('white',.51,.12,{map}),0,0,0)
 face.castShadow=false
 if(top){face.rotation.x=-PI/2;face.position.y=height}
 else face.position.z=height
 return face
}
// One instant print, drawn at the scale of a sticker on the camera.
function portraitPlate(wink){
 const sheet=document.createElement('canvas'),c=sheet.getContext('2d')
 sheet.width=360;sheet.height=406
 const rect=(color,x,y,w,h,r=0)=>{
   c.fillStyle=color;c.beginPath()
   if(r&&c.roundRect)c.roundRect(x,y,w,h,r)
   else c.rect(x,y,w,h)
   c.fill()
 }
 const ivory='#fff9e8',blue='#2671cc',graphite='#131a27',coral='#fa5122'
 rect(ivory,0,0,360,406)
 c.save()
 rect(wink?'#429c94':'#ffa959',20,20,320,320,4);c.clip()
 rect(wink?'#80ddbc':'#ffd474',42,56,304,304,152)
 c.translate(178,199);c.rotate(wink?.18:-.12)
 // Porcelain suit, orange shoulder trims and radio collar.
 rect('#ecddc5',-105,90,210,135,66)
 rect(coral,-104,134,208,18,8)
 rect(ivory,-72,99,144,116,42)
 rect(graphite,-62,87,124,36,18)
 rect('#16467c',-133,-29,266,92,45)
 rect('#eb4e24',-124,-15,248,63,31)
 rect(blue,-111,-124,222,207,93)
 for(const s of [-1,1])rect(blue,s*92-18,-55,36,147,18)
 rect('#f4a76d',-88,-75,176,178,84)
 rect(ivory,-96,-71,192,40,20)
 c.save()
 if(wink)c.translate(0,-89)
 rect(graphite,-90,-20,180,15,7)
 for(const x of [-81,6]){
   rect(graphite,x,-21,75,66,[13,13,33,33])
   rect('#6986a4',x+12,-10,37,8,4)
 }
 c.restore()
 if(wink){
   rect(graphite,-53,-13,27,45,14)
   rect(ivory,-48,-8,10,15,5)
   c.strokeStyle=graphite;c.lineWidth=12;c.lineCap='round'
   c.beginPath();c.moveTo(53,-6);c.lineTo(22,8);c.lineTo(54,18);c.stroke()
 }
 c.strokeStyle='#672619';c.lineWidth=9;c.lineCap='round'
 c.beginPath();c.moveTo(-18,61);c.quadraticCurveTo(0,80,18,61);c.stroke()
 c.restore()
 c.fillStyle=coral
 c.fill(new Path2D('M180 386 C171 378 154 367 163 359 Q171 352 180 362 Q189 352 197 359 C206 367 189 378 180 386'))
 const map=new T.CanvasTexture(sheet)
 map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 return map
}
function instantPortrait(cameraBody){
 const plates=[portraitPlate(false),portraitPlate(true)]
 const holder=group(cameraBody,.073,.811,-.248)
 const card=box(holder,cream,0,0,0,.723,.812,.012,.005)
 const image=mesh(holder,new T.PlaneGeometry(.72,.812),mat('#ffffff',.57,0,{map:plates[0]}),0,0,.0065)
 // Hidden parts must not catch clicks when the paper is inside the camera.
 for(const part of [card,image]){
   part.raycast=function(ray,hits){if(holder.visible)T.Mesh.prototype.raycast.call(this,ray,hits)}
 }
 holder.visible=false
 return cue=>{
   const t=cue?.key==='photos'?cue.t:0
   holder.visible=t>.2&&t<1.5
   if(!holder.visible)return
   const map=plates[cue.alt]
   image.material.map=map
   const smooth=T.MathUtils.smoothstep
   const travel=smooth(t,.2,.6)*(1-smooth(t,1.22,1.5))*(cue.fade??1)
   // Uncover the emulsion from its top edge, keeping the portrait undistorted.
   map.repeat.y=travel;map.offset.y=1-travel
   card.scale.y=image.scale.y=travel
   card.position.y=image.position.y=.406*travel
   const tip=smooth(travel,.68,1)
   holder.rotation.set(-.32*travel,.18*tip,-.08*tip,'YXZ')
   holder.position.y=.811+.018*tip
 }
}
export function camera(){
 const p=new T.Group()
 const dark=satin('#25272a',.55,.07,.0015),grip=satin('#35383a',.66,.025,.001)
 const alloy=satin('#d5d3c9',.31,.63,.00036)
 const glass=new T.MeshPhysicalMaterial({
   color:0x0e1c2b,metalness:.18,roughness:.115,clearcoat:.78,clearcoatRoughness:.065,
   envMapIntensity:.68,iridescence:.68,iridescenceIOR:1.45,iridescenceThicknessRange:[240,370]
 })
 box(p,dark,0,.41,0,1.28,.79,.46,.093,4)
 box(p,ink,0,.14,0,1.271,.039,.463,.018)
 box(p,alloy,0,.089,0,1.279,.117,.456,.045)
 box(p,ink,0,.608,0,1.278,.058,.461,.022)
 box(p,alloy,0,.71,0,1.28,.227,.465,.05,3)
 box(p,alloy,.045,.831,0,.43,.12,.417,.04,3)
 box(p,ink,.045,.815,.228,.33,.119,.044,.021)
 box(p,glass,.046,.815,.25,.17,.073,.012,.005)
 box(p,rubber,.044,.813,-.223,.30,.135,.052,.018)
 box(p,glass,.044,.814,-.251,.185,.074,.012,.01)
 // Film door, memo holder and rewind latch.
 box(p,rubber,0,.367,-.23,1.046,.413,.028,.012)
 box(p,grip,0,.367,-.239,1.018,.388,.023,.011)
 box(p,ink,0,.378,-.251,.272,.248,.029,.013)
 const film=print(p,0,.378,-.266,.228,.205,[['400',.506,.35,.5,'#37211b','center'],['C - 41',.5,.76,.19,'#762f11','center']],'#eab449')
 film.rotation.y=PI
 for(let s of [-1,1])box(p,metal,s*.13,.373,-.267,.016,.19,.017,.006)
 box(p,metal,-.557,.36,-.231,.048,.225,.028,.008)
 for(let i=0;i<10;i++)box(p,grip,-.566+i*.024,.356,.228,.014,.39,.02,.006,1)
 const front=group(p,.068,.377,.21)
 const lens=mat('#245160',.17,.56)
 for(const [z,r,d,m] of [[.036,.355,.068,ink],[.075,.316,.044,chrome],[.132,.298,.094,black],[.177,.30,.064,grip],[.229,.291,.05,metal],[.29,.278,.107,ink]])
  knob(front,m,0,0,z,r,d,r,64)
 box(front,orange,0,.301,.177,.017,.008,.053,.003)
 // Keep the focusing helicoid and shutter free to move after batching the body.
 const focus=new T.Group()
 for(const [z,r,d,m] of [[.29,.296,.09,ink],[.349,.3,.055,black],[.38,.292,.022,alloy],[.393,.279,.019,rubber],[.404,.214,.014,ink],[.411,.193,.012,chrome],[.415,.18,.014,black],[.423,.154,.012,lens],[.431,.128,.015,glass]])
  knob(focus,m,0,0,z,r,d,r,80)
 ball(focus,glass,0,0,.426,.117,.117,.047,48)
 scaleFace(focus,.275,.404,[
  ['L E O N    O P T I C S',0,.083,222,31],
  ['1 : 2 . 0     3 5 m m',PI,-.082,222,28],
  ['•',PI/2,0,218,38,'#ff5a28'],['•',-PI/2,0,218,38,'#ff5a28']
 ],'#1c2124','#ffefd0')
 for(let i=0;i<56;i++){
   const a=i*PI/28
   box(focus,grip,Math.sin(a)*.297,Math.cos(a)*.297,.292,.017,.009,.075,0).rotation.z=-a
   if(i%4===0)box(focus,i===0?orange:cream,Math.sin(a)*.3,Math.cos(a)*.3,.35,.007,.003,.023,0).rotation.z=-a
 }
 disk(p,ink,-.432,.819,0,.136,.074)
 disk(p,alloy,-.432,.884,0,.12,.018,.006)
 const release=new T.Group()
 disk(release,red,0,0,0,.102,.047,.02)
 disk(release,mat('#ff6327',.28),0,.046,0,.047,.004,.002)
 const dial=group(p,.438,.823,0)
 disk(dial,ink,0,0,0,.127,.052)
 disk(dial,alloy,0,.037,0,.127,.05)
 scaleFace(dial,.113,.088,[
  ['||||||||||||||||||||||||',0,PI/12,223,14],
  ...['A','30','60','125','250','500'].map((x,i)=>[[x],i*PI/3+PI/24,0,147,53,i===0?'#ff5c26':'#fff5dc'])
 ],'#222628','#e8e4dc',true)
 disk(dial,chrome,0,.089,0,.019,.005)
 for(let i=0;i<32;i++){
  let a=i*PI/16
  box(dial,metal,.127*Math.sin(a),.062,.127*Math.cos(a),.012,.033,.005,0).rotation.y=a
 }
 for(let s of [-1,1]){
   knob(p,metal,s*.615,.516,0,.049,.491)
   for(let side of [-1,1]){
    knob(p,ink,s*.615,.516,side*.24,.043,.025)
    knob(p,chrome,s*.615,.516,side*.254,.033,.018)
    box(p,ink,s*.615,.516,side*.263,.008,.034,.003,.001,1).rotation.z=-.4*s
   }
   box(p,ink,s*.43,.714,.234,.208,.114,.024,.012)
   box(p,s===-1?glass:sand,s*.43,.714,.246,.139,.079,.023,.01)
   disk(p,ink,s*.167,.892,0,.013,.004,.002,16)
 }
 knob(p,red,-.264,.53,.242,.046,.03)
 tube(p,rubber,.023,[[-.61,.57,-.05],[-.82,.18,-.1],[-.7,.029,-.3],[-.16,.035,-.45],[.43,.042,-.4],[.69,.24,-.18],[.635,.574,-.05]])
 soft(p,0,.085,2.5,1.45,.64)
 soft(p,0,.022,1.85,.83,.8)
 pack(p)
 place(p,pack(focus),.068,.377,.21)
 place(p,release,-.432,.892,0)
 // The optical centre travels with both the body and the focusing helicoid.
 p.userData.opticalCentre=out=>focus.localToWorld(out.set(0,0,.455))
 p.userData.print=instantPortrait(p)
 p.userData.act=(impulse)=>{
   const t=Math.min(1,impulse)
   release.position.y=.892-.028*t
   focus.rotation.z=.62*t
   focus.position.z=.21+.054*t
 }
 return p
}
export function microphone(){
 const p=new T.Group()
 const alloy=satin('#d2cebd',.31,.68,.00046)
 const jade=satin('#5b8282',.42,.16)
 disk(p,rubber,0,.01,0,.358,.051)
 disk(p,metal,0,.047,0,.359,.034)
 disk(p,jade,0,.063,0,.358,.112,.047)
 for(let i=-3;i<=3;i++){
   const a=i*PI/12
   const g=group(p)
   g.rotation.y=a
   box(g,cream,0,.176,-.258,.006,.003,i===0?.063:.026,0)
 }
 knob(p,brass,0,.105,.351,.023,.025,.023,24)
 disk(p,black,0,.165,0,.163,.041)
 disk(p,alloy,0,.186,0,.145,.055)
 cyl(p,ink,0,.55,0,.065,.73)
 cyl(p,chrome,0,.78,0,.052,.49)
 disk(p,alloy,0,.445,0,.08,.12)
 disk(p,black,0,.519,0,.081,.028)
 for(let i=0;i<24;i++){
  const a=i*PI/12
  box(p,metal,.08*Math.sin(a),.487,.08*Math.cos(a),.012,.063,.005,0).rotation.y=a
 }
 box(p,black,0,.175,.247,.144,.025,.103,.011)
 const toggle=new T.Group()
 box(toggle,orange,0,0,0,.103,.034,.077,.012)
 box(toggle,cream,0,.017,.009,.058,.002,.009,0)
 const head=new T.Group()
 head.rotation.x=-.2
 box(head,alloy,0,0,0,.577,.882,.414,.183,5)
 const cloth=satin('#13181c',.68,.08,.0018)
 for(let i=0;i<8;i++){
  const y=(i-3.5)*.088
  const w=i===0||i===7?.327:.437
  for(let s of [-1,1]){
    const z=s*(.202-(i===7||i===0?.012:0))
    box(head,ink,0,y,z,w,.054,.026,.012,2)
    box(head,cloth,0,y,z+s*.013,w-.02,.041,.003,.001,1)
    box(head,rubber,s*.28,y,0,.026,.05,.131,.012,1)
  }
 }
 for(let s of [-1,1]){
   box(head,chrome,0,0,s*.217,.055,.709,.032,.016)
   box(head,brass,0,-.04,s*.233,.121,.188,.027,.013)
   box(head,navy,0,-.04,s*.246,.109,.171,.026,.012)
   for(let i=-2;i<=2;i++)box(head,cream,i*.016,-.04,s*.26,.009,[.03,.059,.098,.049,.032][i+2],.004,.002,1)
   for(const [x,r,h,m] of [[.351,.085,.16,alloy],[.43,.066,.015,ink],[.442,.056,.02,chrome]]){
    const cap=cyl(p,m,s*x,1.38,0,r,h)
    cap.rotation.z=PI/2
   }
   box(p,ink,s*.452,1.38,0,.006,.074,.01,.002).rotation.x=.6
 }
 tube(p,navy,.038,[[-.38,1.38,0],[-.38,.926,0],[-.28,.821,0],[0,.796,0],[.28,.821,0],[.38,.926,0],[.38,1.38,0]],38,10)
 tube(p,ink,.023,[[0,1.04,-.21],[.14,.76,-.31],[.166,.32,-.18],[.02,.116,-.18]])
 soft(p,0,0,1.25,1.25,.64)
 pack(p)
 place(p,pack(head),0,1.409,0)
 place(p,toggle,0,.193,.247)
 p.userData.act=(impulse)=>{
   head.rotation.x=-.2+.145*impulse
   toggle.rotation.x=.14-.38*impulse
   toggle.position.y=.193-.011*impulse
 }
 return p
}
export function extras(){
 const p=new T.Group()
 // The output cable runs from the mic stand around the lamp to the rear jack.
 tube(p,ink,.026,[[-2.17,.072,-.04],[-2.45,.045,-.202],[-2.323,.042,-.693],[-1.764,.042,-1.486],[-1.203,.04,-2.054],[-.045,.04,-2.1],[.202,.11,-2.024],[.332,.73,-1.819]],56)
 const pole=group(p,1.047,0,-1.79)
 for(let s of [-1,1]){
  const bottom=[0,.36,0],top=[s*.60,s===1?3.172:2.98,0],half=bottom.map((v,i)=>v+(top[i]-v)*.87)
  stick(pole,chrome,.024,bottom,half)
  stick(pole,chrome,.015,half,top)
  ball(pole,ink,...half,.036)
  ball(pole,s===1?red:metal,...top,.064)
 }
 disk(pole,metal,0,0,0,.22,.43)
 const feet=group(p,.495,0,-.95)
 feet.rotation.y=-.263
 box(feet,navy,0,.159,0,2.051,.308,1.554,.095)
 box(feet,mat('#254348'),0,.262,0,2.072,.174,1.566,.062)
 box(feet,ink,0,.149,.778,1.817,.087,.016,.008)
 box(feet,metal,.757,.15,.789,.126,.034,.022,.01)
 for(let i=0;i<4;i++)knob(feet,i===0?led:mint,-.793+i*.074,.15,.794,.015,.019)
 soft(p,.53,-1,3.25,2.16,.85)
 return pack(p)
}
