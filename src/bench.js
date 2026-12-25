import * as T from 'three'
import {box,ball,disk,group,pack,knob,mat,mesh,print,stick,chrome,metal,navy,ink,orange,brass,rubber,cream,white} from './workshop'
import {coating} from './finish'

// The lever indexes a triangular drum, revealing the failing third test.
// The filename is deliberately tiny on the object and repeated in the text.
export function bench(){
 const root=new T.Group(),base=group(root)
 const shell=coating('#e1dac7',.37,.13), blue=coating('#075766',.32,.17),deep=mat('#18262b')
 for(const x of [-.59,.54])for(const z of [-.193,.193])disk(base,rubber,x,0,z,.103,.122)
 box(base,navy,-.06,.163,0,1.54,.192,.751,.067)
 box(base,shell,-.06,.58,0,1.59,.899,.75,.09,4)
 box(base,blue,-.06,.926,-.06,1.595,.312,.66,.063)
 for(let i=0;i<10;i++)box(base,deep,-.54+i*.107,1.08,-.14,.05,.01,.288,.005)
 for(let i=0;i<3;i++)box(base,metal,-.32,.65-i*.096,-.377,.66,.044,.026)
 print(base,.343,.55,-.378,.4,.28,[['BAIDU',.5,.27,.294,'#183038','center'],['LAB',.5,.68,.32,'#183038','center']]).rotation.y=Math.PI
 const panel=group(base,-.07,.676,.323)
 panel.rotation.x=-.23
 box(panel,blue,0,0,0,1.56,.719,.212,.068)
 box(panel,chrome,0,0,.105,1.456,.544,.038,.018)
 box(panel,deep,0,0,.125,1.426,.506,.067,.032)
 for(let i=0;i<4;i++)knob(panel,brass,(i%2-.5)*1.412,(i<2?1:-1)*.3,.107,.021,.013)
 const enamel=coating('#fc5432',.35,.24)
 const green=mat('#76ffbd',.42,.05,{emissive:0x54ffc1,emissiveIntensity:.32})
 function sign(p,x,status){
   box(p,mat('#111c21'),x,0,0,.395,.388,.055,.024)
   const bar=(c,u,v,w,s)=>{box(p,c,x+u,v,.038,w,.064,.021,.01).rotation.z=s}
   if(status==='ok'){bar(green,-.07,-.036,.147,-.81);bar(green,.035,.012,.266,.913)}
   if(status==='no'){bar(enamel,0,0,.306,.75);bar(enamel,0,0,.306,-.75)}
   if(status==='wait')bar(cream,0,0,.182,0)
 }
 const spool=group(root)
 spool.position.copy(panel.position)
 spool.rotation.x=panel.rotation.x
 const drum=group(spool,.462,0,.029)
 for(const x of [-.462,0]){
   const tile=group(panel,x,0,.14);sign(tile,0,'ok')
 }
 for(const [idx,status] of ['wait','no','wait'].entries()){
   const side=group(drum);side.rotation.x=-idx*2*Math.PI/3
   sign(group(side,0,0,.125),0,status)
 }
 // Pivot runs through the outside bearing. Handle and knob share a single shaft.
 for(const [x,r,m] of [[.706,.216,ink],[.767,.182,metal],[.818,.127,navy],[.894,.072,chrome]]){
   disk(base,m,x,.65,-.109,r,.093).rotation.z=-Math.PI/2
 }
 const shaft=group(root,.881,.65,-.109)
 box(shaft,brass,0,.354,0,.066,.706,.087,.026)
 disk(shaft,chrome,0,.594,0,.069,.14)
 ball(shaft,enamel,0,.759,0,.148)
 knob(shaft,chrome,.043,0,0,.065,.078).rotation.y=Math.PI/2
 box(base,ink,-.31,.248,.384,.838,.149,.032,.014)
 const stage=group(root,-.31,.248,.402)
 const front=print(stage,0,0,0,.78,.109,[['BUILD     START',.5,.52,.72,'#ffdda7','center','monospace']])
 const back=print(stage,0,0,0,.79,.109,[['PLAYTEST   →   BUG',.5,.52,.69,'#ffba8b','center','monospace']])
 for(let i=0;i<4;i++)box(base,i===3?orange:navy,.22+i*.098,.245,.389,.072,.14,.081,.022)
 pack(base)
 root.userData.play=t=>{
  shaft.rotation.x=.13+1.859*t
  drum.rotation.x=2*Math.PI/3*T.MathUtils.smoothstep(t,.29,.91)
  back.visible=t>.57
  front.visible=!back.visible
 }
 root.userData.play(0)
 return root
}

