import * as T from 'three'
import {ball,group,mat,metal,orange,brass,navy,pack,stick} from './workshop'
import {ramp} from './reactions'

// A tiny clockwork butterfly folds both wings along the brass spine.
export function visitor(parent){
 const root=group(parent),wings=[]
 const glaze=mat('#ffb015',.25,.16)
 const cream=mat('#fff3bd',.32,.08)
 for(const side of [-1,1]){
   const hinge=group(root)
   const wing=group(hinge)
   wing.scale.x=side
   for(const [x,y,rx,ry,a] of [[.156,.097,.147,.095,.65],[.106,-.074,.105,.092,-.48]]){
     const lobe=group(wing,x,y)
     lobe.rotation.z=a
     ball(lobe,navy,0,0,0,rx,ry,.025,20)
     ball(lobe,orange,-.013,0,0,rx*.755,ry*.81,.028,20)
     ball(lobe,glaze,-.026,0,0,rx*.49,ry*.62,.03,20)
     for(let k=-1;k<=1;k++)ball(lobe,cream,rx*(.81-.103*Math.abs(k)),ry*k*.43,.012,.011,.011,.01,10)
   }
   pack(wing)
   wings.push([side,hinge])
   stick(root,metal,.006,[0,.137,0],[side*.064,.219,.016])
   ball(root,brass,side*.064,.219,.016,.018,.018,.018,12)
 }
 ball(root,brass,0,0,0,.035,.143,.037)
 ball(root,navy,0,.125,0,.045,.048,.046)
 root.traverse(o=>o.raycast=()=>{})
 const hand=new T.Vector3(),leaf=new T.Vector3(2.09,1.32,-1.09)
 root.visible=false
 return (cue,palm)=>{
   root.visible=cue?.key==='plant'
   if(!root.visible)return
   const {t}=cue
   const land=ramp(t,.024,1.34)*ramp(t,3.31,2.07),arc=Math.sin(Math.PI*land)
   parent.worldToLocal(palm.getWorldPosition(hand))
   hand.y+=.255
   root.position.lerpVectors(leaf,hand,land)
   root.position.y+=arc*(.847+.102*Math.sin(t*9))
   root.position.z+=arc*.836
   root.rotation.set(-.425+.18*arc,-.14+.29*Math.sin(t*4),.125+.36*Math.cos(t*5)*arc)
   root.scale.setScalar(.96*(cue.fade??1)*ramp(t,0,.31)*ramp(t,3.35,3.08))
   const stroke=.34+.222*Math.cos(t*6)+arc*(.22+.496*Math.sin(t*19))
   for(const [s,hinge] of wings)hinge.rotation.y=-s*stroke
 }
}
