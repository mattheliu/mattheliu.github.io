import * as T from 'three'
import {group,mat,disk,soft,lathe,box,orange,metal,rubber,ink,chrome,pack} from './workshop'
import {coating} from './finish'
import {ramp} from './reactions'

// Stage coordinates are independent of the yaw the visitor left on the desk.
// Radii of the oval, subject position, figure position, camera height and width.
export const arrangements={
 code:  {rx:2.32,rz:1.65,object:[.603,0,-.55],yaw:-.203,scale:1,actor:[-1.234,.28,.824,.50],height:3.57,width:6.57,eye:.81},
 mic:   {rx:2.463,rz:1.856,object:[-1.039,0,-.196],yaw:.489,scale:1.016,actor:[.694,-.542,1.013,-.16],height:3.964,width:6.57,eye:.789},
 jam:   {rx:2.76,rz:2.606,object:[-.042,.005,1.279],yaw:.01,scale:.85,actor:[-1.256,-.869,.963,.346],height:4.875,width:7.04,eye:1.04},
 photos:{rx:2.40,rz:1.915,object:[1.115,0,-.636],yaw:-.237,scale:1.12,actor:[-1.104,-.441,.939,.093],height:3.94,width:6.57,eye:.748}
}
const mix=T.MathUtils.lerp
function plinth(parent){
 const root=group(parent)
 const base=group(root)
 const shell=coating('#d3c9b8',.355,.68,true)
 const ivory=coating('#f1ebde',.51,.043)
 const teal=mat('#224953',.29,.32)
 disk(base,ink,0,-.185,0,.948,.099,.025,128)
 disk(base,orange,0,-.138,0,.969,.041,.009,128)
 disk(base,shell,0,-.104,0,1,.088,.022,160)
 disk(base,ivory,0,-.037,0,.984,.037,.015,160)
 lathe(base,chrome,0,0,0,[[.982,-.036],[.993,-.029],[.985,-.021]],158)
 lathe(base,mat('#c9bda4',.56),0,0,0,[[.941,.0002],[.936,.0002]],158)
 // Small inlaid witness marks at the front of the base.
 for(let i=-6;i<=6;i++){
   const angle=i*.064
   const pip=group(base)
   pip.rotation.y=angle
   box(pip,i===0?orange:teal,0,.001,.909,i===0?.014:.005,.002,i%3===0?.053:.028,0)
 }
 pack(base)
 const feet=group(root)
 soft(feet,.02,.05,2.32,3.18,.265,-.228)
 soft(feet,0,0,2.14,2.85,.44,-.211)
 const contacts=group(parent)
 for(const side of [-1,1])soft(contacts,side*.19,0,.807,1.02,.85,.012)
 soft(contacts,0,-.043,1.83,1.009,.48,.008)
 const propShadow=group(parent)
 soft(propShadow,0,0,2.6,2.42,.52,.009)
 soft(propShadow,0,0,2.3,1.79,.47,.013)
 function snapshot(){
   return {rx:root.visible?root.scale.x:0,rz:root.scale.z,y:root.position.y,
     height:root.scale.y,shadow:propShadow.position.clone(),width:propShadow.visible?propShadow.scale.x:0}
 }
 function show(spec,f,y,room,dz,docking,crossing){
   if(crossing){
     const {stage,blend,x,z,size,appear,retire}=crossing
     // Keep the base under the walker until the new floor has arrived.
     const u=!spec?ramp(crossing.t,.398,.899):!stage.rx?ramp(crossing.t,.056,.582):blend
     const h=mix(stage.rx?stage.height:0,spec?1:0,u)
     const level=crossing.y
     root.visible=contacts.visible=propShadow.visible=h>.001
     const width=mix(stage.rx,spec?.rx||0,u)
     const depth=mix(stage.rx?stage.rz:0,spec?.rz||0,u)
     const narrow=stage.rx&&spec?.rx?1-.092*crossing.turn:1
     crossing.radius=Math.max(width*narrow,depth)
     if(!root.visible)return
     root.scale.set(width*narrow,h,depth)
     root.position.y=level
     contacts.position.set(x,level,z)
     contacts.scale.setScalar(size*h)
     const old=retire>appear
     const rate=crossing.side?(old?1-ramp(crossing.t,.02,.347):ramp(crossing.t,.656,.923)):old?retire:appear
     const shared=['jam','code'].includes(crossing.from)&&['jam','code'].includes(crossing.to)
     if(spec)shadowPosition(spec,level)
     if(shared)propShadow.position.lerp(stage.shadow,1-blend)
     else if(old)propShadow.position.copy(stage.shadow)
     propShadow.position.y=level
     const footprint=shared?mix(stage.width,1.21,blend):old?stage.width*rate:spec?shadowSize(spec)*rate:0
     propShadow.scale.set(footprint,1,footprint*.779)
     return
   }
   const level=docking?ramp(f,0,.678):ramp(f,.16,.96)
   const visible=!!spec&&level>.001
   root.visible=contacts.visible=propShadow.visible=visible
   if(!visible)return
   root.scale.set(spec.rx*level,level,spec.rz*level)
   root.position.y=docking?y*f-.035*(1-level):y-(1-level)*2
   const [x,z,s]=spec.actor
   contacts.position.set(x+room,root.position.y,z+dz)
   contacts.scale.setScalar(s*level)
   contacts.scale.multiplyScalar(docking?ramp(f,.65,.955):1)
   shadowPosition(spec,root.position.y)
   const footprint=shadowSize(spec)*level*(docking?ramp(f,.66,.948):1)
   propShadow.scale.set(footprint,1,footprint*.779)
 }
 function shadowSize(spec){
   return spec===arrangements.code||spec===arrangements.jam?1.21:spec===arrangements.photos?.80:.55
 }
 function shadowPosition(spec,y){
   if(spec===arrangements.jam)propShadow.position.set(1.054,y,-1.123)
   else propShadow.position.set(spec.object[0],y,spec.object[2]*(spec===arrangements.photos?.91:.55))
 }
 return {show,snapshot}
}

