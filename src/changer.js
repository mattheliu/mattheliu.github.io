import * as T from 'three'
import {ramp} from './reactions'
const {lerp,damp,clamp}=T.MathUtils
const at=(x,b,d)=>x+Math.sign(b-x)*Math.min(d,Math.abs(b-x))

// One coordinate runs from a numbered pocket (0) to the drive (1).
// Reversing part way only replays the distance actually travelled.
export function diskChanger(box,pc,onRead){
 const {root,slots,disks}=box
 const grip=new T.Vector3(),assist=new T.Vector3(),lip=new T.Vector3()
 const lift=new T.Vector3()
 const flip=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),Math.PI)
 const alignment=new T.Quaternion(),upright=new T.Quaternion()
 const inverse=new T.Matrix4(),ray=new T.Ray(),point=new T.Vector3()
 const hit=new T.Box3(new T.Vector3(-.54,-.06,-.51),new T.Vector3(.54,.072,.49))
 // A glance never owns the drive. A short slide, along the beginning of
 // the same path used for insertion, lets the hand stop at the label.
 const glance=.107
 const gait={speed:1.96,weight:0,phase:0}
 let requested=-1,held=-1,stroke=0,reach=0,phase='rest',hot=-1
 let x=0,z=0,yaw=0,peek=0
 let browse=-1,dwell=0,draw=0,parked=-1,reserve=0
 function hover(n){
   if(hot===n)return
   hot=n
   dwell=0
 }
 const targetDisk=()=>browse>=0?browse:held<0?requested:held
 const handPosition=()=>browse>=0?draw:stroke
 function reset(n){
   held=requested=n
   stroke=n<0?0:1
   phase='rest'
   hot=browse=parked=-1
   reserve=dwell=draw=0
   x=z=yaw=reach=gait.weight=0
 }
 function swap(n,instant){
   if(instant){reset(n);onRead(n);return}
   requested=n
   hover(-1)
   if(browse===n&&n>=0){
     if(held<0){
       // Commit the pose as it is, even during the first few frames of a
       // preview. There is no second pickup or dip back into the pocket.
       if(draw>0){held=n;stroke=draw;phase='carry'}
       else phase='reach'
       draw=0
       browse=-1
     }else{
       // Leave the chosen label exposed while returning the previous disk.
       parked=n;reserve=draw;draw=0;phase='release'
     }
   }else if(phase==='rest'&&held!==requested)phase=browse>=0?'release':'reach'
   // A change of mind before ejection leaves the original disk in place.
   if(held===n&&((n<0&&phase!=='cross')||stroke===1))onRead(n)
 }
 function tick(dt,ready,still){
   if(!ready)return
   if(still){
     const pending=phase!=='rest'
     if(pending||browse>=0)reset(requested)
     if(pending)onRead(requested)
     return
   }
   const d=Math.min(dt,.105)
   if(parked>=0&&parked!==requested){
     reserve=at(reserve,0,d*.63)
     if(!reserve)parked=-1
   }
   if(phase==='rest')dwell+=d
   const look=hot!==held&&dwell>=.096?hot:-1
   switch(phase){
     case 'rest':
       if(browse<0&&look>=0)browse=look
       if(browse>=0&&browse===hot){
         if(reach<1)reach=at(reach,1,d/.318)
         else draw=at(draw,glance,d*.562)
         break
       }
       // On leave, lower the shell before releasing it. Retarget while the
       // hand is free, without walking all the way back to the home pose.
       if(browse<0){reach=at(reach,0,d/.299);break}
       // fall through
     case 'release':
       if(draw>0)draw=at(draw,0,d*.725)
       else{
         reach=at(reach,0,d/.224)
         if(reach<=.42){
           browse=-1
           if(phase==='release')phase=held===requested?'finish':'reach'
         }
       }
       break
     case 'reach':
       if(held===requested){phase='finish';break}
       reach=at(reach,1,d/.45)
       if(reach===1){
         if(held<0){
           held=requested
           if(held===parked){stroke=reserve;reserve=0;parked=-1}
         }
         phase='carry'
       }
       break
     case 'carry':
       stroke=at(stroke,held===requested?1:0,d/(held===requested?1.14:.87))
       if(stroke===0){held=-1;phase='cross'}
       else if(stroke===1){phase='finish';onRead(held)}
       break
     case 'cross':
       if(requested<0){phase='finish';onRead(-1);break}
       reach=at(reach,.61,d/.4)
       if(reach===.61)phase='reach'
       break
     case 'finish':
       if(held!==requested){phase='reach';break}
       reach=at(reach,0,d/.48)
       if(!reach)phase='rest'
       break
   }
   const n=targetDisk()
   const target=slots[n]?.pos
   const travel=ramp(reach,0,.87),carry=ramp(handPosition(),.177,.682)
   const destX=lerp(clamp((target?.x||0)*.765-.882,-2.013,-.148),-.028,carry)
   const destZ=lerp(-.168+(target?.z||0)*.357,.076,carry)
   const ease=!reach?1:1-Math.exp(-d*16)
   const dx=(travel*(destX+1.256)-x)*ease,dz=(travel*(destZ+.869)-z)*ease
   x+=dx;z+=dz
   yaw=lerp(yaw,travel*lerp(-.316+.073*(target?.x||0),1.78,carry),ease)
   const step=Math.hypot(dx,dz)
   gait.phase+=step*Math.PI/.314
   gait.weight=damp(gait.weight,Math.min(1,step/d/1.53),18,d)
   if(gait.weight<.004)gait.weight=0
 }
 function place(f,edition,still,dt,preview,action){
   const look=preview?.atDisk?ramp(preview.t,.07,.51)*ramp(preview.t,2.7,2.19)*preview.fade:0
   peek=still?0:damp(peek,look,21,dt)
   box.open(f,peek,pc)
   if(!f){
     if(action&&peek>.01){
       action.prop='jam'
       action.grip=peek
       action.rightTarget=root.localToWorld(grip.set(-.37,.54+.52*peek,.791))
     }
     return {number:-1,amount:peek}
   }
   const n=targetDisk(),hand=handPosition()
   for(let i=0;i<disks.length;i++){
     const slot=slots[i],disk=disks[i]
     const position=i===held?stroke:i===browse?draw:i===parked?reserve:0
     slot.used.visible=i===held&&position>.146
     // The full title on the paper is only exposed when a disk is pulled.
     const ink=slot.title
     const legible=ramp(position,.012,.089)*ramp(position,.326,.199)
     ink.visible=legible>0
     ink.material.opacity=legible
     if(!position)continue
     // Lift vertically clear of the comb, turn shutter-first, then push
     // straight into the PC. Coordinates stay accurate as the case rotates.
     const clear=ramp(position,0,.305),slide=ramp(position,.219,.723)
     const feed=ramp(position,.735,1)
     root.getWorldQuaternion(upright).invert()
     pc.wrap.getWorldQuaternion(alignment).premultiply(upright).multiply(flip)
     root.worldToLocal(pc.wrap.localToWorld(lip.set(.317,.351,1.258-.948*feed)))
     lift.copy(disk.position)
     lift.y+=.956*clear
     lift.z-=.14*clear
     lift.lerp(lip,slide)
     lift.y+=.384*Math.sin(slide*Math.PI)
     disk.position.lerp(lift,f)
     disk.quaternion.slerp(alignment,ramp(position,.263,.72)*f)
     disk.visible=feed<.999||f<.98
   }
   if(n>=0&&reach){
     const front=ramp(hand,.264,.684)
     disks[n].localToWorld(grip.set(-.509+.791*front,.079,-.315-.204*front))
     disks[n].localToWorld(assist.set(-.47+.141*front,.068,.151-.635*front))
   }
   return {number:edition,amount:ramp(f,.12,.779)}
 }
 function pose(p){
   const a=p.action
   p.gait=gait
   const hand=handPosition()
   if(!reach){
     if(hot>=0){
       a.eyesX=.31+.4*(hot%4-1)
       a.eyesY=-.69
       a.yaw=.093+.102*(hot%4)
       a.pitch=.091
     }
     return
   }
   const down=1-ramp(hand,.028,.31)
   p.staging=Math.max(p.staging,reach)
   a.yaw=lerp(a.yaw,-.329+.415*down,reach)
   a.pitch=lerp(a.pitch,.12+.331*down+.225*ramp(hand,.62,.99),reach)
   a.turn=.077*reach
   a.height=-.078*reach
   a.lean=-.087*reach
   a.eyesY=(-.922+.744*Math.sin(hand*Math.PI))*reach
   if(browse>=0){
     a.eyesX=.055+.268*(browse%4)
     a.roll=-.078*reach
     a.height+=.124*reach
     a.pitch-=.118*reach
     a.yaw+=(.169+.093*(browse%4))*reach
     a.turn=-.107*reach
     a.lean=-.042*reach
   }
   a.prop='jam'
   a.pin=ramp(hand,.309,.16)
   a.grip=targetDisk()<0?0:ramp(reach,.45,1)
   a.rightTarget=grip
   a.leftTarget=assist
   a.support=ramp(hand,.12,.28)*ramp(hand,.739,.484)
 }
 function pick(worldRay){
   // Intersect the fixed pockets first. The front row
   // wins wherever two rows overlap, even if the upper disk is in use.
   let near=Infinity,index=-1
   for(let i=0;i<slots.length;i++){
     ray.copy(worldRay).applyMatrix4(inverse.copy(slots[i].slot.matrixWorld).invert())
     if(ray.intersectBox(hit,point)){
       const distance=ray.origin.distanceToSquared(point)
       if(distance<near){near=distance;index=i}
     }
   }
   // Include the exposed edge in the click target. Stop short of the
   // preceding row’s label centre so every other disk stays reachable.
   if(browse>=0&&draw>0&&index!==browse){
     ray.copy(worldRay).applyMatrix4(inverse.copy(disks[browse].matrixWorld).invert())
     if(ray.intersectBox(hit,point)&&point.z<-.105&&(index<0||point.z>-.402))return browse
   }
   return index
 }
 return {reset,swap,place,pose,pick,tick,hover,get x(){return x},get z(){return z},get yaw(){return yaw},get busy(){return phase!=='rest'||browse>=0&&draw<glance||reach>0&&browse<0}}
}
