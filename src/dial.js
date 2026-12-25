import * as T from 'three'
import {mat,mesh,group,place,box,ball,disk,lathe,pack,print,soft,knob,metal,chrome,navy,ink,rubber,orange,cream,white,led} from './workshop'
import {coating} from './finish'
import {voice} from './voice'
import {guide} from './guide'
import {pass} from './pass'
import {bench,floor} from './bench'
import {entries} from './archive.mjs'
const PI=Math.PI,TAU=2*PI,N=entries.length
export const step=TAU/N
export const modulo=n=>((n%N)+N)%N
export const appointments=entries
const models={bridge:voice,internlm:guide,hackathon:pass,agent:bench,aaif:floor}
function wedge(p,m,a,b,r,R,h){
  const ring=new T.Shape()
  ring.absarc(0,0,R,a,b,false)
  ring.absarc(0,0,r,b,a,true)
  ring.closePath()
  const g=new T.ExtrudeGeometry(ring,{depth:h,bevelSize:.008,bevelThickness:.011,bevelSegments:2,curveSegments:20})
  const o=mesh(p,g,m,0,0,0)
  o.rotation.x=-PI/2
  return o
}
function plaque(parent){
 const enamel=coating('#183e46',.355,.34)
 disk(parent,ink,0,.014,0,1.873,.064,.018,152)
 disk(parent,enamel,0,.075,0,1.838,.113,.032,160)
 disk(parent,mat('#e3b774',.29,.71),0,.15,0,1.787,.074,.017,150)
 disk(parent,coating('#f2e8d2',.59,.025),0,.207,0,1.751,.064,.024,140)
 for(let i=0;i<3;i++)lathe(parent,i===0?metal:'#c4ad8d',0,.272,0,[[1.63+i*.036,0],[1.62+i*.036,0]],152)
 for(let j=0;j<3;j++){
   const o=group(parent);o.rotation.y=TAU*j/3+PI
   disk(o,metal,0,.27,1.545,.055,.009,.001,20)
   box(o,ink,0,.282,1.545,.058,.002,.01,0).rotation.y=.7
 }
 soft(parent,-.92,-.18,2.17,1.91,.42,.279)
 for(const s of [-1,1])soft(parent,-.92+s*.269,-.179-s*.055,.924,1.19,.85,.281)
 soft(parent,.7,.303,2.18,1.502,.21,.279)
 disk(parent,mat('#bead8c',.42,.55),.74,.272,.213,.662,.018,.009)
 disk(parent,navy,.74,.289,.213,.639,.036,.016)
 disk(parent,mat('#426262',.39,.22),.74,.323,.213,.559,.011,.005)
 disk(parent,ink,.74,.329,.213,.528,.009,.003)
 disk(parent,mat('#253a43',.305,.205),.74,.337,.213,.488,.012,.004)
 const emblem=group(parent,.74,.355,.213)
 emblem.rotation.y=.46
 for(const [rx,rz] of [[.307,.134],[.177,.268]]){
   const ring=new T.Mesh(new T.TorusGeometry(1,.058,8,48),metal)
   ring.rotation.x=PI*.5;ring.scale.set(rx,rz,.145)
   emblem.add(ring)
 }
 disk(emblem,orange,0,0,0,.061,.013,.002)
 for(let i=0;i<13;i++){
   const phi=TAU*i/13
   disk(parent,i%3?metal:orange,.74+.602*Math.cos(phi),.324,.213+.602*Math.sin(phi),.021,.005,.002,12)
 }
}
function waiter(){
 const tray=new T.Group()
 disk(tray,rubber,-.728,-.024,0,.205,.091,.033)
 disk(tray,chrome,-.728,.063,0,.159,.037,.011)
 disk(tray,navy,0,.075,0,.788,.09,.031,96)
 disk(tray,orange,0,.133,0,.811,.042,.011,96)
 disk(tray,metal,0,.166,0,.826,.045,.022,96)
 disk(tray,cream,0,.202,0,.79,.018,.008,96)
 soft(tray,.055,0,1.65,1.28,.38,.222)
 soft(tray,0,0,1.29,.965,.50,.223)
 for(let i=-1;i<=1;i++)box(tray,i?white:orange,i*.064,.119,.788,.034,.024,.012,.004)
 return pack(tray)
}
// A mechanical rotor driven by the active entry. The index is fixed in front.
// It stays at twelve o'clock relative to the reader even if the desk was spun.
export function chronograph(parent,cn) {
 const root=group(parent),rotor=group(root),bowl=group(root),pod=group(root,0,.276,0)
 const base=group(root),salver=group(root),tray=waiter()
 salver.add(tray)
 const r2=coating('#e1d5c0',.365,.55,true)
 disk(base,rubber,0,.001,0,2.592,.043,.022,164)
 disk(base,r2,0,.006,0,2.58,.052,.017,176)
 disk(base,navy,0,.045,0,2.536,.026,.012,176)
 plaque(bowl)
 pack(bowl)
 const pointer=group(base,0,0,0)
 box(pointer,rubber,0,.008,2.638,.344,.092,.252,.037,3)
 box(pointer,orange,0,.066,2.618,.282,.089,.282,.03,3)
 box(pointer,cream,0,.114,2.618,.025,.007,.234,.003)
 const selected=mat('#ce3908',.37,.11)
 const marks=[]
 const stock=coating('#f3eee3',.51,.09)
 for(let i=0;i<N;i++){
   const holder=group(rotor);holder.rotation.y=i*step
   const half=step*.477
   const tile=group(holder,0,.075,0)
   const cap=wedge(tile,stock,-PI/2-half,-PI/2+half,1.921,2.502,.06)
   const id=String(i+1).padStart(2,'0')
   const text=print(tile,0,.074,2.206,.48,.315,[[id,.5,.52,.91,'#ffffff','center','Arial']],'',true)
   const decals=group(tile)
   for(const side of [-1,1]){
     const stripe=group(decals);stripe.rotation.y=side*.356
     const mark=print(stripe,0,.074,2.2,.825,.204,[[side<0?appointments[i].mark:['VOICE','NOTES','PASS','TEST','MIC'][i],.5,.52,.76,'#ffffff','center','monospace']],'',true)
     text.material.color.set('#203035')
     mark.material.color=text.material.color
   }
   for(let j=-11;j<=11;j++){
     const tick=group(decals);tick.rotation.y=j*step/24
     box(tick,j===0?orange:'#84796a',0,.073,2.44,j%4===0?.023:.011,.004,j%4===0?.082:.04,.001,1)
   }
   for(const s of [-1,1]){
     const pivot=group(decals);pivot.rotation.y=s*.541
     disk(pivot,metal,0,.067,2.174,.047,.012,.004,16)
     box(pivot,ink,0,.08,2.174,.054,.003,.011,.001,1).rotation.y=.55
   }
   pack(decals)
   marks.push({cap,tile,text})
 }
 for(let i=0;i<N*10;i++){
  const pin=group(base);pin.rotation.y=i*TAU/(N*10)
  box(pin,i%10===0?ink:metal,0,.056,2.567,.013,.014,.045,.002,1)
 }
 pack(base)
 // Extending pickup spindle on the pad under the display tray.
 const liftPost=group(root,.74,.342,.213)
 disk(liftPost,navy,0,0,0,.334,.63,.024)
 disk(liftPost,chrome,0,.57,0,.318,.37,.013)
 disk(liftPost,orange,0,.859,0,.36,.06,.01)
 disk(liftPost,ink,0,.918,0,.397,.082,.022)
 pack(liftPost)
 const pieces=new Map()
 function build(i){
   const id=appointments[i].id
   if(pieces.has(id))return pieces.get(id)
   const obj=group(pod)
   const figure=models[id](cn)
   obj.add(figure)
   const bb=new T.Box3()
   figure.updateWorldMatrix(true,true)
   figure.traverseVisible(o=>{if(!o.isMesh)return;if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();bb.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld))})
   bb.applyMatrix4(new T.Matrix4().copy(obj.matrixWorld).invert())
   const dims=bb.getSize(new T.Vector3()),center=bb.getCenter(new T.Vector3())
   const scale=Math.min(2.38/dims.y,2.7/dims.x,2.55/dims.z)
   figure.position.sub(new T.Vector3(center.x,bb.min.y,center.z))
   obj.scale.setScalar(scale)
   const orientation={bridge:-.235,internlm:-.167,hackathon:-.136,agent:-.19,aaif:-.31}[id]
   const handSize=Math.min(1.68/dims.y,1.824/dims.x,1.555/dims.z)
   const out={obj,orientation,scale,handSize,height:dims.y*scale}
   pieces.set(id,out)
   return out
 }
 let idx=-1,displayed=null,travel=0,selectedId=-1,sway=0,drive=0
 const tween=t=>t*t*(3-2*t)
 const hand=new T.Vector3()
 const centerEye=new T.Vector3()
 let lift=0,progress=0,zoom=0,flourish=0,phase=0,target=0,pulse=0
 const pose={carry:0,reach:1,turn:0,offer:0,walk:0,hello:0}
 // The hand goes down before the next object rises. While the visitor spins
 // several detents the pilot waits for the newest item, never queues old ones.
 function update(distance,current,fraction,immediate,dt,mx,spin,peek,reverse){
   root.visible=fraction>.0001
   if(!root.visible){
     travel=0;idx=-1;pose.carry=0
     if(displayed)displayed.obj.visible=false
     selectedId=-1;displayed=null
     return null
   }
   root.position.y=-(1-fraction)*.53
   bowl.position.y=rotor.position.y=base.position.y=-peek*4
   bowl.visible=rotor.visible=base.visible=peek<.98
   rotor.rotation.y=-distance*step
   const m=modulo(current)
   if(idx!==m){
     if(idx>=0)sway=modulo(m-idx)<=N/2?1:-1
     else travel=1
     idx=m
     marks.forEach(({cap,text,tile},i)=>{
       cap.material=i===m?selected:stock
       text.material.color.set(i===m?'#fffbeb':'#202d34')
       tile.position.y=i===m?.121:.075
     })
   }
   if(immediate){travel=1;sway=0}
   else if(displayed&&selectedId!==idx)travel=Math.max(0,travel-dt*3.26)
   else travel=Math.min(1,travel+dt*2.04)
   if(!displayed||selectedId!==idx&&(travel===0||immediate)){
     if(displayed)displayed.obj.visible=false
     selectedId=idx;displayed=build(idx);displayed.obj.visible=true
     phase=+reverse
     drive=immediate?0:1
   }
   target=+reverse
   if(selectedId===idx){
     const rate=selectedId===2?1.16:1.34
     const delta=target-phase
     phase=immediate?target:phase+Math.sign(delta)*Math.min(Math.abs(delta),rate*dt)
   }
   pulse=4*phase*(1-phase)
   displayed.obj.children[0].userData.play(tween(phase))
   if(immediate)drive=0
   drive=Math.max(0,drive-dt*1.08)
   progress=tween(T.MathUtils.clamp((fraction-.36)/.64,0,1))
   lift=tween(travel)*progress
   zoom=peek
   pose.reach=lift
   pose.carry=fraction
   pose.turn=sway*Math.sin(travel*PI)
   pose.offer=peek+.47*pulse*(1-peek)
   pose.cue=pulse*(1-peek)
   pose.walk=fraction
   flourish=spin+mx*.14+pose.turn*.60
   return pose
 }
 function present(palm){
   if(!root.visible||!displayed)return
   // Solve the tray position in the workbench's frame from the actual glove.
   // Its metal foot rests in the palm even when the head and suit move.
   palm.getWorldPosition(hand)
   root.worldToLocal(hand)
   const size=tween(Math.min(1,progress*1.8))
   salver.position.copy(hand)
   salver.position.x+=.728*size
   salver.position.z+=.133
   salver.position.y+=.145
   salver.scale.setScalar(Math.max(.001,size))
   salver.visible=size>.01&&zoom<.99
   liftPost.scale.y=.002+Math.max(0,salver.position.y-.269)*tween(Math.min(1,(1-lift)*1.32))*size*(1-zoom)
   liftPost.visible=liftPost.scale.y>.008
   const {obj,scale,handSize,orientation,height}=displayed
   const grow=tween(Math.min(1,lift*1.72))
   for(const o of tray.children){if(o.material?.transparent)o.material.opacity=.47*grow*(1-zoom)}
   pod.position.copy(salver.position)
   pod.position.y+=.221*size+.042*Math.sin(lift*PI)
   centerEye.set(0,1.294-.5*height,.03)
   pod.position.lerp(centerEye,zoom)
   obj.rotation.y=orientation*(1-.67*zoom)+flourish
   obj.scale.setScalar(Math.max(.001,T.MathUtils.lerp(handSize,scale,zoom)*grow))

 }
 return {root,update,present,busy:reverse=>target!==+reverse||travel<1||selectedId!==idx||phase!==target||drive>0,touches(ray){
   if(!displayed||!root.visible)return false
   const meshes=[]
   displayed.obj.traverseVisible(o=>{if(o.isMesh)meshes.push(o)})
   return ray.intersectObjects(meshes,false).length>0
 }}
}
