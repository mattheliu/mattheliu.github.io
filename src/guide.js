import * as T from 'three'
import {group,box,mesh,mat,cyl,knob,pack,navy,brass,cream,orange,ink,metal} from './workshop'
import {coating} from './finish'

// A miniature easel with a flexible question sheet and a printed field guide.
const PI=Math.PI,W=1.532,H=1.15,A=.242,R=.128,Y=1.25
const teal='#0c4148',red='#e64013',ivory='#fff5d9'
function sheet(cn,cover){
 const board=document.createElement('canvas')
 board.width=1024;board.height=768
 const c=board.getContext('2d')
 const disc=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,2*PI);c.fillStyle=col;c.fill()}
 const rule=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)}
 const type=(txt,x,y,size,col,align='left',family='Arial')=>{
   c.fillStyle=col;c.font='bold '+size+'px '+family
   c.textBaseline='middle';c.textAlign=align;c.fillText(txt,x,y)
 }
 c.beginPath();c.roundRect(0,0,1024,768,26);c.clip()
 rule(0,0,1024,768,ivory)
 if(cover){
   rule(0,0,1024,768,'#e64416')
   c.save()
   c.translate(512,383)
   for(let i=0;i<36;i++){
     c.rotate(PI/18)
     rule(0,269,5,i%3===0?36:16,'#ffac63')
   }
   c.restore()
   // A giant, hand-drawn question mark, including its offset block shadow.
   for(const [d,col] of [[18,'#a2270e'],[0,ivory]]){
     c.save();c.translate(0,d)
     c.lineWidth=86;c.lineCap='round';c.strokeStyle=col
     c.beginPath();c.moveTo(380,295)
     c.bezierCurveTo(394,153,639,159,639,289)
     c.bezierCurveTo(639,392,508,372,508,449);c.stroke()
     disc(508,580,49,col);c.restore()
   }
   type('InternLM',54,698,49,ivory)
   type('01',965,701,47,ivory,'right','monospace')
   for(let i=0;i<4;i++)rule(855+i*10,680,4,40,ivory)
 }else{
   type('OpenCompass',53,185,119,teal)
   rule(55,270,912,8,teal)
   rule(55,270,182,8,red)
   const x=252,y=509
   disc(x,y,192,teal);disc(x,y,177,ivory)
   c.save();c.translate(x,y)
   for(let i=0;i<32;i++){
     c.rotate(PI/16)
     rule(-3,-167,6,i%4===3?31:13,teal)
   }
   c.restore()
   disc(x,y,124,'#efdeb5')
   const labels=cn?['选模型','挑题目','看结果']:['Model','Test set','Results']
   labels.forEach((txt,i)=>{
     const dy=368+i*142
     type('0'+(i+1),502,dy,54,red,'left','monospace')
     type(txt,619,dy,cn?78:77,teal)
     if(i<2)rule(500,dy+68,465,3,'#d6c9ac')
   })
 }
 const map=new T.CanvasTexture(board)
 map.anisotropy=4;map.colorSpace=T.SRGBColorSpace
 return mat('#fffcf2',.72,0,{map,alphaTest:.45,emissive:'#ffffff',emissiveMap:map,emissiveIntensity:.15})
}
export function guide(cn){
 const root=new T.Group(),frame=group(root)
 const lacquer=coating('#10414b',.35,.18)
 box(frame,ink,0,.036,0,1.67,.072,.89,.031)
 box(frame,lacquer,0,.097,0,1.712,.114,.929,.046)
 box(frame,brass,0,.093,0,1.717,.017,.93,.008)
 // Triangular folding boards and the cut edges of the paper stack.
 const pivot=group(frame,0,Y,0)
 pivot.rotation.x=-A
 for(const s of [-1,1]){
   const shelf=s===1?pivot:group(frame,0,Y,0)
   shelf.rotation.x=-A*s
   box(shelf,lacquer,0,-.531,.028*s,1.645,1.25,.056,.027)
   box(shelf,'#ba9969',0,-.535,.081*s,1.566,1.178,.056,.027)
   for(let k=0;k<4;k++)box(shelf,k%2?cream:'#d8bf93',0,-.535,s*(.065+.014*k),1.57,1.174,.011,.005)
   box(shelf,cream,0,-.54,s*.108,1.552,1.16,.013,.006)
   for(let k=0;k<2;k++)box(shelf,k?orange:brass,.792,-.25-.218*k,.072*s,.101,.174,.011,.005)
 }
 const paper=mesh(pivot,new T.PlaneGeometry(W,H),sheet(cn,false),0,-H/2,.115)
 paper.castShadow=false
 // Twin brass rings guide the sheet over the spine.
 for(const x of [-.58,-.465,-.35,.35,.465,.58]){
   mesh(frame,new T.TorusGeometry(.151,.021,10,36),brass,x,Y,0).rotation.y=PI/2
   for(const s of [-1,1])knob(frame,navy,x,Y-.053,s*.142,.035,.012,.035,20)
 }
 // Stowed pencil and two miniature rests along the lip.
 const pen=group(frame,0,.17,.49);pen.rotation.z=-PI/2
 cyl(pen,orange,0,0,0,.038,1.01,.038,6)
 cyl(pen,metal,0,.527,0,.04,.095)
 cyl(pen,'#eba080',0,.605,0,.038,.06)
 cyl(pen,'#e1b36b',0,-.554,0,.011,.10,.04,8)
 cyl(pen,ink,0,-.624,0,.002,.04,.012,8)
 for(const x of [-.39,.39])box(frame,brass,x,.141,.499,.072,.094,.097,.018)
 pack(frame)
 const dial=group(root,0,Y,0);dial.rotation.x=-A
 const needle=group(dial,W*(252/1024-.5),-H*509/768,.119)
 for(const s of [-1,1]){
   const triangle=new T.Shape()
   triangle.moveTo(-.06,0);triangle.lineTo(0,.22*s);triangle.lineTo(.06,0)
   mesh(needle,new T.ShapeGeometry(triangle),s===1?orange:navy)
 }
 knob(needle,brass,0,0,.001,.027,.006)
 // The printed sheet follows two straight tangents joined by a circular arc.
 // All rows are equally far apart along the path, including during reversal.
 const arc=R*(PI-2*A),rows=60
 const geo=new T.PlaneGeometry(W,H,1,rows)
 const cover=mesh(root,geo,sheet(cn,true))
 cover.frustumCulled=false
 const {position,normal}=geo.attributes
 position.setUsage(T.DynamicDrawUsage);normal.setUsage(T.DynamicDrawUsage)
 let last=-1
 root.userData.play=t=>{
   if(t===last)return
   last=t
   for(let i=0;i<=rows;i++){
     const u=t*(H+arc)-H*i/rows
     const theta=A+Math.max(0,Math.min(arc,u))/R
     const c=Math.cos(theta),s=Math.sin(theta)
     const d=u<0?u:Math.max(0,u-arc)
     const y=Y+R*s+d*c,z=R*c-d*s
     for(let k=0;k<2;k++){
       position.setXYZ(i*2+k,(k-.5)*W,y,z)
       normal.setXYZ(i*2+k,0,s,c)
     }
   }
   position.needsUpdate=normal.needsUpdate=true
   geo.computeBoundingBox()
   geo.computeBoundingSphere()
   needle.rotation.z=1.18-1.84*t+.37*Math.sin(PI*t*2)
 }
 root.userData.play(0)
 return root
}
