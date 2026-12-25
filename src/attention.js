import * as T from 'three'
import {ramp} from './reactions'
import {clockwork} from './koi'

// Mouse coordinates stay in client space so the gaze follows across the whole
// spread, including the text column. No pointer history is stored.
export function attention(canvas,hero,cam,deck,actions,requestFrame){
 const {damp,clamp}=T.MathUtils
 const centre=new T.Vector3(),forward=new T.Vector3(),finger=new T.Vector3()
 const toy=clockwork(deck)
 const gaze={x:0,y:0,yaw:0,pitch:0,weight:0,glasses:0}
 const quiet=8400
 let x=0,y=0,seen=false,paused=false,cycle=0,inside=true,awake=false
 let next=performance.now()+quiet,lastAim=-Infinity
 const programs=['koi','code','plant','photos','mic','nap']
 const later=[14600,13400,17500,15400,13600,21300]
 function wake(){
   next=performance.now()+quiet
   actions.interrupt()
 }
 function lose(){
   seen=false;awake=false;wake()
 }
 function point(e){
   if(!e.isPrimary)return
   if(e.pointerType==='touch'){lose();return}
   if(e.clientX===x&&e.clientY===y&&seen&&e.type==='pointermove')return
   x=e.clientX;y=e.clientY;seen=true
   wake()
   lastAim=performance.now()
   if(!paused){awake=true;requestFrame()}
 }
 window.addEventListener('pointermove',point,{passive:true,capture:true})
 window.addEventListener('pointerdown',point,{passive:true,capture:true})
 document.addEventListener('pointerout',e=>{if(e.relatedTarget==null)lose()})
 for(const type of ['keydown','wheel','scroll','pointerup','focusin']){
   window.addEventListener(type,wake,{passive:true,capture:true})
 }
 window.addEventListener('blur',lose)
 window.addEventListener('focus',wake)
 document.addEventListener('visibilitychange',lose)
 if(window.IntersectionObserver)new IntersectionObserver(entries=>{
    inside=entries[0].isIntersecting
    wake()
 },{threshold:0}).observe(canvas)

 function idle(now,home){
   if(!home||paused||!inside||document.hidden||now<next||actions.live)return
   const index=cycle++%programs.length
   actions.play(programs[index],false,now,true)
   next=now+later[index]+Math.random()*1850
 }

 function follow(now,dt,pitch,enabled,home){
   const age=now-lastAim
   let dx=0,dy=0,yaw=0,tilt=0
   const engaged=seen&&inside&&!paused&&enabled&&age<9250
   const step=paused?1:Math.min(dt,.065)
   if(engaged){
     // Use the pivot instead of the previous pupil position to avoid a
     // feedback loop when an eye is very close to the pointer.
     cam.updateMatrixWorld()
     hero.wrap.localToWorld(centre.set(0,1.53,.34)).project(cam)
     hero.wrap.getWorldDirection(forward)
     const rect=canvas.getBoundingClientRect()
     const scale=Math.max(68,rect.height*hero.wrap.scale.x/(cam.top-cam.bottom))
     const px=x-rect.left-(centre.x+1)*.5*rect.width
     const py=rect.top+(1-centre.y)*.5*rect.height-y
     const distance=Math.hypot(px,py)
     const facing=Math.atan2(forward.x,forward.z)
     const offset=clamp(facing,-1.08,1.08)
     const soft=Math.sqrt(scale*scale*.28+distance*distance)
     dx=px/soft
     dy=py/soft
     yaw=clamp(.642*dx-offset*.85,-.91,.91)
     tilt=clamp(-pitch-.385*dy,-.873,.105)
   }
   // The illuminated pupils make the first move. The helmet lags slightly
   // and settles without overshooting, even at a low frame rate.
   gaze.x=damp(gaze.x,dx,23,step)
   gaze.y=damp(gaze.y,dy,23,step)
   gaze.yaw=damp(gaze.yaw,yaw,7.9,step)
   gaze.pitch=damp(gaze.pitch,tilt,7.1,step)
   gaze.weight=paused?0:damp(gaze.weight,engaged?1:0,engaged?12:5,step)
   gaze.glasses=paused?0:damp(gaze.glasses,engaged&&home?1:0,10,step)
   awake=!paused&&seen&&(age<650||age>9180&&age<10220)
   return gaze
 }

 function present(cue){
   const visible=cue?.key==='koi'
   toy.root.visible=visible
   if(!visible)return
   const {t,fade}=cue
   const lift=ramp(t,.16,.795)*ramp(t,4.48,3.72)
   const u=clamp((t-1.88)/.686,0,1)
   const hop=4*u*(1-u)
   deck.worldToLocal(hero.model.palm.getWorldPosition(finger))
   toy.root.position.copy(finger)
   toy.root.position.y+=.278+.431*hop-.071*Math.sin(t*4.93)*(1-hop)*.32
   toy.root.position.z+=.09+.08*hop
   toy.root.position.x+=.125+.046*hop+.025*Math.sin(u*2*Math.PI)
   toy.root.scale.setScalar(Math.max(.001,1.055*lift*fade))
   toy.root.rotation.set(-.154,.135+.174*Math.sin(t*3),.106*Math.sin(t*4.83)+.367*Math.sin(2*Math.PI*u))
   toy.update(t)
 }
 return {wake,idle,follow,present,get moving(){return awake},pause(value){paused=value;lose()}}
}
