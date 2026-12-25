import * as T from 'three'
import {ramp} from './reactions'

const {lerp,clamp}=T.MathUtils
const optical=new T.Vector3(),look=new T.Vector3()
const linear=(v,a,b)=>clamp((v-a)/(b-a),0,1)

// Both directions use the same clock for framing, the model and the movement
// between the two page layouts. An interrupted journey can retrace its steps.
export function passage(canvas,route){
 const display=canvas.parentElement
 const gestures=document.querySelector('.gestures')
 const narrow=matchMedia('(max-width:760px),(max-aspect-ratio:11/10)')
 let run=null,copy=[],outgoing=null
 // Reuse the outgoing typography for a short dissolve. It is removed from
 // flow and made inert, leaving just the new route interactive.
 function measure(subject){
   retire()
   const bounds=canvas.getBoundingClientRect()
   const el=document.querySelector(subject?'#reader':'.lede')
   const rect=el.getBoundingClientRect()
   const rows=getComputedStyle(document.querySelector('main')).gridTemplateRows
   return {bounds,subject,el,rect,rows,view:document.body.dataset.view}
 }
 function retire(){
   if(!outgoing)return
   const el=outgoing
   outgoing=null
   el.inert=false
   el.classList.remove('departing')
   el.removeAttribute('data-view')
   for(const prop of ['left','top','width','height','grid-template-rows','opacity'])el.style.removeProperty(prop)
 }
 function dissolve({el,rect,rows,view},short){
   outgoing=el
   el.inert=true
   el.classList.add('departing')
   if(view)el.dataset.view=view
   Object.assign(el.style,{left:rect.x+'px',top:rect.y+'px',width:rect.width+'px',height:rect.height+'px'})
   if(view&&short)el.style.gridTemplateRows=rows
 }
 // Tab can reach links before their scheduled fade. Never hide focus.
 document.addEventListener('focusin',event=>{
   for(const a of copy)if(a.effect?.target?.contains(event.target))a.finish()
 })
 function clear(){
   retire()
   display.style.removeProperty('transform')
   display.style.removeProperty('will-change')
   gestures.style.removeProperty('opacity')
   for(const animation of copy)animation.cancel()
   copy=[]
   run=null
 }
 function begin(key,enter,page,crossing=null){
   const previous=!crossing&&!run?.crossing&&run?.key===key?run:null
   clear()
   const source=page.bounds
   const target=canvas.getBoundingClientRect()
   const album=key==='photos'
   const taking=previous?.taking||(album&&!crossing?route.pickup(enter):null)
   // A raised camera still needs time for the push, even on an instant click.
   const hold=taking?Math.max(.36,taking.duration):0
   const length=hold+(album?.783:key==='archive'?.902:.838)
   const t=previous?.t??(enter?0:length)
   const duration=crossing?.duration??Math.max(.1,(enter?length-t:t)*(enter?1:1.13))
   run={key,enter,crossing,taking,hold,length,t,duration,from:t,start:performance.now(),
        source,target,returning:previous?.returning??!enter}
   display.style.willChange='transform'
   const short=narrow.matches
   if(!previous&&!crossing)dissolve(page,short)
   const stagger=enter?['.reader-top','#title','#content','#turn']:['.field','#name','.intro','.invite','.actions']
   const total=duration*1000
   // The layout and the accessible route change immediately. Keep the text
   // legible early on desktop, and let the desk clear it first on a phone.
   for(const [i,selector] of stagger.entries()){
     const el=document.querySelector(selector)
     if(el.contains(document.activeElement)&&document.activeElement.matches(':focus-visible')&&el.id!=='title')continue
     if(previous&&duration<.28)continue
     const clearDesk=short?(enter?(i>1?.59:.133):.37):.11
     const delay=crossing?i*38:total*(Math.max(clearDesk,album&&enter&&i>1?.43:0)+i*.045)
     const anim=el.animate([
       {opacity:0,transform:'translateY('+(enter?10:-8)+'px)'},
       {opacity:1,transform:'translateY(0)'}
     ],{duration:Math.min(crossing?365:470,total*.45,total-delay),delay,easing:'cubic-bezier(.22,.68,.24,1)',fill:'backwards'})
     copy.push(anim)
   }
   layout(0)
 }
 function layout(u){
   const {source:a,target:b}=run
   const sc=ramp(u,0,run.enter?.87:1)
   const dx=(a.left+a.width/2-b.left-b.width/2)*(1-sc)
   const dy=(a.top+a.height/2-b.top-b.height/2)*(1-sc)
   const sx=lerp(a.width/b.width,1,sc),sy=lerp(a.height/b.height,1,sc)
   display.style.transform=`translate3d(${dx}px,${dy}px,0) scale(${sx},${sy})`
   gestures.style.opacity=ramp(u,.64,.96)
   run.ratio=lerp(a.height,b.height,sc)/lerp(a.width,b.width,sc)
 }
 function advance(now,instant){
   if(!run)return null
   if(instant){clear();return null}
   const s=run
   // Align with the browser's animation timeline even on a busy GPU.
   // Physics uses capped frame deltas, but a camera move has a fixed duration.
   const elapsed=Math.max(0,now-s.start)*.001
   const u=Math.min(1,elapsed/s.duration)
   if(outgoing){
     const fade=ramp(elapsed,0,.178)
     outgoing.style.opacity=1-fade
     if(fade===1)retire()
   }
   if(s.crossing){
     // The same reader and the same canvas stay mounted between stories.
     layout(Math.min(1,elapsed/.46))
     const between=s.crossing.sample(elapsed)
     if(u===1)clear()
     return {between,ratio:s.ratio}
   }
   s.t=lerp(s.from,s.enter?s.length:0,u)
   const p=s.t/s.length
   const stage=linear(s.t,s.hold,s.length)
   layout(u)
   s.taking?.sample(s.t)
   const crest=(s.hold+(s.length-s.hold)*(s.taking?.184:.44))/s.length
   const weight=ramp(p,0,crest)*ramp(p,.97,crest)
   const approach=ramp(p,0,crest)
   const shutter=s.taking?ramp(s.t-s.hold,-.095,.035)*ramp(s.t-s.hold,.242,.086):0
   const state={key:s.key,stage,p,ratio:s.ratio,weight,approach,shutter,returning:s.returning,taking:!!s.taking}
   if(u===1)clear()
   return state
 }
 // Work in world space, after the traveller and the selected object have
 // moved this frame. Orthographic framing preserves the miniature's scale.
 function frame(s,cam,item,aimY,zoom,high){
   const {weight,p,returning}=s
   look.set(0,aimY,0)
   if(s.taking){
     item.model.userData.opticalCentre(optical)
     // Leave room for the eyes just above the viewfinder.
     optical.y+=.22
     look.lerp(optical,weight*(returning?.48:.92))
     if(!returning)zoom=lerp(zoom,Math.max(3.44,3.97*s.ratio),weight)
     else zoom=lerp(Math.max(5.94,6.43*s.ratio),Math.max(3.94,6.57*s.ratio),ramp(p,.06,1))
   }else if(item){
     item.wrap.localToWorld(optical.set(0,item.cy,item.depth))
     look.lerp(optical,weight*(returning?.14:item.key==='about'?.31:.29))
     zoom*=1-(returning?.026:.114)*weight
   }
   cam.position.set(0,14*Math.sin(high),14*Math.cos(high)).add(look)
   cam.lookAt(look)
   return zoom
 }
 return {measure,begin,advance,frame,clear,get crossing(){return run?.crossing},get live(){return !!run}}
}
