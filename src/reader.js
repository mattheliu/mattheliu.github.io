// Explicit playback only. Do not send the answer to a remote speech service.
export function reader(zh,changed,failed){
 const synth=window.speechSynthesis
 let active=null
 function voice(){
   if(!synth||!window.SpeechSynthesisUtterance)return null
   const voices=synth.getVoices().filter(v=>v.localService&&v.lang.toLowerCase().startsWith(zh?'zh':'en'))
   return voices.find(v=>v.lang.replace('_','-').toLowerCase()===(zh?'zh-cn':'en-us'))||voices.find(v=>!zh||/^zh[-_]Hans/i.test(v.lang))
 }
 function stop(){
   if(!active)return
   active=null
   synth.cancel()
   changed(false)
 }
 function toggle(text){
   if(active){stop();return}
   const selected=voice()
   if(!selected)return
   const line=new SpeechSynthesisUtterance(text)
   line.voice=selected;line.lang=selected.lang;line.rate=.98
   active=line
   const finish=error=>{
     if(active!==line)return
     active=null;changed(false)
     if(error)failed()
   }
   line.onstart=()=>{if(active===line)changed(true)}
   line.onend=()=>finish(false)
   line.onerror=()=>finish(true)
   changed(false)
   try{synth.speak(line)}catch{finish(true)}
 }
 synth?.addEventListener?.('voiceschanged',()=>changed(!!active))
 addEventListener('pagehide',stop)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
 return {toggle,stop,get available(){return !!voice()},get active(){return !!active}}
}
