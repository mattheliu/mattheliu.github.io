import * as T from 'three'
import {box,group,mesh,tube,knob,disk,mat,pack,print,ink,rubber,cream,metal,brass,chrome,white,orange} from './workshop'
import {coating} from './finish'

// An illustrated trace on smoked glass. No audio source or timed playback.
function scope(p){
 const c=document.createElement('canvas')
 c.width=512;c.height=256
 const ctx=c.getContext('2d')
 const map=new T.CanvasTexture(c)
 map.colorSpace=T.SRGBColorSpace
 map.anisotropy=4
 const phosphor=new T.MeshBasicMaterial({map,toneMapped:false,transparent:true,depthWrite:false})
 const panel=mesh(p,new T.PlaneGeometry(1.05,.525),phosphor,0,0,.101)
 panel.castShadow=panel.receiveShadow=false
 const glow=ctx.createRadialGradient(235,114,13,248,123,270)
 glow.addColorStop(0,'#125050');glow.addColorStop(.79,'#103037');glow.addColorStop(1,'#0b1c23')
 const samples=[14,25,49,81,113,62,36,48,107,158,184,128,59,35,50,27,78,130,106,56,31,38,80,110,67,28,12]
 let previous=-1
 return t=>{
   const frame=Math.round(t*72)
   if(previous===frame)return
   previous=frame
   ctx.clearRect(0,0,512,256)
   ctx.save()
   ctx.beginPath();ctx.roundRect(0,0,512,256,38);ctx.clip()
   ctx.fillStyle=glow;ctx.fillRect(0,0,512,256)
   ctx.fillStyle='rgba(139,247,206,0.09)'
   for(let i=0;i<16;i++)ctx.fillRect(i*32,0,2,256)
   for(let i=0;i<8;i++)ctx.fillRect(0,i*32,512,2)
   const reveal=T.MathUtils.smoothstep(t,.11,.97)
   ctx.save()
   ctx.globalAlpha=1-T.MathUtils.smoothstep(t,.04,.43)
   ctx.translate(256-130*reveal,123);ctx.scale(1-.45*reveal,1-.45*reveal)
   ctx.fillStyle=ctx.strokeStyle='#a4ffcc'
   ctx.beginPath();ctx.roundRect(-27,-79,54,96,26);ctx.fill()
   ctx.lineWidth=13;ctx.lineCap='round';ctx.beginPath()
   ctx.moveTo(-53,-19);ctx.lineTo(-53,-6);ctx.arc(0,-6,53,Math.PI,0,true);ctx.lineTo(53,-19)
   ctx.moveTo(0,47);ctx.lineTo(0,77);ctx.moveTo(-30,77);ctx.lineTo(30,77);ctx.stroke()
   for(const s of [-1,1])for(let i=0;i<3;i++){
     ctx.fillStyle=i===0?'#9cd9ad':'#6c9687'
     ctx.beginPath();ctx.arc(s*(109+i*33),0,7-i,0,2*Math.PI);ctx.fill()
   }
   ctx.restore()
   ctx.shadowColor='#4ee6ae';ctx.shadowBlur=9
   samples.forEach((h,i)=>{
     const f=T.MathUtils.smoothstep(reveal*33-i,0,6)
     if(!f)return
     const amplitude=(h+26*Math.sin(3.4*f))*f
     ctx.fillStyle=i<14?'#9effc5':'#5be5d7'
     ctx.beginPath();ctx.roundRect(29+i*17,128-amplitude/2,11,amplitude,5);ctx.fill()
   })
   ctx.shadowBlur=0
   ctx.fillStyle='#ffcb71';ctx.globalAlpha=Math.min(1,reveal*7)
   ctx.fillRect(23+461*reveal,34,4,188)
   ctx.restore()
   map.needsUpdate=true
 }
}

