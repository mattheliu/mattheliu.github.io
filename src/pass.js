import * as T from 'three'
import { group, mesh, box, disk, knob, stick, tube, pack, chrome, metal, brass, navy, ink, orange } from './workshop'
import { coating } from './finish'

// Two inks, two roles. The pilot takes his sunglasses off on the staff side.
function laminate(cn,staff){
  const canvas=document.createElement('canvas')
  canvas.width=900
  canvas.height=1030
  const c=canvas.getContext('2d')
  const dark='#122737',paper='#fff5d9',color=staff?'#db390e':'#006469',accent=staff?'#ffb452':'#52ded2'
  const rect=(x,y,w,h,fill,r=0)=>{
    c.fillStyle=fill
    if(!r)return c.fillRect(x,y,w,h)
    c.beginPath()
    c.roundRect(x,y,w,h,r)
    c.fill()
  }
  const ellipse=(x,y,w,h,fill)=>{
    c.beginPath()
    c.ellipse(x,y,w,h,0,0,Math.PI*2)
    c.fillStyle=fill
    c.fill()
  }
  const label=(str,x,y,px,fill,width)=>{
    c.fillStyle=fill
    c.font='900 '+px+'px "Arial Black", Arial, "PingFang SC", sans-serif'
    c.textAlign='center'
    c.textBaseline='middle'
    c.fillText(str,x,y,width)
  }
  rect(0,0,900,1030,color)
  label('PaddlePaddle',165,59,41,paper,264)
  label('HACKATHON',735,59,41,paper,262)

  // Guilloche motif and punched registration keys.
  c.save()
  c.beginPath()
  c.rect(0,116,900,442)
  c.clip()
  rect(0,116,900,442,paper)
  c.translate(450,350)
  c.strokeStyle=staff?'#f5bc87':'#9bcfc9'
  c.lineWidth=4
  for(let i=-10;i<=10;i++){
    c.beginPath()
    c.ellipse(0,0,515,97+3*i,.048*i-.07,0,Math.PI*2)
    c.stroke()
  }
  for(const s of [-1,1]){
    c.save()
    c.scale(s,1)
    c.beginPath()
    c.moveTo(278,-44)
    c.lineTo(324,0)
    c.lineTo(278,44)
    c.lineWidth=22
    c.strokeStyle=color
    c.stroke()
    c.restore()
  }

  // Small screen-printed portrait. Same cap and headband as the desktop toy.
  c.rotate(staff?.083:-.083)
  ellipse(0,0,201,199,dark)
  ellipse(0,0,189,187,'#3886e5')
  for(const s of [-1,1]){
    rect(192*s-28,-30,56,90,dark,22)
    rect(192*s-17,-17,34,64,'#ff7a25',13)
  }
  ellipse(0,45,159,154,dark)
  ellipse(0,45,148,143,'#ffbf83')
  rect(-188,-108,376,78,dark,33)
  rect(-177,-98,354,58,paper,22)
  rect(-65,-80,130,22,'#f25823',9)
  if(!staff)rect(-80,7,160,18,dark)
  for(const s of [-1,1]){
    if(staff){
      ellipse(63*s,40,24,37,dark)
      ellipse(63*s+4,33,10,17,'#8be8f8')
      ellipse(63*s+6,26,6,7,paper)
    }else{
      rect(80*s-69,-5,138,88,dark,[12,12,45,45])
      rect(80*s-53,9,73,10,'#718999',5)
    }
  }
  c.beginPath()
  c.arc(0,80,45,.68,Math.PI-.68)
  c.strokeStyle=dark
  c.lineWidth=13
  c.lineCap='round'
  c.stroke()
  c.restore()

  const word=cn?(staff?'工作人员':'参赛证'):(staff?'STAFF':'HACKER')
  label(word,450,718,cn?220:203,paper,806)
  rect(0,870,900,160,dark)
  rect(0,870,900,10,accent)
  label('LEON LIU',232,959,79,paper,366)
  let x=519
  for(const pair of '311241123124231112412311'){
    const w=Number(pair)*4
    rect(x,917,w,80,paper)
    x+=w+6
  }
  const map=new T.CanvasTexture(canvas)
  map.anisotropy=8
  map.colorSpace=T.SRGBColorSpace
  return new T.MeshPhysicalMaterial({ map, roughness:.52, clearcoat:.24, clearcoatRoughness:.32,
    emissive:0xffffff, emissiveMap:map, emissiveIntensity:.14, specularIntensity:.32 })
}

