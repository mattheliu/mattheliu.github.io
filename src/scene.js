import * as T from 'three'
import {lightBoxes,contact} from './finish'
import {chronograph,step,modulo} from './dial'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { pilot } from './pilot'
import { actor,gesture,cameraReturn,ramp } from './reactions'
import { visitor } from './visitor'
import { diskChanger } from './changer'
import { diskBox } from './drive'
import { neighbors } from './neighbors'
import { crossStage } from './crossing'
import { passage } from './passage'
import { traveller } from './walk'
import { attention } from './attention'
import { openMic } from './questions'
import { photoAlbum } from './album'
import { arrangements,companion } from './duet'
import { computer } from './computer'
import { camera, microphone, extras } from './instruments'
import { place,group,soft,platform,lamp,plant,print } from './workshop'

const clamp=(n,min,max)=>Math.min(max,Math.max(min,n))
const keys=['about','code','mic','jam','photos']
const PI=Math.PI,TAU=2*PI
const ease=t=>t*t*(3-2*t)

export function studio(canvas,controls){
 const gl=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
 gl.setClearColor(0xffffff,0)
 gl.toneMapping=T.ACESFilmicToneMapping
 gl.toneMappingExposure=.962
 gl.shadowMap.enabled=true;gl.shadowMap.type=T.VSMShadowMap
 gl.setPixelRatio(1)
 const software=/SwiftShader|llvmpipe|Software/i.test(gl.getContext().getParameter(gl.getContext().getExtension('WEBGL_debug_renderer_info')?.UNMASKED_RENDERER_WEBGL||gl.getContext().RENDERER))
 gl.shadowMap.enabled=!software
 const scene=new T.Scene(), cam=new T.OrthographicCamera(-1,1,1,-1,.15,75)
 const env=new RoomEnvironment()
 const bake=new T.PMREMGenerator(gl)
 lightBoxes(env)
 const result=bake.fromScene(env,.018)
 scene.environment=result.texture
 scene.environmentIntensity=.45
 scene.environmentRotation.y=1.25
 env.dispose();bake.dispose()
 const sun=new T.DirectionalLight(0xffedd6,2.38)
 sun.position.set(-4.6,8.4,4.2)
 sun.castShadow=true
 Object.assign(sun.shadow.camera,{left:-4.5,right:4.5,top:4.8,bottom:-4.5,near:1,far:22})
 sun.shadow.mapSize.set(software?512:1024,software?512:1024)
 sun.shadow.bias=-.00013;sun.shadow.normalBias=.011;sun.shadow.intensity=.94
 sun.shadow.radius=6;sun.shadow.blurSamples=9
 scene.add(sun)
 const fill=new T.DirectionalLight(0xa4cdff,.45);fill.position.set(6,4,2);scene.add(fill)
 const rim=new T.DirectionalLight(0xffefd8,2.18);rim.position.set(1.9,4.5,-4.9);scene.add(rim)
 const warm=new T.PointLight(0xffa557,1.26,4.15,1.73)
 const world=group(scene), deck=group(world)
 const stand=platform()
 deck.add(stand)
 
 const props=[]
 function add(key,model,x,y,z,angle,scale=1,cy=1,size=1,depth=0){
   const wrap=group(deck,x,y,z),root=model.root||model
   wrap.rotation.y=angle;wrap.scale.setScalar(scale)
   wrap.add(root)
   const it={key,wrap,model,angle,scale,origin:wrap.position.clone(),cy,size,depth,hover:0}
   props.push(it)
   return it
 }
 const hero=add('about',pilot(),-.871,0,.969,.29,1.145,1.05,2.72)
 const pc=add('code',computer(),.495,.348,-.95,-.263,1,.915,3.29,.47)
 const plate=print(pc.model.root,0,1.154,-.777,.925,.397,[['APACHE   /   OPENDAL',.074,.29,.22,'#ffe9bd'],['CREDITS',.094,.674,.193,'#ffe9bd'],['#9439',.917,.69,.143,'#f97d4e','right']],'#25333b')
 plate.rotation.y=PI
 const keyboard=pc.model.root.getObjectByName('Keyboard')
 keyboard.position.set(.115,-.348,1.328)
 keyboard.rotation.y=.062
 const mic=add('mic',microphone(),-2.2,0,-.17,.435,.875,.917,2.34)
 const box=diskBox()
 const disk=add('jam',box.root,1.936,.006,.226,-.235,.858,.495,1.78)
 const leica=add('photos',camera(),.989,0,1.69,-.285,1,.46,1.97,.135)
 const light=add('light',lamp(),-1.218,0,-1.442,.08,1,1.53,3.45)
 const herb=add('plant',plant(),1.858,0,-1.365,.09,.96,.8,1.98)
 add('',extras(),0,0,0,0)
 const contactShadows=[disk,mic,leica].map(item=>[item,item.model.children.filter(o=>o.material?.isMeshBasicMaterial&&o.material.transparent)])
 const actions=actor(),fly=visitor(deck),contactKey=new T.Vector3()
 const changer=diskChanger(box,pc,n=>{
   edition=n
   controls.readDisk(n)
 })
 let hoverTarget=''
 let perched=false,holdTimer=0,anchorX=0,anchorY=0,anchorKey=''
 const deskKeys=[...keys,'plant','archive']
 let dial=null,historyMode=false,reveal=0,strike=0,gogglesUp=false
 const vertical=new T.Vector3(0,1,0),stance=new T.Vector3()
 let hello=0,indicate=0
 let scroll=0,detent=0,freeSpin=0,inspection=0,closeup=false,extent=0
 const plane=new T.Plane(new T.Vector3(0,1,0),-.14),finger=new T.Vector3()
 const count=Math.round(TAU/step)
 const getDial=()=>dial??=chronograph(world,controls.cn)
 function setIndex(i,snap=false){
   const n=modulo(i),delta=modulo(n-detent+count/2)-count/2
   detent+=delta
   if(snap||paused){scroll=detent;inspection=freeSpin=0}
   if(delta!==0)freeSpin=0
   fresh()
 }
 function pointOnDial(e,theta=false){
   const rect=canvas.getBoundingClientRect()
   mid.set((e.clientX-rect.left)*2/rect.width-1,1-(e.clientY-rect.top)*2/rect.height)
   r.setFromCamera(mid,cam)
   if(!r.ray.intersectPlane(plane,finger))return null
   const dist=Math.hypot(finger.x,finger.z)
   if(theta)return dist<.7?null:Math.atan2(finger.x,finger.z)
   if(dist<1.8||dist>3.04)return null
   return Math.round(scroll+Math.atan2(finger.x,finger.z)/step)
 }
 place(deck,warm,-.39,2.29,-.59)
 const ambient=group(deck)
 soft(ambient,-.881,.91,2.11,1.89,.52)
 soft(ambient,-.853,1.01,1.42,1.04,.64)
 for(const s of [-1,1])soft(ambient,-.861+.245*s,1.06,.815,1,.8,.011)
 soft(ambient,.09,.46,3.07,1.21,.72)
 soft(ambient,.09,.44,2.53,.713,.36)
 soft(ambient,1.045,1.582,2.45,1.4,.28)
 // The whole object casts a broad studio shadow onto an invisible cyclorama.
 const route=traveller(hero,leica,ambient)
 const journey=passage(canvas,route)
 const shadow=group(world)
 soft(shadow,.23,-.12,7.12,6.14,.27,-.755)
 soft(shadow,.11,.02,6.7,5.98,.33,-.697)
 soft(shadow,.05,.01,6.03,5.69,.24,-.65)
 const floor=contact();world.add(floor)
 const r=new T.Raycaster()
 const mid=new T.Vector2()
 const homeSpot=new T.Vector3(.74,.36,.213)
 const topOfPad=new T.Plane(new T.Vector3(0,1,0),-.354)
 function overMark(){
   if(!historyMode||closeup||reveal<.99||!r.ray.intersectPlane(topOfPad,finger))return false
   return Math.hypot(finger.x-.74,finger.z-.213)<.68
 }
 const targets=[[mic,1.45,.384],[mic,1.01,.308],[mic,.654,.282],[mic,.268,.27],[herb,.94,.444],[herb,1.24,.415]]
 const spot=new Map
 for(const item of props){
   item.wrap.traverse(o=>{if(o.isMesh&&!o.material.transparent)spot.set(o,item.key)})
 }
 function hit(e){
   // Hold a target under a stationary cursor when the actual mesh moves.
   if(e.pointerType!=='touch'&&hoverTarget&&hoverTarget===anchorKey&&Math.hypot(e.clientX-anchorX,e.clientY-anchorY)<(hover==='jam'?3:8))return hoverTarget
   const rect=canvas.getBoundingClientRect()
   mid.set((e.clientX-rect.left)*2/rect.width-1,1-(e.clientY-rect.top)*2/rect.height)
   r.setFromCamera(mid,cam)
   const hits=r.intersectObjects(deck.children,true).filter(({object})=>{
     if(object.material?.transparent)return false
     for(let o=object;o&&o!==deck;o=o.parent)if(!o.visible)return false
     return true
   })
   const hit=hits[0]
   const key=spot.get(hit?.object)
   if(route.active){
     if(route.overCradle(r.ray,deck))return 'photos'
     if(key==='about'||key==='photos'){
       // Walking across the monitor must not block the underlying shortcut.
       const next=hits.find(({object})=>spot.get(object)==='code')
       if(next&&(hover==='code'||key==='about'&&hover!=='about')){
         return 'code'
       }
     }
   }
   if(key)return key
   // Let a fingertip land in the spaces between leaves or beside the mic stem.
   for(const [prop,y,radius] of targets){
     finger.set(0,y,0).applyMatrix4(prop.wrap.matrixWorld)
     if(r.ray.distanceSqToPoint(finger)<radius*radius)return prop.key
   }
   return hit?.object.parent===stand?'archive':''
 }
 let w=0,h=0,viewH=0,px=1,paused=controls.still(),hover='',last=0,pending=0
 let dirty=true,time=1.54,focus=null,factor=0,active=false,instant=false
 let angle=-.097,want=angle,v=0,rise=.425,aim=.425,targetX=0,targetY=0,mx=0,my=0,drag=null
 let edition=-1,voice=0
 let allCredits=false,greet=controls.still()?0:1.65,first=true,glow=true
 let waiting=null
 let spin=0,turn=0,detailY=0,tiltY=0

 function resize(){
   // CSS moves the same live canvas between grids. Resize the framebuffer
   // for its resting layout only, never for an intermediate transform.
   w=canvas.clientWidth;h=canvas.clientHeight
   if(w===0||h===0)return
   const max=gl.capabilities.maxTextureSize
   px=Math.min(Math.max(window.devicePixelRatio||1,software?1:1.35),2,Math.sqrt(2060000/(w*h)),max/w,max/h)
   viewH=Math.max(5.94,6.43*h/w)
   dirty=true
   schedule()
 }
 new ResizeObserver(resize).observe(canvas)
 const fresh=()=>{dirty=true;schedule()}
 const album=photoAlbum(world,fresh,controls.showPhoto)
 const qa=openMic(world,controls.prompts,controls.answerQuestion)
 const partner=companion(world)
 const wings=neighbors(world,deck,{photos:leica,mic,jam:disk},canvas.parentElement.querySelector('.neighbors'))
 const eyes=attention(canvas,hero,cam,deck,actions,schedule)
 eyes.pause(paused)
 function schedule(){
   if(!pending&&!document.hidden)pending=requestAnimationFrame(frame)
 }
 function cancel(){
   clearTimeout(holdTimer)
   if(!actions.live&&!perched)return
   perched=false
   actions.clear()
   fresh()
 }
 function perform(key){
   if(historyMode||active)return
   if(key==='light'){controls.light();return}
   if(!deskKeys.includes(key))return
   if(key==='plant'){
     if(paused)perched=!perched
     else actions.play(key)
     controls.describe(!paused||perched?'plant':'leaf')
     fresh()
     return
   }
   controls.enter(key)
 }
 function choose(key,straight=false,pic=0,track=0,expanded=false,card=-1,source=null){
   const previous=journey.crossing
   // A second click during a put-down still belongs to the original hand.
   if(source&&previous?.release<1)source.subject=previous.from
   const between=source?.subject&&key&&!paused&&!straight?
     crossStage(source.subject,key,{cam,deck,props,hero,album,qa,partner,keyboard,previous}):null
   const returning=source&&!key
   const subject=key||source?.subject
   // The selected item is still on screen while the camera pulls away.
   // Keep a raised photo or question card in its owner's hand.
   const leaving=returning&&(subject===focus?.key||previous?.from===subject)
   const retained=between&&between.from!==key?between.from:leaving?subject:''
   if(source&&!paused&&!straight){
     if(returning&&subject!=='archive'&&focus?.key!==subject){
       focus=props.find(item=>item.key===subject)
       spin=tiltY=0
     }
     journey.begin(subject,!!key,source,between)
     resize()
   }else journey.clear()
   cancel()
   partner.reset()
   wings.reset()
   eyes.wake()
   controls.friend(false)
   voice=0
   edition=track
   if(retained!=='jam')changer.reset(track)
   if(retained!=='code')allCredits=key==='code'&&expanded
   if(retained!=='photos')album.reset(key==='photos'&&pic>0?pic:-1)
   if(retained!=='mic')qa.reset(key==='mic'?card:-1)
   historyMode=key==='archive'
   closeup=false
   if(historyMode){
     getDial()
     setIndex(controls.index(),straight||reveal===0)
     freeSpin=inspection=0
   }
   if(!key||source&&!between&&key==='photos'){want+=Math.atan2(Math.sin(-.097-want),Math.cos(-.097-want));aim=.425}
   if(straight||paused)reveal=+historyMode
   const next=key&&props.find(i=>i.key===key)
   if(next){
     if(!source&&focus&&focus!==next&&factor>.03&&!paused&&!straight){
       waiting=next;active=false
     }else{
       waiting=null
       if(focus!==next){focus=next;factor=0;spin=0;turn=0;tiltY=0;detailY=0}
       active=true
     }
   }else{active=false;waiting=null;turn=0;detailY=0}
   v=0
   if(between){
     factor=+active
     reveal=+historyMode
     spin=turn=detailY=tiltY=extent=0
   }
   if(straight||paused){factor=active?1:0;instant=true}
   controls.dockHint(false)
   setHover('')
   fresh()
 }
 function setHover(target){
  if(target===hoverTarget)return
  hoverTarget=target
  const key=target
  hover=key
  if(!paused&&!active&&!historyMode){
    if(key)greet=0
    actions.preview(key)
  }
  controls.highlight(key)
  canvas.style.cursor=key?'pointer':'grab';fresh()
 }
 function locate(point){
  const s=point.clone().project(cam)
  return [(s.x+1)*w/2,(1-s.y)*h/2]
 }
 function frame(now){
   pending=0
   if(!w||!h||document.hidden)return
   const inMotion=journey.live||qa.busy||album.busy||changer.busy||route.active||eyes.moving||actions.live||drag||historyMode&&(dial?.busy(controls.reverse())||hello>.009)||reveal%1||extent%1||strike>.015||Math.abs(detent-scroll)>.003||
       Math.abs(angle-want)>.002||Math.abs(turn-spin)>.002||greet>.05||factor!==+active
   if(!paused&&!dirty&&!instant&&now-last<(software?70:inMotion?14:26)){schedule();return}
   const dt=Math.min(software?.27:.098,Math.max(.001,(now-last)*.001));last=now
   if(!dirty&&paused&&!instant)return
   dirty=false
   if(!paused)time+=dt
   const passageState=journey.advance(now,paused||instant)
   const crossing=passageState?.between
   const shot=crossing?null:passageState
   const pickup=shot?.taking
   const docking=shot&&shot.key!=='archive'
   const atHome=!shot&&!active&&!waiting&&!factor&&!historyMode&&!reveal
   eyes.idle(now,atHome&&!drag&&!instant&&Math.abs(v)<.005)
   const raw=perched?{key:'plant',t:1.62,power:1,alt:0}:actions.sample(now)
   if(!pickup&&(factor===1||reveal===1))route.reset()
   const cue=route.walk(now,dt,raw,atHome,paused||instant)
   // An interrupted shot outlives its hover cue. Keep the camera pose until
   // the hands actually release it, including all three helmet rotations.
   const action=pickup?cameraReturn(route.lift,route.grip):cue?gesture(cue):route.grip&&atHome?cameraReturn(route.lift,route.grip):null
   if(pickup)action.wink=shot.returning?0:shot.shutter
   route.shadows()
   const damp=(a,b,k)=>paused||instant?b:T.MathUtils.damp(a,b,k,dt)
   if(!drag&&!active&&!historyMode&&Math.abs(v)>.003){want+=v*dt;v*=Math.exp(-dt*5.6)}else v=0
   angle=damp(angle,want,drag?34:9)
   rise=damp(rise,aim,drag?26:7)
   mx=damp(mx,paused?0:targetX,5.5)
   my=damp(my,paused?0:targetY,5.5)
   spin=damp(spin,turn,drag?31:8)
   tiltY=damp(tiltY,detailY,drag?26:7)
   if(waiting&&(factor<.02||paused)){focus=waiting;waiting=null;active=true;spin=0;turn=0;tiltY=0;detailY=0}
   factor=shot&&shot.key!=='archive'?shot.stage:clamp(factor+(active?1:-1)*(paused?1:dt*(waiting?2.75:1.76)),0,1)
   const f=ease(factor)
   reveal=shot?.key==='archive'?shot.stage:paused||instant?+historyMode:clamp(reveal+(historyMode?1:-1)*dt*1.68,0,1)
   const dialOpen=ease(reveal)
   const draggingDial=historyMode&&drag&&!drag.inspect
   if(!draggingDial)scroll=damp(scroll,detent,11)
   inspection=damp(inspection,freeSpin,drag?25:7.7)
   extent=paused||instant?+closeup:clamp(extent+(closeup?1:-1)*dt*2.08,0,1)
   const peek=ease(extent)*dialOpen
   strike=damp(strike,0,2.72)
   const pose=dial?.update(scroll,detent,crossing?.dial??dialOpen,paused||instant,dt,mx,inspection,peek,controls.reverse())
   const open=f>0&&focus
   deck.rotation.y=angle+mx*.055
   const spec=open?arrangements[focus.key]:null
   const stageY=spec?1.077-spec.eye:0
   const view=open?focus.key:''
   const aside=spec?ramp(Math.abs(Math.sin(spin/2))+.82*Math.abs(tiltY),0,.544)*f:0
   const library=spec===arrangements.jam
   const ready=active&&factor===1&&(!crossing||crossing.t>=.98)
   changer.tick(dt,library&&ready,paused)
   const gallery=spec===arrangements.photos
   album.tick(dt,gallery&&ready,paused)
   const asking=spec===arrangements.mic
   qa.tick(dt,asking&&ready,paused)
   const room=asking?qa.x:gallery?album.x:library?changer.x:spec?aside*(focus===pc?-.28:-.16):0
   const dz=asking?qa.z:gallery?album.z:library?changer.z:0
   for(const [owner,shadows] of contactShadows){
     for(const o of shadows)o.visible=(owner!==focus||f<.34)&&(owner!==leica||route.lift<.013)
   }
   const pitch=spec?T.MathUtils.lerp(rise,asking?.479:gallery?.505:library?.518:.319,f):rise
   const high=T.MathUtils.lerp(pitch+my*.026,.568+my*.027-.235*peek,dialOpen)-(pickup&&!shot.returning?.162*shot.weight:0)
   world.position.y=paused?0:Math.sin(time*.87)*.022*(1-f)*(1-dialOpen)
   shadow.position.y=-world.position.y+f*.65
   shadow.scale.set(1-.69*f,1,1-.7*f)
   shadow.visible=f<.99||focus===hero
   shadow.children.forEach((n,i)=>n.material.opacity=[.27,.33,.24][i]*(1-f*(focus===hero?.79:1)))
   floor.material.opacity=(1-f)*(1-peek)*(glow?.73:1.2)
   floor.visible=floor.material.opacity>.01
   if(peek>0)shadow.visible=false
   const aimY=T.MathUtils.lerp(1.077,.816+peek*.476,dialOpen)
   const ratio=passageState?.ratio||h/w
   const chart=shot?Math.max(5.94,6.43*ratio):viewH
   let zoom=Math.max(chart,5.94+Math.max(0,high-.43)*2.06)
   if(spec)zoom=T.MathUtils.lerp(chart,Math.max(spec.height,spec.width*ratio)*(1+.045*aside),f)
   else if(open)zoom=T.MathUtils.lerp(chart,Math.max(focus.size*1.071,focus.size*ratio*1.55),f)
   zoom=T.MathUtils.lerp(zoom,Math.max(5.87,6.41*ratio),dialOpen)
   zoom=T.MathUtils.lerp(zoom,Math.max(3.39,3.87*ratio),peek)
   // The outer deck contracts under the smaller stage. Unselected objects
   // retract into their own footprints, instead of falling through the frame.
   const away=docking?0:ease(clamp((factor-.075)*1.59,0,1))
   const stow=docking?ramp(shot.approach,.012,.826):0
   const dock=docking?ramp(f,.12,.89):0
   stand.position.y=-5.9*away-4*peek
   if(pose){
     dial.root.scale.setScalar(crossing?Math.max(.001,crossing.wheel):1)
     if(crossing)dial.root.position.y=0
     else dial.root.position.y-=5.9*away
   }
   const retract=ease(clamp(reveal*1.75,0,1))
   ambient.position.y=stand.position.y-retract
   stand.visible=away<1
   ambient.visible=stand.visible&&retract<1
   floor.position.y=-.68-5.9*away-4*peek
   shadow.position.y-=5.9*away*(1-ease(clamp((away-.8)*5,0,1)))
   if(away>.56&&away<1)shadow.visible=false
   stand.position.x=stand.position.z=0
   stand.scale.setScalar(1)
   floor.position.x=floor.position.z=shadow.position.x=shadow.position.z=0
   floor.scale.setScalar(1)
   if(docking){
     const pull=shot.approach
     const level=stageY*f
     const radius=(1-(pickup?.53:focus===mic?.135:.216)*pull)*(1-dock)
     const depth=(1-dock)*(1-(pickup?.69:.44)*pull)
     stand.scale.set(radius,depth,radius)
     const shift=pickup?.39:focus===mic?-.31:focus===hero?-.56:0
     stand.position.set(shift*pull*(1-dock),level-dock*.114,pickup?.38*pull*(1-dock):0)
     stand.visible=radius>.004
     ambient.visible=stow<.12
     shadow.scale.set(radius,depth,radius)
     shadow.position.copy(stand.position).applyAxisAngle(vertical,deck.rotation.y)
     floor.scale.setScalar(radius)
     floor.position.copy(shadow.position)
     floor.position.y-=.67*depth
     floor.material.opacity*=1-dock
     if(focus===hero){
       shadow.scale.lerp(stance.set(.31,1,.30),dock)
       shadow.position.y+=.65*dock
     }
   }
   if(crossing){
     const wheel=crossing.wheel
     stand.visible=wheel>.001
     stand.scale.setScalar(Math.max(.001,wheel))
     stand.position.y=0
     ambient.visible=false
     shadow.visible=wheel>.001||focus===hero
     shadow.scale.setScalar(wheel||.31)
     floor.visible=wheel>.001
     floor.position.y=-.68
     floor.material.opacity=wheel*(glow?.73:1.2)
     floor.scale.setScalar(Math.max(.001,wheel))
   }
   const fall=4.8*away
   const dims=controls.small()

   for(const item of props){
     const {key,wrap,scale,angle:a,origin}=item
     item.hover=damp(item.hover,key&&key===hover?1:0,8)
     wrap.position.copy(origin);wrap.scale.setScalar(scale)
     wrap.rotation.set(0,a,0,'YXZ')
     route.place(item,pickup?1:1-Math.max(f,dialOpen))
     if(pickup&&item===leica){
       // Frame the eyes above the viewfinder. On the way to the album,
       // the guide sets the camera down before stepping away to the left.
       const placed=ramp(f,.035,.693)
       wrap.position.y-=.291*shot.weight*route.lift
       wrap.rotation.x*=1-placed
       wrap.rotation.z*=1-placed
     }
     const selected=item===focus&&open
     wrap.visible=(selected||away<1)&&retract<1
     wrap.scale.multiplyScalar(1-retract*.995)
     wrap.position.y*=1-retract
     if(item===hero&&pose&&(historyMode||!crossing)){
       const ratio=crossing?1:pose.walk
       const target=.18-deck.rotation.y
       stance.set(-.922-3.85*peek,.293-.512*peek,-.295-.42*peek)
       stance.applyAxisAngle(vertical,-deck.rotation.y)
       wrap.position.lerp(stance,ratio)
       const facing=target-wrap.rotation.y
       wrap.rotation.y+=Math.atan2(Math.sin(facing),Math.cos(facing))*ratio
       wrap.scale.setScalar(T.MathUtils.lerp(scale,1.412,ratio))
       wrap.visible=peek<.996
       if(!selected&&!spec)wrap.position.y-=5.9*away
     }
     if(item===hero&&spec){
       const [x,z,s,yaw]=spec.actor
       const offset=yaw+(asking?qa.yaw:library?changer.yaw:gallery?album.yaw:0)-deck.rotation.y-wrap.rotation.y
       wrap.rotation.y+=Math.atan2(Math.sin(offset),Math.cos(offset))*f
       stance.set(x+room,stageY,z+dz).applyAxisAngle(vertical,-deck.rotation.y)
       wrap.position.lerp(stance,f)
       wrap.position.y+=(docking?.037:.224)*Math.sin(f*PI)
       if(pickup){
         const reach=Math.sin(Math.PI*ramp(f,0,.93))
         const carry=ramp(f,0,.58)
         const standHere=stance.set(.525*reach,0,-1.5*(carry-f)).applyAxisAngle(vertical,-deck.rotation.y)
         wrap.position.add(standHere)
         wrap.rotation.y+=.72*reach
       }
       wrap.scale.setScalar(T.MathUtils.lerp(wrap.scale.x,s,f))
       wrap.visible=true
     }else if(item===pc&&spec===arrangements.jam){
       // The same monitor sits on the riser behind the open case.
       const offset=-.197-deck.rotation.y-a
       wrap.rotation.y+=Math.atan2(Math.sin(offset),Math.cos(offset))*f
       stance.set(1.061,stageY+.697,-1.128).applyAxisAngle(vertical,-deck.rotation.y)
       wrap.position.lerp(stance,f)
       wrap.scale.setScalar(T.MathUtils.lerp(scale,.919,f))
       wrap.visible=true
     }else if(docking&&!selected){
       if(item!==hero&&item!==focus){
         wrap.position.y=wrap.position.y*(1-stow)+stageY*f
         wrap.position.x*=1-.5*stow
         wrap.position.z*=1-.5*stow
         wrap.scale.multiplyScalar(Math.max(.0001,1-stow))
         wrap.visible=stow<.994
       }
     }else if(!selected&&!(item===hero&&pose)){
       wrap.position.y-=fall
       wrap.position.x*=1+away*.7
       wrap.scale.multiplyScalar(1-away*.48)
     }
     if(selected){
       // When returning to a chapter, the previous full-size object lands
       // over the pickup pad before the small model is put back on display.
       if(pose&&!crossing&&item!==hero){
         const abovePad=stance.set(1.048,.476,.247).applyAxisAngle(vertical,-deck.rotation.y)
         wrap.position.lerp(abovePad,retract)
         wrap.scale.setScalar(scale*(1-retract+.996*retract*ease(clamp((f-.02)*2.67,0,1))))
       }
       if(spec){
         // Model rotation stays local to the displayed item. The little guide
         // and the base remain upright even when inspecting the back.
         const offset=spec.yaw-deck.rotation.y-wrap.rotation.y
         const yaw=wrap.rotation.y+Math.atan2(Math.sin(offset),Math.cos(offset))*f
         wrap.rotation.y=yaw+(spin+mx*(library?.012:.055))*f
         const tilt=0
         wrap.rotation.x+=(tilt+tiltY)*f
         const [x,y,z]=spec.object
         const size=spec.scale*(1-(library?0:item===pc?.12:.056)*aside)
         const pivot=new T.Vector3(0,item.cy*size,(item===pc?.296:item.depth)*size)
         const anchor=pivot.clone().applyEuler(new T.Euler(tilt,yaw,0,'YXZ'))
         const dest=stance.set(x-(library||gallery||asking?0:.4*room),stageY+y,z).applyAxisAngle(vertical,-deck.rotation.y)
         dest.add(anchor).sub(pivot.applyEuler(wrap.rotation))
         // Keep the bottom edge above the base when the object is tilted.
         const reach=item===pc?(tiltY>0?1.49:.78):item===mic?.34:tiltY>0?.54:.241
         if(item!==disk)dest.y=stageY+y+size*reach*Math.abs(Math.sin(tiltY))
         else dest.y=stageY+y+.774*Math.abs(Math.sin(tiltY))
         const setDown=pickup?ramp(f,.035,.693):f
         if(pickup)dest.y-=stageY*(1-f)
         wrap.position.lerp(dest,setDown)
         wrap.position.y+=Math.sin(setDown*PI)*(docking?.055:.23)
         wrap.scale.setScalar(T.MathUtils.lerp(wrap.scale.x,size,setDown))
         if(f>.438)wrap.visible=true
         continue
       }
       const move=dims?-.05:.034
       const lift=Math.sin(f*PI)*.24
       const side=-.092
       const center=new T.Vector3(0,item.cy*scale,item.depth*scale)
       const xRot=.112+tiltY

       const rot0=deck.rotation.y+a
       const first=side-rot0
       const diff=Math.atan2(Math.sin(first),Math.cos(first))
       wrap.rotation.y=a+diff*f+(spin+mx*.08)*f
       wrap.rotation.x=xRot*f
       const dest=new T.Vector3(0,1.077+lift+move,0)
       center.applyEuler(wrap.rotation)
       dest.sub(center)
       wrap.position.lerp(dest,f)
     }
   }

   const c=focus===pc||focus===disk?f:0
   keyboard.scale.setScalar(1)
   keyboard.visible=focus!==disk||f<.445
   keyboard.position.y=-.348*(1-c)-(focus===disk?f:0)
   keyboard.position.x=.115-c*.042+.211*(focus===disk?f:0)
   keyboard.position.z=1.328-c*.148
   if(cue?.key==='code'){
     const {t}=cue
     const x=.10+.233*ramp(t,.23,.39)+.383*ramp(t,.41,.59)
     const z=.061-.122*ramp(t,.23,.39)+.122*ramp(t,.41,.59)
     const lift=Math.min(1,Math.min(...[.22,.4,.60].map(at=>Math.abs(at-t)))/.09)
     action.grip=ramp(t,0,.206)*ramp(t,.84,.616)*cue.fade
     action.rightTarget=keyboard.localToWorld(contactKey.set(x,.256+.228*lift,z))
   }
   wings.arrange(view,f,stageY,crossing,paused||instant,dt)
   crossing?.move()
   partner.present(spec,f,stageY,room,dz,docking,crossing)
   const visibleCase=crossing&&(crossing.from==='jam'||crossing.to==='jam')
   const show=visibleCase?crossing.caseOpen:focus===disk?f:0
   const project=changer.place(show,edition,paused||instant,dt,atHome&&cue?.key==='jam'?cue:null,action)
   voice=asking?qa.level:0
   const snap=cue?.key==='photos'?ramp(cue.t,.837,1.04)*ramp(cue.t,1.377,1.052)*cue.fade:0
   const listen=cue?.key==='mic'?cue.power:0
   leica.model.userData.act?.(pickup?shot.shutter:snap)
   leica.model.userData.print?.(cue?.key==='photos'?{...cue,t:cue.t-1.535}:null)
   mic.model.userData.act?.(voice+listen)
   leica.model.rotation.z=-snap*.055
   mic.model.rotation.z=-listen*.119
   mic.model.rotation.y=listen*.395+.227*voice
   if((atHome||pickup)&&route.grip)route.grasp(action,1-ramp(f,.445,.693))
   if(crossing)zoom=crossing.frame(cam,aimY,zoom,high,ratio)
   else if(shot)zoom=journey.frame(shot,cam,shot.key==='archive'?hero:focus,aimY,zoom,high)
   else{
     cam.position.set(0,aimY+14*Math.sin(high),14*Math.cos(high))
     cam.lookAt(0,aimY,0)
   }
   cam.left=-zoom/ratio*.5;cam.right=-cam.left;cam.top=zoom*.5;cam.bottom=-cam.top
   cam.updateProjectionMatrix()
   wings.links(cam,w,h,view,active&&factor===1&&(!crossing||crossing.t>=.97))
   const indicateTo=hover==='mic'||hover==='light'?-1:['photos','jam','code','plant'].includes(hover)?1:0
   indicate=damp(indicate,paused||active||historyMode||cue?0:indicateTo,8)
   hello=damp(hello,0,3.4)
   if(pose)pose.hello=Math.min(1,hello)
   const presenting=!!pose&&pose.carry>.19
   const up=presenting?hello<.50:gogglesUp
   const track=!paused&&!active&&!historyMode&&!pose
   const gazeX=track?.95*indicate:0
   const gazeY=track?1.45*light.hover-.89*leica.hover-.66*disk.hover:0
   const companionPose=spec?partner.pose(focus.key,f,now,mx,my,aside):null
   if(library)changer.pose(companionPose)
   const sheets=crossing?.pages('photos')
   album.place(sheets?1:gallery?f:0,crossing?.y??stageY,paused||instant,dt,time,docking,sheets)
   if(gallery){
     album.pose(companionPose,f)
     if(pickup&&f<.795){
       const blend=ramp(f,.1,.795),target=companionPose.action
       // Keep both palms on the actual side rails until the camera departs.
       for(const k of ['pitch','yaw','roll','eyesX','eyesY','lean','height','turn','power','wink']){
         target[k]=T.MathUtils.lerp(action[k]||0,target[k]||0,blend)
       }
       for(const k of ['prop','grip','leftTarget','rightTarget'])target[k]=action[k]
       const setDown=Math.sin(Math.PI*ramp(f,.068,.795))
       target.pitch+=.29*setDown
       target.yaw+=.137*setDown
       target.eyesX+=.64*setDown
       target.eyesY-=.83*setDown
       target.height-=.092*setDown
       companionPose.staging=Math.max(companionPose.staging,target.power)
     }
   }
   const tickets=crossing?.pages('mic')
   qa.place(tickets?1:asking?f:0,crossing?.y??stageY,paused||instant,dt,time,docking,tickets)
   if(asking)qa.pose(companionPose,f)
   if(!crossing)wings.attend(companionPose)
   const glance=eyes.follow(now,dt,high,!drag&&!waiting&&!peek,atHome)
   const travelling=crossing?.pose(companionPose,now,mx,my,pose)
   hero.model.update(time,mx*1.16+gazeX,my+gazeY,.05+Math.min(1,hero.hover*.30+greet+(active&&focus===hero?.34:0))*.95,up,paused||instant,travelling||companionPose||pose||{point:route.active?0:indicate,action,gait:route.gait},glance)
   if(pose)dial.present(hero.model.palm)
   fly(cue,hero.model.palm)
   eyes.present(cue)
   const credits=focus===pc&&f>.5&&(!crossing||crossing.from!=='jam'||crossing.t>.5)
   pc.model.update(time,pc.hover,allCredits,cue,credits||crossing?.from==='code'&&crossing.t<.5,project)
   greet=damp(greet,0,2.2)
   const hoverLamp=hover==='light'
   warm.intensity=damp(warm.intensity,(glow?(hoverLamp?3.8:1.75):10.5)*(1-.94*dialOpen)*(1-.86*f),5)
   scene.environmentIntensity=damp(scene.environmentIntensity,glow?.29:.135,4)
   sun.intensity=damp(sun.intensity,glow?2.91:.528,4);rim.intensity=damp(rim.intensity,glow?2.13:1.53,4)
   fill.intensity=damp(fill.intensity,glow?.506:.38,4)
   // Resizing erases the drawing buffer. Keep the previous frame on
   // screen until its replacement is ready, including during grid changes.
   const width=Math.round(w*px),height=Math.round(h*px)
   if(canvas.width!==width||canvas.height!==height)gl.setSize(width,height,false)
   gl.render(scene,cam)
   if(first){
     first=false
     controls.ready()
   }
   if(hover&&!open&&(!drag||drag.preview)&&!historyMode)controls.label(hover)
   instant=false
   const idleDial=historyMode&&!inMotion&&!dirty&&!instant&&Math.abs(mx-targetX)<.001&&Math.abs(my-targetY)<.001&&Math.abs(inspection-freeSpin)<.002&&Math.abs(scene.environmentIntensity-(glow?.29:.135))<.001
   if(!paused&&(!idleDial||journey.live))schedule()
 }
 function previewSlot(n){
   changer.hover(controls.diskHint(n)??-1)
   fresh()
 }
 function cursor(e){
   const b=canvas.getBoundingClientRect()
   targetX=clamp(((e.clientX-b.x)/b.width-.5)*2,-1,1)
   targetY=clamp(.5-(e.clientY-b.y)/b.height,-.5,.5)*-2
   if(historyMode&&!paused)schedule()
 }
 canvas.addEventListener('pointerdown',e=>{
   if(!e.isPrimary||e.button!==0||!active&&factor>.02)return
   canvas.setPointerCapture(e.pointerId)
   drag={id:e.pointerId,start:e.clientX,y:e.clientY,lastX:e.clientX,last:performance.now(),angle:active?turn:want,rise:active?detailY:aim,slid:false,key:active||historyMode?'':hit(e)}
   if(!paused&&e.pointerType==='touch'&&drag.key){
     const pressed=drag
     const previewKey=drag.key
     holdTimer=setTimeout(()=>{
       if(drag!==pressed||drag.slid||active||historyMode||paused)return
       drag.preview=true
       setHover(previewKey)
       if(previewKey!=='light')controls.describe(previewKey)
     },335)
   }
   if(active&&focus!==hero){
     drag.pilot=onPilot(e)
     if(focus===mic){
       drag.card=factor>.77?qa.pick(r.ray,e.pointerType==='touch'):-1
       if(drag.card>=0)drag.pilot=false
       else drag.mic=factor>.77&&r.intersectObject(mic.wrap,true).some(h=>!h.object.material.transparent)
     }
     if(focus===leica){
       drag.print=factor>.77?album.pick(r.ray,e.pointerType==='touch'):-1
       if(drag.print>=0)drag.pilot=false
       else drag.camera=factor>.77&&r.intersectObject(leica.wrap,true).some(h=>!h.object.material.transparent)
     }
     if(focus===disk){
       drag.slot=factor>.77?changer.pick(r.ray):-1
       if(drag.slot>=0){
         drag.pilot=false
         if(e.pointerType==='touch'){
           const pressed=drag
           holdTimer=setTimeout(()=>{
             if(drag!==pressed||drag.slid||!active||focus!==disk)return
             drag.tryDisk=true
             controls.friend(false)
             previewSlot(drag.slot)
           },335)
         }
       }
       else drag.computer=factor>.77&&r.intersectObject(pc.wrap,true).some(h=>!h.object.material.transparent)
     }
   }
   if(historyMode){
     cursor(e)
     const notch=pointOnDial(e)
     drag.notch=closeup?null:notch
     const onPiece=dial.touches(r)
     drag.play=onPiece
     drag.pilot=!closeup&&!onPiece&&r.intersectObject(hero.wrap,true).length>0
     drag.home=!drag.pilot&&!onPiece&&overMark()
     drag.inspect=closeup||onPiece||!drag.pilot&&drag.notch==null&&Math.abs(targetX)<.64&&Math.abs(targetY)<.62
     if(onPiece||drag.pilot)drag.notch=null
     drag.theta=drag.notch==null?null:pointOnDial(e,true)
     drag.angle=drag.inspect?freeSpin:scroll
   }
   v=0
   canvas.style.cursor='grabbing'
   controls.highlight('')
 })
 canvas.addEventListener('pointermove',e=>{
   if(!e.isPrimary)return
   cursor(e)
   if(drag?.id===e.pointerId){
     const dx=e.clientX-drag.start,dy=e.clientY-drag.y
     if(drag.tryDisk){
       onPilot(e)
       previewSlot(changer.pick(r.ray))
       return
     }
     if(!drag.slid&&Math.hypot(dx,dy)<5)return
     const now=performance.now(),s=5.55/Math.min(w,h*1.33)
     if(!drag.slid){cancel();controls.friend(false);qa.hover(-1);controls.questionHint(-1);album.hover(-1);controls.photoHint(-1);changer.hover(-1);controls.diskHint(-1)}
     drag.slid=true;hover=hoverTarget=''
     const yaw=dx*s+drag.angle
     if(historyMode){
       if(drag.inspect)freeSpin=yaw
       else{
         const slide=5.95/Math.min(w,h*1.35)
         const theta=pointOnDial(e,true)
         if(drag.notch!=null){
           if(theta!=null&&drag.theta!=null){
             const delta=theta-drag.theta
             scroll-=Math.atan2(Math.sin(delta),Math.cos(delta))/step
           }
           drag.theta=theta
         }else scroll=drag.angle-(Math.abs(dx)>Math.abs(dy)?dx:dy)*slide
         const tick=Math.round(scroll)
         if(tick!==detent){
           detent=tick;freeSpin=0;controls.tick(modulo(tick))
         }
       }
     }else if(active){
       const limit=focus===hero?.94:focus===pc?.375:.588
       turn=focus===disk?clamp(yaw,-.232,.232):yaw
       detailY=focus===disk?clamp(drag.rise+dy*s*.56,-.17,.22):clamp(drag.rise+dy*s*.56,-limit,limit)
     }else{
       want=yaw;aim=clamp(drag.rise+dy*s*.46,.155,.92)
       v=clamp((e.clientX-drag.lastX)*s*1000/Math.max(12,now-drag.last),-4.3,4.3)
     }
     drag.lastX=e.clientX;drag.last=now;dirty=true;schedule()
   }else if(historyMode){
     const notch=pointOnDial(e)!=null
     const object=dial.touches(r)
     canvas.style.cursor=object||closeup||notch||Math.abs(targetX)<.55?'pointer':'grab'
     controls.dockHint(!notch&&overMark()&&e.pointerType!=='touch',...locate(homeSpot))
   }
   else if(active&&focus!==hero&&e.pointerType!=='touch'){
     const greeting=onPilot(e)
     if(focus===mic){
       const n=factor>.77?qa.pick(r.ray):-1
       qa.hover(n)
       controls.friend(n<0&&greeting)
       controls.questionHint(n)
       canvas.style.cursor=n>=0||greeting||r.intersectObject(mic.wrap,true).some(h=>!h.object.material.transparent)?'pointer':'grab'
       fresh()
       return
     }
     if(focus===leica){
       const n=factor>.77?album.pick(r.ray):-1
       album.hover(n)
       controls.friend(n<0&&greeting)
       controls.photoHint(n)
       canvas.style.cursor=n>=0&&n===album.shown?'zoom-in':n>=0||greeting||r.intersectObject(leica.wrap,true).some(h=>!h.object.material.transparent)?'pointer':'grab'
       fresh()
       return
     }
     if(focus===disk){
       const hot=factor>.77?changer.pick(r.ray):-1
       controls.friend(hot<0&&greeting)
       previewSlot(hot)
     }else controls.friend(greeting)
     canvas.style.cursor='pointer'
   }
   else if(!active&&factor<.03&&e.pointerType!=='touch'){
     const key=hit(e)
     if(key!==hoverTarget){
       anchorKey=key;anchorX=e.clientX;anchorY=e.clientY
       setHover(key)
     }
   }
 })
 function onPilot(e){
   if(factor<.72||focus===hero||!active||!hero.wrap.visible)return false
   const box=canvas.getBoundingClientRect()
   mid.set((e.clientX-box.left)*2/box.width-1,1-(e.clientY-box.top)*2/box.height)
   r.setFromCamera(mid,cam)
   const first=r.intersectObjects([hero.wrap,focus.wrap],true).find(hit=>!hit.object.material.transparent)
   return spot.get(first?.object)==='about'
 }
 function release(e){
  if(drag?.id!==e.pointerId)return
  clearTimeout(holdTimer)
  const ended=drag;drag=null;canvas.style.cursor='grab'
  if(ended.tryDisk){previewSlot(-1);return}
  if(ended.preview&&!ended.slid&&e.type==='pointerup'){
    hover=hoverTarget=''
    controls.highlight('')
    fresh()
    return
  }
  if(performance.now()-ended.last>90||paused)v=0
  if(!ended.slid&&e.type==='pointerup'){
    if(historyMode){
       if(ended.home)controls.home()
       else if(ended.pilot)controls.greetPilot()
       else if(ended.play)controls.playMoment()
       else if(ended.inspect)controls.inspect()
       else if(ended.notch!=null)controls.tick(modulo(ended.notch))
       else controls.tick(modulo(detent+1))
     }else if(deskKeys.includes(ended.key)||ended.key==='light')perform(ended.key)
    else if(active&&focus===mic&&ended.card>=0){
      qa.hover(-1)
      controls.questionHint(-1)
      controls.ask(ended.card)
    }
    else if(active&&focus===disk&&ended.slot>=0){controls.pickDisk(ended.slot)}
    else if(active&&focus===leica&&ended.print>=0){
      if(ended.print===album.shown)controls.zoomPhoto()
      else {album.hover(-1);controls.photoHint(-1);controls.pickPhoto(ended.print)}
    }
    else if(active&&ended.pilot)controls.greetPilot()
    else if(active){if(focus===disk?ended.computer:focus===leica?ended.camera:focus===mic?ended.mic:true)controls.detail(focus?.key)}
    else if(!active)reset()
  }
  setHover('');fresh()
 }
 for(const s of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(s,release)
 canvas.addEventListener('pointerleave',()=>{if(!drag){targetX=targetY=0;qa.hover(-1);controls.questionHint(-1);album.hover(-1);controls.photoHint(-1);changer.hover(-1);controls.diskHint(-1);controls.friend(false);controls.dockHint(false);setHover('');fresh()}})
 window.addEventListener('pointermove',e=>{if(!active&&e.pointerType==='mouse'&&!drag)cursor(e)},{passive:true})
 // Pointerup may already have put a new link under the finger. Suppress
 // the synthetic follow-up click for this touch on the canvas only.
 canvas.addEventListener('touchend',e=>{
   if(e.cancelable&&!e.touches.length)e.preventDefault()
 },{passive:false})
 canvas.addEventListener('contextmenu',e=>{if(drag?.preview||drag?.tryDisk)e.preventDefault()})
 function clearPreview(){
   if(active&&focus===disk){
     clearTimeout(holdTimer)
     previewSlot(-1)
   }
 }
 window.addEventListener('blur',clearPreview)
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancel();clearPreview()}else schedule()})
 function reset(){cancel();if(historyMode){freeSpin=0;fresh();return}want+=Math.atan2(Math.sin(-.097-want),Math.cos(-.097-want));aim=.425;turn=0;detailY=0;greet=1;fresh()}
 function rotate(dir){cancel();if(active)turn=focus===disk?clamp(turn+dir*.17,-.232,.232):turn+dir*.47;else want+=dir*.47;fresh()}
 resize()
 return {choose,reset,rotate,setIndex,perform,cancel,clearPassage:journey.clear,measurePassage:journey.measure,
  pointNeighbor(key){wings.point(key);fresh()},
  pointQuestion(i){if(active&&focus===mic){qa.hover(i);controls.questionHint(i);fresh()}},
  speaking(on){qa.speak(on);fresh()},
  pointDisk(i){if(active&&focus===disk||waiting===disk)previewSlot(i)},
  sound(on){
    if(!paused&&!historyMode&&!active){
      cancel()
      if(on)actions.play('music')
      fresh()
    }
  },
  playMoment(){freeSpin=0;fresh()},
  inspect(v){closeup=v;strike=paused?0:1;fresh()},hover:setHover,credits(on){allCredits=on;fresh()},pause(value){cancel();partner.reset();paused=value;eyes.pause(value);if(paused){journey.clear();instant=true;v=0;voice=greet=0}fresh()},
  light(v){
   glow=v
   if(!paused&&!historyMode&&!active){
     actions.play(v?'day':'light')
     controls.describe(v?'day':'light')
   }
   fresh()
  },
  respond(action,num){
   if(action==='jam'){changer.swap(num,paused);fresh();return}
   if(action==='mic'){qa.request(num,paused);fresh();return}
   if(action==='photos'){album.request(num,paused);fresh();return}
   if(action==='hello'&&paused&&active&&focus!==hero)partner.salute()
   if(action==='about')gogglesUp=!!num
   if(!paused){
    if(active&&focus!==hero)partner.respond(action,num)
    if(action==='about')greet=1.7
    if(action==='hello'&&historyMode)hello=2.54
   }
   fresh()
  }
 }
}
