import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {coating} from './finish'
const PI=Math.PI,TAU=2*PI
const colors=new Map()
export function mat(color,roughness=.43,metalness=.02,extra={}){
  if(color?.isMaterial)return color
  const hash=color+'-'+roughness+'-'+metalness
  if(!Object.keys(extra).length&&colors.has(hash))return colors.get(hash)
  const material=new T.MeshStandardMaterial({color,roughness,metalness,...extra})
  if(!Object.keys(extra).length)colors.set(hash,material)
  return material
}
export const ink=mat('#28292b'),rubber=mat('#1a2022',.64),black=mat('#121617',.37),red=mat('#f84c1e',.29),orange=mat('#ff5929',.33),white=mat('#fffaeb',.37),cream=mat('#eee6d2',.4),chrome=mat('#f1f1eb',.18,.94),metal=mat('#c7c5bd',.35,.73),brass=mat('#e2ac67',.28,.7),sand=mat('#b6afa2',.6),mint=mat('#638383',.37),navy=mat('#183c45',.36),led=mat('#ff5121',.32,.08,{emissive:'#ff5121',emissiveIntensity:.55})
export function place(p,o,x=0,y=0,z=0){
  p.add(o);o.position.set(x,y,z)
  return o
}
export function group(p,x,y,z){return place(p,new T.Group(),x,y,z)}
export function mesh(p,g,m,x,y,z){
  const item=new T.Mesh(g,mat(m))
  item.castShadow=item.receiveShadow=true
  return place(p,item,x,y,z)
}
export const box=(p,m,x,y,z,w,h,d,r=.01,n=2)=>mesh(p,r>0?new RoundedBoxGeometry(w,h,d,n,r):new T.BoxGeometry(w,h,d),m,x,y,z)
export function ball(p,m,x,y,z,w,h=w,d=w,n=24){
  const o=mesh(p,new T.SphereGeometry(1,n,Math.max(8,n/2)),m,x,y,z);o.scale.set(w,h,d);return o
}
export function cyl(p,m,x,y,z,r,h,rt=r,n=40){return mesh(p,new T.CylinderGeometry(rt,r,h,n),m,x,y,z)}
export function knob(p,m,x,y,z,r,h,rt=r,n=48){const a=cyl(p,m,x,y,z,r,h,rt,n);a.rotation.x=PI/2;return a}
export function tube(p,m,r,pts,N=30,sides=8){
  return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),N,r,sides,false),m,0,0,0)
}
export function stick(p,m,r,a,b){
  const u=new T.Vector3(...a),v=new T.Vector3(...b),mid=u.clone().lerp(v,.5)
  const o=cyl(p,m,...mid.toArray(),r,u.distanceTo(v),r,18)
  o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.sub(u).normalize())
  return o
}
export function lathe(p,m,x,y,z,shape,n=64){
  const geo=new T.LatheGeometry(shape.map(a=>new T.Vector2(...a)),n)
  const o=mesh(p,geo,m,x,y,z)
  return o
}
export function disk(p,m,x,y,z,r,h,q=.012,n=64){
 q=Math.min(q,h*.499,r*.5)
 const pts=[[0,0],[r-q,0]]
 for(let i=0;i<=4;i++)pts.push([r-q+q*Math.sin(i*PI/8),q-q*Math.cos(i*PI/8)])
 for(let i=0;i<=4;i++)pts.push([r-q+q*Math.cos(i*PI/8),h-q+q*Math.sin(i*PI/8)])
 pts.push([0,h])
 return lathe(p,m,x,y,z,pts,n)
}
export function pack(p){
 const byMaterial=new Map()
 p.updateWorldMatrix(true,true)
 const inverse=p.matrixWorld.clone().invert()
 p.traverse(node=>{
   if(!node.isMesh||node.material.transparent||node.name==='skip')return
   let list=byMaterial.get(node.material)
   if(!list){list=[];byMaterial.set(node.material,list)}
   list.push(node)
 })
 for(const [m,list] of byMaterial){
   if(list.length<2)continue
   const geos=list.map(o=>{
     const geom=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
     geom.applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld))
     o.removeFromParent()
     return geom
   })
   const g=mergeGeometries(geos)
   mesh(p,g,m,0,0,0)
   geos.forEach(g=>g.dispose())
 }
 return p
}
let shadowMap
export function soft(p,x,z,w,d,alpha=.7,at=.006){
 if(!shadowMap){
   const n=128,data=new Uint8Array(n*n*4)
   for(let i=0;i<n*n;i++){
    const r=Math.hypot(i%n-63.5,Math.floor(i/n)-63.5)/64
    data[i*4]=data[i*4+1]=data[i*4+2]=255
    data[i*4+3]=Math.round(255*Math.pow(Math.max(0,1-r*r),3))
   }
   shadowMap=new T.DataTexture(data,n,n);shadowMap.magFilter=T.LinearFilter;shadowMap.needsUpdate=true
 }
 const o=place(p,new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:shadowMap,color:'#402519',transparent:true,opacity:alpha,depthWrite:false,toneMapped:false})),x,at,z)
 o.rotation.x=-PI/2
 return o
}
// Screen printing and engraved markings use local canvas type.
export function print(p,x,y,z,w,h,lines,bg='',floor=false){
 const c=document.createElement('canvas')
 c.width=768;c.height=Math.max(60,Math.round(768*h/w))
 const ctx=c.getContext('2d')
 if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height)}
 for(const [s,u,v,size,col='#19232d',align='left',family='Arial'] of lines){
   ctx.font='bold '+c.height*size+'px '+family;ctx.fillStyle=col;ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(s,c.width*u,c.height*v)
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
 const o=mesh(p,new T.PlaneGeometry(w,h),mat('white',.58,0,{map:tex,transparent:true,depthWrite:false}),x,y,z)
 if(floor)o.rotation.x=-PI/2
 o.castShadow=false
 return o
}
export function platform(){
 const p=new T.Group()
 disk(p,rubber,0,-.578,0,2.42,.067,.022,112)
 disk(p,ink,0,-.529,0,2.62,.099,.029,144)
 disk(p,orange,0,-.47,0,2.738,.115,.038,160)
 disk(p,rubber,0,-.39,0,2.690,.095,.017,144)
 const anodized=coating('#cbbeaa',.365,.68,true)
 const porcelain=coating('#f3ecdf',.56,.09)
 disk(p,anodized,0,-.352,0,2.787,.313,.052,196)
 lathe(p,chrome,0,0,0,[[2.768,-.332],[2.783,-.325],[2.784,-.314],[2.782,-.309]],196)
 lathe(p,anodized,0,0,0,[[2.77,-.089],[2.794,-.084],[2.794,-.069],[2.778,-.055]],196)
 lathe(p,chrome,0,0,0,[[2.779,-.065],[2.77,-.047],[2.754,-.04],[2.717,-.04]],196)
 disk(p,mat('#b6a993',.54),0,-.068,0,2.69,.052,.016,160)
 disk(p,porcelain,0,-.051,0,2.65,.051,.018,168)
 for(const [r,m] of [[2.632,metal],[2.47,mat('#c6b99f')]]){
    lathe(p,m,0,0,0,[[r,.0004],[r-.009,.0004]],224)
 }
 for(let i=0;i<124;i++){
   let a=i*TAU/124
   const g=group(p);g.rotation.y=a
   if(i%31>6&&i%31<26)box(g,mat('#423d35',.6),0,-.195,2.784,.032,.107,.012,.006,1)
   if(i%31===0){
     box(g,mat('#b8af9b'),0,-.199,2.778,.45,.142,.012,.005)
     box(g,rubber,0,-.199,2.789,.43,.121,.021,.01)
     box(g,led,0,-.199,2.802,.264,.036,.012,.006)
     for(let j=-3;j<=3;j++)box(g,j===0?white:red,.032*j,-.199,2.809,.009,.03,.004,0)
     for(let s of [-1,1]){
       knob(g,metal,s*.395,-.2,2.761,.038,.018,.038,12)
       box(g,ink,s*.395,-.2,2.772,.045,.008,.004,0).rotation.z=PI*.23
     }
   }
   box(g,i%31===0?orange:i%4===0?'#877f6d':'#bcb5a8',0,.001,2.552,i%31===0?.058:.011,.004,i%31===0?.139:i%4===0?.081:.044,0)
 }
 return pack(p)
}
export function lamp(){
 const p=new T.Group()
 const enamel=new T.MeshPhysicalMaterial({color:0xf5430b,roughness:.26,metalness:.14,clearcoat:.65,clearcoatRoughness:.21})
 disk(p,rubber,0,.004,0,.395,.043)
 disk(p,red,0,.044,0,.403,.10,.040)
 disk(p,chrome,0,.14,0,.158,.092)
 const a=[0,.2,0],b=[-.38,1.75,0],c=[.56,3.0,.08]
 for(const z of [-.068,.068]){
   stick(p,orange,.045,[0,.18,z],[-.38,1.75,z])
   stick(p,orange,.047,[-.38,1.75,z],[.56,3,.08+z])
 }
 stick(p,chrome,.018,[.06,.22,0],[-.26,1.67,0])
 for(let [x,y,z] of [a,b,c]){
  knob(p,red,x,y,z,.147,.2)
  knob(p,metal,x,y,z,.098,.235)
  knob(p,ink,x,y,z,.054,.248)
 }
 const shade=group(p,.745,3.01,.24)
 shade.rotation.z=.54;shade.rotation.x=-.5
 cyl(shade,ink,0,.12,0,.111,.20)
 disk(shade,red,0,-.13,0,.16,.31,.017)
 disk(shade,red,0,-.21,0,.25,.1)
 lathe(shade,enamel,0,0,0,[[.55,-.62],[.565,-.61],[.562,-.587],[.325,-.235],[.285,-.19],[.22,-.162],[.02,-.162]])
 lathe(shade,mat('#ffd896',.48,.15,{emissive:'#ffbc66',emissiveIntensity:.56}),0,0,0,[[0,-.179],[.259,-.20],[.31,-.24],[.54,-.62],[.55,-.62]])
 const bulb=mat('#fff7cc',.28,0,{emissive:'#ffe9b6',emissiveIntensity:1.3})
 ball(shade,bulb,0,-.51,0,.23,.245,.23)
 lathe(shade,chrome,0,0,0,[[.54,-.623],[.555,-.629],[.567,-.626],[.571,-.613],[.567,-.599]],96)
 for(let i=0;i<14;i++){
   const vent=group(shade);vent.rotation.y=i*TAU/14
   box(vent,ink,0,-.049,.158,.021,.085,.008,.004)
 }
 for(const z of [-.068,.068]){
   const pts=[]
   for(let i=0;i<=128;i++){
    const t=i/128
    pts.push([-.285+.22*t+.025*Math.cos(i*.89),1.19+.41*t,z+.025*Math.sin(i*.89)])
   }
   tube(p,metal,.008,pts,135,6)
   stick(p,metal,.012,pts[0],[-.33,1.19,z])
   stick(p,metal,.012,pts[128],[-.37,1.73,z])
 }
 tube(p,rubber,.025,[[.57,3.05,.08],[.62,3.35,.03],[.99,3.28,.05],[.87,3.11,.19]])
 tube(p,ink,.021,[[-.08,.13,0],[-.43,.58,-.15],[-.56,1.8,-.15],[-.2,2.45,-.16],[.5,3,-.04]])
 soft(p,0,0,1.6,1.5,.48)
 return pack(p)
}
export function plant(){
 const p=new T.Group()
 disk(p,navy,0,.011,0,.301,.05,.02)
 lathe(p,mint,0,0,0,[[.02,.06],[.28,.05],[.315,.065],[.33,.12],[.388,.536],[.38,.56],[.32,.56],[.32,.45]])
 disk(p,mat('#739b9b',.32),0,.505,0,.407,.095,.022)
 disk(p,'#432e21',0,.585,0,.369,.022)
 for(let i=0;i<37;i++){const a=i*2.399963,r=(.05+.289*Math.sqrt(i/37));ball(p,i%2?'#613f27':'#8d653e',r*Math.cos(a),.597,r*Math.sin(a),.037,.022,.04,10)}
 const greens=['#355c43','#4d8349','#6a943e','#8eb64d','#4c7141','#3d6955']
 for(let i=0;i<15;i++){
   const g=group(p,0,.56,0),h=i%4===0?1.03:i%3===0?.88:.48+(i*.37)% .24
   g.rotation.y=i*2.3999
   const reach=(1.23-h)*.64+.16
   const pts=[]
   for(let k=0;k<=10;k++){
    const t=k/10,w=.142*Math.sin(t*PI)**.72
    const y=t*h+Math.sin(t*PI*.91)*(.57-.39*h)
    for(const j of [-1,0,1])pts.push(j*w,y+j*w*.23,reach*t**1.42+Math.abs(j*w*.29))
   }
   let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
   let tris=[]
   for(let k=0;k<10;k++)for(let j=0;j<2;j++){let u=k*3+j;tris.push(u,u+1,u+3,u+1,u+4,u+3)}
   geo.setIndex(tris);geo.computeVertexNormals()
   const green=mat(greens[i%6],.55);green.side=T.DoubleSide
   mesh(g,geo,green,0,0,0)
   stick(g,greens[i%6],.012,[0,0,0],[0,.27,.04])
 }
 soft(p,0,0,1.52,1.45,.55)
 return pack(p)
}