// A tiny stage with a swivelling broadcast mic and two rising audience members.
export function floor(){
 const root=new T.Group(),pod=group(root)
 const blue=coating('#2a7684',.31,.2),amber=coating('#fd6336',.29,.11)
 disk(pod,rubber,0,0,0,.844,.104,.026)
 disk(pod,blue,0,.075,0,.888,.148,.05)
 disk(pod,brass,0,.209,0,.865,.035,.015)
 disk(pod,cream,0,.242,0,.839,.053,.018)
 for(const i of [-1,0,1])knob(pod,i===0?orange:cream,i*.096,.147,.886,.021,.012)
 for(const s of [-1,1]){
   const x=.485*s
   disk(pod,brass,x,.286,.014,.238,.027,.007)
   disk(pod,ink,x,.301,.014,.21,.024,.005)
 }
 const guests=[-1,1].map((s,i)=>{
   const guest=group(root,s*.485,.308,.014)
   ball(guest,s===-1?amber:blue,0,.144,0,.184,.165,.168)
   disk(guest,cream,0,.232,0,.124,.057)
   ball(guest,mat(i?'#d78955':'#ffc688'),0,.41,0,.18,.185,.174)
   ball(guest,ink,0,.462,-.05,.188,.169,.151)
   for(const a of [-1,1]){
     ball(guest,ink,.06*a,.42,.161,.019,.026,.016,12)
     ball(guest,i?brass:navy,.172*a,.426,0,.039,.061,.041,12)
   }
   if(!i){
     disk(guest,navy,0,.535,.04,.201,.038)
     ball(guest,navy,0,.548,-.01,.164,.111,.157)
     ball(guest,orange,0,.658,-.01,.03)
   }else{
     ball(guest,ink,.115,.605,-.04,.087)
     for(const a of [-1,1])mesh(guest,new T.TorusGeometry(.053,.009,6,24),navy,.061*a,.411,.176)
   }
   return pack(guest)
 })
 const pivot=group(root,0,.304,-.119)
 disk(pivot,navy,0,0,0,.187,.087,.03)
 disk(pivot,brass,0,.067,0,.135,.036)
 disk(pivot,chrome,0,.085,0,.056,.584)
 disk(pivot,ink,0,.52,0,.105,.096)
 const mic=group(pivot,0,.619,0)
 box(mic,brass,0,0,0,.65,.088,.123,.04)
 for(const s of [-1,1]){
   box(mic,brass,s*.322,.2,0,.065,.452,.135,.031)
   disk(mic,metal,s*.255,.418,0,.081,.113,.016).rotation.z=-s*Math.PI/2
 }
 const head=group(mic,0,.421,0)
 box(head,metal,0,0,0,.509,.68,.39,.156,5)
 for(const s of [-1,1]){
   for(let j=-2;j<=2;j++){
     box(head,ink,0,j*.083,s*.181,.43-.014*j*j,.053,.036,.018,3)
   }
   box(head,chrome,0,0,.20*s,.054,.491,.023,.011)
 }
 box(head,navy,0,0,.214,.169,.161,.03,.015)
 knob(head,amber,0,0,.235,.057,.026)
 pack(head)
 pack(pod)
 root.userData.play=t=>{
   guests.forEach((g,j)=>{
     const p=T.MathUtils.smoothstep(t,j*.19,.72+j*.23)
     g.scale.set(.87+.13*p,.001+p,.87+.13*p)
     g.rotation.y=(j?-1:1)*(.42-.24*p)
     g.rotation.z=(j?-1:1)*Math.sin(p*Math.PI)*.2
   })
   pivot.rotation.y=.22-1.1*t
   mic.rotation.z=-.08+.59*t
   head.rotation.x=-.16+.26*t
 }
 root.userData.play(0)
 return root
}
