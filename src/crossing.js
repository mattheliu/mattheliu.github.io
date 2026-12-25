import * as T from 'three'
import {arrangements} from './duet'
import {ramp} from './reactions'
import {sideOf} from './neighbors'

const {lerp,clamp}=T.MathUtils
const vec=()=>new T.Vector3()
const up=new T.Vector3(0,1,0)
const wrapAngle=a=>Math.atan2(Math.sin(a),Math.cos(a))
const isPaper=key=>key==='photos'||key==='mic'

// Snapshot the live transforms in stage coordinates. A second navigation
// can redirect the same figure, even halfway through a stride or a rotation.
export function crossStage(from,to,{cam,deck,props,hero,album,qa,partner,keyboard,previous}){
 const start=new Map()
 for(const item of props){
   const {position,quaternion,scale,visible}=item.wrap
   if(visible)start.set(item,{
     pos:position.clone().applyQuaternion(deck.quaternion),
     rot:quaternion.clone().premultiply(deck.quaternion),size:scale.x
   })
 }
 const actor=start.get(hero)
 const origin=actor?.pos.clone()||vec().set(-2.9,.28,-.58)
 const oldYaw=actor?new T.Euler().setFromQuaternion(actor.rot,'YXZ').y:0
 const eye=cam.getWorldDirection(vec())
 const oldPitch=Math.asin(-eye.y)
 const oldPan=Math.atan2(-eye.x,-eye.z)
 eye.multiplyScalar(14).add(cam.position)
 const oldZoom=2*cam.top
 const oldKeys=keyboard.visible?keyboard.scale.x:0
 const keysAt=keyboard.position.clone()
 const stage=partner.snapshot()
 const spec=arrangements[from]
 const paper=from==='photos'?album:from==='mic'?qa:null
 const putting=from!==to?paper?.stow():null
 // A redirect changes the destination without replaying a full landing.
 const delay=Math.min(putting?.duration||0,previous?.from===from ? .285 : Infinity)
 const hand=paper&&{x:paper.x,z:paper.z,yaw:paper.yaw}
 const next=props.find(item=>item.key===to)
 const side=start.has(next)&&!previous?sideOf(from,to):0
 // The guide meets the selected prop at the rim. The turntable then
 // carries them together to the final positions in the new story.
 const nearSide=side*origin.x>.52
 const stopX=from==='about' ? .594 : nearSide ? 1.364 : .964
 const meet=side?vec().set(side*stopX,0,-.303):null
 const edge=vec(),goal=vec()
 const baseTime=side ? 1.254 : from==='mic'||to==='mic' ? 1.14 : .96
 const duration=delay+(from===to ? .52 : previous ? .821 : baseTime)
 const flip=isPaper(from)&&isPaper(to)&&from!==to
 const spot=vec(),there=vec(),look=vec(),head=vec()
 const rot=new T.Quaternion(),inverse=new T.Quaternion(),finalRot=new T.Quaternion()
 const angles=new T.Euler(0,0,0,'YXZ')
 const initialDial=previous?.dial??+(from==='archive')
 const initialWheel=previous?.wheel??initialDial
 const state={from,to,side,stage,duration,move,frame,pose,pages,sample,release:delay?0:1,dial:initialDial,wheel:initialWheel}
 function sample(elapsed){
   const t=state.t=clamp((elapsed-delay)/(duration-delay),0,1)
   const blend=state.blend=ramp(t,.02,.975)
   state.walk=ramp(t,.113,.89)
   state.appear=ramp(t,flip ? .282 : .369,.832)
   state.retire=1-ramp(t,.051,flip ? .452 : .516)
   state.caseOpen=from==='jam' ? 1-ramp(t,.016,.426) : ramp(t,side ? .531 : .227,.866)
   state.approach=ramp(t,.074,.494)
   state.arrival=ramp(t,.438,.939)
   state.reach=ramp(t,.323,.486)*ramp(t,.699,.549)
   state.release=delay?Math.min(1,elapsed/delay):1
   state.dial=lerp(initialDial,+(to==='archive'),blend)
   state.wheel=lerp(initialWheel,+(to==='archive'),to==='archive'?ramp(t,.144,.745):ramp(t,.28,.87))
   if(delay)putting.sample(state.release)
   return state
 }
 function pages(key){
   if(from===to||key!==from&&key!==to)return null
   return {out:key===from,flip,t:state.t,pitch:state.pitch,reverse:from==='mic'}
 }
 function move(){
   const {walk,blend,retire,appear,t}=state
   const level=lerp(origin.y,hero.wrap.position.y,walk)
   inverse.copy(deck.quaternion).invert()
   // The computer is shared by two stories. It glides to the other
   // position while the keyboard folds away and the disk case opens.
   for(const item of props){
     if(item===hero)continue
     const wrap=item.wrap,old=start.get(item)
     const entering=wrap.visible
     if(old){
       const before=sideOf(from,item.key)
       const after=sideOf(to,item.key)
       if(entering&&side&&item===next){
         // A closed box comes in from the side before the rows unfold.
         // Pass camera bodies behind the guide when changing sides.
         const entry=state.approach
         const landing=state.arrival
         const wide=to==='mic' ? .735 : .838
         const size=lerp(old.size,to==='jam' ? .587 : to==='photos' ? .83 : .744,entry)
         edge.set(meet.x+wide*side,level,-.377)
         edge.lerp(old.pos,1-entry)
         goal.copy(wrap.position).applyQuaternion(deck.quaternion)
         edge.lerp(goal,landing)
         if(to==='photos'&&side<0)edge.z-=1.037*Math.sin(Math.PI*landing)
         if(to==='mic'&&side>0)edge.z-=1.214*Math.sin(Math.PI*landing)
         if(to==='jam')edge.z+=.242*Math.sin(Math.PI*landing)
         wrap.position.copy(edge).applyQuaternion(inverse)
         wrap.quaternion.slerp(rot.copy(old.rot).premultiply(inverse),1-lerp(entry*.17,1,landing))
         wrap.scale.setScalar(lerp(size,wrap.scale.x,landing))
       }else if(entering&&before&&after&&before===after){
         wrap.position.lerp(spot.copy(old.pos).applyQuaternion(inverse),1-blend)
         wrap.quaternion.slerp(rot.copy(old.rot).premultiply(inverse),1-blend)
         wrap.scale.setScalar(lerp(old.size,wrap.scale.x,blend))
       }else if(entering&&after){
         // Stow the unused tray beneath the rim. It must never cut across
         // the robot, nor travel through the computer on the opposite side.
         const fade=1-ramp(t,.024,from===item.key ? .378 : .275)
         const emerge=ramp(t,.673,.966)
         if(fade>0){
           wrap.position.copy(old.pos).applyQuaternion(inverse)
           wrap.quaternion.copy(old.rot).premultiply(inverse)
           wrap.scale.setScalar(old.size*fade)
         }else wrap.scale.multiplyScalar(Math.max(.0001,emerge))
         wrap.visible=fade+emerge>.006
       }else if(entering){
         wrap.position.lerp(spot.copy(old.pos).applyQuaternion(inverse),1-blend)
         wrap.quaternion.slerp(rot.copy(old.rot).premultiply(inverse),1-blend)
         wrap.scale.setScalar(lerp(old.size,wrap.scale.x,blend))
       }else{
         wrap.position.copy(old.pos).applyQuaternion(inverse)
         wrap.quaternion.copy(old.rot).premultiply(inverse)
         const shrink=from==='jam'&&item.key==='code'?1-ramp(t,.016,.353):retire
         wrap.position.y=level+(old.pos.y-origin.y)*shrink
         wrap.scale.setScalar(Math.max(.0001,old.size*shrink))
         wrap.visible=shrink>.002
       }
     }else if(entering){
       const grow=sideOf(to,item.key)?ramp(t,.668,.965):side&&to==='jam'?ramp(t,.63,.919):appear
       wrap.position.y=level+(wrap.position.y-hero.wrap.position.y)*grow
       wrap.scale.multiplyScalar(Math.max(.0001,grow))
       wrap.visible=grow>.002
     }
   }
   const keys=lerp(oldKeys,+keyboard.visible,blend)
   keyboard.position.lerp(keysAt,1-blend)
   keyboard.visible=keys>.002
   keyboard.scale.setScalar(Math.max(.0001,keys))
   const wrap=hero.wrap
   there.copy(wrap.position).applyQuaternion(deck.quaternion)
   finalRot.copy(wrap.quaternion)
   const facing=angles.setFromQuaternion(rot.copy(finalRot).premultiply(deck.quaternion)).y
   spot.copy(origin)
   let yaw=oldYaw
   if(hand&&delay){
     spot.x+=paper.x-hand.x
     spot.z+=paper.z-hand.z
     yaw+=paper.yaw-hand.yaw
   }
   const stop=meet||there
   const dx=stop.x-spot.x,dz=stop.z-spot.z
   const dist=Math.hypot(dx,dz)
   const stride=state.stride=Math.min(1,dist/.544)
   const turn=state.turn=ramp(t,0,.221)*ramp(t,side ? .747 : .883,side ? .364 : .519)*(side?1:stride)
   const heading=side?side*1.136:clamp(Math.atan2(dx,Math.max(.14,dz)),-1.33,1.33)
   state.direction=side||Math.sign(dx)
   const facingDelta=wrapAngle(facing-yaw)
   yaw+=facingDelta*walk
   yaw+=wrapAngle(heading-yaw)*turn
   const step=state.step=side?state.approach:walk
   if(side)meet.y=level
   spot.lerp(stop,step)
   spot.z+=.306*Math.sin(step*Math.PI)*stride
   if(side){
     spot.lerp(there,state.arrival)
     spot.z+=.112*Math.sin(state.arrival*Math.PI)
   }
   state.x=spot.x;state.y=spot.y;state.z=spot.z
   state.steps=step*Math.max(2,Math.round(dist/.391))*Math.PI
   state.size=lerp(actor?.size||1.16,wrap.scale.x,blend)
   wrap.position.copy(spot).applyQuaternion(inverse)
   wrap.rotation.set(0,yaw-deck.rotation.y,0,'YXZ')
   if(actor&&from==='about')wrap.quaternion.slerp(rot.copy(actor.rot).premultiply(inverse),1-ramp(t,0,.242))
   if(to==='about')wrap.quaternion.slerp(finalRot,ramp(t,.782,1))
   wrap.scale.setScalar(state.size)
   wrap.visible=true
 }
 function frame(cam,aimY,zoom,high,ratio){
   const {blend,t,release}=state
   const follow=ramp(t,.028,side ? .445 : .312)*ramp(t,.981,side ? .501 : .65)
   const lowering=delay?Math.sin(Math.PI*release):0
   // Track a point in the suit rather than a bobbing boot or waving hand.
   hero.wrap.localToWorld(head.set(0,1.16,.036))
   const pitch=state.pitch=lerp(oldPitch,high,blend)-.049*follow
   const pan=lerp(oldPan,0,blend)+state.direction*(side ? .195 : .316)*follow*(side?1:state.stride)
   look.set(0,aimY,0).lerp(eye,1-blend)
   const width=lerp(oldZoom,zoom,blend)/ratio
   const radius=Math.max(state.radius||0,state.wheel*2.81)
   const margin=Math.max(0,width/2-radius-.084)
   head.x=side?clamp(lerp(head.x*.59,edge.x,.248),-.756,.756):clamp(head.x*.69,-margin,margin)
   look.lerp(head,follow*.79)
   look.y-=.047*lowering
   cam.position.set(0,14*Math.sin(pitch),14*Math.cos(pitch)).applyAxisAngle(up,pan).add(look)
   cam.lookAt(look)
   const push=(side ? .126 : .066)*follow+.019*lowering
   const panX=Math.abs(look.x*Math.cos(pan)-look.z*Math.sin(pan))
   return Math.max(lerp(oldZoom,zoom,blend)*(1-push),ratio*2*(radius+panX+.063))
 }
 function pose(target,now,mx,my,dialPose){
   const {t,step,turn,stride,steps,direction}=state
   const leave=1-ramp(t,0,.214),arrive=ramp(t,.698,1)
   const prev=spec&&leave?partner.pose(from,1,now,mx,my,0):null
   if(prev&&paper)paper.pose(prev,1)
   if(leave===1&&prev)return prev
   const lead=ramp(t,0,.126)*ramp(t,.864,.571)
   const arrival=Math.sin(Math.PI*ramp(t,.765,.995))
   const a={power:1,open:1,pitch:-.217+.122*arrival,
     yaw:.21*direction*lead-.235*direction*turn,roll:-.058*direction*turn,
     eyesX:direction*lead,eyesY:-.36*arrival}
   if(to==='mic'){
     const listen=ramp(t,side>0?.636:.493,.794)*ramp(t,1,.794)
     a.yaw-=.59*listen
     a.eyesX-=.91*listen
   }
   if(to==='photos'){
     const glance=ramp(t,side<0?.661:.554,.803)*ramp(t,1,.803)
     a.yaw+=.48*glance
     a.eyesX+=.84*glance
   }
   const gait={phase:steps,speed:1.85,weight:stride*ramp(step,0,.103)*ramp(step,1,.805)}
   const endPose=leave>0?prev:target
   const k=leave||arrive
   if(endPose?.action&&k>0){
     const end=endPose.action
     for(const name of ['pitch','yaw','roll','eyesX','eyesY','turn','height','lean','mouth','grip','wink']){
       a[name]=lerp(a[name]||0,end[name]||0,k)
     }
     for(const arm of ['left','right']){
       if(end[arm])a[arm]=[.43,.51,-.24,-.36,0].map((v,i)=>lerp(v,end[arm][i]||0,k))
     }
     a.prop=end.prop
     a.rightTarget=end.rightTarget
     a.leftTarget=end.leftTarget
     if(arrive===1)return endPose
   }else a.power=1-k
   if(side&&state.reach){
     const take=state.reach
     a[side<0?'left':'right']=[.44+.56*take,.53+.827*take,-.24-.721*take,-.367-.687*take,.078*take]
     a.pitch+=(to==='mic' ? .11 : .32)*take
     a.eyesY-=.74*take
     a.lean=-side*.082*take
     a.height=-.061*take
   }
   const dial=dialPose&&{...dialPose,walk:1,carry:dialPose.carry*k}
   return {...dial,action:a,gait,walk:1,staging:lerp(1,endPose?.staging||0,k)}
 }
 return state
}
