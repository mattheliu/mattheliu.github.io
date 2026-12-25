import * as T from 'three'
import {group,box,mesh,mat} from './workshop'
import {ramp} from './reactions'
import {paperSet} from './album'

const {lerp,clamp}=T.MathUtils
const en=document.documentElement.lang.startsWith('en')
const width=1.254,height=.95
const stock=[
  ['#ff9571','#c75b3f','#542516','5 分钟','5 min'],
  ['#99cde8','#5a91ad','#12334b','V100','V100'],
  ['#ffd266','#be8f2c','#492e0e','北京见','Beijing']
]

// Each cue card has its own ink, a pictogram, and a two-sided print.
// The question faces the speaker. Its short title faces the audience.
function symbol(c,i){
  c.beginPath()
  c.lineWidth=11
  c.lineCap='round'
  c.lineJoin='round'
  const line=(x,y,u,v)=>{c.moveTo(x,y);c.lineTo(u,v)}
  if(i===0){
    c.arc(0,6,49,0,Math.PI*2)
    line(0,6,0,-25);line(0,6,21,14)
    line(-11,-62,11,-62);line(0,-58,0,-48);line(37,-33,46,-42)
  }else if(i===1){
    c.rect(-42,-42,84,84);c.rect(-19,-19,38,38)
    for(const side of [-1,1])for(let j=-1;j<=1;j++){
      line(22*j,42*side,22*j,57*side)
      line(42*side,22*j,57*side,22*j)
    }
  }else{
    c.moveTo(0,56)
    c.bezierCurveTo(-14,38,-46,9,-46,-13)
    c.bezierCurveTo(-46,-74,46,-74,46,-13)
    c.bezierCurveTo(46,9,14,38,0,56)
    c.moveTo(15,-13);c.arc(0,-13,15,0,2*Math.PI)
  }
  c.stroke()
}
function ticket(parent,i,questions){
  const root=group(parent)
  const [color,edge,ink,cn,us]=stock[i]
  root.name='Open mic · '+questions[i]
  const paper=box(root,mat(edge,.78,0),0,0,0,width,height,.029,.014,3)
  paper.receiveShadow=false
  for(const side of [1,-1]){
    const canvas=document.createElement('canvas')
    canvas.width=640;canvas.height=480
    const c=canvas.getContext('2d')
    c.fillStyle=color;c.fillRect(0,0,640,480)
    c.fillStyle=c.strokeStyle=ink
    c.textBaseline='middle'
    c.font='bold 67px monospace'
    c.fillText('0'+(i+1),43,77)
    c.lineWidth=4;c.beginPath()
    c.moveTo(45,151);c.lineTo(595,151);c.stroke()
    c.save()
    c.translate(534,78);c.scale(.772,.772);symbol(c,i)
    c.restore()
    c.textAlign='center'
    const font=' "PingFang SC","Microsoft YaHei",Arial,sans-serif'
    if(side===1){
      c.font='bold '+(i===1?165:145)+'px'+font
      c.fillText(en?us:cn,320,301,549)
    }else{
      c.font='bold 58px'+font
      const q=questions[i],cut=(en?[12,15,14]:[3,9,3])[i]
      const lines=[q.slice(0,cut).trim(),q.slice(cut).trim()]
      lines.forEach((s,j)=>c.fillText(s,320,245+j*83,535))
    }
    c.fillStyle=ink
    for(let k=0;k<25;k++)c.fillRect(46+22.5*k,427,9,4)
    const map=new T.CanvasTexture(canvas)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
    const finish=new T.MeshPhysicalMaterial({map,roughness:.73,color:0xd4d2cf,specularIntensity:.13,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.25})
    const face=mesh(root,new T.PlaneGeometry(width-.019,height-.019),finish,0,0,side*.0149)
    if(side<0)face.rotation.y=Math.PI
    face.castShadow=false
  }
  return root
}

