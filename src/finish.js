import * as T from 'three'

// Matrices keep the noise on each part as the workbench turns. The broad
// variation is in the surface roughness, not baked into its colour.
let seed=0x341d2b
const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
function pattern(spun) {
  const n=512, bytes=new Uint8Array(n*n*4),rings=Array.from({length:n},()=>random())
  for(let i=0;i<n*n;i++){
    const u=i%n,v=Math.floor(i/n)
    const q=spun?rings[v]*.80+random()*.2:(random()+random()+random())/3
    bytes.set([q*255,144+q*111,q*255,255],i*4)
  }
  const tex=new T.DataTexture(bytes,n,n,T.RGBAFormat)
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter
  tex.repeat.set(spun?2:4,spun?1:4)
  tex.anisotropy=4;tex.needsUpdate=true
  return tex
}

// Radial penumbra for a turntable a few millimetres above the ground.
// The portion directly under the stand must be much darker than the edges.
export function contact(){
 const size=256,buf=new Uint8Array(size*size*4)
 for(let i=0;i<size*size;i++){
   const x=((i%size+.5)/size-.5)*7,z=((Math.floor(i/size)+.5)/size-.5)*7
   const sdf=Math.hypot(x,z)-2.45
   const halo=Math.exp(-(Math.max(0,sdf)**2)/.075)
   const light=Math.exp(-(Math.max(0,Math.hypot(x-.15,z-.08)-2.5)**2)/.168)
   buf.set([255,255,255,Math.round((.34*halo+.24*light)*255)],i*4)
 }
 const map=new T.DataTexture(buf,size,size)
 map.needsUpdate=true
 map.magFilter=T.LinearFilter;map.minFilter=T.LinearFilter
 const mesh=new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshBasicMaterial({
   map,transparent:true,color:0x392313,depthWrite:false,toneMapped:false}))
 mesh.rotation.x=-Math.PI/2
 mesh.position.y=-.68
 return mesh
}
let grain,lines
export function coating(color,roughness,metalness,spun=false){
  const texture=spun?(lines??=pattern(true)):(grain??=pattern(false))
  return new T.MeshPhysicalMaterial({color,roughness,metalness,roughnessMap:texture,
    bumpMap:texture,bumpScale:spun?.00038:.00065,clearcoat:spun?.16:.19,clearcoatRoughness:.34})
}

// Photographic strip boxes in the reflection probe. These brighten only
// specular highlights and distinguish the edges of glass and turned metal.
export function lightBoxes(room){
  function panel(x,y,z,w,h,color,intensity){
    const card=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({
      color:new T.Color(color).multiplyScalar(intensity),toneMapped:false,side:T.DoubleSide}))
    card.position.set(x,y,z);card.lookAt(0,0,0);room.add(card)
  }
  panel(-3,2,2.8,1.25,5.2,0xffedd7,6.4)
  panel(-2.1,2,3.55,.19,5.2,0xfffcf5,4.1)
  panel(2.92,1.2,-1.42,.62,4.5,0xd5eaff,6.5)
  panel(2.74,1.2,-2.04,.16,4.5,0xc5e5ff,4.6)
  panel(.34,3.48,.28,4,.44,0xfff5e4,4.2)
}
