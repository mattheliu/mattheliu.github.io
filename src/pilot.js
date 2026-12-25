import * as T from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'

// A toy-sized suit. All dimensions are expressed in the coordinates of the feet.
// Positive Z faces the viewer. Hat, shades and eyebrows follow the profile
// of Leon’s illustrated avatar. The eyes move independently of the hinges.
export function pilot() {
  const root = new T.Group()
  root.name = 'Pilot'
  const pi = Math.PI
  const satin = (color, roughness = .5, metalness = 0, extra = {}) =>
    new T.MeshStandardMaterial({ color, roughness, metalness, ...extra })
  const enamel = new T.MeshPhysicalMaterial({
    color: 0xff521a, roughness: .285, metalness: .04, clearcoat: .45,
    clearcoatRoughness: .24, specularIntensity: .68
  })
  const fabric = satin(0xfff6e7, .57)
  const porcelain = satin(0xfff9e9, .3, .025)
  const strap = satin(0xff5a21, .42)
  const graphite = satin(0x242937, .46, .09)
  const alloy = satin(0x9ca9ad, .32, .54)
  const sole = satin(0x45414a, .66)
  const glow = satin(0xd4ffff, .28, 0, { emissive: 0x97ffff, emissiveIntensity: 2.55 })
  const aqua = satin(0x29c3e1, .27, .07, { emissive: 0x49defe, emissiveIntensity: 1.07 })
  const key = satin(0xffad2d, .34, .11, { emissive: 0xff9d17, emissiveIntensity: .34 })
  const ellipsoid = new T.SphereGeometry(1, 28, 18)
  const low = new T.SphereGeometry(1, 20, 12)

  function add(parent, geometry, mat, x, y, z) {
    const mesh = new T.Mesh(geometry, mat)
    mesh.position.set(x,y,z)
    mesh.castShadow = mesh.receiveShadow = true
    parent.add(mesh)
    return mesh
  }
  function part(parent, name, x, y, z) {
    const group = new T.Group()
    group.name = name
    group.position.set(x,y,z)
    parent.add(group)
    return group
  }
  function ball(parent, mat, x,y,z,w,h,d, geometry = ellipsoid) {
    const b = add(parent, geometry, mat, x,y,z)
    b.scale.set(w/2, h/2, d/2)
    return b
  }
  function box(parent, mat, x,y,z,w,h,d,r,n=3) {
    return add(parent, r?new RoundedBoxGeometry(w,h,d,n,r):new T.BoxGeometry(w,h,d), mat,x,y,z)
  }
  // Molded rings with softly radiused shoulders instead of razor-sharp cylinders.
  function spool(parent, mat, x,y,z, r,h, bevel = .008, axis = 'y', cuts = 32) {
    const b = Math.min(bevel, h*.48, r*.48), half=h/2
    const v = [new T.Vector2(0,-half)]
    for (const side of [-1,1]) {
      for(let i=0;i<=3;i++){
        const a = (side===1?i:i-3)*pi/6
        v.push(new T.Vector2(r-b+b*Math.cos(a), side*(half-b)+b*Math.sin(a)))
      }
    }
    v.push(new T.Vector2(0,half))
    const p = add(parent, new T.LatheGeometry(v,cuts), mat, x,y,z)
    if(axis==='x') p.rotation.z = pi/2
    if(axis==='z') p.rotation.x = pi/2
    return p
  }
  const power = (x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e)
  // Concentric superelliptic cross sections produce a round, cornerless viewport.
  // Rings go from back to front. No texture images or alpha cutouts are needed.
  function loft(rings, width, height, exponent, samples = 80) {
    const points=[], triangles=[]
    for(let i=0;i<rings.length;i++){
      const [s,z,bow=0] = rings[i]
      for(let j=0;j<samples;j++){
        const a=j*pi*2/samples
        const x=power(Math.cos(a),exponent),y=power(Math.sin(a),exponent)
        points.push(x*s*width,y*s*height,z-bow*x*x*s*s)
        if(i>0){
          const k=i*samples+j, n=i*samples+(j+1)%samples
          triangles.push(k-samples,n-samples,k, n-samples,n,k)
        }
      }
    }
    const geometry = new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
    geometry.setIndex(triangles)
    geometry.computeVertexNormals()
    return geometry
  }
  // Leon's aviator. The cap, cheeks and earpieces are separate cast parts.
  const blue=new T.MeshPhysicalMaterial({color:0x3989de, roughness:.40, metalness:.04, clearcoat:.23, clearcoatRoughness:.29})
  const edgeBlue=satin(0x154889,.46)
  const navy=satin(0x203554,.47,.13)
  const ivory=satin(0xfff7e6,.56)
  const cheek=satin(0xf6b87f,.58,0,{emissive:0x963d17,emissiveIntensity:.10})
  const clay=satin(0xe89f69,.55,0,{emissive:0xb86232,emissiveIntensity:.085})
  const brown=satin(0x502b24,.49)
  const ink=satin(0x121720,.23,.14)
  const front=satin(0x090f1a,.32,0)
  const tint = new T.MeshPhysicalMaterial({
    color:0xffffff, vertexColors:true, roughness:.187, metalness:.085, transparent:true, opacity:.865,
    clearcoat:.85, clearcoatRoughness:.142, specularIntensity:.64, envMapIntensity:.63
  })

  // Profile rows follow the vertical axis. Superellipses flatten the front
  // without leaving hard edges on the sides of the injection-molded vinyl.
  function section(parent,mat,rows,e=.86,N=64){
    const pts=[],ix=[]
    rows.forEach(([y,w,d,h=0],k)=>{
      for(let i=0;i<N;i++){
        const a=i*2*pi/N
        pts.push(w*power(Math.cos(a),e),y,h+d*power(Math.sin(a),e))
        if(k){
          const p=k*N+i, q=k*N+(i+1)%N
          ix.push(p-N,p,q,q,q-N,p-N)
        }
      }
    })
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
    geo.setIndex(ix)
    geo.computeVertexNormals()
    return add(parent,geo,mat,0,0,0)
  }
  function line(p,m,r,path,N=16,sides=10,ends=true){
    const arc=new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a)))
    const item=add(p,new T.TubeGeometry(arc,N,r,sides,false),m,0,0,0)
    if(ends)for(const a of [path[0],path.at(-1)])ball(p,m,...a,2*r,2*r,2*r,low)
    return item
  }
  const body = part(root,'Suit',0,0,0)
  const head = part(body,'Helmet',0,1.433,0)
  section(head,blue,[
    [-.387,0,0,-.142],[-.377,.205,.18,-.159],[-.34,.33,.272,-.168],[-.289,.417,.345,-.158],
    [-.187,.507,.415,-.137],[-.085,.553,.465,-.103],[.095,.575,.497,-.077],
    [.265,.562,.497,-.05],[.40,.502,.425],[.49,.37,.325],[.56,.155,.14],[.565,0,0]
  ])
  section(head,blue,[
    [.138,0,0],[.139,.49,.415],[.152,.551,.50,-.021],[.169,.577,.542,-.041],[.20,.59,.552,-.041],
    [.262,.591,.55,-.033],[.329,.577,.541,-.028],[.39,.55,.518,-.022],[.459,.513,.478,-.015],[.514,.463,.427,-.008],
    [.556,.406,.371],[.592,.34,.309],[.614,.264,.246],[.63,.182,.168],[.638,.092,.088],[.641,0,0]
  ],.76)
  section(head,cheek,[
    [-.475,0,0,.125],[-.47,.092,.102,.126],[-.45,.184,.195,.125],[-.415,.265,.266,.113],
    [-.365,.333,.323,.10],[-.306,.39,.371,.096],[-.24,.431,.403,.093],
    [-.17,.454,.426,.09],[-.099,.465,.438,.086],[-.025,.467,.445,.082],
    [.083,.466,.448,.078],[.176,.459,.437,.071],[.249,.438,.426,.065],
    [.328,.412,.392,.062],[.393,.367,.354,.053],[.457,.309,.301,.042],[.509,.221,.207,.032],[.543,.12,.116,.02],[.551,0,0]
  ],.845)
  // Bend the ivory band over the crown rather than laying a flat badge on it.
  const band=[]
  for(let i=0;i<=36;i++){
    const a=i*pi/36-pi/2
    const x=.498*Math.sin(a)
    const taper=Math.sqrt(Math.max(0,1-Math.pow(Math.abs(x)/.498,10)))
    band.push([x,.119*taper,.073*taper,.502-.635*x*x])
  }
  const liner=section(head,ivory,band,.488,44)
  liner.rotation.z=pi/2
  liner.position.y=.300
  line(head,brown,.0155,[[-.094,-.24,.49],[-.066,-.275,.482],[0,-.286,.482],[.066,-.275,.482],[.094,-.24,.49]],22)
  const mouth=part(head,'Voice',0,-.264,.486)
  const opening=ball(mouth,brown,0,0,.006,.151,.085,.027)
  mouth.visible=false
  ball(head,clay,0,-.155,.516,.13,.071,.073)
  // Pivoting smoked eyewear. The Wayfarer-like frames have a raised brow
  // and a deeper rounded lower lip. The lenses are optically convex.
  const shades=part(head,'Shades',0,.004,.034)
  const mount=part(shades,'Frame',0,0,0)
  function optic(parent,side,material,rings){
    const points=[],idx=[],colors=[]
    const N=56
    for(let i=0;i<rings.length;i++){
      const [s,z]=rings[i]
      for(let n=0;n<N;n++){
        const a=n*pi*2/N,b=Math.sin(a),c=Math.cos(a)
        const y=power(b,b>0?.46:.88)*.144*s
        const u=power(c,b>0?.57:.84)*.193*s
        const x=side*(.216+u*(1+y*.51))
        points.push(x,y-.017,.598+z-x*x*.72-.37*y*y)
        if(material===tint){
          const sky=T.MathUtils.smoothstep(y,-.022,.133)
          colors.push(.009+sky*.106,.015+sky*.129,.024+sky*.142)
        }
        if(i){
          const p=i*N+n,q=i*N+(n+1)%N
          if(side>0)idx.push(p-N,q-N,p,q-N,q,p)
          else idx.push(p-N,p,q-N,q-N,p,q)
        }
      }
    }
    const geo=new T.BufferGeometry()
    geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
    if(colors.length)geo.setAttribute("color",new T.Float32BufferAttribute(colors,3))
    geo.setIndex(idx);geo.computeVertexNormals()
    return add(parent,geo,material,0,0,0)
  }
  line(mount,ink,.023,[[-.062,.047,.594],[0,.063,.59],[.062,.047,.594]],16,12,false)
  const gaze=[]
  for(const sign of [-1,1]){
    const eye=part(head,'Eye',0,0,0)
    ball(eye,ink,0,0,0,.174,.209,.059)
    ball(eye,front,0,0,.008,.15,.188,.056)
    const pupil=part(eye,'Optical sensor',0,0,.034)
    ball(pupil,aqua,0,0,0,.074,.105,.024)
    ball(pupil,glow,-.013,.026,.011,.036,.039,.012,low)
    gaze.push({sign,eye,pupil})
    line(head,brown,.014,[[sign*.105,.131,.527],[sign*.174,.149,.513],[sign*.243,.142,.49],[sign*.295,.116,.459]],20)
    optic(mount,sign,ink,[[.86,-.034],[.952,-.033],[.981,-.029],[1,-.018],[1,.002],[.981,.013],[.944,.018],[.87,.018],[.831,.011],[.818,.004],[.82,-.023],[.86,-.034]])
    optic(mount,sign,tint,[[.872,.001],[.761,.006],[.591,.012],[.402,.017],[.16,.021],[0,.022]]).castShadow=false
    line(mount,ink,.025,[[sign*.388,.062,.482],[sign*.492,.061,.417],[sign*.578,.061,.368],[sign*.609,.05,.295],[sign*.613,.008,-.037]],18,12)
    ball(mount,alloy,sign*.384,.075,.501,.025,.015,.014,low)
    // Plush off-white liner and a hinged side module on each ear flap.
    const flap=part(head,'Ear flap',sign*.493,-.061,.072)
    flap.rotation.z=sign*.027
    box(flap,ivory,-.018*sign,-.022,.054,.204,.717,.513,.101,6)
    box(flap,blue,.013*sign,0,.043,.185,.74,.557,.092,6)
    const side=part(head,'Comms',sign*.577,-.035,.014)
    spool(side,navy,sign*.01,0,0,.193,.104,.018,'x',48)
    spool(side,porcelain,sign*.070,0,0,.176,.068,.018,'x',48)
    spool(side,alloy,sign*.100,0,0,.145,.035,.01,'x',48)
    spool(side,enamel,sign*.118,0,0,.126,.038,.012,'x',48)
    spool(side,graphite,sign*.139,0,0,.067,.014,.005,'x',32)
    spool(side,key,sign*.149,0,0,.029,.014,.005,'x',24)
    for(let i=0;i<3;i++)spool(side,navy,sign*.012,-.247+i*.022,-.002,.006,.049,.003,'x',12)
  }
  // Raised orbit from the site monogram on the rear service cover.
  const service=part(head,'Service hatch',0,-.038,-.586)
  service.rotation.y=pi
  service.rotation.x=.072
  spool(service,edgeBlue,0,0,-.017,.161,.035,.009,'z',56)
  spool(service,blue,0,0,-.003,.153,.029,.008,'z',56)
  const badge=part(service,'Orbit',0,0,.013)
  badge.rotation.z=.566
  for(const [x,y] of [[.121,.051],[.074,.111]]){
    const ring=add(badge,new T.TorusGeometry(1,.068,8,56),ivory,0,0,0)
    ring.scale.set(x,y,.079)
  }
  ball(badge,ivory,0,0,0,.042,.042,.026)
  for(const side of [-1,1]){
    const screws=part(head,'Fasteners',side*.31,-.039,-.517)
    screws.rotation.y=pi-.42*side
    for(const y of [-.072,.072]){
      spool(screws,edgeBlue,0,y,-.018,.019,.048,.006,'z',20)
      spool(screws,alloy,0,y,.004,.014,.012,.002,'z',16)
      box(screws,graphite,0,y,.01,.018,.003,.001,0,1).rotation.z=.6
    }
  }
  const antenna=part(head,'Radio',-.406,.433,-.095)
  antenna.rotation.z=.32
  spool(antenna,navy,0,.04,0,.064,.069,.01,'y',24)
  spool(antenna,porcelain,0,.078,0,.047,.055,.01,'y',24)
  spool(antenna,alloy,0,.168,0,.017,.196,.003,'y',16)
  spool(antenna,porcelain,0,.259,0,.033,.037,.007,'y',20)
  ball(antenna,enamel,0,.306,0,.133,.133,.133)

  // Backpack with pressure bottles and a raised center rib.
  const pack=part(body,'Pack',0,.676,-.264)
  box(pack,graphite,0,0,.012,.744,.596,.194,.081)
  box(pack,strap,0,.009,-.064,.690,.546,.149,.063)
  box(pack,porcelain,0,.008,-.117,.46,.47,.088,.043)
  for(const sign of [-1,1]){
    box(pack,porcelain,sign*.336,.014,-.041,.145,.493,.166,.07)
    spool(pack,strap,sign*.336,-.046,-.041,.086,.065,.011)
  }
  box(pack,navy,0,.074,-.162,.308,.136,.021,.008,2)
  for(let i=0;i<4;i++)box(pack,[enamel,key,aqua,aqua][i],.1-.067*i,.074,-.174,.041,.063,.009,.004,2)
  for(let i=0;i<3;i++)box(pack,alloy,0,-.017-i*.053,-.161,.237,.028,.024,.01,2)

  // Soft body, collar and waist.
  box(body,fabric,0,.640,0,.644,.645,.51,.223,5)
  spool(body,graphite,0,.94,0,.312,.115,.031).scale.z=.92
  spool(body,alloy,0,.90,0,.305,.052,.017).scale.z=.93
  box(body,graphite,0,.463,0,.635,.093,.498,.045)
  box(body,alloy,0,.465,.248,.151,.089,.042,.02)
  box(body,graphite,0,.466,.268,.089,.043,.016,.007,2)
  box(body,enamel,0,.710,.248,.316,.213,.068,.034)
  box(body,porcelain,0,.714,.280,.277,.169,.028,.014)
  box(body,graphite,0,.738,.297,.214,.066,.017,.008,2)
  box(body,aqua,-.037,.738,.308,.102,.022,.008,.004,2)
  for(let i=0;i<3;i++) spool(body,[strap,key,alloy][i],i*.065-.065,.674,.3,.018,.011,.004,'z',16)

  const arms=[], boots=[]
  const outsole = loft([[0,0],[.85,0],[.935,.003],[.98,.014],[1,.029],[1,.059],[.985,.071],[.94,.077],[0,.077]],.165,.224,.54,48)
  const piping = loft([[0,.065],[.983,.065],[1,.070],[1.004,.079],[1,.088],[.985,.094],[.90,.096],[0,.096]],.165,.224,.54,48)
  const toe = loft([[0,.086],[.97,.086],[.976,.10],[.968,.134],[.94,.158],[.895,.184],[.836,.202],[.705,.222],[.55,.235],[.40,.242],[0,.25]],.165,.224,.55,48)
  for(const sign of [-1,1]){
    const foot=part(root,'Boot',sign*.188,0,0)
    foot.rotation.y=sign*.115
    boots.push(foot)
    ball(foot,fabric,0,.343,0,.309,.425,.343)
    spool(foot,strap,0,.249,.012,.153,.097,.017).scale.z=1.058
    add(foot,toe,porcelain,0,0,.060).rotation.x=-pi/2
    add(foot,outsole,sole,0,0,.060).rotation.x=-pi/2
    add(foot,piping,strap,0,0,.060).rotation.x=-pi/2
    box(foot,fabric,0,.206,.140,.221,.064,.105,.03)
    const upper=part(body,'Sleeve',0,0,0)
    const lower=part(body,'Glove',0,0,0)
    ball(upper,fabric,0,-.091,0,.265,.388,.29)
    spool(upper,strap,0,-.081,0,.138,.083,.012).scale.z=1.077
    ball(lower,fabric,0,-.012,0,.222,.278,.235)
    spool(lower,graphite,0,-.068,0,.121,.088,.018)
    spool(lower,strap,0,-.101,0,.126,.064,.013)
    ball(lower,porcelain,0,-.211,0,.218,.248,.214)
    ball(lower,porcelain,-sign*.081,-.182,.059,.115,.147,.127,low)
    const piston=part(upper,'Telescopic elbow',0,-.258,0)
    spool(piston,alloy,0,-.084,0,.082,.183,.014)
    spool(piston,graphite,0,-.153,0,.097,.039,.006)
    spool(piston,enamel,0,-.122,0,.085,.018,.004)
    const palm=part(lower,'Palm contact',0,-.218,0)
    arms.push({sign,upper,lower,palm,piston})
  }
  // Batch rigid parts by finish. Keep the two eyes, frame hinges and limbs
  // independent so the model animates without rebuilding geometry.
  function batch(parent, movable=[]) {
    const sets=new Map()
    parent.updateWorldMatrix(true,true)
    const inverse=parent.matrixWorld.clone().invert()
    function collect(o) {
      if(movable.includes(o))return
      if(o.isMesh&&!o.material.transparent){
        const key=[o.material.id,!!o.geometry.index,!!o.geometry.attributes.uv].join('/')
        if(!sets.has(key))sets.set(key,[])
        sets.get(key).push(o)
      }
      o.children.forEach(collect)
    }
    collect(parent)
    for(const parts of sets.values()){
      if(parts.length<2)continue
      const baked=parts.map(m=>m.geometry.clone().applyMatrix4(new T.Matrix4().multiplyMatrices(inverse,m.matrixWorld)))
      const geometry=mergeGeometries(baked)
      baked.forEach(g=>g.dispose())
      if(!geometry)continue
      add(parent,geometry,parts[0].material,0,0,0)
      parts.forEach(m=>m.removeFromParent())
    }
  }
  batch(head,[mouth,shades,...gaze.map(({eye})=>eye)])
  batch(mount)
  batch(body,[head,...arms.flatMap(({upper,lower})=>[upper,lower])])
  batch(root,[body,...boots])
  const endpoint = new T.Vector3()
  const down=new T.Vector3(0,-1,0),tip=new T.Vector3(),bend=new T.Vector3(),q=new T.Quaternion()
  let lifted=0,last=0
  function update(t=0,lookX=0,lookY=0,wave=0,gogglesUp=false,still=false,pose={},follow=null){
    const {carry=0,reach=1,turn=0,offer=0,walk=0,hello=0,point=0}=pose
    const dip=1-reach, mix=T.MathUtils.lerp
    const a=pose.action,f=a?.power||0
    root.position.y=a?.jump||0
    const vowel=still?0:a?.mouth||0
    mouth.visible=vowel>.02
    if(mouth.visible){opening.scale.y=.011+.041*vowel;opening.scale.x=.084-.017*vowel}
    const travel=pose.gait?.weight||0
    const phaseStep=pose.gait?.phase||0
    const jogging=pose.gait?.speed>2
    const stride=walk>0&&walk<1?Math.sin(walk*2*pi)*Math.sin(pi*walk):0
    boots.forEach((boot,i)=>{
       const forward=(i===0?1:-1)*stride
       boot.position.y=.176*Math.max(0,forward)
       boot.position.z=.154*forward
       boot.rotation.x=-.17*forward
       const tuck=f*Math.max(0,(i===0?1:-1)*(a?.knee||0))
       boot.position.y+=tuck
       boot.position.z+=tuck*.9
       boot.rotation.x-=tuck*2.26
       if(travel){
         const leg=phaseStep+Math.PI*i
         const lift=Math.max(0,Math.sin(leg))*travel
         // Alternate stance and swing. The sole stays level through contact.
         boot.position.y+=lift*(jogging?.203:.145)
         boot.position.z-=travel*Math.cos(leg)*(jogging?.185:.159)
         boot.rotation.x+=.327*lift*Math.cos(leg)
       }
    })
    body.position.y=.007*Math.sin(t*2.05)+Math.abs(stride)*.06-.042*dip*carry
    body.rotation.set(.042*carry*dip,carry*(.012+dip*.18),-.056*carry*dip)
    if(travel){
      body.position.y+=travel*(.073*Math.abs(Math.sin(phaseStep))-.021)
      body.rotation.x+=(jogging?.143:.06)*travel
      body.rotation.z+=.064*Math.sin(phaseStep)*travel
      body.rotation.y+=.145*Math.cos(phaseStep)*travel
    }
    head.rotation.order='YXZ'
    head.rotation.set(-.249-.109*lookY-.012*Math.sin(t*1.71),.19*lookX,.014*Math.sin(t*1.48)+.075*wave)
    head.rotation.x=mix(head.rotation.x,-.327+.448*dip+.078*lookY+.03*Math.sin(t*2.1)-.085*hello,carry)
    head.rotation.y=mix(head.rotation.y,.029+lookX*.135+dip*.52+turn*.09+.18*offer-.132*hello,carry)
    head.rotation.z=mix(head.rotation.z,-.039-.021*Math.cos(t*2.7)+turn*.036+.12*hello,carry)
    if(a){
      body.position.y+=(a.height||0)*f
      body.rotation.y+=(a.turn||0)*f
      body.rotation.z+=(a.lean||0)*f
      head.rotation.x=mix(head.rotation.x,a.pitch??head.rotation.x,f)
      head.rotation.y=mix(head.rotation.y,a.yaw??head.rotation.y,f)
      head.rotation.z=mix(head.rotation.z,a.roll??0,f)
      lookX=mix(lookX,a.eyesX||0,f)
      lookY=mix(lookY,a.eyesY||0,f)
    }
    const attention=follow&&!still?follow.weight*(1-(pose.staging??f))*(1-(pose.cue||0))*(1-.83*hello):0
    if(pose.cue){
      head.rotation.y+=.53*pose.cue
      head.rotation.x+=.165*pose.cue
      head.rotation.z-=.086*pose.cue
      lookX+=.69*pose.cue
    }
    if(attention>.0001){
      head.rotation.y=mix(head.rotation.y,follow.yaw,attention)
      head.rotation.x=mix(head.rotation.x,follow.pitch,attention)
      head.rotation.z=mix(head.rotation.z,-.062*follow.x,attention*.82)
      lookX=mix(lookX,follow.x,attention)
      lookY=mix(lookY,follow.y,attention)
    }
    const dt=Math.max(.001,Math.min(t-last,.09))
    last=t
    const glance=Math.max(Number(gogglesUp),follow?.glasses||0)
    const target=a?mix(glance,a.open??glance,f):glance
    lifted=still?target:T.MathUtils.damp(lifted,target,8,dt)
    const phase=lifted*lifted*(3-2*lifted)
    shades.rotation.x=-phase*.77
    mount.position.z=.104*phase+.047*Math.sin(pi*phase)
    const blink=still?1:1-.9*Math.pow(Math.max(0,Math.cos(t*1.56)),410)
    for(const {sign,eye,pupil} of gaze){
      const dx=T.MathUtils.clamp(lookX,-1,1),dy=T.MathUtils.clamp(lookY,-1,1)
      const x=sign*.19+.015*dx+carry*(.009+.011*dip+.009*offer),y=-.018+.016*dy-.022*dip*carry
      pupil.position.set(.036*dx,-.003+.034*dy,.035-.004*dx*dx-.003*dy*dy)
      eye.position.set(x,y,.527-.59*x*x)
      eye.rotation.set(0,.95*x,0)
      const squint=sign===1?a?.wink:0
      eye.scale.y=mix(blink,1-.92*Math.max(squint||0,a?.shut||0),f)
    }
    for(const {sign,upper,lower,piston} of arms){
      const w=sign>0?wave:0
      const signal=point*sign>0?Math.abs(point):0
      const sway=.024*Math.sin(t*2.1+sign)
      upper.position.set(sign*(.318+.066*w**3),.786+.073*w,.016)
      upper.rotation.set(-.131-.265*w,0,sign*(.356+sway+1.375*w),'ZXY')
      if(signal>0){
        upper.rotation.x-=.22*signal;upper.rotation.z+=sign*.85*signal
      }
      if(carry>0){
        const right=sign>0
        upper.position.x=mix(upper.position.x,sign*.359,carry)
        upper.position.y=mix(upper.position.y,.793,carry)
        upper.rotation.x=mix(upper.rotation.x,right?-.45-.17*offer:-.22-.17*hello,carry)
        upper.rotation.z=mix(upper.rotation.z,right?1.256-.81*dip+.082*offer:-.36-.085*dip-1.47*hello,carry)
      }
      const arm=sign>0?a?.right:a?.left
      let extend=sign===1?.162*reach*carry:0
      if(arm){
        upper.position.x=mix(upper.position.x,sign*.352,f)
        upper.position.y=mix(upper.position.y,.818,f)
        upper.rotation.x=mix(upper.rotation.x,arm[2],f)
        upper.rotation.z=mix(upper.rotation.z,arm[0]*sign,f)
        extend=mix(extend,arm[4]||0,f)
      }
      if(travel){
        upper.rotation.x=mix(upper.rotation.x,-.255+.71*sign*Math.cos(phaseStep),travel)
        upper.rotation.z=mix(upper.rotation.z,sign*.367,travel)
      }
      piston.visible=extend>.006
      piston.scale.y=Math.max(.001,extend/.162)
      endpoint.set(0,-.260-extend,0).applyQuaternion(upper.quaternion)
      lower.position.copy(upper.position).add(endpoint)
      lower.rotation.set(-.235-.097*w,0,sign*(.225+2.036*w+.236*w*Math.sin(t*5.5)-sway),'ZXY')
      if(signal>0){
        lower.rotation.x-=.17*signal;lower.rotation.z+=sign*1.57*signal
      }
      if(arm){
        lower.rotation.x=mix(lower.rotation.x,arm[3],f)
        lower.rotation.z=mix(lower.rotation.z,arm[1]*sign,f)
      }
      if(travel)lower.rotation.x=mix(lower.rotation.x,-.508+.618*sign*Math.cos(phaseStep),travel)
      const aim=sign===1?a?.rightTarget:a?.leftTarget
      const strength=(a?.grip||0)*(sign===1?1:a?.support??1)
      if(aim&&strength>0){
        // Pin each palm to a point on a moving prop in shoulder space.
        body.worldToLocal(tip.copy(aim))
        if(a.prop==='photos')bend.set(sign*.092,-.02,-.19).normalize()
        else if(a.prop==='jam'){
          // Approach the edge from above and outside the label. The joint
          // clears the back row before the wrist turns to face the drive.
          const hold=sign===1?a.pin||0:0
          upper.position.y+=hold*strength*.044
          upper.position.x+=hold*strength*.045
          upper.position.z+=hold*strength*.124
          bend.set(.218-.338*hold,.135+.065*hold,-.061-.022*hold).normalize()
        }
        else bend.set(-.069,.203,.027).normalize()
        tip.addScaledVector(bend,.218).sub(upper.position)
        const length=tip.length()
        upper.quaternion.slerp(q.setFromUnitVectors(down,tip.normalize()),strength)
        lower.quaternion.slerp(q.setFromUnitVectors(down,bend.negate()),strength)
        const stroke=mix(extend,Math.max(0,length-.26),strength)
        piston.visible=stroke>.006
        piston.scale.y=Math.max(.001,stroke/.162)
        lower.position.copy(upper.position).add(endpoint.set(0,-.26-stroke,0).applyQuaternion(upper.quaternion))
      }
      if(carry>0){
        const right=sign>0
        lower.rotation.x=mix(lower.rotation.x,right?-.48-.19*offer:-.23,carry)
        lower.rotation.z=mix(lower.rotation.z,right?1.68-.865*dip+.20*offer:-.25-.18*dip-(2.24+Math.sin(t*12)*.30)*hello,carry)
      }
    }
  }
  update()
  return {root,update,palm:arms[1].palm}
}
