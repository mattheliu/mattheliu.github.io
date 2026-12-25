import * as T from 'three'
import { cartridge, boxCard } from './cartridges'
import { satin } from './instruments'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Sections follow the cabinet from the back to the face, then roll inward
// through the screen opening. Extra points along each straight keep the CRT
// curvature smooth where it meets the gasket.
function contours(rows, glass = false) {
  const verts = [], uv = [], index = []
  const corner = 9, edge = 14, count = 4 * (corner + edge)
  rows.forEach(([w,h,r,cy,z],j) => {
    function point(x,y) {
      const u = x / .862, v = y / .632
      // A shallow pillow profile seats all four edges behind the rubber lip.
      verts.push(x, y + cy, glass ? .667 + .103*(1-u*u)*(1-v*v) : z)
      uv.push(.5+.5*u, .5+.5*v)
    }
    for (let q=0; q<4; q++) {
      const sx = (q===0 || q===3) ? 1 : -1, sy = q<2 ? 1 : -1
      const x = sx*(w/2-r), y = sy*(h/2-r)
      for (let i=0; i<corner; i++) {
        const angle = (q+i/corner)*Math.PI/2
        point(x + r*Math.cos(angle), y + r*Math.sin(angle))
      }
      for (let i=0; i<edge; i++) {
        const f = 1-2*i/edge
        if (q%2) point(sx*w/2, y*f)
        else point(x*f, sy*h/2)
      }
    }
    if (j) for (let i=0; i<count; i++) {
      const a = (j-1)*count+i, b = (j-1)*count+(i+1)%count
      index.push(a,b,a+count, a+count,b,b+count)
    }
  })
  if (glass) {
    const center = verts.length/3
    verts.push(0,rows[0][3],.77)
    uv.push(.5,.5)
    for (let i=0; i<count; i++)
      index.push(center-count+i,center-count+(i+1)%count,center)
  }
  const g = new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(verts,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(index)
  g.computeVertexNormals()
  return g
}

const smile = [
  '.............',
  '.#.........#.',
  '..#.......#..',
  '...##...##...',
  '.....###.....'
]
const expressions = {
  face: Array(4).fill('..##.....##..').concat(smile),
  wink: [
    '..##.........',
    '..##....###..',
    '..##.......#.',
    '..##.........',
    ...smile
  ],
  sleeping: [
    '.............',
    '.............',
    '#...#...#...#',
    '.###.....###.',
    '.............',
    '.............',
    '....#...#....',
    '.....###.....',
    '.............'
  ],
  hearts: [
    '.#.#.....#.#.',
    '#####...#####',
    '#####...#####',
    '.###.....###.',
    '..#.......#..',
    ...smile
  ],
  notes: [
    '........###..',
    '....#######..',
    '....####.##..',
    '....##...##..',
    '....##...##..',
    '....##..###..',
    '...###.####..',
    '..####..##...',
    '...##........'
  ],
  hi: [
    '.#...#..###..',
    '.#...#...#...',
    '.#...#...#...',
    '.#####...#...',
    '.#...#...#...',
    '.#...#...#...',
    '.#...#..###..'
  ],
  solo: [
    '.....###.....',
    '....#####....',
    '....#####....',
    '.....###.....',
    '.............',
    '....#####....',
    '...#######...',
    '..#########..',
    '..#########..'
  ],
  group: [
    '..##.....##..',
    '..##.....##..',
    '.............',
    '.####...####.',
    '######.######',
    '.............',
    '..##.....##..',
    '..##.....##..',
    '.............',
    '.####...####.',
    '######.######'
  ]
}

// Paint a phosphor mask only once per expression. The narrow box blur
// softens the pixel edges into the glass without a bloom pass or lights.
function phosphor(grid) {
  const w = 384, h = 282, n = w*h
  const data = new Uint8Array(n*4), mask = new Uint8Array(n)
  const size = grid.length>9 ? 18 : 20
  grid.forEach((row,j) => {
    for (let i=0;i<row.length;i++) {
      if (row[i]==='.') continue
      const x=w/2+(i-6.5)*size, y=h/2+(grid.length/2-1-j)*size
      for (let k=y;k<y+size;k++)
        mask.fill(row[i]==='+' ? 2 : 1, k*w+x, k*w+x+size)
    }
  })
  const a=new Float32Array(n), b=new Float32Array(n)
  for (let i=0;i<n;i++) a[i]=mask[i] ? 1 : 0
  function blur(incoming,outgoing,stride,span,lines) {
    const r = 9
    for (let i=0;i<lines;i++) {
      const base=i*(stride===1?w:1)
      let sum=0
      for (let j=-r;j<span;j++) {
        if (j+r<span) sum+=incoming[base+(j+r)*stride]
        if (j-r>0) sum-=incoming[base+(j-r-1)*stride]
        if (j>=0) outgoing[base+j*stride]=sum/(r*2+1)
      }
    }
  }
  for (let i=0;i<3;i++) { blur(a,b,1,w,h); blur(b,a,w,h,w) }
  for (let i=0;i<n;i++) {
    const x=(i%w)/w-.5, y=Math.floor(i/w)/h-.5, glow=a[i]
    const core=Math.max(0,1-2.8*(x*x+y*y)), scan=(Math.floor(i/w)%3===0) ? .96 : 1
    const on=mask[i]!==0
    data[4*i] = on ? (mask[i]===2?211:47)*scan : 5+glow*8
    data[4*i+1] = on ? 255*scan : 12+core*23+glow*116
    data[4*i+2] = on ? 204*scan : 27+core*21+glow*94
    data[4*i+3] = 255
  }
  const map = new T.DataTexture(data,w,h)
  map.colorSpace = T.SRGBColorSpace
  map.minFilter = T.LinearMipmapLinearFilter
  map.magFilter = T.LinearFilter
  map.generateMipmaps = true
  map.needsUpdate = true
  return map
}

export function computer() {
  const root=new T.Group()
  root.name='Terminal'
  const plastic=(color,roughness=.48)=>new T.MeshStandardMaterial({color,roughness})
  const shell=satin(0xe0d6bf,.49,.016,.0011), cream=satin(0xfff1d6,.405,.015,.00068)
  const bevel=plastic(0xbbae99), trim=plastic(0x706d65), rubber=plastic(0x282c32)
  const slot=plastic(0x11151c), flame=plastic(0xf36234,.32), honey=plastic(0xffb349)
  const ivory=plastic(0xfff6e5,.4), grey=plastic(0xa3aaa6,.46)
  const enter=flame.clone(),escape=flame.clone()
  const letterH=ivory.clone(),letterI=ivory.clone()
  const keyGrey=grey.clone()
  const led=new T.MeshStandardMaterial({color:0x59eeac,emissive:0x26f39f,emissiveIntensity:1.3,roughness:.2})
  const face=phosphor(expressions.face)
  let solo=null,team=null
  const masks=new Map()
  const zh=document.documentElement.lang.startsWith('zh')
  const expressionMap={value:face}, expressionAmount={value:0}
  const tube=new T.MeshPhysicalMaterial({
    color:0x061429,roughness:.245,metalness:.05,clearcoat:.68,clearcoatRoughness:.16,
    envMapIntensity:.34,emissive:0xffffff,emissiveMap:face,emissiveIntensity:1.6
  })
  // Dissolve just the phosphor pattern, keeping the glass and its reflections
  // steady. Both patterns use the same curved UVs, including the hover zoom.
  tube.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{expressionMap,expressionAmount})
    shader.fragmentShader='uniform sampler2D expressionMap;\nuniform float expressionAmount;\n'+
      shader.fragmentShader.replace('#include <emissivemap_fragment>',`
        totalEmissiveRadiance *= mix(
          texture2D(emissiveMap, vEmissiveMapUv).rgb,
          texture2D(expressionMap, vEmissiveMapUv).rgb,
          expressionAmount
        );
      `)
  }

  // Keep the keyboard separate so it can be positioned as a unit. Grouping
  // by finish makes the whole bank of ivory keycaps a single draw call.
  const keyboard=new T.Group()
  keyboard.name='Keyboard'
  keyboard.position.z=1.25
  root.add(keyboard)
  const batch=new Map()
  function part(material,g) {
    if (!batch.has(material)) batch.set(material,[])
    batch.get(material).push(g.index ? g.toNonIndexed() : g)
  }
  function box(m,x,y,z,w,h,d,r=.01,steps=2) {
    part(m,new RoundedBoxGeometry(w,h,d,steps,r).translate(x,y,z))
  }
  function flush(group) {
    for (const [m,geoms] of batch) {
      const geo=geoms.length===1 ? geoms[0] : mergeGeometries(geoms)
      const mesh=new T.Mesh(geo,m)
      mesh.castShadow=mesh.receiveShadow=true
      group.add(mesh)
    }
    batch.clear()
  }

  // Low stepped base, deep back shell, graphite parting line.
  box(rubber,0,.025,-.015,1.76,.05,1.19,.025)
  box(bevel,0,.104,-.015,1.91,.145,1.3,.06,4)
  box(shell,0,1.09,-.1975,2.094,1.88,1.155,.168,6)
  part(shell,contours([
    [2.094,1.88,.168,1.09,.212],
    [2.094,1.88,.168,1.09,.355],
    [2.086,1.872,.164,1.09,.37],
    [2.06,1.846,.161,1.09,.378]
  ]))
  part(trim,contours([
    [2.06,1.846,.161,1.09,.378],
    [2.04,1.826,.16,1.09,.383],
    [2.04,1.826,.16,1.09,.392],
    [2.06,1.84,.17,1.09,.395]
  ]))
  const cy=1.216
  part(cream,contours([
    [2.06,1.84,.17,1.09,.395],
    [2.11,1.89,.18,1.09,.399],
    [2.14,1.91,.19,1.09,.416],
    [2.15,1.92,.19,1.09,.445],
    [2.15,1.92,.19,1.09,.671],
    [2.14,1.91,.19,1.09,.706],
    [2.11,1.88,.18,1.09,.736],
    [2.06,1.83,.16,1.09,.753],
    [2.00,1.77,.15,1.09,.758],
    [1.96,1.49,.183,cy,.758],
    [1.922,1.452,.18,cy,.753],
    [1.892,1.422,.174,cy,.741],
    [1.796,1.326,.163,cy,.678],
    [1.78,1.31,.16,cy,.663]
  ]))
  part(rubber,contours([
    [1.784,1.314,.16,cy,.664],
    [1.759,1.289,.16,cy,.676],
    [1.735,1.265,.16,cy,.679],
    [1.705,1.236,.16,cy,.67],
    [1.678,1.21,.16,cy,.635]
  ]))
  part(tube,contours(Array.from({length:30},(_,i)=>{
    const s=1-i/30
    return [1.724*s,1.264*s,.156*s,cy,0]
  }),true))

  // Recessed drive, mechanical eject key, power indicator and speaker.
  box(bevel,.382,.351,.757,1.067,.15,.025,.012)
  box(rubber,.382,.351,.764,1.034,.113,.015,.007)
  box(slot,.317,.351,.772,.872,.094,.005,.002)
  box(flame,.823,.351,.767,.102,.076,.016,.008)
  box(trim,-.283,.351,.758,.084,.057,.018,.009)
  box(led,-.283,.351,.768,.057,.029,.012,.006)
  for (let i=0;i<7;i++) {
    const x=-.875+.065*i
    box(bevel,x,.351,.757,.039,.165,.018,.009)
    box(rubber,x,.356,.762,.021,.147,.012,.006)
  }
  for (let i=0;i<13;i++) {
    const z=-.519+i*.055
    for (const side of [-1,1]) {
      box(bevel,side*1.044,1.574,z,.014,.435,.035,.007,1)
      box(rubber,side*1.048,1.577,z,.01,.412,.021,.005,1)
    }
  }
  for (let i=0;i<26;i++) {
    const x=(i-12.5)*.06
    box(bevel,x,2.027,-.386,.038,.014,.347,.007,1)
    box(rubber,x,2.03,-.386,.023,.011,.328,.005,1)
  }
  // A vent and service panel remain visible when the case is turned round.
  box(bevel,0,1.65,-.776,1.18,.233,.013,.006)
  box(rubber,0,1.65,-.785,1.135,.198,.018,.009)
  box(shell,0,1.705,-.819,1.159,.134,.107,.04)
  for(let row=0;row<2;row++) for(let k=0;k<13;k++){
    const x=(k-6)*.061+(row?-.437:.437)
    box(trim,x,.698,-.78,.026,.269,.016,.007,1)
    box(rubber,x,.696,-.784,.015,.251,.013,.006,1)
  }
  box(bevel,0,.399,-.781,1.61,.218,.020,.009)
  box(rubber,0,.398,-.794,1.558,.168,.019,.008)
  for(const x of [-.607,-.18,.496,.667]){
    box(trim,x,.393,-.813,.131,.09,.027,.01)
    box(slot,x,.393,-.826,.11,.062,.014,.006)
  }
  for(let k=0;k<6;k++) box(k===0?flame:grey,.047+k*.042,.395,-.808,.025,.06,.014,.005)
  // Recessed slotted screw heads, set into the service side of the case.
  for (const x of [-.847,.847]) for (const y of [1.762,.414]) {
    part(trim,new T.CylinderGeometry(.044,.044,.01,24).rotateX(Math.PI/2).translate(x,y,-.776))
    part(grey,new T.CylinderGeometry(.031,.031,.013,24).rotateX(Math.PI/2).translate(x,y,-.78))
    box(slot,x,y,-.786,.041,.008,.003,.001,1)
  }
  flush(root)

  // A four-row compact board. Sculpt each key as a tapered cap with
  // a slightly concave top, then rake the whole deck towards the user.
  box(rubber,0,.019,0,1.72,.038,.481,.018)
  box(shell,0,.053,0,1.86,.066,.57,.031,3)
  box(cream,0,.076,0,1.851,.055,.564,.025,3)
  box(trim,0,.1,0,1.766,.015,.5,.007)
  // Printed cap legends are UV mapped onto each key's own dished surface.
  // Keep the atlas local so its labels always follow the physical Return key.
  const atlas=document.createElement('canvas')
  atlas.width=1536
  atlas.height=512
  const ctx=atlas.getContext('2d')
  ctx.fillStyle='white'
  ctx.fillRect(0,0,atlas.width,atlas.height)
  ctx.fillStyle='#363430'
  ctx.textAlign='center'
  ctx.textBaseline='middle'
  const legends=[
    ['esc',...'1234567890','del'],
    ['tab',...'QWERTYUIOP','[ ]'],
    ['caps',...'ASDFGHJKL','return'],
    ['fn','alt','ctrl','','cmd','+','–']
  ]
  const layout=[
    [[1,escape],1,1,1,1,1,1,1,1,1,1,[2,grey]],
    [[1.5,grey],1,1,1,1,1,1,1,1,1,1,[1.5,grey]],
    [[1.75,grey],1,1,1,1,1,1,1,1,1,[2.25,enter]],
    [[1.25,grey],[1.25,grey],1,6,1,[1.25,honey],[1.25,grey]]
  ]
  layout.forEach((row,j)=>{
    let x=-.866
    row.forEach((key,i)=>{
      const [units,m]=Array.isArray(key)?key:[key,ivory]
      const pitch=units*1.732/13, z=(j-1.5)*.122, cx=x+pitch/2
      const cap=new RoundedBoxGeometry(pitch-.011,.073,.112,2,.016)
      const p=cap.attributes.position
      const label=legends[j][i]
      if(label) {
        ctx.font='bold '+(label.length>1?35:46)+'px Arial'
        ctx.fillText(label,128*i+64,128*j+64)
      }
      for (let k=0;k<p.count;k++) {
        const u=p.getY(k)/.073+.5, v=p.getZ(k)/.056
        p.setXYZ(k,p.getX(k)*(1-u*.014/pitch),p.getY(k)-.004*u*(1-v*v),p.getZ(k)*(1-u*.115))
      }
      for(let k=0;k<p.count;k++) {
        const u=i+.5+p.getX(k)/pitch
        const v=j+.5+p.getZ(k)/.122
        cap.attributes.uv.setXY(k,u/12,1-v/4)
      }
      cap.computeVertexNormals()
      const finish=label==='H'?letterH:label==='I'?letterI:m===grey?keyGrey:m
      part(finish,cap.translate(cx,.136,z))
      if (j===2 && (i===4 || i===7))
        box(bevel,cx,.169,z+.026,.043,.006,.01,.002,1)
      x+=pitch
    })
  })
  const lettering=new T.CanvasTexture(atlas)
  lettering.colorSpace=T.SRGBColorSpace
  lettering.anisotropy=4
  for(const material of [enter,escape,keyGrey,ivory,honey,letterH,letterI])material.map=lettering
  flush(keyboard)
  const keycap=material=>keyboard.children.find(key=>key.material===material)
  const hKey=keycap(letterH),iKey=keycap(letterI),action=keycap(enter)
  const rake=new T.Matrix4().set(1,0,0,0, 0,1,-.082,.082*.285, 0,0,1,0, 0,0,0,1)
  for (const {geometry:g,material:m} of keyboard.children) {
    if (m===rubber) continue
    if (m!==shell) { g.applyMatrix4(rake); continue }
    // The underside remains flat on the feet while the top rises at the rear.
    const p=g.attributes.position
    for (let i=0;i<p.count;i++) {
      p.setY(i,p.getY(i)+.082*(.285-p.getZ(i))*(p.getY(i)-.02)/.066)
    }
    g.computeVertexNormals()
  }
  return {root,update(t,active=0,allCredits=false,cue=null,detail=false,project=null) {
    const key=cue?.key, power=cue?.power??0, age=cue?.t??0
    // Tap H, I, then Return.
    const press=at=>key==='code' ? -.033*power*(1-T.MathUtils.smoothstep(Math.abs(age-at),.026,.112)) : 0
    hKey.position.y=press(.22)
    iKey.position.y=press(.40)
    action.position.y=press(.60)
    const pixels=detail?(allCredits?(team??=phosphor(expressions.group)):(solo??=phosphor(expressions.solo))):face
    tube.emissiveMap=pixels
    let pattern, amount=power
    if (key==='code'){
      pattern=expressions.hi
      amount*=T.MathUtils.smoothstep(age,.352,.603)
    } else if (key==='koi')pattern=expressions.hearts
    else if(key==='nap')pattern=expressions.sleeping
    else if (key==='about') {
      pattern=expressions.wink
      amount*=T.MathUtils.smoothstep(age,.15,.25)*(1-T.MathUtils.smoothstep(age,.52,.68))
    } else if (key==='photos') pattern=expressions.hearts
    else if (key==='light') pattern=expressions.sleeping
    else if (key==='mic'||key==='music') pattern=expressions.notes
    if (pattern && !masks.has(pattern)) masks.set(pattern,phosphor(pattern))
    expressionMap.value=pattern?masks.get(pattern):pixels
    expressionAmount.value=pattern?amount:0
    if(project?.amount>0){
      expressionMap.value=project.number<0?boxCard(zh):cartridge(project.number,zh)
      expressionAmount.value=project.amount
    }
    const zoom=.055*active
    pixels.repeat.set(1-zoom,1-zoom)
    pixels.offset.set(zoom*.5,zoom*.5-.009*active*Math.sin(t*2.3))
    tube.emissiveIntensity=1.6+.32*active
    led.emissiveIntensity=1.3+.4*active
  }}
}
