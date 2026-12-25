import * as T from 'three'
import {ramp} from './reactions'

// Destinations stay in the coordinate system of the rotating tabletop.
// Travel time depends on the last stop. The performance clock starts only
// when the actor is in reach, even on a quick change of direction.
const stops={
  photos:{x:.397,z:1.066,yaw:.282,speed:1.76},
  code:{x:-.418,z:1.436,yaw:1.527,speed:2.35},
  mic:{x:-1.105,z:.481,yaw:-.888,speed:1.71},
  jam:{x:.942,z:.897,yaw:1.52,speed:2.195},
  koi:{x:-.84,z:1.644,yaw:.06,speed:1.22}
}
const {damp,lerp}=T.MathUtils
const approach=(x,b,d)=>x+Math.sign(b-x)*Math.min(Math.abs(b-x),d)
const delta=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a))

export function traveller(hero,camera,ambient){
  const start={x:hero.origin.x,z:hero.origin.z,yaw:hero.angle,speed:1.72}
  const feet=ambient.children.slice(0,4).map(o=>[o,o.position.clone()])
  const shade=ambient.children[6]
  const right=new T.Vector3(),left=new T.Vector3()
  const props=new T.Vector3()
  const backup=new T.Matrix4(),localRay=new T.Ray()
  const body=new T.Box3(new T.Vector3(-.65,0,-.24),new T.Vector3(.65,.90,.24))
  const lens=new T.Box3(new T.Vector3(-.284,.082,.24),new T.Vector3(.36,.675,.695))
  const cradle=new T.Matrix4().makeRotationY(camera.angle).setPosition(camera.origin)
  const gait={phase:0,weight:0,speed:0}
  let x=start.x,z=start.z,yaw=start.yaw,carry=0,hold=0,active=false
  function reset(){
    x=start.x;z=start.z;yaw=start.yaw
    gait.phase=gait.weight=carry=hold=0
    active=false
  }
  function walk(now,dt,cue,home,still){
    if(still){reset();return cue}
    if(!home)return null
    const stop=cue&&!cue.end&&!cue.depart&&stops[cue.key]
    const picking=stop===stops.photos
    // A cancelled shot is put down before setting off again.
    if(!picking&&hold>0){
      carry=approach(carry,0,dt*3.65)
      if(!carry)hold=approach(hold,0,dt*7)
    }
    const wait=!picking&&hold>.01
    const goal=wait?stops.photos:stop||start
    // Leave a lane between the keyboard and the camera on long trips.
    const lane=(goal===stops.jam||x>1.2)&&Math.abs(goal.x-x)>.92
    const guide=lane?Math.min(1.46,Math.max(.025,x+Math.sign(goal.x-x)*.522)):goal.x
    const dx=guide-x,dz=(lane?.985:goal.z)-z,dist=Math.hypot(dx,dz)
    const stride=goal.speed
    // Back away from the keys instead of turning a full circle to get home.
    const retreat=goal===start&&dz<-.3*Math.abs(dx)
    const step=Math.min(dist,dt*Math.min(stride,.46+dist*9))
    if(step>0){
      x+=dx*step/dist;z+=dz*step/dist
      gait.phase+=(retreat?-1:1)*step*Math.PI/(stride>2?.319:.36)
    }
    const amount=dist>0?Math.min(1,step/dt/stride):0
    gait.speed=stride
    gait.weight=damp(gait.weight,amount,18,dt)
    if(gait.weight<.006)gait.weight=0
    // Follow the short arc, turn toward the prop before the final step.
    const heading=retreat?Math.atan2(-dx,-dz):Math.atan2(dx,dz)
    const toward=goal.yaw+delta(goal.yaw,heading)*ramp(dist,.022,.415)
    yaw+=delta(yaw,toward)*(1-Math.exp(-dt*12))
    if(cue&&(wait||stop&&(lane||dist>step+.001))){
      cue.start=now
      cue.power=cue.t=0
    }
    else if(stop===stops.jam)cue.atDisk=true
    if(picking){
      const t=cue.t
      const lift=ramp(t,.296,.897)*ramp(t,1.963,1.267)
      carry=approach(carry,lift,dt*3.65)
      hold=approach(hold,ramp(t,0,.288)*ramp(t,2.173,1.956),dt*7)
      if(t>2.22)cue.depart=true
    }
    if(stop===stops.code&&cue.t>1.025)cue.depart=true
    active=gait.weight>0||goal!==start||dist>.001||hold>0||Math.abs(delta(yaw,start.yaw))>.005
    if(!active)reset()
    return wait?null:cue
  }
  // A click may land anywhere in a hover preview. Keep the feet, the grip
  // and the partial lift, then cover only the distance that is still left.
  function pickup(fromDesk){
    if(!fromDesk)reset()
    const to=stops.photos
    const old={x,z,yaw,carry,hold,phase:gait.phase,weight:gait.weight}
    const dx=to.x-x,dz=to.z-z,distance=Math.hypot(dx,dz)
    const walkTime=Math.min(.425,distance*.264)
    const reach=walkTime+.112*(1-hold)
    const duration=reach+.339*(1-carry)
    const heading=Math.atan2(dx,dz)
    function sample(t){
      const u=walkTime>0?ramp(t,0,walkTime):1
      const moving=Math.sin(Math.PI*u)*Math.min(1,distance*2.9)
      x=lerp(old.x,to.x,u)
      z=lerp(old.z,to.z,u)
      const facing=old.yaw+delta(old.yaw,to.yaw)*u
      yaw=facing+delta(facing,heading)*moving*.77
      gait.speed=2.2
      gait.weight=old.weight*(1-u)+moving*(1-old.weight*(1-u))
      gait.phase=old.phase+u*distance*Math.PI/.316
      hold=lerp(old.hold,1,reach>0?ramp(t,walkTime*.59,reach):1)
      carry=lerp(old.carry,1,duration>reach?ramp(t,reach,duration):1)
      active=true
    }
    return {duration,sample}
  }
  function place(item,blend){
    if(!active)return
    const w=item.wrap
    if(item===hero){
      w.position.x=lerp(start.x,x,blend)
      w.position.z=lerp(start.z,z,blend)
      w.rotation.y+=delta(start.yaw,yaw)*blend
    }else if(item===camera&&carry){
      const lift=carry*blend
      w.position.lerp(props.set(.583,1.184,1.98),lift)
      w.position.z+=.125*Math.sin(lift*Math.PI)
      w.rotation.y+=.497*lift
      w.rotation.x=-.25*lift
      w.rotation.z=-.048*lift
    }
  }
  function shadows(){
    const dx=x-start.x,dz=z-start.z
    for(const [o,origin] of feet){
      o.position.set(origin.x+dx,origin.y,origin.z+dz)
    }
    shade.material.opacity=.28*(1-.83*carry)
  }
  function grasp(action,weight=1){
    if(!hold)return
    // Grip the side rails of the same full-sized camera throughout its arc.
    action.grip=hold*weight
    action.prop='photos'
    action.rightTarget=camera.model.localToWorld(right.set(.669,.49,.053))
    action.leftTarget=camera.model.localToWorld(left.set(-.669,.49,.053))
  }
  function overCradle(ray,deck){
    if(!carry)return false
    localRay.copy(ray).applyMatrix4(backup.multiplyMatrices(deck.matrixWorld,cradle).invert())
    return localRay.intersectsBox(body)||localRay.intersectsBox(lens)
  }
  return {walk,pickup,place,grasp,shadows,overCradle,gait,reset,
    get active(){return active},get lift(){return carry},get grip(){return hold}}
}
