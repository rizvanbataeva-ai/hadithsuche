// Reads every text aloud. A few texts have a finished recording, all others are spoken by the phone itself.
// To the rest of the program it looks like one audio element: play, pause, currentTime, duration.
(root=>{
'use strict'
const RECORDED={
 'f10:de':['audio/f10.mp3',8.0],
 'b3271:de':['audio/b3271.mp3',28.2],
 'm1333e:ru':['audio/m1333e-ru.mp3',31.7]
}
const CODE={de:'de-DE',ru:'ru-RU'}
const PACE={de:14.2,ru:13.6}             // letters per second, corrected by what the phone really does
const synth=root.speechSynthesis
const paceKey='hadithsuche.pace'
let pace={...PACE}
try{const p=JSON.parse(localStorage.getItem(paceKey));for(const l in PACE)if(p?.[l]>7&&p[l]<30)pace[l]=p[l]}catch{}

// ---------- paragraphs for reading and listening
const size=t=>t.replace(/\p{M}/gu,'').length
const NOEND=/(?:^|[\s(„“"])(?:\p{L}|\d+|bzw|etc|usw|vgl|Nr|Bd|St|Dr|bin|z\. ?B|d\. ?h|u\. ?a|r\.a|a\.s|т|д|п|см|ред|г)\.$/u
function split(text,lang='de'){
 const out=[]
 for(const block of text.split(/\n+/)){
  const line=block.trim()
  if(!line)continue
  if(size(line)<=430){out.push(line);continue}
  // sentences first, then put together to passages of a comfortable length
  const bits=[]
  let from=0
  const ends=lang==='ar'?/[.؟!]+[»"]*\s+/g:/[.!?…]+[“”«»"’‘')\]]*\s+/g
  for(const m of line.matchAll(ends)){
   const to=m.index+m[0].length
   if(lang!=='ar'&&m[0][0]==='.'&&NOEND.test(line.slice(Math.max(0,m.index-9),m.index+1)))continue
   bits.push(line.slice(from,to));from=to
  }
  if(from<line.length)bits.push(line.slice(from))
  const fine=bits.flatMap(b=>size(b)>620?b.split(lang==='ar'?/(?<=،)\s+(?=.{60})/:/(?<=[,;:])\s+(?=.{60})/).reduce((all,x)=>{
   if(all.length&&size(all.at(-1))+size(x)<420)all[all.length-1]+=' '+x;else all.push(x)
   return all},[]):[b])
  let now=''
  for(const b of fine){
   if(now&&size(now)+size(b)>(lang==='ar'?330:400)){out.push(now.trim());now=''}
   now+=(now&&!/\s$/.test(now)?' ':'')+b
  }
  if(now.trim()){
   if(size(now)<70&&out.length&&size(out.at(-1))<460)out[out.length-1]+=' '+now.trim();else out.push(now.trim())
  }
 }
 return out
}

// ---------- what is spoken: signs written out, everything the voice cannot read left away
const HONOR=[['\ufdfa','Friede und Segen seien auf ihm'],['\ufd41','möge Allah mit ihm zufrieden sein'],['\ufd42','möge Allah mit ihr zufrieden sein'],['\ufd44','möge Allah mit den beiden zufrieden sein'],['\ufd43','möge Allah mit ihnen zufrieden sein'],['\ufd47','Friede sei auf ihm'],['\ufd48','Friede sei auf ihnen'],['\ufd40','Allahs Erbarmen mit ihm']]
function spoken(text,lang){
 let t=text
 if(lang==='de')for(const [a,b] of HONOR)t=t.replaceAll(a,' ('+b+') ')
 else t=t.replaceAll('\ufdfa',' (мир ему и благословение Аллаха) ')
 return t.replace(/[\p{Script=Arabic}\u0640\u064b-\u065f\u0670]+/gu,'').replace(/[*_#|<>{}\ufd3e\ufd3f]|(?<!\d)\/|\/(?!\d)/g,' ').replace(/[„“”"«»‚‘]/g,'').replace(/[(\[{]\s*[)\]}]/g,'').replace(/\s*[(\[]\s*/g,', ').replace(/\s*[)\]]/g,', ')
  .replace(/\s+([.,;:!?])/g,'$1').replace(/,\s*(?=[,.;:!?])/g,'').replace(/([.;:!?]),/g,'$1').replace(/\s+/g,' ').replace(/^[,\s]+/,'').trim()
}
// short pieces, so the voice never stops in the middle and the position stays exact
function pieces(text){
 const out=[]
 for(const s of text.match(/[^.!?;:]+(?:[.!?;:]+|$)\s*/g)||[text]){
  let rest=s
  while(rest.length>230){
   let cut=rest.lastIndexOf(', ',220)
   if(cut<60)cut=rest.lastIndexOf(' ',220)
   if(cut<60)cut=220
   out.push(rest.slice(0,cut+1));rest=rest.slice(cut+1)
  }
  if(out.length&&(out.at(-1).length+rest.length<90||!/[\p{L}\d]/u.test(rest)))out[out.length-1]+=rest
  else if(/[\p{L}\d]/u.test(rest))out.push(rest)
 }
 return out
}

const tracks=new Map()
// d: a text, lang: 'de' or 'ru' -> {id,lang,sec,cue[],url?,parts?}
function track(d,lang){
 const key=d.id+':'+lang
 let t=tracks.get(key)
 if(t)return t
 const paras=split(d.raw(lang),lang).map(p=>spoken(p,lang))
 const rec=RECORDED[key]
 const all=paras.reduce((n,p)=>n+p.length,0)||1
 t={key,id:d.id,lang}
 if(rec){t.url=rec[0];t.sec=rec[1];t.rate=all/t.sec}
 else{t.rate=pace[lang];t.sec=Math.max(1,all/t.rate)}
 let at=0
 t.cue=[];t.parts=[]
 for(const p of paras){
  t.cue.push(at/t.rate)
  if(!rec)for(const text of pieces(p)){t.parts.push({text,at});at+=text.length}
  else at+=p.length
 }
 if(!rec)t.sec=Math.max(1,at/t.rate)
 if(t.cue.length<2)t.cue=null
 if(tracks.size>60)tracks.clear()
 tracks.set(key,t)
 return t
}

// ---------- the voice of the phone
const ODD=/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley|albert|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|zarvox|compact-/i
function voice(lang){
 const list=(synth?.getVoices()||[]).filter(v=>v.lang?.toLowerCase().replace('_','-').startsWith(lang))
 const score=v=>(ODD.test(v.name)?-50:0)+(/premium/i.test(v.name+v.voiceURI)?30:0)+(/enhanced|erweitert|улучш/i.test(v.name+v.voiceURI)?20:0)+(/natural|neural/i.test(v.name)?15:0)+(/anna|petra|markus|helena|martin|katja|conrad|milena|yuri|katya|google/i.test(v.name)?8:0)+(v.default?2:0)+(v.lang.toLowerCase().replace('_','-')===CODE[lang].toLowerCase()?3:0)+(v.localService?1:0)
 return list.sort((a,b)=>score(b)-score(a))[0]
}
synth?.getVoices()
if(synth&&'onvoiceschanged' in synth)synth.addEventListener?.('voiceschanged',()=>{})

class Player{
 constructor(element){
  this.el=element;this.track=null;this.paused=true;this.ended=false;this.pos=0;this.turn=0
  for(const name of ['onplay','onpause','onended','ontimeupdate','onloadedmetadata','ontrouble'])this[name]=null
  const pass=(type,run)=>element.addEventListener(type,()=>{if(this.track?.url)run()})
  pass('play',()=>{this.paused=false;this.onplay?.()})
  pass('pause',()=>{if(!element.ended){this.paused=true;this.onpause?.()}})
  pass('ended',()=>{this.paused=true;this.ended=true;this.onended?.()})
  pass('timeupdate',()=>this.ontimeupdate?.())
  pass('loadedmetadata',()=>{
   if(Number.isFinite(element.duration)&&element.duration>1){
    const t=this.track,k=element.duration/t.sec
    t.sec=element.duration;t.rate/=k
    if(t.cue)t.cue=t.cue.map(x=>x*k)
   }
   this.onloadedmetadata?.()
  })
  // The phone stops speaking when it is locked or another program is opened: keep the place.
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&this.track&&!this.track.url&&!this.paused)this.pause()})
  addEventListener('pagehide',()=>synth?.cancel())
 }
 load(track){
  this.unload()
  this.track=track;this.pos=0;this.ended=false
  if(track.url)this.el.src=track.url
 }
 unload(){
  if(!this.track)return
  const was=this.track
  this.turn++;clearTimeout(this.watch)
  this.track=null;this.paused=true
  if(was.url){this.el.pause();this.el.removeAttribute('src');this.el.load()}
  else synth?.cancel()
 }
 get duration(){return this.track?this.track.sec:NaN}
 get currentTime(){
  const t=this.track
  if(!t)return 0
  if(t.url)return this.el.currentTime||this.pos
  if(this.paused||!this.run)return this.pos
  const {from,to,since}=this.run
  return since?Math.min(to,from+(performance.now()-since)/1000):from
 }
 set currentTime(x){
  const t=this.track
  if(!t)return
  x=Math.max(0,Math.min(t.sec-.05,x));this.pos=x;this.ended=false
  if(t.url){this.el.currentTime=x;return}
  if(!this.paused)this.speak()
 }
 async play(){
  const t=this.track
  if(!t)return
  this.ended=false
  if(t.url)return this.el.play()
  if(!synth||typeof SpeechSynthesisUtterance!=='function')throw Object.assign(Error('no speech'),{name:'NoSpeech'})
  if(synth.getVoices().length&&!voice(t.lang))throw Object.assign(Error('no voice'),{name:'NoVoice'})
  if(!this.paused)return
  this.paused=false
  this.speak()
  this.onplay?.()
 }
 pause(){
  const t=this.track
  if(!t)return
  if(t.url){this.el.pause();return}
  if(this.paused)return
  this.pos=this.currentTime
  this.paused=true;this.turn++;clearTimeout(this.watch)
  synth.cancel()
  this.onpause?.()
 }
 speak(){
  const t=this.track,turn=++this.turn
  clearTimeout(this.watch)
  synth.cancel()
  const letter=this.pos*t.rate
  let nr=t.parts.findIndex((p,i)=>letter<p.at+p.text.length||i===t.parts.length-1)
  let skip=Math.max(0,Math.floor(letter-t.parts[nr].at))
  // start at the beginning of a word, and at the beginning of the sentence if it has only just begun
  if(skip<12)skip=0
  else{skip=t.parts[nr].text.lastIndexOf(' ',skip)+1}
  const chosen=voice(t.lang)
  let silent=0
  const say=()=>{
   if(turn!==this.turn)return
   const part=t.parts[nr],text=part.text.slice(skip)
   if(!/[\p{L}\d]/u.test(text)){next();return}
   const u=new SpeechSynthesisUtterance(text)
   u.lang=chosen?.lang||CODE[t.lang];if(chosen)u.voice=chosen
   u.rate=.96
   const from=(part.at+skip)/t.rate,to=(part.at+part.text.length)/t.rate
   this.run={from,to,since:0};this.pos=from
   let began=0
   u.onstart=()=>{
    if(turn!==this.turn)return
    began=performance.now();clearTimeout(this.watch);silent=0
    this.run={from,to,since:began}
   }
   u.onboundary=e=>{
    if(turn!==this.turn||!began||e.charIndex===undefined||e.name==='sentence')return
    this.run={from:from+e.charIndex/t.rate,to,since:performance.now()}
   }
   u.onend=()=>{
    if(turn!==this.turn)return
    // learn how fast this voice really speaks, for the next text
    const sec=(performance.now()-began)/1000
    if(began&&text.length>60&&sec>2){
     const real=text.length/sec
     if(real>7&&real<30){pace[t.lang]+=(real-pace[t.lang])*.25;try{localStorage.setItem(paceKey,JSON.stringify(pace))}catch{}}
    }
    next()
   }
   u.onerror=e=>{
    if(turn!==this.turn||e.error==='canceled'||e.error==='interrupted')return
    this.fail(e.error)
   }
   this.keep=u   // some browsers forget an utterance that nobody holds
   synth.speak(u)
   synth.resume?.()
   this.watch=setTimeout(()=>{
    if(turn!==this.turn||began)return
    if(!silent++){synth.cancel();say()}else this.fail('silent')
   },3500)
  }
  const next=()=>{
   if(turn!==this.turn)return
   nr++;skip=0
   if(nr<t.parts.length){this.pos=t.parts[nr].at/t.rate;say();return}
   this.turn++;this.pos=t.sec;this.paused=true;this.ended=true
   this.onended?.()
  }
  say()
 }
 fail(reason){
  this.pos=this.currentTime
  this.turn++;clearTimeout(this.watch);this.paused=true
  synth.cancel()
  this.onpause?.();this.ontrouble?.(reason)
 }
}

// How strongly the light on the timeline moves with the voice.
const beat=t=>.34+.26*Math.abs(Math.sin(t*4.7)+.6*Math.sin(t*7.9+1.3))*(.72+.28*Math.sin(t*1.1))

root.HadithVoice={Player,track,split,spoken,voice,beat}
})(window)
