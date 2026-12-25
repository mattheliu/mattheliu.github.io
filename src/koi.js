import * as T from 'three'
import {group,mesh,ball,disk,pack,tube} from './workshop'

// The centre of the porcelain body is the handling point. The four movable
// pieces have separate pivots so the entire fish can be carried in one hand.
export function clockwork(parent){
  const root=group(parent),shell=group(root)
  root.visible=false
  const porcelain=new T.MeshPhysicalMaterial({
    vertexColors:true,roughness:.33,clearcoat:.31,clearcoatRoughness:.28
  })
  const brass=new T.MeshStandardMaterial({color:0xedb155,roughness:.315,metalness:.73})
  const ivory=new T.Color(0xfff8e5),vermilion=new T.Color(0xf23b12)
  const persimmon=new T.Color(0xff6e20),ink=new T.Color(0x162438)
  const smooth=T.MathUtils.smoothstep,paint=new T.Color()
  function glaze(part,colorAt){
    const geometry=part.geometry,p=geometry.attributes.position
    const rgb=new T.BufferAttribute(new Float32Array(3*p.count),3)
    for(let i=0;i<p.count;i++){
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
      const c=colorAt.isColor?colorAt:colorAt(x,y,z,p,i)
      rgb.setXYZ(i,c.r,c.g,c.b)
    }
    geometry.setAttribute('color',rgb)
    if(!colorAt.isColor)geometry.computeVertexNormals()
    return part
  }
  // Taper to the hinge, with a full round cheek. The red markings are
  // fired into the same curved surface, wrapping over the back.
  const body=ball(shell,porcelain,0,0,0,.28,.153,.133,80)
  glaze(body,(x,y,z,p,i)=>{
    const belly=.935+.402*x
    p.setXYZ(i,x,y*belly+.113*x*x-.065*x,z*belly)
    const brow=((x-.65)/.262)**2+((y-.64)/.405)**2
    const saddle=((x+.024+.115*y)/.342)**2+((y-.554)/.756)**2
    const flank=((x+.302)/.177)**2+((y-.17)/.384)**2
    const rump=((x+.702-.065*y)/.209)**2+((y-.27)/.774)**2
    const edge=Math.min(brow,saddle,flank,rump)+.066*Math.sin(21*x+4*y+z)
    return paint.copy(vermilion).lerp(ivory,smooth(edge,.85,1.076))
  })
  const pearl=(x,y,z,r,color)=>glaze(ball(shell,porcelain,x,y,z,r,r,r,16),color)
  for(const s of [-1,1]){
    ball(shell,brass,.177,.011,s*.115,.044,.045,.015,20)
    pearl(.179,.011,s*.122,.036,ink)
    pearl(.19,.026,s*.15,.009,ivory)
    glaze(tube(shell,porcelain,.005,[
      [.278,-.025,s*.001],[.269,-.038,s*.035],
      [.254,-.043,s*.061],[.24,-.033,s*.084]
    ],12),ink)
    ball(shell,brass,.059,-.041,s*.125,.026,.026,.015,16)
  }
  // A low dorsal ridge behind the winder.
  const ridge=glaze(ball(shell,porcelain,-.103,.107,0,.082,.043,.022,20),persimmon)
  ridge.rotation.z=.22
  const bushing=disk(shell,brass,-.265,.021,0,.049,.027,.007,24)
  bushing.rotation.z=-Math.PI/2
  disk(shell,brass,.048,.14,0,.044,.027,.006,32)
  disk(shell,brass,.048,.163,0,.026,.013,.004,24)
  pack(shell)

  const key=group(root,.048,.171,0)
  disk(key,brass,0,0,0,.014,.092,.003,18)
  for(const side of [-1,1]){
    mesh(key,new T.TorusGeometry(.047,.013,10,32),brass,side*.048,.108,0)
  }
  pack(key)

  const tail=group(root,-.257,.021,0),fins=[]
  for(const side of [-1,1]){
    // Two cupped lobes share a root; their ivory tips form the fork.
    const lobe=ball(tail,porcelain,-.132,side*.062,0,.16,.067,.029,34)
    glaze(lobe,(x,y,z,p,i)=>{
      p.setXYZ(i,x,y*(.956-.30*x)+side*.529*x*x,z*(1+.32*x))
      return paint.copy(vermilion).lerp(persimmon,.48*(1-x))
        .lerp(ivory,smooth(-x,.619,.754))
    })
    lobe.rotation.z=-side*.475
    const fin=group(root,.059,-.043,side*.13)
    const blade=ball(fin,porcelain,-.055,-.031,0,.081,.041,.018,24)
    glaze(blade,(x,y,z,p,i)=>{
      p.setXYZ(i,x,y*(.925-.38*x),z)
      return paint.copy(persimmon).lerp(ivory,smooth(-x,.42,.62))
    })
    blade.rotation.z=.53
    fins.push({fin,side})
  }
  pack(tail)
  root.traverse(o=>{o.raycast=()=>{}})
  function update(t){
    const stroke=7.8*t+.48*Math.sin(3.2*t)
    const strength=.75+.25*Math.cos(2.73*t)
    tail.rotation.y=.466*Math.sin(stroke)*strength
    tail.rotation.z=.081*Math.cos(stroke-.45)
    for(const {fin,side} of fins){
      fin.rotation.y=side*(.526+.194*Math.sin(stroke-1.13))
      fin.rotation.z=.127*Math.cos(stroke-.75)
    }
    key.rotation.y=.29+2.79*t+.085*Math.sin(stroke)
  }
  update(0)
  return {root,update}
}