export function voice(cn){
 const root=new T.Group(),shell=group(root)
 root.name='Voice Bridge'
 const enamel=coating('#087475',.324,.12),porcelain=coating('#ffe8ba',.432,.035)
 const deep=mat('#123d41',.36,.08)
 const x=.142
 for(const a of [-1,1])for(const b of [-1,1])disk(shell,rubber,a*.618,0,b*.335,.096,.09,.022,32)
 box(shell,deep,0,.114,.021,1.625,.116,.919,.054,3)
 box(shell,enamel,0,.203,.031,1.656,.173,.955,.071,4)
 box(shell,brass,0,.149,.031,1.627,.018,.943,.008)
 // Raised cabinet and rear service plate.
 box(shell,enamel,x,.703,-.092,1.346,1.002,.719,.118,5)
 box(shell,deep,x,.714,.043,1.345,.979,.36,.101,4)
 box(shell,porcelain,x,.714,.126,1.366,.988,.352,.115,5)
 box(shell,deep,x,.728,-.45,1.041,.701,.036,.018)
 box(shell,enamel,x,.728,-.466,1.006,.669,.046,.023)
 for(const a of [-1,1])for(const b of [-1,1]){
   knob(shell,metal,x+.451*a,.728+.276*b,-.49,.023,.009,.023,16)
   box(shell,ink,x+.451*a,.728+.276*b,-.496,.029,.006,.004,0).rotation.z=.67
 }
 for(let i=-5;i<=5;i++){
   box(shell,ink,x+i*.061,.763,-.491,.024,.266,.011,.005)
   box(shell,ink,x-.227+i*.049,1.204,-.19,.025,.009,.189,.004)
 }
 for(let i=0;i<5;i++)box(shell,deep,.815,.912-.069*i,-.212,.012,.026,.224,.006)
 // Tilt the hood and recessed display towards the reader.
 const face=group(shell,x,.802,.314)
 face.rotation.x=-.158
 box(face,deep,0,0,-.03,1.218,.684,.151,.073,5)
 box(face,brass,0,0,.024,1.183,.652,.082,.041,4)
 box(face,rubber,0,0,.038,1.159,.638,.118,.058,5)
 const draw=scope(face)
 for(let i=0;i<10;i++)box(shell,deep,x-.25+i*.056,.409,.302,.027,.061,.012,.006)
 print(shell,.455,1.21,-.19,.458,.136,[[cn?'声 桥':'VOICE BRIDGE',.5,.53,cn?.9:.43,'#fff4d8','center']],'',true)
 // A shallow sloped key bank. The right hand key latches in the down position.
 const bank=group(shell,x,.284,.428);bank.rotation.x=.27
 box(bank,deep,0,-.024,0,1.261,.095,.291,.046,3)
 for(let i=0;i<3;i++){
   const k=group(bank,-.472+i*.243,.049,0)
   box(k,cream,0,-.011,0,.225,.098,.239,.026)
   if(i===0)box(k,deep,0,.039,0,.075,.006,.075,.003)
   if(i===1)for(const a of [-1,1])box(k,deep,a*.026,.039,0,.026,.006,.085,.003)
   if(i===2)for(const a of [-1,1])box(k,deep,0,.039,a*.026,.091,.006,.016,.003)
 }
 const key=group(root)
 key.position.copy(bank.position);key.rotation.copy(bank.rotation)
 const cap=group(key,.337,.073,0)
 box(cap,orange,0,-.033,0,.478,.135,.244,.035,3)
 disk(cap,white,0,.034,0,.062,.005,.002,28)
 // The grille pivots inside the yoke. Its cable hangs freely behind the stem.
 const stem=group(shell,-.657,.283,-.012)
 disk(stem,deep,0,0,0,.15,.077)
 disk(stem,brass,0,.064,0,.126,.039)
 disk(stem,rubber,0,.096,0,.092,.186)
 disk(stem,chrome,0,.275,0,.048,.439)
 tube(stem,rubber,.018,[[0,.111,-.014],[-.078,.121,-.246],[-.085,.333,-.287],[-.026,.476,-.196],[0,.652,-.027]],24)
 disk(stem,brass,0,.632,0,.074,.092)
 const mic=group(root,-.657,1.001,-.012)
 const grille=group(mic,0,.218,0)
 box(grille,metal,0,0,0,.313,.52,.274,.128,5)
 box(grille,rubber,0,.026,.049,.297,.427,.266,.126,5)
 for(let i=-3;i<=3;i++)box(grille,metal,0,.022+i*.051,.065,.31-.007*i*i,.022,.267-.009*i*i,.011)
 box(grille,chrome,0,.027,.188,.042,.372,.027,.013)
 knob(grille,brass,0,-.135,.205,.048,.026)
 knob(grille,orange,0,-.135,.22,.027,.009)
 knob(mic,ink,0,0,.096,.054,.058)
 knob(mic,brass,0,0,.131,.036,.021)
 pack(shell);pack(mic)
 root.userData.play=t=>{
   const press=T.MathUtils.smoothstep(t,0,.223)
   cap.position.y=.073-.055*press+.019*T.MathUtils.smoothstep(t,.25,.53)
   mic.rotation.x=-.14-.27*t-.102*Math.sin(t*Math.PI)
   mic.rotation.z=.078-.05*t
   mic.rotation.y=.20+.22*t
   draw(t)
 }
 root.userData.play(0)
 return root
}
