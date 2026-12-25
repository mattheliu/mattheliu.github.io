// All tracks share one clock. Times are seconds, rotations are in local radians.
// Hover plays once. Routing happens only in response to explicit activation.
const clamp=x=>Math.min(1,Math.max(0,x))
export const ramp=(t,a,b)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x)}
const beat=(t,centre,radius)=>ramp(Math.abs(t-centre),radius,0)
const spring=(t,start,duration)=>{
 const u=clamp((t-start)/duration)
 return 4*u*(1-u)
}
const events={
 // [duration, time to settle into the pose]
 about:[1.38,.23],mic:[1.46,.29],photos:[2.986,.266],code:[1.31,.21],
 jam:[3.06,.235],light:[2.14,.45],day:[1.67,.27],plant:[3.36,.68],
 koi:[4.72,.66],nap:[4.11,.94],archive:[1.16,.24],music:[2.36,.26],lamp:[1.56,.37]
}
export function actor(){
 let scene=null,queued=null
 const take=new Map()
 function release(now){
   if(scene?.preview&&!scene.end)scene.end=now
 }
 return {
   get live(){return !!scene||!!queued},
   clear(){scene=queued=null},
   interrupt(){
     if(scene?.solo&&!scene.end)scene.end=performance.now()
   },
   preview(key){
     const now=performance.now()
     release(now)
     queued=key?{key:key==='light'?'lamp':key,at:now+102}:null
   },
   play(key,preview=false,now=performance.now(),solo=false){
     queued=null
     const nth=take.get(key)||0
     if(!solo)take.set(key,nth+1)
     scene={key,t:0,power:0,start:now,alt:nth%2,nth,preview,solo,fade:1}
   },
   sample(now){
     if(queued&&now>=queued.at){
       if(queued.key)this.play(queued.key,true,now,false)
       else this.clear()
     }
     if(!scene)return null
     const pace=scene.key==='code'?.58:1
     const [end,attack]=events[scene.key],t=scene.t=Math.max(0,(now-scene.start)*.001*pace)
     scene.fade=scene.end?ramp(now,scene.end+(scene.solo?218:112),scene.end):1
     if(t>=end||!scene.fade){scene=null;return null}
     scene.power=ramp(t,0,attack)*ramp(t,end,end-(scene.solo?.658:scene.key==='plant'?.64:.38))*scene.fade
     return scene
   }
 }
}
// Each arm is a sleeve angle, glove angle, two pitches and the length
// of the mechanical elbow. Independent head and eye beats lead the hands.
export function gesture({t,key,power,alt,stroke,depart,cameraLift}){
 const p={power,pitch:-.31,yaw:-.17,roll:0,open:1}
 const wobble=Math.sin(12*t),look=1-ramp(t,.51,.86),side=alt?-1:1
 switch(key){
  case 'koi':{
   const present=ramp(t,.24,1.25)*ramp(t,4.46,3.47)
   const leap=beat(t,2.225,.373)
   const surprise=beat(t,2.58,.443)
   const show=beat(t,3.25,.74)
   p.yaw=.747-.799*show
   p.pitch=.233-.357*leap-.55*show
   p.roll=-.174+.228*leap+.087*show
   p.turn=.034+.085*present
   p.eyesX=1-show
   p.eyesY=-.91+.83*leap+.91*show
   p.height=-.057+.091*present-.069*surprise
   p.lean=-.066+.122*leap
   p.right=[.59+.818*present+.19*leap-.21*surprise,1+1.01*present-.103*surprise,-.483,-.575,.182*present]
   p.left=[.52+.835*leap+.38*surprise,.503+.973*leap,-.294,-.39]
   p.wink=beat(t,3.315,.172)
   break
  }
  case 'nap':{
   const rest=ramp(t,.64,1.61)*ramp(t,3.51,2.88)
   p.pitch=-.677+.916*rest+.061*Math.sin(t*5.7)
   p.roll=.21*rest
   p.height=-.109*rest+.041*(1-rest)
   p.shut=ramp(t,.547,.984)*ramp(t,3.5,3.09)
   p.left=[1.91-.91*rest,2.331+.48*rest,-.21,-.49,.09]
   p.right=[1.91-.91*rest,2.219+.55*rest,-.25,-.47,.091]
   break
  }
  case 'about':{
   const jump=spring(t,.16,.47)
   p.jump=.212*jump*power
   p.knee=.11*jump
   p.height=-.083*beat(t,.14,.135)-.06*beat(t,.664,.114)
   p.roll=.139*side
   p.pitch=-.39+.17*beat(t,.7,.17)
   p.lean=.064*side
   p.wink=beat(t,.63,.14)
   p[alt?'left':'right']=[1.76,2.53+wobble*.53,-.21,-.22,.094]
   p[alt?'right':'left']=[.68+.58*jump,.97+.5*jump,-.19,-.46]
   break
  }
  case 'photos':{
   const lift=cameraLift??(ramp(t,.296,.897)*ramp(t,1.963,1.267))
   const peek=ramp(t,1.43,2.03)
   const bend=ramp(t,0,.28)*ramp(t,2.19,1.9)*(1-lift)
   p.height=-.132*bend+.029*lift
   p.turn=.164*bend
   p.lean=-.103*bend+.045*lift
   p.pitch=.49*bend-.18*lift-.185*peek
   p.yaw=.21*bend-.082*lift+.22*peek
   p.eyesX=.45*bend
   p.eyesY=-bend
   p.wink=beat(t,1.038,.198)
   p.roll=-.086*lift+.142*peek
   p.left=[.534,.717,-.59,-.49]
   p.right=[.697,.746,-.47,-.42]
   break
  }
  case 'mic':
   p.yaw=-.329+.552*(1-look)
   p.roll=.247
   p.pitch=-.19+.116*Math.sin(9*t-.84)
   p.lean=.091
   p.turn=-.192
   p.right=[1.746,2.866,-.215,-.43,.052]
   p.left=[.74,1.03+.21*wobble,-.21,-.41]
   p.shut=alt?beat(t,.51,.36):0
   p.eyesX=-.9
   break
  case 'code':{
   const tapping=Math.max(...[.22,.4,.60].map(i=>beat(t,i,.092)))
   const work=1-ramp(t,.615,.845)
   p.turn=.16*work
   p.lean=-.17*work
   p.yaw=-1.19+1.538*work
   p.pitch=-.352+(.735+.061*tapping)*work
   p.eyesX=-.6+.96*work
   p.eyesY=-work
   p.height=-.065*work+.026*(1-work)
   p.right=[1.63-(.79+.225*tapping)*work,2.41-(1.97+.454*tapping)*work,-.16+.19*work,-.28+.5*work,.126]
   p.left=[.616,.547,-.36,-.39]
   p.wink=beat(t,.95,.15)
   break
  }
  case 'jam':{
   const bend=ramp(t,0,.38)*ramp(t,2.78,2.28)
   p.pitch=.318*bend
   p.yaw=-.17*bend
   p.lean=.038*bend
   p.height=-.094*bend
   p.roll=.096*bend
   p.eyesY=-.83*bend
   p.wink=beat(t,1.47,.157)
   p.right=[.64,.95,-.264,-.467]
   p.left=[.64+.2*bend,.57,-.265,-.317]
   break
  }
  case 'plant':{
   const land=ramp(t,.32,1.22)*ramp(t,2.98,2.04)
   p.yaw=1.19-.64*land
   p.pitch=-.17-.26*Math.sin(Math.PI*land)-.06*land
   p.eyesX=.91
   p.eyesY=.44-.92*land
   p.lean=.058
   p.roll=-.145*land
   p.right=[1.35,2.12,-.42,-.58,.162]
   p.left=[.53,.36,-.33,-.42]
   break
  }
  case 'lamp':
   p.yaw=-.51
   p.pitch=-.89
   p.roll=.095
   p.eyesY=1
   p.eyesX=-1
   p.left=[2.21,2.6,-.36,-.41,.143]
   p.right=[.65,.38,-.22,-.33]
   break
  case 'light':{
   const drowsy=ramp(t,.12,.64)*ramp(t,1.8,1.36)
   p.shut=drowsy
   p.pitch=-.605+.64*drowsy
   p.roll=.174*drowsy
   p.height=-.076*drowsy
   p.left=[1.87,2.33,-.16,-.35,.09]
   p.right=[1.85,2.25,-.13,-.38,.08]
   break
  }
  case 'day':
   p.yaw=-.54
   p.pitch=-.655+.25*beat(t,.53,.19)
   p.roll=-.125
   p.shut=.75*beat(t,.44,.33)
   p.left=[2.4,3.36,-.82,-.77,.214]
   p.right=[.94,.66,-.24,-.21]
   break
  case 'archive':
   p.pitch=.15
   p.yaw=.28
   p.right=[1.31,.73,-.66,-.85,.15]
   p.left=[.729,.83,-.22,-.24]
   p.height=-.089
   break
  case 'music':{
   const pulse=Math.sin(t*Math.PI*4)
   p.open=0
   p.height=.047*Math.abs(pulse)
   p.lean=.084*pulse
   p.roll=.124*pulse
   p.pitch=-.34+.136*Math.cos(t*Math.PI*8)
   p.knee=.07*pulse
   p.left=[1.38+.33*pulse,2.21+.48*pulse,-.31,-.29,.05]
   p.right=[1.38-.33*pulse,2.21-.48*pulse,-.31,-.29,.05]
   break
  }
 }
 return p
}

// During a change of destination the old timer has stopped, but the camera
// is still travelling. Follow its actual height instead of the new cue.
export function cameraReturn(lift,grip){
 return gesture({key:'photos',t:1,power:grip,cameraLift:lift})
}