export function companion(world){
 const stage=plinth(world)
 let beat=null,waving=false
 const zero={power:0,t:0}
 function respond(key,value){
   beat={key,value,start:performance.now(),t:0,power:0}
 }
 function sample(now){
   if(!beat)return zero
   const t=beat.t=Math.max(0,(now-beat.start)*.001)
   if(t>=1.275){beat=null;return zero}
   beat.power=ramp(t,0,.219)*ramp(t,1.275,.725)
   return beat
 }
 function pose(key,f,now,mx,my,aside){
   const {t,power:b,value,key:trigger}=sample(now)
   const h=waving?1:trigger==='hello'?b:0
   const nudge=trigger===key?b:0
   const lean=Math.sin(t*9)*nudge
   const arrival=Math.sin(f*Math.PI)
   const p={
     pitch:-.285-.103*my,yaw:-.098+.21*mx,roll:.055*mx,open:1,
     power:f,eyesX:mx,eyesY:my,knee:arrival*.091
   }
   switch(key){
     case 'code':{
       p.yaw=.227+.423*nudge+.183*mx
       p.pitch=-.16+.10*lean
       p.eyesX=.72
       p.roll=-.082+.18*nudge
       p.right=[1.06+.46*nudge,1.72+.57*nudge,-.28,-.42,.09]
       if(value){
         p.jump=.145*Math.sin(Math.PI*ramp(t,.165,.617))*nudge
         p.left=[.56+1.28*nudge,.63+1.84*nudge,-.27,-.26]
         p.wink=ramp(t,.43,.61)*ramp(t,.83,.64)*nudge
       }else{
         p.left=[.47+1.69*nudge,.36+2.55*nudge,-.28,-.32,.095*nudge]
         p.lean=-.11*nudge
       }
       break
     }
     case 'mic':
       p.yaw=.032+.181*mx
       p.pitch=-.331-.071*my
       p.roll=.055-.066*mx
       p.left=[.48,.59,-.247,-.338]
       p.right=[.62,.64,-.366,-.404]
       break
     case 'jam':
       p.pitch=-.237+.126*nudge-.05*my
       p.yaw=.13+.18*mx+.586*nudge
       p.right=[1.156-.42*nudge,1.59-.29*nudge,-.315,-.42,.144]
       p.left=[.55+.83*nudge,.38+1.24*nudge,-.25,-.26]
       p.lean=-.095*nudge
       p.eyesX=.72
       break
     case 'photos':
       p.pitch=-.372-.08*my
       p.yaw=-.088+.22*mx
       p.roll=-.086+.054*mx
       p.right=[.59,.71,-.31,-.58]
       p.left=[.48,.64,-.32,-.49]
       break
   }
   if(aside&&key!=='photos'&&key!=='mic'){
     const arm=key==='mic'?'left':'right'
     const rest=p[arm]
     const lowered=[.566,.457,-.25,-.37,0]
     p[arm]=lowered.map((v,i)=>mix(rest[i]||0,v,aside))
     p.eyesX=mix(p.eyesX,key==='mic'?-.97:.97,aside)
     p.yaw+=aside*(key==='mic'?-.25:.153)
   }
   if(h){
     const arm='left'
     const rest=p[arm]||[.38,.235,-.131,-.235]
     p[arm]=[1.71,2.56+.36*Math.sin(13*t),-.24,-.35,.08].map((v,i)=>mix(rest[i]||0,v,h))
     p.yaw=mix(p.yaw,key==='mic'?.32:-.27,h)
     p.roll=mix(p.roll,key==='mic'?.18:-.18,h)
     p.wink=ramp(t,.417,.582)*ramp(t,.82,.61)
   }
   return {action:p,walk:f,staging:Math.max(b,h,aside,arrival)*f}
 }
 return {respond,pose,present:stage.show,snapshot:stage.snapshot,salute(){waving=!waving},reset(){beat=null;waving=false}}
}
