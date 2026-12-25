import * as T from 'three'
import {group,box,disk,lathe,soft,pack,metal,orange,chrome,navy,ink,cream} from './workshop'
import {coating} from './finish'
import {ramp} from './reactions'
import {pairs,sideOf,nearbyLinks} from './nearby.mjs'
export {sideOf,nearbyLinks}

const sizes={mic:.579,jam:.476,photos:.643}
const angles={mic:.4,jam:.286,photos:.29}
const axis=new T.Vector3(0,1,0)

function wing(world,side){
 const root=group(world)
 const base=group(root)
 const enamel=coating('#ede7d9',.46,.08)
 const rim=coating('#c7bda9',.365,.71,true)
 const support=group(root)
 box(support,navy,-side*.493,-.121,.067,.722,.087,.326,.042)
 box(support,metal,-side*.528,-.083,.067,.67,.041,.281,.017)
 pack(support)
 disk(base,ink,0,-.181,0,.542,.061,.019,80)
 disk(base,orange,0,-.132,0,.558,.033,.009,80)
 disk(base,rim,0,-.105,0,.579,.077,.02,88)
 disk(base,enamel,0,-.039,0,.566,.039,.015,88)
 lathe(base,chrome,0,0,0,[[.569,-.039],[.579,-.024],[.564,-.019]],88)
 lathe(base,metal,0,0,0,[[.516,.0003],[.508,.0003]],80)
 for(const s of [-1,1]){
   disk(base,metal,s*.484,.001,0,.025,.009,.003,12)
   box(base,ink,s*.484,.011,0,.034,.004,.007,0).rotation.y=-.62
 }
 const tab=group(base,0,-.075,.565)
 box(tab,navy,0,0,0,.29,.124,.056,.024)
 for(const s of [-1,1])box(tab,orange,.051*s,0,.029,.052,.066,.012,.004)
 box(tab,cream,0,0,.029,.016,.069,.01,0)
 pack(base)
 soft(root,0,.021,1.68,1.42,.56,-.201)
 soft(root,0,.029,2.15,2.02,.27,-.221)
 soft(root,0,.01,1.21,1.12,.53,.004)
 root.visible=false
 return {root,side,support,heat:0}
}

// Stage coordinates, independent of the last angle of the home turntable.
const layout={
 photos:[2.553,-.88,1],mic:[2.566,-.88,1],
 jam:[2.787,-.918,1],code:[2.543,-.613,1],about:[1.50,-.33,.77]
}

// The full-size models keep their materials, lights and moving parts.
export function neighbors(world,deck,items,el){
 const trays=[wing(world,-1),wing(world,1)]
 const pin=new T.Vector3()
 let hot='',look=0
 function arrange(view,f,y,crossing,still,dt){
   const target=layout[view]
   const previous=crossing&&layout[crossing.from]
   const enter=crossing?ramp(crossing.t,.656,.96):ramp(f,.644,.995)
   look=0
   for(const [i,tray] of trays.entries()){
     const {root,side,support}=tray
     const key=pairs[view]?.[i]
     const leave=crossing?1-ramp(crossing.t,.075,crossing.side===side?.529:.321):0
     const old=previous&&leave>0
     const pose=old?previous:target
     const show=old?leave:enter
     const heat=tray.heat=still?0:T.MathUtils.damp(tray.heat,key&&key===hot?1:0,14,dt)
     look+=heat*side
     root.visible=!!pose&&show>.001
     if(root.visible){
       const [x,z,s]=pose
       const lift=.073*heat
       const oldHeight=old&&crossing.from!=='about'?crossing.stage.y:0
       root.position.set(side*x,(old?oldHeight:y)+lift,z)
       if(old&&crossing.side===side)root.position.x-=side*.228*crossing.approach
       root.scale.setScalar(s*show)
       support.visible=(old?crossing.from:view)!=='about'
     }
     if(!target)continue
     const [x,z,s]=target
     const k=crossing?1:enter
     if(k<=.001)continue
     const wrap=items[key].wrap
     wrap.visible=true
     wrap.position.set(side*x,y+.073*heat,z).applyAxisAngle(axis,-deck.rotation.y)
     wrap.rotation.set(0,-side*angles[key]*(1-.66*heat)-deck.rotation.y,0,'YXZ')
     wrap.scale.setScalar(sizes[key]*k*s*(1+.084*heat))
   }
 }
 function links(cam,w,h,view,ready){
   if(!el.childElementCount)return
   const live=!!(ready&&pairs[view]&&trays.every(o=>o.root.visible))
   el.classList.toggle('landed',live)
   if(!live)return
   const unit=h/(cam.top-cam.bottom)
   cam.updateMatrixWorld()
   for(const [i,tray] of trays.entries()){
     const button=el.children[i]
     const key=button.dataset.open
     const [x,z,s]=layout[view]
     const height=(key==='mic'?1.185:key==='photos' ? .79 : .855)*s
     pin.set(tray.side*x,tray.root.position.y-.073*tray.heat,z).project(cam)
     const width=Math.max(44,1.164*s*unit)
     const top=(1-pin.y)*h*.5-height*unit
     const left=(1+pin.x)*w*.5-width*.5
     const style=button.style
     const x0=Math.round(T.MathUtils.clamp(left,0,w-width))
     const y0=Math.round(top)
     const size=Math.round(width),length=Math.max(44,Math.round((height+.425*s)*unit))
     const box=x0+' '+y0+' '+size+' '+length
     if(tray.box===box&&tray.link===button)continue
     tray.box=box
     tray.link=button
     style.left=x0+'px'
     style.top=y0+'px'
     style.width=size+'px'
     style.height=length+'px'
   }
 }
 function attend(p){
   if(!p||!p.action||!look)return
   const a=p.action
   const amount=1-.73*(a.grip||0)
   a.yaw+=look*.458*amount
   a.eyesX=T.MathUtils.lerp(a.eyesX||0,Math.sign(look),Math.abs(look))
   a.roll-=look*.075
   p.staging=Math.max(p.staging||0,Math.abs(look))
 }
 return {arrange,links,attend,point(key){hot=key},reset(){hot='';for(const tray of trays)tray.heat=0}}
}
