import * as T from 'three'
import {group,soft} from './workshop'
import {keepsake} from './keepsake'
import {ramp} from './reactions'

const {lerp,damp,clamp}=T.MathUtils
const vec=(...args)=>new T.Vector3(...args)
const rotation=(...args)=>new T.Quaternion().setFromEuler(new T.Euler(...args,'YXZ'))
// Left to right, with the nearer corners resting on the turntable.
const places=[[-1.088,.726,.206],[-.046,1.005,-.057],[.979,.745,-.231]]
export function photoAlbum(world,refresh,publish){
 return paperSet(world,{
   places,level:.176,width:1.036,height:1.145,
   forward:vec(.043,1.356,.429),sheet:(p,i)=>keepsake(p,i,refresh),
   grip:(i,u,v)=>v.set(-.495,.052,-.043),
   approach:(home,i,v)=>v.set(clamp(home.x+.078,-.64,1.065),.48,clamp(home.x*.252+.189,-.13,.55)),
   commit:publish
 })
}

export function paperSet(world,{places,level,width,height,forward,sheet:make,approach,grip:contact,commit:publish}){
 const palm=vec(),a=vec(),b=vec(),dest=vec(),tilt=new T.Quaternion(),standing=vec()
 const local=new T.Ray(),inverse=new T.Matrix4(),point=vec()
 const extent=vec(width/2+.007,height/2+.005,.022)
 const border=new T.Box3(extent.clone().negate(),extent)
 const pad=extent.clone().add(vec(.032,.082,.01))
 const touchBorder=new T.Box3(pad.clone().negate(),pad)
 const table=group(world)
 table.visible=false
 const cards=places.map((_,i)=>{
   const [x,z,yaw]=places[i]
   const home=vec(x,.022+height*.5*Math.sin(level),z)
   const resting=rotation(-Math.PI/2+level,yaw,0)
   const raised=rotation(-.537,-.092,[.098,-.065,.13][i])
   const base=group(table,...home.toArray())
   base.quaternion.copy(resting)
   const sheet=make(table,i)
   const shade=group(table,x,.006,z)
   shade.rotation.y=yaw
   const near=soft(shade,.01,.403*height,1.928*width,.447*height,.76,.006)
   const penumbra=soft(shade,.048,.025,1.776*width,1.773*height,.57,.006)
   return {base,sheet,near,penumbra,home,resting,raised,lift:0}
 })
 const gait={speed:1.54,weight:0,phase:0}
 let wanted=-1,carried=-1,hot=-1,raised=0,finger=0,phase='idle'
 let x=0,z=0,turn=0,elapsed=0,duration=.45,peek=0
 const origin=vec(),destination=vec(),startPalm=vec()
 let startGrip=0,offer=0,release=0
 function reset(index=-1){
   wanted=carried=index
   phase=index<0?'idle':'show'
   raised=finger=+(index>=0)
   hot=-1
   x=z=turn=gait.weight=elapsed=peek=offer=release=0
   for(const card of cards)card.lift=0
 }
 // Negative means the sheet is back on the table. Keep its full photograph
 // in the reader so putting a print down doesn't advance the album.
 function request(index,still){
   if(still){reset(index);publish(index);return}
   if(wanted===index)return
   wanted=index
   if(raised>0){phase='carry';return}
   reach()
 }
 function reach(){
   elapsed=0
   startGrip=finger
   startPalm.copy(palm)
   const i=wanted
   const home=i<0?null:cards[i].home
   if(i<0)destination.set(0,0,0)
   else approach(home,i,destination)
   duration=.33+Math.abs(destination.x-x)*.16
   origin.set(x,z,turn)
   phase='reach'
 }
 function tick(dt,ready,still){
   if(offer>0)offer=still?0:Math.max(0,offer-dt)
   if(phase==='idle'||phase==='show'){
     gait.weight=damp(gait.weight,0,23,dt)
     return
   }
   if(still){reset(wanted);publish(wanted);return}
   if(!ready)return
   const d=Math.min(dt,.085),priorX=x,priorZ=z
   if(phase==='reach'){
     elapsed+=d
     const u=ramp(elapsed,0,duration)
     x=lerp(origin.x,destination.x,u)
     z=lerp(origin.y,destination.y,u)
     turn=lerp(origin.z,destination.z,u)
     finger=lerp(startGrip,+(wanted>=0),ramp(u,.112,1))
     if(u===1){
       carried=wanted
       if(carried<0){phase='idle';publish(-1)}
       else phase='carry'
     }
   }else{
     const up=wanted===carried
     raised=clamp(raised+(up?d/.727:-d/.527),0,1)
     const reachAmount=1-ramp(raised,.082,.894)
     const home=cards[carried].home
     approach(home,carried,standing)
     x=standing.x*reachAmount
     z=standing.y*reachAmount
     turn=standing.z*reachAmount
     if(raised===1){phase='show';offer=.58;publish(carried)}
     if(raised===0)reach()
   }
   const step=Math.hypot(x-priorX,z-priorZ)
   gait.phase+=step*Math.PI/.286
   gait.weight=damp(gait.weight,Math.min(1,step/d/1.55),24,d)
 }
 // Stop any pending publication and finish only the part of the reach
 // that is still in the air. Walk on from the print, not the old idle spot.
 function stow(){
   hot=-1
   const held=carried>=0&&raised>0
   const lift=raised,hand=finger
   const start=vec(x,z,turn),end=start.clone()
   const duration=held?.19+.41*lift:hand*.21
   if(held)approach(cards[carried].home,carried,end)
   wanted=held?carried:-1
   startPalm.copy(palm)
   offer=0
   phase=held?'carry':hand?'reach':'idle'
   gait.weight=0
   return {duration,sample(t){
     const down=ramp(t,0,.81)
     release=ramp(t,.676,1)
     raised=lift*(1-down)
     finger=hand*(1-ramp(t,held?.69:0,1))
     x=lerp(start.x,end.x,down)
     z=lerp(start.y,end.y,down)
     turn=lerp(start.z,end.z,down)
     const distance=Math.hypot(x-start.x,z-start.y)
     gait.phase=distance*Math.PI/.30
     gait.weight=Math.min(.8,distance*4)*ramp(t,.85,.54)
     if(t===1){phase='idle';carried=wanted=-1;release=0}
   }}
 }
 function grip(i,v){
   cards[i].sheet.localToWorld(contact(i,carried===i?ramp(raised,0,.882):0,v))
 }
 function place(show,y,still,dt,time,docking,change){
   table.visible=show>.34
   if(!table.visible)return
   const entry=change?1:ramp(show,.34,.986)
   table.position.y=change?y:docking?y*show:y-1.82*(1-entry)
   table.scale.setScalar(Math.max(.001,entry))
   const breathe=still?0:Math.sin(time*1.76)*.013
   for(let i=0;i<cards.length;i++){
     const c=cards[i],s=c.sheet
     // A photograph and a question occupy opposite faces of one turn.
     // Switch meshes edge-on, with the near edge clear of the turntable.
     const flip=change?.flip
     const delay=change?.reverse?2-i:i
     const progress=flip?ramp(change.t,.036+.151*delay,.478+.151*delay):
       change?ramp(change.t,.19+.046*delay,.549+.046*delay):1
     const face=change?.out?1-progress:progress
     const split=.662
     s.visible=flip?(change.out?progress<split:progress>=split):face>.0001
     c.near.visible=c.penumbra.visible=s.visible
     if(!s.visible)continue
     s.scale.setScalar(flip?1:face)
     const u=i===carried?raised*(change&&!change.out?ramp(change.t,.758,1):1):0
     const lift=ramp(u,0,1)
     const lit=hot===i||wanted===i&&phase==='reach'
     c.lift=still?0:damp(c.lift,lit?1:0,17,dt)
     const hover=c.lift*(1-lift)
     const proud=u===1?Math.sin(offer*Math.PI/.58):0
     const arc=Math.sin(lift*Math.PI)
     dest.copy(forward)
     dest.y+=breathe
     s.position.lerpVectors(c.home,dest,lift)
     s.position.y+=.089*hover+.14*arc+.036*proud
     s.position.z+=.064*hover+.293*arc
     s.position.x+=.158*arc
     s.quaternion.slerpQuaternions(c.resting,c.raised,ramp(u,.07,.912))
     tilt.setFromAxisAngle(axis,.131*hover+.024*arc+.024*proud)
     s.quaternion.multiply(tilt)
     c.near.material.opacity=.76*(1-lift)*(1-.65*hover)
     c.penumbra.material.opacity=.56*(1-lift)*(1-.28*hover)
     if(change){
       if(flip&&progress>0&&progress<1){
         const angle=-Math.PI/2+level
         const edge=Math.PI/2-change.pitch
         const turn=change.out?lerp(angle,edge,progress/split):lerp(edge-Math.PI,angle,(progress-split)/(1-split))
         s.rotation.set(turn,places[i][2],0,'YXZ')
         const hinge=Math.sin(progress*Math.PI)
         s.scale.setScalar(1-.279*hinge)
         s.position.y=.022+height*.5*Math.abs(Math.cos(turn))*s.scale.y+.045*hinge
         s.position.z+=.108*hinge
       }else if(!flip)s.position.y*=face
       const shade=flip?1-.88*Math.sin(progress*Math.PI):face
       c.near.material.opacity*=shade
       c.penumbra.material.opacity*=shade
     }
   }
   if(phase==='reach'&&wanted>=0){
     grip(wanted,b)
     if(startGrip>.02){
       a.copy(startPalm)
       const u=ramp(elapsed,0,duration)
       palm.lerpVectors(a,b,u)
       palm.y+=.29*Math.sin(Math.PI*u)
     }else palm.copy(b)
   }else if(phase==='reach')palm.copy(startPalm)
   else if(carried>=0)grip(carried,palm)
   peek=still?0:damp(peek,hot>=0&&phase==='idle'?1:0,9,dt)
 }
 const axis=vec(1,0,0)
 function pose(p,f){
   const motion=phase==='reach'||phase==='carry'
   const down=phase==='reach'&&wanted<0?finger:motion?(1-release)*(1-ramp(raised,.05,.924)):0
   const a=p.action
   p.gait=gait
   p.staging=Math.max(p.staging,down,peek*.77,raised*.44)
   const look=clamp((wanted+1)*.18+.042,.025,.563)
   a.yaw=lerp(a.yaw,look,down)+peek*(.348+.227*hot)
   a.pitch=lerp(a.pitch,.263,down)+.219*peek
   a.eyesY=lerp(a.eyesY,-.957,down)-.54*peek
   a.eyesX=lerp(a.eyesX,look,down)
   if(offer>0){
     const nod=Math.sin(offer*Math.PI/.58)
     a.pitch+=.083*nod
     a.roll-=.044*nod
     a.wink=Math.max(a.wink||0,ramp(offer,.468,.321)*ramp(offer,.145,.305))
     p.staging=Math.max(p.staging,nod)
   }
   a.height=-.154*down
   a.lean=-.097*down
   a.turn=.117*down
   if(finger>0){
     a.prop='photos'
     a.grip=finger*ramp(f,.546,.963)
     a.rightTarget=palm
   }
 }
 function distance(ray,node,bounds=border){
   local.copy(ray).applyMatrix4(inverse.copy(node.matrixWorld).invert())
   if(!local.intersectBox(bounds,point))return Infinity
   return ray.origin.distanceToSquared(point.applyMatrix4(node.matrixWorld))
 }
 function pick(ray,touch=false){
   if(!table.visible)return -1
   let hit=-1,best=Infinity
   for(let i=0;i<cards.length;i++){
     const card=cards[i]
     if(!card.sheet.visible)continue
     const d=distance(ray,card.sheet)
     if(d<best){best=d;hit=i}
   }
   if(hit>=0)return hit
   // A raised corner shouldn't slide out from under a mouse. During a
   // handover a second click on the old footprint can reverse the movement.
   for(let i=0;i<cards.length;i++){
     if(cards[i].sheet.visible&&(phase!=='show'||i!==carried)&&distance(ray,cards[i].base)!==Infinity)return i
   }
   if(touch){
     for(let i=0;i<cards.length;i++){
       if(!cards[i].sheet.visible)continue
       const d=distance(ray,cards[i].sheet,touchBorder)
       if(d<best){best=d;hit=i}
     }
   }
   return hit
 }
 return {tick,place,pose,request,pick,reset,stow,
   hover(i){hot=i},
   get shown(){return phase==='show'?carried:-1},get raised(){return raised},
   get busy(){return phase==='carry'||phase==='reach'},
   get x(){return x},get z(){return z},get yaw(){return turn}}
}
