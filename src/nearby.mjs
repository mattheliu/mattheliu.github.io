// Pure DOM helper for side-tray navigation links (kept separate from Three.js).
export const pairs={
 photos:['mic','jam'], mic:['jam','photos'], jam:['photos','mic'],
 code:['mic','jam'], about:['photos','mic']
}

export function sideOf(view,key){
 const i=pairs[view]?.indexOf(key)??-1
 return i<0?0:i*2-1
}

export function nearbyLinks(view,el,cn,point){
 const labels=cn?{mic:'开放麦',jam:'作品',photos:'照片'}:{mic:'Open mic',jam:'Projects',photos:'Photos'}
 const keys=pairs[view]
 el.replaceChildren()
 el.hidden=!keys
 if(!keys)return
 el.classList.remove('landed')
 for(const key of keys){
   const link=document.createElement('a')
   link.dataset.open=key
   link.href='#'+key
   link.draggable=false
   const label=document.createElement('span')
   label.textContent=labels[key]
   link.append(label)
   const set=on=>{
     if(link.classList.contains('pointed')===on)return
     link.classList.toggle('pointed',on)
     point(on?key:'')
   }
   link.onfocus=()=>{if(link.matches(':focus-visible'))set(true)}
   link.onblur=()=>set(false)
   link.onpointerleave=()=>{if(!link.matches(':focus-visible'))set(false)}
   // A swipe across a tray isn't a tap.
   let press=null,moved=false
   link.onpointerdown=e=>{
     press={id:e.pointerId,x:e.clientX,y:e.clientY}
     moved=false
   }
   link.onpointermove=e=>{
     // A new tray can arrive under the last click. Wait for a real move.
     if(!press&&e.pointerType!=='touch')set(true)
     if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>7)moved=true
   }
   link.onpointerup=()=>{press=null}
   link.onpointercancel=()=>{press=null;moved=true;set(false)}
   link.onclick=e=>{
     if(moved&&e.detail){e.preventDefault();e.stopPropagation()}
     moved=false
   }
   el.append(link)
 }
}
