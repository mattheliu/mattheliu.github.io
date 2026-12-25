import * as T from 'three'
import {coating} from './finish'
import {box,group,soft,mat,pack,print,knob,cyl,ink,rubber,chrome,orange,metal,navy,cream,black} from './workshop'
import {ramp} from './reactions'
import {library} from './library.mjs'

// In the closed case the disks are filed by number, shutter down. On opening,
// each group of four slides into a separate step of the expanding cassette.
const label=mat('#fff6de',.7),powder=coating('#ede4cc',.39,.06)
const {lerp}=T.MathUtils
const number=i=>String(i+1).padStart(2,'0')

function floppy(parent,i){
 const q=group(parent),record=library[i]
 q.name='disk-'+record.id
 const shell=coating(record.color,.39,.04)
 box(q,shell,0,0,0,.974,.081,.974,.031).name='skip'
 box(q,ink,.013,.042,.31,.586,.012,.317,.005)
 box(q,metal,.027,.051,.312,.439,.01,.318,.004)
 box(q,black,-.048,.058,.314,.108,.005,.236,.002)
 for(let k=0;k<4;k++)box(q,chrome,.157+k*.018,.057,.314,.006,.002,.222,0)
 for(const s of [-1,1]){
   box(q,ink,.416*s,.043,-.389,.056,.007,.062,.002)
   box(q,metal,.416*s,.048,-.406,.049,.004,.025,.001)
 }
 box(q,rubber,0,.041,-.145,.767,.006,.541,.003)
 box(q,label,0,.047,-.145,.751,.01,.522,.004)
 print(q,0,.054,-.208,.71,.376,[
   [number(i),.02,.361,.535,'#102429'],[record.id==='past'?(document.documentElement.lang.startsWith('zh')?'以前的我':'PAST ME'):record.short,.982,.351,Math.min(.261,1.49/record.short.length),'#162f39','right'],
   ['L.LIU     /     '+record.year,.982,.801,.161,'#6c5144','right']
 ],'',true)
 box(q,shell,0,.054,.051,.75,.005,.053,.002)
 for(let k=0;k<12;k++)box(q,ink,-.34+k*.018,.055,-.098,k%3?.007:.012,.003,.054,0)
 knob(q,black,0,-.045,-.04,.159,.006).rotation.x=0
 knob(q,metal,0,-.052,-.04,.136,.01).rotation.x=0
 box(q,black,0,-.06,-.04,.045,.005,.045,0)
 box(q,rubber,.024,-.059,-.132,.054,.004,.023,0)
 return pack(q)
}

function cover(root){
 const cap=group(root,0,.493,-.771)
 const glass=mat('#466e76',.16,.19,{transparent:true,opacity:.33,depthWrite:false})
 const edge=mat('#41616a',.26,.55)
 box(cap,glass,0,.608,.773,1.283,.063,1.586,.031,5)
 box(cap,glass,0,.311,1.533,1.263,.579,.052,.025)
 box(cap,glass,0,.298,.015,1.252,.562,.048,.02)
 for(const side of [-1,1]){
   box(cap,glass,side*.616,.291,.774,.052,.614,1.5,.024)
   box(cap,edge,side*.611,.602,.773,.046,.055,1.503,.022)
   box(cap,edge,side*.614,.321,1.527,.041,.592,.052,.02)
   box(cap,edge,side*.607,.039,.774,.072,.061,1.515,.023)
   const pin=cyl(cap,metal,side*.611,.031,.015,.093,.142)
   pin.rotation.z=Math.PI/2
 }
 box(cap,edge,0,.596,1.528,1.26,.066,.073,.031)
 box(cap,edge,0,.034,1.529,1.26,.062,.062,.023)
 box(cap,rubber,0,.023,1.566,.368,.185,.048,.022)
 box(cap,orange,0,.018,1.592,.277,.139,.046,.021)
 for(let i=-1;i<=1;i++)box(cap,cream,.057*i,.018,1.617,.014,.066,.006,.002)
 box(cap,cream,0,.649,.727,1.034,.016,.583,.008)
 print(cap,0,.66,.731,.941,.51,[['DISKS',.017,.365,.422],[String(library.length),.978,.367,.433,'#d94208','right'],['L. LIU    /    3.5"   HD',.013,.825,.219]],'',true)
 return pack(cap)
}