export function openMic(world,questions,commit){
 const deck=paperSet(world,{
   places:[[-1.16,.733,.194],[.016,1.018,-.035],[1.184,.735,-.198]],
   width,height,level:.324,
   forward:new T.Vector3(1.062,1.096,.526),
   sheet:(p,i)=>ticket(p,i,questions),
   approach:(home,i,v)=>v.set([-.907,-.681,.037][i],i===0?.595:.451,[-.63,-.28,.131][i]),
   grip:(i,u,v)=>v.set(lerp(i===0?.51:-.333,-.597,u),lerp(.344,.052,u),-.048),
   commit:startReading
 })
 let time=-1,index=-1,asked=-1,answered=false,narrating=false
 let lean=0,reading=0,talk=0,phrase=0
 function reset(i){
   deck.reset(i)
   time=-1
   index=asked=i
   answered=true;narrating=false
   reading=talk=phrase=0
   lean=i>=0?1:0
 }
 function startReading(i){
   if(i!==asked)return
   index=i
   if(i<0){reset(-1);commit(-1);return}
   time=0
 }
 function request(i,still){
   if(still){reset(i);commit(i);return}
   asked=i;answered=false;time=-1
   if(i===deck.shown&&i>=0)startReading(i)
   else deck.request(i,false)
 }
 function tick(dt,ready,still){
   if(still){
     if(!answered||time>=0||deck.busy){reset(asked);commit(asked)}
     return
   }
   if(!ready)return
   const d=Math.min(.085,dt)
   deck.tick(d,true,false)
   if(time>=0)time+=d
   const present=index>=0&&asked===index&&deck.shown===index
   reading=present&&time>=0?ramp(time,0,.178)*ramp(time,.66,.245):0
   const shift=narrating?1:present?(time<0?1:ramp(time,.217,.716)):0
   lean+=clamp(shift-lean,-d*3.95,d*3.95)
   if(present&&!answered&&time>=.621){
     answered=true;commit(index)
   }
   phrase+=d
   const beat=present&&time>=0?ramp(time,.578,.797)*ramp(time,3.34,2.876):0
   talk=narrating?1:beat
   if(time>3.38)time=-1
 }
 function pose(p,f){
   deck.pose(p,f)
   const a=p.action
   const speech=talk*(.73+.213*Math.sin(phrase*6.47)+.056*Math.sin(phrase*9))
   p.staging=Math.max(p.staging,lean*.68,reading,talk)
   a.lean+=.145*lean+.028*speech
   a.turn-=.158*lean
   a.height-=.078*lean
   a.pitch=lerp(a.pitch,.366,reading)+.129*lean+.049*Math.sin(phrase*6.47)*talk
   a.yaw=lerp(a.yaw,.504,reading)-.253*lean-(1-deck.raised)*Math.max(0,1-asked*.53)*.6*(deck.busy?1:0)
   a.eyesY=lerp(a.eyesY,-1,reading)
   a.eyesX=lerp(lerp(a.eyesX,.71,reading),-.84,lean)
   a.roll+=.032*speech
   a.mouth=talk*(.14+.86*Math.pow(.5+.5*Math.sin(phrase*18.3+.89*Math.sin(phrase*7.21)),1.45))
   a.left[0]+=.305*lean+.138*speech
   a.left[1]+=.881*lean+.242*speech
   a.left[2]-=.41*lean
 }
 function stow(){
   const start=lean,voice=talk,read=reading
   const sheet=deck.stow()
   time=-1
   narrating=false
   answered=true
   return {duration:sheet.duration,sample(t){
     sheet.sample(t)
     lean=start*(1-ramp(t,0,.74))
     reading=read*(1-ramp(t,0,.4))
     talk=voice*(1-ramp(t,0,.28))
   }}
 }
 return {stow,place:deck.place,pick:deck.pick,hover:deck.hover,pose,tick,request,reset,
   speak(on){narrating=on},
   get busy(){return deck.busy||time>=0||narrating},
   get x(){return deck.x-.44*lean},get z(){return deck.z+.093*lean},
   get yaw(){return deck.yaw-.112*lean},get level(){return .79*lean+.18*talk}}
}