// Use the same die for the recessed printing, gasket and the aluminum rim.
function outline(w,h,r){
  const x=w/2,y=h/2,q=Math.PI/2
  const s=new T.Shape()
  s.absarc(x-r,y-r,r,0,q,false)
  s.absarc(r-x,y-r,r,q,2*q,false)
  s.absarc(r-x,r-y,r,2*q,3*q,false)
  s.absarc(x-r,r-y,r,3*q,4*q,false)
  s.closePath()
  return s
}

export function pass(cn){
  const root=new T.Group()
  root.name='Hackathon pass'
  const tilt=group(root,0,.93,0)
  tilt.rotation.x=-.28
  const badge=group(tilt,0,-.113,0)
  const frame=(m,w,h,r,d,b)=>{
    mesh(badge,new T.ExtrudeGeometry(outline(w,h,r),{
      depth:d,bevelThickness:b,bevelSize:b,bevelSegments:3,curveSegments:7
    }),m,0,0,-d/2)
  }
  frame(coating('#233746',.39,.38),1.46,1.64,.084,.068,.025)
  frame(coating('#ddd6c4',.31,.67),1.418,1.604,.063,.121,.012)
  frame(navy,1.379,1.57,.049,.143,.006)
  const w=1.355,h=w*1030/900
  const print=new T.ShapeGeometry(outline(w,h,.042))
  const {position,uv}=print.attributes
  for(let i=0;i<position.count;i++)uv.setXY(i,position.getX(i)/w+.5,position.getY(i)/h+.5)
  for(const staff of [false,true]){
    // Front faces outwards on both sides, including the mirrored clip halves.
    const face=group(badge)
    if(staff)face.rotation.y=Math.PI
    const sheet=mesh(face,print,laminate(cn,staff),0,0,.079)
    sheet.castShadow=false
    box(face,ink,0,.705,.081,.35,.082,.016,.008)
    box(face,metal,0,.76,.107,.228,.171,.044,.02)
    box(face,chrome,0,.839,.077,.247,.064,.12,.022)
    knob(face,navy,0,.75,.128,.055,.012)
    knob(face,brass,0,.75,.133,.04,.018)
    knob(face,chrome,0,.75,.143,.017,.003)
    for(let i=-3;i<=3;i++)box(face,chrome,i*.027,.692,.132,.011,.027,.009,.003)
  }
  box(badge,metal,0,.864,0,.238,.059,.161,.02)
  disk(badge,brass,0,.889,0,.084,.024,.009)
  pack(badge)

  // The card turns on the metal spindle while the short webbing stays put.
  const clip=group(tilt,0,.797,0)
  disk(clip,chrome,0,-.016,0,.051,.079,.01)
  tube(clip,metal,.024,[[-.135,.166,0],[-.132,.082,0],[0,.044,0],[.132,.082,0],[.135,.166,0]],28)
  stick(clip,chrome,.028,[-.156,.164,0],[.156,.164,0])
  box(clip,navy,0,.204,0,.215,.146,.09,.044)
  for(let j=-5;j<=5;j++){
    box(clip,Math.abs(j)===4?orange:navy,j*.017,.209,.044,.014,.128,.011,.004)
  }
  box(clip,metal,0,.272,0,.218,.025,.104,.01)
  pack(clip)
  root.userData.play=t=>{
    const arc=Math.sin(Math.PI*t)
    badge.rotation.y=-Math.PI*t
    tilt.rotation.z=-.125*arc
    // Lift the lower corners clear of the saucer before the card turns.
    tilt.position.y=.93+.315*arc
  }
  return root
}