export function diskBox(){
 const root=new T.Group()
 const disks=library.map((_,i)=>floppy(root,i))
 const bed=group(root),front=group(root),cap=cover(root)
 box(bed,navy,0,.058,0,1.291,.095,1.566,.041)
 box(bed,powder,0,.13,0,1.329,.119,1.604,.054)
 box(bed,ink,0,.188,0,1.244,.062,1.53,.028)
 box(bed,powder,0,.315,-.759,1.287,.358,.09,.032)
 box(front,powder,0,.308,.764,1.309,.374,.091,.043)
 box(front,navy,0,.235,.812,1.165,.157,.012,.006)
 box(front,orange,-.429,.244,.822,.19,.082,.021,.01)
 const badge=group(front,.134,.235,.823)
 print(badge,0,0,0,.76,.13,[['PROJECTS    /   3.5"',.49,.54,.554,'#fbedcc','center']])
 const wings=[-1,1].map(s=>{
   const wing=group(root)
   box(wing,powder,0,.31,0,.119,.376,1.557,.051)
   for(let j=-3;j<=3;j++)box(wing,metal,.061*s,.317,.091*j,.009,.134,.026,.004)
   return pack(wing)
 })
 pack(bed)
 const feet=soft(root,0,.055,2.67,2.98,.76)
 const shade=soft(root,0,.05,2.27,2.67,.54,.011)
 const rails=group(root)
 const slots=library.map((item,i)=>{
   const row=Math.floor(i/4),col=i%4
   // The archive disk slides into a separate pocket on the front lip.
   const extra=item.id==='past'
   const rowCount=row===2?Math.max(1,library.length-1-8):4
   const pos=extra?new T.Vector3(0,.32,1.338):new T.Vector3((col-(rowCount-1)/2)*1.087,.792-.164*row,(row-1)*.566)
   const slot=group(rails,...pos.toArray())
   slot.rotation.set(extra?.396:.826,extra?-.098:0,0)
   const liner=group(slot,0,-.081,0)
   box(liner,navy,0,0,0,1.049,.049,.992,.024)
   box(liner,rubber,0,.027,0,.93,.012,.881,.006)
   for(const s of [-1,1])box(liner,metal,.509*s,.026,-.04,.026,.056,.761,.012)
   box(liner,mat(item.color),0,.032,-.434,.378,.012,.038,.005)
   pack(liner)
   const used=group(liner)
   print(used,0,.042,-.246,.81,.28,[[number(i),.04,.51,.635,'#fff5d4'],[document.documentElement.lang.startsWith('zh')?'使用中':'IN USE',.956,.524,.33,'#ffba77','right']],'',true)
   box(used,orange,-.047,.04,-.248,.045,.01,.045,.003)
   const name=document.documentElement.lang.startsWith('zh')?item.cn:item.en
   // Long labels get two lines, keeping the type legible even in the back row.
   const titles={
     'RiskChainBench':['RiskChain','Bench'],
     'DSH Accessibility':['DSH','Accessibility'],
     'Apache OpenDAL':['Apache','OpenDAL'],'Voice Bridge':['Voice','Bridge']
   }
   const lines=titles[name]||[name]
   const title=print(disks[i],0,.061,-.145,.75,.52,[
     [number(i),.137,.211,.228,'#203339'],[item.year,.94,.211,.169,'#704936','right'],
     ...lines.map((s,j)=>{
       const width=Array.from(s).reduce((sum,c)=>sum+(c.charCodeAt(0)>255?1.75:1),0)
       return [s,.5,lines.length===1?.636:.514+j*.275,Math.min(lines.length===1?.346:.231,2.18/width),'#111b24','center']
     })
   ],'#fff7e6',true)
   title.renderOrder=1
   title.visible=false
   title.name='Full title'
   return {pos,slot,used,title,extra}
 })
 // A short two-piece riser keeps the slot above the last row.
 const riser=group(root)
 box(riser,navy,0,-.369,0,2.018,.121,1.485,.055)
 box(riser,powder,0,-.204,0,2.127,.334,1.571,.066)
 box(riser,rubber,0,-.056,0,2.078,.046,1.501,.017)
 box(riser,metal,0,-.183,.788,1.853,.091,.017,.008)
 for(let i=0;i<6;i++)box(riser,navy,-.838+.069*i,-.177,.798,.036,.049,.009,.004)
 box(riser,orange,.743,-.183,.802,.164,.055,.019,.009)
 pack(riser)
 // Only the colored spines show through the lid behind the first disk.
 let filed=null
 function open(f,peek,pc){
   const closed=f<.056
   if(filed!==closed){
     filed=closed
     for(const q of disks.slice(1))
       for(const piece of q.children)piece.visible=!closed||piece.name==='skip'
   }
   const slide=ramp(f,.29,.95)
   const w=1+slide*2.51
   rails.visible=slide>.026
   rails.scale.set(Math.max(.001,slide),Math.max(.001,slide),1)
   front.scale.x=bed.scale.x=feet.scale.x=shade.scale.x=w
   front.scale.y=lerp(1,.676,slide)
   badge.scale.x=lerp(1,.248,slide)
   bed.scale.z=front.scale.z=1+.21*slide
   wings.forEach((g,i)=>{
     g.position.x=(i?1:-1)*(.596+slide*1.617)
     g.scale.z=1+.21*slide
   })
   cap.visible=f<.73
   cap.rotation.x=-.365*peek-1.79*ramp(f,.035,.69)
   cap.scale.setScalar(Math.max(.001,1-ramp(f,.396,.738)))
   riser.visible=f>.03
   if(riser.visible){
     root.worldToLocal(pc.wrap.localToWorld(riser.position.set(0,0,0)))
     root.getWorldQuaternion(riser.quaternion).invert().multiply(pc.wrap.getWorldQuaternion(tmp))
     riser.scale.setScalar(pc.wrap.scale.x/root.parent.scale.x*ramp(f,.03,.915))
     riser.scale.y*=1.81
   }
   slots.forEach(({pos,slot,extra},i)=>{
     const disk=disks[i]
     const unfold=ramp(f,.285+.01*(i%4),.934+.014*(i%4))
     disk.position.set(0,.565+.28*peek*(i===0),.598-.104*i)
     disk.position.lerp(pos,unfold)
     disk.rotation.set(lerp(1.537,slot.rotation.x,unfold),slot.rotation.y*unfold,0)
     if(extra)disk.position.y+=.65*Math.sin(Math.PI*unfold)
     disk.visible=true
   })
 }
 const tmp=new T.Quaternion()
 return {root,open,slots,disks}
}
