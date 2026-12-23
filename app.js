// Based on the approved design in site/app.js, extended for the complete collections.
(()=>{
'use strict'
const host=document.getElementById('wh-app')
const $=sel=>host.querySelector(sel), all=sel=>Array.from(host.querySelectorAll(sel))
// The language of the program: what was chosen before, otherwise what the phone speaks.
const key='hadithsuche.v2',words=window.HadithWords
let before=null
try{before=JSON.parse(localStorage.getItem(key))}catch{}
let ui=['de','ru'].includes(before?.ui)?before.ui:words.guess(),T=words[ui]
const dress=()=>{document.documentElement.lang=$('.hd-sample').lang=ui;$('nav').setAttribute('aria-label',T.menu)}
dress()
if(!window.HadithVoice||!window.HadithSearch||typeof DecompressionStream!=='function'){
 $('.hs-start').innerHTML='<h1>HadithSuche</h1><p style="opacity:1">'+T.oldPhone+'</p>'
 return
}
const data=window.hadithData,voice=window.HadithVoice,finder=window.HadithSearch
data.language(ui)
const display=$('.hs-display'), pages=$('main'),nav=$('nav'), dock=$('.hs-dock'), sheet=$('.hs-dialog'), mini=$('aside'), audio=new voice.Player($('audio'))
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches


const ink=$('.hs-silk')
let index=0
function paint(){
 const c=ink.getContext('2d')
 c.setTransform(3,0,0,3,0,0)
 let seed=3617
 const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const fill=(tone,x=0,y=0,w=400,h=870)=>{c.fillStyle=tone;c.fillRect(x,y,w,h)}
 const grad=(v,y=0,end=870)=>{const a=c.createLinearGradient(0,y,0,end);for(const [n,k] of v)a.addColorStop(n,k);return a}
 const haze=(x,y,r,a,b)=>{const v=c.createRadialGradient(x,y,0,x,y,r);v.addColorStop(0,a);v.addColorStop(1,b);fill(v)}
 fill(grad([[0,'#363b44'],[.46,'#2d333d'],[1,'#282c33']]))
 haze(300,238,298,'#628bca38','#4b78b500')
 haze(50,311,217,'#629ad426','#5e95cb00')
 haze(40,40,233,'#a1a5b918','#8b8ea300')
 haze(336,815,174,'#659bda13','#6493d700')
  const raw=c.getImageData(0,0,ink.width,ink.height)
 for(let p=0;p<raw.data.length;p+=4){
  const n=(rnd()-.5)*4
  raw.data[p]+=n;raw.data[p+1]+=n;raw.data[p+2]+=n
 }
 c.putImageData(raw,0,0)
}
paint()

const paths={
 book:'M12 6C9 3.8 5 3.6 2 4.3v14c3-.8 7-.6 10 1.6 3-2.2 7-2.4 10-1.6v-14c-3-.7-7-.5-10 1.7Zm0 0v13.8',
 books:'M3 4v16M7 4v16m4-16v16m4-15 2.9-.8 4 15-3 .8Z',
 search:'M18.5 10.6a7.95 7.95 0 1 1-15.9 0 7.95 7.95 0 0 1 15.9 0Zm-2.3 5.6 5.3 5.3',
 bookmark:'M7 3h10a2 2 0 0 1 2 2v16l-7-4.3L5 21V5a2 2 0 0 1 2-2Z',
 arrow:'M4.2 12h15.6m-7-7 7 7-7 7',
 down:'m6 9 6 6 6-6',right:'m9 5 7 7-7 7',back:'m15.6 4.7-7.3 7.3 7.3 7.3',close:'M6 6l12 12M6 18 18 6',
 share:'M12 14V2m-4.1 4.2L12 2l4.1 4.2M7.5 9.5H6A2 2 0 0 0 4 11.5v8A2 2 0 0 0 6 21.5h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1.5',
 layers:'m2 8 10-5 10 5-10 5Zm0 4.3 10 5 10-5M2 16.5l10 5 10-5',
 clock:'M3.3 10a9 9 0 1 1 1 6.5M3 5v5h5m4-2.7V12l3.3 2',
 trash:'M3.5 6H21M9 5V3h6v2m-9.5 1L7 21h10l1.5-15M10 10v7m4-7v7',
 check:'m4 12 5 5L20 6',
 external:'M6 18 18 6M6 6h12v12',
 copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 15q-1 0-1-2V5q0-2 2-2h8q2 0 2 2',
 save:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',
 play:'M5.4 4.1c0-1.7 1.6-2.5 3-1.6l12.1 7.7q2.3 1.8 0 3.6L8.4 21.5c-1.4.9-3 .1-3-1.6Z',
 pause:'M5.3 4.2Q5.3 3 6.5 3H9q1 0 1 1v16q0 1-1 1H6.5q-1.2 0-1.2-1.2Zm8.7 0Q14 3 15 3h2.5q1.2 0 1.2 1.2v15.6q0 1.2-1.2 1.2H15q-1 0-1-1Z'
}
function ico(key,solid=false){
 const fill=solid||key==='play'||key==='pause'
 return '<svg class="hi" viewBox="0 0 24 24" aria-hidden="true" fill="'+(fill?'currentColor':'none')+'" stroke="'+(fill?'none':'currentColor')+'" stroke-width="'+(['down','right','back','arrow'].includes(key)?2.15:1.75)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'
}
const bookArt={}
function book(b){
 if(!bookArt[b]){
  const probe=document.createElement('span')
  probe.className='hs-book';probe.dataset.b=b;display.append(probe)
  const tone=getComputedStyle(probe).color
  probe.remove()
  const levels=[8,10,12,8,6,9,7,11,6,10,9,8,10,8,9,12,7,9,9][b]
  let work=''
  for(let i=0;i<levels;i++) work+='<g transform="rotate('+360*i/levels+' 56 65)"><path d="M56 65q-12-10 0-24 12 14 0 24Zm0-29 1.6 2-1.6 2-1.6-2Z" stroke-width="1.25"/></g>'
  for(let y of [16,111])for(let x=22;x<92;x+=7) work+='<path d="M'+x+' '+y+'l3 3-3 3-3-3Z" fill="'+tone+'" stroke="none"/>'
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 130" width="200" height="260" fill="none" stroke="'+tone+'"><path d="M6 12h8m-8 5h8M6 110h8m-8 5h8" stroke-width="2"/><rect x="17" y="6" width="77" height="116" rx="3" stroke-width="1.6"/><path stroke-width="1.8" d="M20 13h71M20 24h71M20 108h71M20 101h71M21 25q12 0 12 8H77q2-8 13-8v76q-12 0-13-7H33q0 7-12 7Z"/><g transform="translate(0 -8) scale(1 1.1)">'+work+'</g><circle cx="56" cy="63" r="3" fill="'+tone+'"/></svg>'
  bookArt[b]='<span class="hs-book" aria-hidden="true" data-b="'+b+'"><img alt="" src="data:image/svg+xml,'+encodeURIComponent(svg)+'"></span>'
 }
 return bookArt[b]
}

const iconPath={
 filter:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
 sliders:'M3 5h18M6 12h12m-9 7h6',
 next:'M5 5.2v13.6L16 12Zm13.5-.3v14.2',prior:'M19 5.2v13.6L8 12ZM5.5 4.9v14.2',
 wave:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
 help:'M8.2 8.6a3.9 3.9 0 1 1 5.7 3.5c-1.2.7-1.9 1.5-1.9 3M12 19.4v.2',
 listen:'M4 9.5v5h3.6L12.5 19V5L7.6 9.5ZM16 9a4.2 4.2 0 0 1 0 6m2.6-8.7a8 8 0 0 1 0 11.4',
 phone:'M8 2.5h8a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5ZM10.8 18.6h2.4',
 chat:'M21 4.2 2.8 11.3l6 2.1m12.2-9.2-3.2 15.4-9-6.2m12.2-9.2L8.8 13.4v5.9l3.2-3.6',
 tiles:'M3 4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5H3zm11-1h6a1 1 0 0 1 1 1v5h-7zM3 14h7v7H4a1 1 0 0 1-1-1zm11 0h7v6a1 1 0 0 1-1 1h-6z'
}
Object.assign(paths,iconPath)

function volume(i){
 const colors=[['#102d27','#235646','#dfc07d'],['#492719','#7d3e2e','#e7c68c'],['#202434','#324362','#e5c992'],['#33212b','#754457','#e2c6a0'],['#2a2a27','#545953','#e9c68e'],['#122f36','#2a5c64','#e8cc94'],['#1d2147','#3e4586','#ecd29a'],['#30301a','#5f5e2c','#efd495'],['#3b171a','#7c2c30','#f0d4a6'],['#3a2b14','#7d5c2a','#f1dba6'],['#2a1838','#5e3a7a','#ecd6a2'],['#16283d','#2e5a86','#eed7a0'],['#42200e','#b5651d','#f6dca8'],['#0f2e2a','#2f8f7b','#d6f0e6'],['#2a1f3d','#6b4fa0','#e3d9f5'],['#3a1b2e','#b04a7d','#f5d9e6'],['#27300f','#8aa335','#f0f5d0'],['#10303a','#3f9bb0','#d6f0f5'],['#3d1f14','#d9714a','#fbe0d3']][i]
 let ornament=''
 for(let j=0;j<20;j++){
  const y=8+j*6.6
  ornament+='<path d="M14 '+y+'l1.6 3.2-1.6 3.2-1.6-3.2ZM95 '+y+'l1.6 3.2-1.6 3.2-1.6-3.2Z"/>'
 }
 for(let j=0;j<12;j++)ornament+='<path d="M17 7l3 2-3 2-3-2ZM17 137l3 2-3 2-3-2Z" transform="translate('+j*6.65+' 0)"/>'
 for(let n=0;n<4;n++){
  const x=n%2===0?18:91,y=n<2?14:133
  ornament+='<g transform="translate('+x+' '+y+') scale('+(n%2===0?1:-1)+' '+(n<2?1:-1)+')"><path d="M0 0h24q-10 2-9 7Q5 6 7 15Q1 14 0 24ZM0 0q1 6 7 7-1-6-7-7"/><path d="M1 1Q6 1 10 5Q15 0 21 1M1 1Q1 6 5 10Q0 15 1 21"/><circle cx="7" cy="7" r="1.6"/></g>'
 }
 for(const v of [0,1])for(let n=0;n<12;n++)ornament+='<g transform="translate(54.5 '+(v?113:35)+') rotate('+30*n+')"><path d="M0 0Q-5-7 0-13Q5-7 0 0ZM0 0L-3-6 0-11 3-6Z"/></g>'
 return '<span class="hd-copy" style="--deep:'+colors[0]+';--cloth:'+colors[1]+';--foil:'+colors[2]+'"><svg viewBox="0 0 103 150" fill="none" stroke="currentColor" stroke-width=".54" aria-hidden="true"><rect x="11" y="5" width="87" height="138" stroke-width=".92"/><rect x="17" y="13" width="75" height="121"/><path d="M1 7h7M1 11h7M1 132h7M1 136h7M1 40h7M1 108h7M20 63Q21 61 24 61H34Q37 58 41 59Q53 46 68 59Q73 58 76 61H85L89 64V84L85 87H76Q73 90 68 89Q54 101 41 89Q37 90 34 87H24L20 84Z" stroke-width="1"/>'+ornament+'</svg><span lang="ar" dir="rtl">'+['صحيح البخاري','صحيح مسلم','سنن أبي داود','كتاب التوحيد','مجموع الفتاوى','العقيدة الواسطية','ثلاثة الأصول','القواعد الأربع','نواقض الإسلام','كشف الشبهات','الرسالة التدمرية','العقيدة الحموية الكبرى','الفرقان بين أولياء الرحمن وأولياء الشيطان','العبودية','التوسل والوسيلة وزيارة القبور','الرسالة العرشية','الرسالة المدنية','مجموع الفتاوى ١٨','مجموع الفتاوى ١٩'][i]+'</span></span>'
}

const longText=d=>shown(d).length>205||d.ar.replace(/\p{M}/gu,'').length>135
const layer=$('.lr-layer'),places=new Map()
let opener=null,drag=null,outgoing=false
let original=false   // Arabic text unfolded in the reading view
const brief=(s,n)=>{
 if(s.length<=n)return s
 return s.slice(0,s.lastIndexOf(' ',n+1)).replace(/[,،.]$/,'')+' …'
}
// what people type for the two books without numbers
const spellings={
 3:'kitab at tauhid tawhid tawheed tauheed kitabut kitabuttauhid китаб ат таухид тавхид التوحيد',
 4:'madschmu al fatawa majmu majmoo majmū madshmu madjmu fatwa fatawaa fatava ibn taymiyya taimiyya taymiya taimiya taimija маджму аль фатава ибн таймия таймийя таймии ابن تيمية مجموع الفتاوى',
 5:'aqida aqidah akida akidah aqeeda aqeedah wasitiyya wasitiyyah wasitiya wasitiyah wasatiya wasatiyyah wasitija taymiyya taimiyya taymiya taimiya taimija акыда акида акыйда акыды акиды васитыя васития васитийя васатия васатыя васитыи васитии таймия таймийя таймии ابن تيمية العقيدة الواسطية',
 6:'usul drei три thalatha thalathah salasa thalasa asul usool grundlagen foundations усуль саляса основы الأصول الثلاثة ثلاثة الأصول وأدلتها',
 7:'qawaid vier четыре qawaaid qawaed arba arbaa regeln rules кавайд каваид арба правила القواعد الأربع',
 8:'nawaqid islam ислам الإسلام nawaqidh nawaqed nullifiers aufheben навакид навакыд нарушающие نواقض الإسلام',
 9:'kashf kaschf kashfu shubuhat schubuhat shubuhaat shubhat shubha schubha кашф шубухат шубха كشف الشبهات',
 10:'tadmuriyya tadmuriyyah tadmuria tadmurija tadmuriya tadmurijja risala risalah abhandlung taymiyya taimiyya taymiya taimiya taimija тадмурия тадмурийя тадмурская тадмурское послание трактат таймия таймийя таймии ابن تيمية الرسالة التدمرية',
 11:'hamawiyya hamawiyyah hamawia hamawija hamawiya hamawijja hamaviyya aqida aqidah akida akidah aqeeda aqeedah kubra grosse große taymiyya taimiyya taymiya taimiya taimija хамавия хамавийя хамавийская хамавия акыда акида аль-акыда большая великая таймия таймийя таймии ابن تيمية العقيدة الحموية الكبرى',
 12:'furqan furqaan al-furqan alfurqan furkan baina auliya awliya wali walaya freunde allahs allerbarmer satans satan abhandlung taymiyya taimiyya taymiya taimiya taimija фуркан аль-фуркан различение друзья аллаха милостивого шайтана вали авлийа таймия таймийя таймии ابن تيمية الفرقان بين أولياء الرحمن وأولياء الشيطان',
 13:'ubudiyya ubudija ubudiyyah abudiyya abudija knechtschaft dienerschaft anbetung ibada ibadah ubudiya abhandlung taymiyya taimiyya taymiya taimiya taimija убудийя убудия рабство аллаху поклонение ибада таймия таймийя таймии ابن تيمية العبودية',
 14:'tawassul wasila wasilah tawassulat grabbesuch grabbesuche graeberbesuch gräberbesuch ziyara ziyarat qubur kubur abhandlung fuersprache fürsprache schafaa shafaa taymiyya taimiyya taymiya taimiya taimija тавассуль таваccуль васыля васила посещение могил заступничество шафаа зиярат кубур таймия таймийя таймии ابن تيمية التوسل والوسيلة وزيارة القبور',
 15:'arsch arshiyya arschiyya arsh risala sendschreiben thron kugel sphaere sphäre himmelssphäre himmelssphaeren taimiyya taymiyya taimiya taymiya taimija арш аршийя арше трон послание сфера сферы таймия таймийя таймии ابن تيمية الرسالة العرشية',
 16:'madaniyya madaniya risala medina madina sendschreiben hand yad haqiqa majaz taimiyya taymiyya taimiya taymiya taimija мединское мадания послание медина рука хакика маджаз таймия таймийя таймии ابن تيمية الرسالة المدنية',
 17:'madschmu majmu fatawa fatawa band 18 hadith hadis hadithwissenschaft sahih hasan daif mawdu isnad ijaza taimiyya taymiyya taimiya taymiya taimija маджму маджмуъ фатава том 18 хадис хадисы наука о хадисах сахих хасан даиф маудуъ иснад таймия таймийя таймии ابن تيمية مجموع الفتاوى المجلد الثامن عشر',
 18:'madschmu majmu fatawa fatawa band 19 fiqh grundlagen des rechts nachahmung taqlid idschtihad ijtihad mudschtahid fatwa taimiyya taymiyya taimiya taymiya taimija маджму маджмуъ фатава том 19 основы права фикх подражание таклид иджтихад муджтахид таймия таймийя таймии ابن تيمية مجموع الفتاوى المجلد التاسع عشر أصول الفقه التقليد الاجتهاد'
}
// a book named by its title or its author, in one word or several: «Wasitiyya», «al-ʿAqida al-Wasitiyya», «Ibn Taimiyya», «Китаб ат-Таухид»
const particles=new Set(['al','at','ad','an','ar','as','ash','asch','ath','adh','az','ul','ibn','bin','die','das','аль','ат','ад','ан','ар','ас','аш','ибн','об'])
// words that name a book only together with another word of its name: «Nawaqid al-Islam», «Die drei Grundlagen»; alone they are ordinary search words
const loose=new Set(['islam','ислам','الإسلام','الاسلام','drei','vier','три','четыре','том','band'])
function namesBook(b,fragment){
 const names=clean(spellings[b]).split(' '),words=fragment.split(' ').filter(w=>!particles.has(w))
 if(!words.some(w=>w.length>2&&!loose.has(w)))return false
 // each word is one of the names or the start of a long one; the last of several may still be half typed
 return words.every((w,k)=>names.some(n=>n===w&&(w.length>3||loose.has(w))||n.startsWith(w)&&(n.length>5||k>0&&k===words.length-1)))
}
// the order of the books on the shelf and in the list of sources: the full book before the single excerpt
const BOOKS=[3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,4]
const pick=id=>{const i=data.index(id);return i<0?undefined:data.text(i)}
// language of the translation: what the reader chose, or the language of the search
let lang=ui,view=''
let plain=''        // a search typed before the language of the program was changed: its texts follow the new language
const tongue=d=>(view||lang)==='ru'&&d.hasRu&&data.ready('ru')?'ru':'de'
const shown=d=>d[tongue(d)]
const str=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(a,t,c='',extra='')=>'<button type="button" class="cursor-interaction '+c+'" data-do="'+a+'" '+extra+'>'+t+'</button>'
const rb=(a,i,label,c='',more='')=>btn(a,ico(i),'hs-round '+c,'aria-label="'+label+'" '+more)
const small=(txt)=>'<p class="hs-small">'+txt+'</p>'
const title=d=>T.titles[d.b]
const where=d=>d.n?T.hadith(d.n):d.at
const details=d=>d.b===3?d.at+' · '+d.kind:where(d)+' · '+d.topic
const named=d=>title(d)+(d.n?' '+d.n:'')
const credit=d=>d.by?T.credit(d.by):T.authors[d.b]
// Russian texts not translated by us come from isnad.link, which allows free use only with its address named
const borrowed=d=>tongue(d)==='ru'&&!d.ruAi
const about=d=>tongue(d)==='ru'?(d.ruAi?T.machine:T.isnad):d.free?T.free:''
// said in the Russian program where only the German text exists
const missing=d=>d.hasRu?'':T.missing
const info=(a,b,c='')=>'<span class="hs-info"><strong>'+a+'</strong><small>'+b+'</small>'+c+'</span>'
const heading=(a,b='')=>'<div class="hs-blockhead"><h2>'+a+'</h2>'+b+'</div>'
const empty=(icon,a,b,c='')=>'<div class="hs-empty">'+ico(icon)+'<h3>'+a+'</h3><p>'+b+'</p>'+c+'</div>'
const clean=x=>x.toLowerCase().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss').normalize('NFD').replace(/[\p{M}’'ʿʾ‘]/gu,'').replace(/[أإآ]/g,'ا').replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/(\p{L})([0-9])/gu,'$1 $2').replace(/[^\p{L}0-9]+/gu,' ').trim()
const short=x=>x.replaceAll(' ','')
const currentPage=()=>data.text(index)
let history=[],fav=[],tab=0,scope=-1,chapter=-1,screen='tab',reader='',modalKind='',current='',lastButton=null,toastID,closing=false
let directText='',recentTask=0,debounce=0,chosen='',discover=false,origin=null,welcomed=false
let asked=null      // words of the last search {terms,lang,text}, they are marked in the texts
let arFront=false   // the first screen shows the Arabic text in place of the translation (a search in Arabic turns it on)
let trail=null      // the list a text was opened from, for the way back
let chapterTop=0
const pageScroll=[0,0,0], positions=new Map(), lastTerms=new Map()
function restore(s){
 if(!s)return
 const valid=a=>Array.isArray(a)?a.filter(x=>typeof x==='string'&&pick(x)):[]
 history=valid(s.history);fav=valid(s.fav)
 if(typeof s.last==='string'&&pick(s.last))index=data.index(s.last)
 welcomed=!!s.welcomed
}
function persist(){
 try{localStorage.setItem(key,JSON.stringify({history,fav,lang,ui,last:data.id(index),welcomed}))}catch{}
}
function announce(text,ms=1800){
 const note=$('.hs-note')
 note.textContent=text;note.classList.add('hs-shown')
 clearTimeout(toastID);toastID=setTimeout(()=>note.classList.remove('hs-shown'),ms)
}
function anim(el,frames,dur=410,easing='cubic-bezier(.16,.88,.17,1)'){
 if(!reduce&&el?.animate)return el.animate(frames,{duration:dur,easing})
}
// Card and list stay in the page for good. Moving them as a whole made all their buttons dead now and
// then (Chromium, when opened during the movement), so only their new content moves.
function fresh(box){
 for(const el of [...box.children].slice(0,12))anim(el,[{opacity:.45,transform:'translateY(4px)'},{opacity:1,transform:'none'}],210)
}
// Parts that are locked or unlocked while they still move can stay dead for the finger in some browsers.
function settle(){
 for(const a of display.getAnimations?.({subtree:true})||[]){
  if(window.CSSAnimation&&a instanceof CSSAnimation||a.effect?.target?.closest('.hs-dialog,.hs-start'))continue
  try{a.finish()}catch{}
 }
}
function appear(el){
 anim(el,[{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}],275)
}
function populate(){
 nav.innerHTML='<div class="hs-lens"></div>'+T.nav.map((a,i)=>btn('tab:'+i,ico(['search','books','bookmark'][i])+'<span>'+a+'</span>')).join('')
}
function updateNav(){
 $('.hs-lens').style.setProperty('--x',tab*100+'%')
 all('nav button').forEach((b,i)=>{if(tab===i)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 dock.classList.toggle('hs-away',screen!=='tab')
 dock.inert=dock.classList.contains('hs-away')
}
function remember(id){
 history=[id,...history.filter(h=>h!==id)].slice(0,30)
 persist()
}
// Local shortcuts. Match a source name conservatively and keep the exact reference number.
const collectionTerms=[
 ['buchari','bukhari','buchary','buhari','bokhari','bukhary','bucharii','бухари','البخاري','بخاري'],
 ['muslim','moslem','moslim','муслим','муслима','مسلم'],
 ['dawud','dawood','daud','davud','давуд','дауд','дауда','давуда','داود']
]
// what stands in the search field for a chosen text
const fieldFor=d=>d.n?((scope<0?T.short[d.b]+' ':'')+d.n):''
function oneEdit(a,b){
 if(a===b||Math.abs(a.length-b.length)>1||a.length<4||a.length>13)return false
 if(a.length>b.length)return oneEdit(b,a)
 let i=0
 while(a[i]===b[i]&&i<a.length)i++
 if(a.length<b.length)return a.slice(i)===b.slice(i+1)
 return a.slice(i+1)===b.slice(i+1)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)
}
function referenceQuery(raw){
 const s=raw.trim().toLowerCase()
 if(s.length>1000)return null
 const link=s.match(/^(?:https?:\/\/)?(?:www\.)?sunnah\.com\/(bukhari|muslim|abudawud)(?::|%3a)([0-9]+[a-z]?)\/?(?:[?#].*)?$/i)
 if(link)return {b:['bukhari','muslim','abudawud'].indexOf(link[1]),n:link[2],link:true}
 if(s.includes('://')||s.includes('sunnah.com/'))return {b:-2}
 let token=clean(s).replace(/^صحيح\s*/,'').replace(/^(?:sahih|сахих|sunan|сунан)\s*/,'').replace(/^(?:al|аль)\s*/,'').replace(/^(?:abu|abi|абу|аби|ابو|ابي)\s*/,'')
 token=token.replace(/\b(?:nr|no|nummer|hadith|hadis)\b/g,'').replace(/хадис|номер/g,'').replace(/\s+/g,' ').trim()
 const ref=token.match(/^([\p{L}]+)\s*(\d+[a-z]?)$/u)
 if(!ref)return null
 const [,word,n]=ref
 let b=collectionTerms.findIndex(names=>names.includes(word))
 if(b!==-1)return {b,n}
 const maybe=collectionTerms.map((names,i)=>names.some(x=>oneEdit(word,x))?i:-1).filter(i=>i>=0)
 if(maybe.length===1)return {b:maybe[0],n,fuzzy:true}
 return null
}
// a search can start with a collection: "Buchari Geduld"
function sourceOf(text){
 const m=clean(text).match(/^(?:(?:sahih|sunan|сахих|сунан) )?(?:(?:al|abu|abi|аль|абу|аби) )?(\p{L}+) (.+)$/u)
 if(!m)return -1
 const b=collectionTerms.findIndex(names=>names.includes(m[1]))
 return b===1&&!/^\s*(?:sahih|сахих)/i.test(text)?-1:b
}
function lookup(text){
 const ref=referenceQuery(text),fragment=clean(text).replace(/^(al|аль) /,'')
 if(!fragment)return {list:[],kind:'none'}
 if(ref){
  if(ref.b<0)return {list:[],kind:'link'}
  const list=data.number(ref.b,ref.n)
  if(list.length||ref.link)return {list,kind:'number',ref}
  return {list:data.startsWith(ref.b,ref.n),kind:'number',ref,open:true}
 }
 const digits=fragment.replace(/(^| )(hadith|hadis|nummer|nr|no|хадис|номер)(?= |$)/g,'').trim()
 if(/^\d+ ?[a-z]?$/.test(digits)&&scope<3){
  const n=digits.replace(' ',''),cols=scope<0?[0,1,2]:[scope]
  const list=cols.flatMap(b=>data.number(b,n))
  if(list.length)return {list,kind:'number',n}
  return {list:cols.flatMap(b=>data.startsWith(b,n,20)),kind:'number',n,open:true}
 }
 if(fragment.length<2)return {list:[],kind:'short'}
 let cols=[]
 if(scope<0&&fragment.length>2)cols=[0,1,2,...BOOKS].filter(i=>i<3?collectionTerms[i].some(n=>n.startsWith(fragment)):namesBook(i,fragment))
 const from=sourceOf(text),words=from<0?text:text.replace(/^\s*(?:(?:sahih|sunan|сахих|сунан)\s+)?(?:(?:al|abu|abi|аль|абу|аби)[\s-]+)?[\p{L}’'‘-]+\s+/iu,'')
 const l=finder.langOf(words),engine=data.engine(l)
 if(!engine)return {list:[],kind:'wait'}
 const [a,z]=data.range(from<0?scope:from)
 const r=engine.search(words,{from:a,to:z})
 if(!r.hits.length&&scope<0&&!cols.length&&fragment.length>3)cols=[0,1,2].filter(i=>collectionTerms[i].some(n=>oneEdit(fragment,n)))
 const heads=l==='ar'?headings(words,a,z):[]
 const all=from<0&&scope<0   // over all books: the results stand in groups
 if(heads.length)return {list:heads.concat(r.hits.filter(i=>!heads.includes(i))),count:r.count+heads.filter(i=>!r.hits.includes(i)).length,terms:r.terms,lang:l,kind:'text',cols,all}
 return {list:r.hits,count:r.count,terms:r.terms,lang:l,kind:'text',cols,all}
}
// an Arabic chapter heading of a book (Kitab at-Tauhid, al-Aqida al-Wasitiyya) leads to the first passage of that chapter, the best match first
function headings(text,a,z){
 const words=t=>new Set(finder.tokens(t,'ar').filter(w=>w!=='باب'))
 const q=words(text),out=[]
 if(!q.size)return out
 // a single word leads only to a heading of Kitab at-Tauhid that is this word alone, such as «باب الشفاعة»
 for(const b of q.size<2?[3]:[3,5,6,7,8,9]){
  const [f,t]=data.range(b)
  if(t<=a||f>=z)continue
  const names=data.chapters(b)
  for(const [ch,from] of data.parts(b)){
   const h=words(names[ch]?.ar||'')
   if(q.size<2){if(h.size===1&&h.has([...q][0]))out.push([0,from]);continue}
   if(h.size<2)continue
   const inside=[...q].every(w=>h.has(w))&&(q.size>=3||q.size>=h.size*.6),covers=[...h].every(w=>q.has(w))&&q.size<=h.size+2
   if(inside||covers)out.push([q.size===h.size&&inside?0:1,from])
  }
 }
 return out.sort((x,y)=>x[0]-y[0]).map(x=>x[1])
}
const wrap=(t,spots,from,to)=>{
 let out='',at=from
 for(const [i,j] of spots){
  if(j<=from||i>=to||i<at)continue
  out+=str(t.slice(at,i))+'<mark>'+str(t.slice(i,j))+'</mark>';at=j
 }
 return out+str(t.slice(at,to))
}
const spotsIn=(t,l)=>asked?.lang===l?finder.marks(t,asked.terms,l):[]
// Where the words of the Prophet begin: short previews skip "X berichtete, dass …".
const lead=t=>{const i=t.slice(0,260).search(/[„«“"‚]/);return i>0&&t.length-i>40?i:0}
function highlight(t,l,limit=Infinity,start=0){
 const spots=spotsIn(t,l)
 if(t.length-start<=limit*1.12)return wrap(t,spots,start,t.length)
 let from=start
 if(spots.length){
  // the part with the most different words of the search
  let most=0,first=spots[0][0]
  spots.slice(0,240).forEach(([i],k)=>{
   const near=new Set()
   for(let j=k;j<spots.length&&spots[j][1]<i+limit*.8;j++)near.add(t.slice(...spots[j]).toLowerCase())
   if(near.size>most){most=near.size;first=i}
  })
  if(first<start)from=first<limit*.6?0:t.lastIndexOf(' ',Math.max(0,first-limit*.2))+1
  else if(first>start+limit*.6)from=t.lastIndexOf(' ',first-Math.round(limit*.25))+1
 }
 let to=t.length-from<=limit*1.12?t.length:t.indexOf(' ',from+limit)
 if(to<0)to=t.length
 return (from>0&&from!==start?'… ':'')+wrap(t,spots,from,to).replace(/[,،.]$/,'')+(to<t.length?' …':'')
}
const readLabel=d=>places.get(d.id)>.06?T.goOn:d.n?T.readHadith:T.readPassage
// The first screen shows one text: the translation, or with the switch beside the read button the Arabic text in its place.
function excerpt(d){
 const l=tongue(d),long=longText(d),ar=arFront&&!!d.ar,lg=ar?'ar':l
 const text=highlight(d[lg],lg,long?(ar?900:620):Infinity,long?lead(d[lg]):0)
 const label=long?readLabel(d):credit(d)
 const alt=long?label:T.sourceOf(label)
 const note=(d.weak?'<em class="hs-weak">'+T.weak+'</em>':'')+[about(d),missing(d)].filter(Boolean).map(x=>'<span>'+x+'</span>').join('')
 // with the Arabic text shown, the reading view opens at the Arabic text
 const open=ar?'original:':'read:'
 const flip=d.ar?btn('flip',ico('check')+'عربي','wh-flip','aria-pressed="'+ar+'" aria-label="'+T.arabicText+'"'):''
 return '<section class="wh-reader '+(long?'lr-preview':'short-preview')+(ar?' wh-in-ar':'')+'" data-entry="'+(d.id==='f10'?'f10':'')+'" aria-label="'+T.hadithText+'">'+
 '<div class="wh-words">'+btn((ar?'original:':'translation:')+d.id,text,'wh-de'+(ar?' wh-arabic':''),ar?'dir="rtl" lang="ar"':'lang="'+l+'"')+'</div>'+(note?'<div class="wh-about">'+note+'</div>':'')+
 '<div class="wh-more">'+btn(open+d.id,(long?ico('book'):'')+label+ico('right'),long?'lr-expand':'wh-author','aria-label="'+str(alt)+'" aria-haspopup="dialog"')+flip+'</div>'+isnad(d)+'</section>'
}
// the narrators under the buttons; shown only where the screen has room for all of them (fitPreview)
function isnad(d){
 const c=d.more?.c
 if(!c?.length)return ''
 return btn('chain:'+d.id,'<span class="wh-chain-h">'+T.chain+'</span><span class="wh-chain-n">'+c.map(x=>'<span>'+str(x)+'</span>').join('')+'</span>','wh-chain','aria-label="'+str(T.chain+': '+c.join(', '))+'" aria-haspopup="dialog" hidden')
}
function flipArabic(){
 const box=$('.wh-current:not([hidden]) .wh-reader')
 if(!box)return
 arFront=!arFront
 box.outerHTML=excerpt(currentPage())
 fitPreview()
 $('.wh-current .wh-flip')?.focus({preventScroll:true})
 anim($('.wh-current .wh-words'),[{opacity:0},{opacity:1}],220)
}
const favBtn=d=>btn('mark:'+d.id,ico('bookmark',fav.includes(d.id)),'hd-fav','aria-label="'+T.favourite+'" aria-pressed="'+fav.includes(d.id)+'"')
const logBtn=()=>rb('history','clock',T.history,'hd-history')
// one tap changes the whole program; the button shows the other language
const langBtn=()=>btn('ui:'+T.other,T.otherShort,'hs-round hs-langbtn','lang="'+T.other+'" aria-label="'+T.otherName+'"')
const langSwitch=()=>'<div class="hs-lang" role="group" aria-label="Sprache · Язык">'+[['de','Deutsch'],['ru','Русский']].map(([l,name])=>btn('ui:'+l,name,'','lang="'+l+'" aria-pressed="'+(l===ui)+'"')).join('')+'</div>'
function wordmark(){
 return '<svg class="hs-logo" viewBox="0 0 34 32" fill="none" aria-hidden="true"><path d="M2.5 9v14.3c5.8-.5 10 1.1 14.5 4 4.5-2.9 8.7-4.5 14.5-4V9" stroke="#90c6ff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 4.8v14m4.7-12v13.6m4.8-11.1v13.2m4.8-15.7v13.6m4.7-15.6v14" stroke="#d4eaff" stroke-width="2.55" stroke-linecap="round"/></svg>'
}
function headingBar(){
 return '<header class="hd-head">'+(scope<0?wordmark()+'<h1>HadithSuche</h1>':rb('unfilter','back',T.back,'return-scope')+btn('sources','<span>'+T.titles[scope]+'</span>'+ico('down'),'scope-title'))+(scope<0?langBtn():'')+logBtn()+'</header>'
}
function conceptFront(){
 const hint=scope<0?T.hintAll:scope>=3?T.hintBook:T.hintNumber
 const filter=btn('sources',ico('filter'),'hd-filter','aria-label="'+T.choose+'" aria-haspopup="dialog"')
 const reset=btn('resetMain',ico('close'),'ds-reset','aria-label="'+T.clear+'"'+(directText?'':' hidden'))
 const input='<input type="text" class="ds-input" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="'+hint+'" placeholder="'+hint+'" dir="auto" value="'+str(directText)+'">'
 return '<div class="hd-landing'+(scope>=0?' scoped':'')+'">'+headingBar()+'<div class="hd-query" role="search"><div class="hd-find">'+ico('search')+input+reset+filter+'</div>'+btn('done',T.done,'end-search')+'</div><div class="ds-note"></div><div class="ds-matches" hidden></div><div class="wh-current" hidden></div><span class="sr-status" role="status"></span></div>'
}
// a row of the results; in a group (grouped) the book stands in the heading, so the row has no cover and no title
function row(i,grouped=false){
 const d=data.text(i),inside=scope>=0||grouped,arabic=asked?.lang==='ar'
 const l=arabic?'ar':tongue(d),t=d[l]
 const weak=d.weak?'<em class="hs-weak">'+T.weakWord+'</em>':''
 const line1=(inside?d.n?T.start(d.by||where(d)):grouped?[d.at,d.kind].filter(Boolean).join(' · '):d.kind:named(d))+weak
 const text=highlight(t,l,118,asked&&spotsIn(t.slice(0,lead(t)),l).length?0:lead(t))
 const leading=inside&&d.n?'<span class="result-no'+(d.n.length>4?' tight':'')+'">'+d.n+'</span>':grouped?'':book(d.b)
 return btn('useHit:'+d.id,leading+info(line1,arabic?'<span lang="ar" dir="rtl">'+text+'</span>':l===ui?text:'<span lang="'+l+'">'+text+'</span>')+ico('right'),'hs-item ds-item'+(grouped&&!leading?' ds-plain':''))
}
// A search over all books shows the books that have results as a row of choices, each with its number, and the texts of ONE book below:
// the book of the best result, until the person chooses another. The results of the other books are not on the screen.
let only=-1,onlyFor=''   // the book the person chose among the results (-1: not yet), and the search it was chosen for
const SHELF=[0,1,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17,18,4]
const lensRow=(groups,chosen)=>groups.length<2?'':'<div class="ds-lens" role="group" aria-label="'+T.lensLabel+'">'+
 groups.map(g=>btn('only:'+g.b,T.lens[g.b]+'<small>'+g.ids.length+'</small>','','aria-pressed="'+(chosen===g.b)+'"')).join('')+'</div>'
function groupsOf(list){
 const by=new Map()
 for(const i of list){const b=data.text(i).b;if(!by.has(b))by.set(b,[]);by.get(b).push(i)}
 return SHELF.filter(b=>by.has(b)).map(b=>({b,ids:by.get(b)}))
}
const resultRows=ids=>ids.map(id=>row(data.index(id))).join('')
const sourceRow=i=>btn('select:'+i,book(i)+info(T.titles[i],amount(i)+' · '+T.contents)+ico('right'),'hs-item ds-item')
const amount=b=>T.amount(b,data.size(b))
// the books of a collection
function chapterRows(){
 const names=data.chapters(scope)
 return data.parts(scope).map(([ch,from,to])=>{
  const c=names[ch]
  let low=Infinity,high=0
  if(scope<3)for(let i=from;i<to;i++){const n=parseInt(data.num(i));if(n<low)low=n;if(n>high)high=n}
  const what=scope<3?T.hadiths(to-from)+' · '+T.range(low,high):T.passages(to-from)
  return btn('chapter:'+ch,'<span class="result-no">'+(c.no||'·')+'</span>'+info(c.name,what)+ico('right'),'hs-item ds-item ds-chapter')
 }).join('')
}
// Long lists grow while scrolling, so opening them is instant.
let growing=null
function grow(tray,list,rows,grouped=false){
 growing?.disconnect();growing=null
 const box=tray.querySelector('.ds-list'),end=tray.querySelector('.ds-end')
 tray.list=list;tray.shown=0
 const add=n=>{
  const part=list.slice(tray.shown,tray.shown+n)
  box.insertAdjacentHTML('beforeend',part.map(i=>row(i,grouped)).join(''));tray.shown+=part.length
  if(tray.shown>=list.length){growing?.disconnect();growing=null;if(end.dataset.text)end.textContent=end.dataset.text}
 }
 add(rows)
 if(tray.shown<list.length){
  growing=new IntersectionObserver(seen=>{
   if(!seen.some(x=>x.isIntersecting))return
   add(30)
   if(growing){growing.unobserve(end);growing.observe(end)}
  },{root:$('.hs-page'),rootMargin:'1100px 0px'})
  growing.observe(end)
 }
}
function sectionHead(title,action=''){
 return '<div class="list-intro"><h2>'+title+'</h2>'+action+'</div>'
}
const chips=list=>'<div class="hs-chipline ds-chips">'+list.map(x=>btn('try:'+x,x)).join('')+'</div>'
function suggestions(){
 const viewAll=history.length>4?btn('history',T.all+ico('right')):''
 return sectionHead(T.tryOut)+chips(T.examples)+(history.length?sectionHead(T.recent,viewAll)+resultRows(history.slice(0,4)):'')
}
function noHit(found){
 let head=T.noHit,text=T.noHitText
 if(found.kind==='link')text=T.linkText
 else if(found.kind==='number'){
  const b=found.ref?found.ref.b:scope
  head=T.noNumber
  if(b>=0&&b<3){const [a,z]=data.range(b);let top=0;for(let i=a;i<z;i++)top=Math.max(top,parseInt(data.num(i)));text=T.upTo(T.titles[b],top)}
  else text=T.checkNumber
 }
 return empty('search',head,text,scope>=0?btn('expandScope',T.everywhere,'search-other'):'')+sectionHead(T.tryOut)+chips(T.examples)
}
function liveStatus(text){
 const node=$('.sr-status')
 if(node&&node.textContent!==text)node.textContent=text
}
const frontMark=d=>ui+d.id+tongue(d)
// The address of a text: the page address plus # and the id of the text (copied with the text, opened again on arrival)
const linkOf=id=>location.origin+location.pathname+'#'+id
function syncLink(id){
 const h=id?'#'+id:''
 if(location.hash===h||!id&&!location.hash)return
 try{window.history.replaceState(null,'',location.pathname+location.search+h)}catch{}
}
const arrival=location.hash   // read before the first screen is drawn, which clears it
function openLinked(hash=location.hash){
 let id=''
 try{id=decodeURIComponent(hash.slice(1))}catch{}
 if(!/^\w{1,12}$/.test(id)||!pick(id))return
 if(!sheet.hidden)closeSheet(true)
 if(!layer.hidden)collapseLong()
 if(tab!==0||screen!=='tab'||!$('.ds-input'))goTab(0)
 if($('.ds-input'))chooseHit(id)
}
function showDirect(text,commit=false,force='',rows=40){
 const input=$('.ds-input')
 if(!input)return
 clearTimeout(recentTask);clearTimeout(debounce)
 const tray=$('.ds-matches'),now=$('.wh-current'),note=$('.ds-note')
 directText=text;chosen=force
 $('.ds-reset').hidden=!text
 if(input.value!==text)input.value=text
 const query=text.trim()
 if(!force&&query!==onlyFor){only=-1;onlyFor=query}   // a new search starts with the best book again (opening a text from the list keeps the choice for the way back)
 let found
 if(force){found={list:[data.index(force)],one:true};asked=trail?.asked||null}
 else{
  trail=null
  found=query?lookup(query):scope===4?{list:[data.range(4)[0]],one:true}:scope>=0?{list:[],kind:'browse'}:discover?{list:[],kind:'start'}:{list:[index],one:true}
  asked=found.terms?{terms:found.terms,lang:found.lang,text:query}:null
 }
 view=asked&&asked.lang!=='ar'&&asked.text!==plain?asked.lang:''
 // a search by words shows the text in the language of the search, so the found words can be seen
 if(asked)arFront=asked.lang==='ar'
 if(!found.one&&(found.list.length!==1||found.open||found.cols?.length)){
  const mark=[ui,scope,chapter,found.kind,query,view||lang,only,found.kind==='start'?history.slice(0,5).join():''].join('|')
  const entered=tray.hidden
  now.hidden=true;tray.hidden=false;note.innerHTML=''
  if(tray.mark!==mark||rows>tray.shown){
   tray.mark=mark;tray.list=[];tray.shown=0;tray.label=null
   growing?.disconnect();growing=null
   const list=found.list,count=found.count||list.length
   // a book that the search names stands first, with a heading of its own, so it is clear what it is
   const heads=found.cols?.length?sectionHead(found.cols.length>1?T.booksHead:T.bookHead)+found.cols.map(sourceRow).join(''):''
   if(found.kind==='start'||found.kind==='short')tray.innerHTML=suggestions()
   else if(found.kind==='wait')tray.innerHTML=small(T.preparing)
   else if(found.kind==='browse'&&chapter<0){
    const n=data.parts(scope).length
    tray.innerHTML=sectionHead(scope<3?T.volumes(n):T.chapters(n))+chapterRows()
   }else if(found.kind==='browse'){
    const [,from,to]=data.parts(scope).find(p=>p[0]===chapter),name=data.chapters(scope)[chapter].name
    const b=scope,ch=chapter
    tray.label=()=>data.chapters(b)[ch].name
    tray.innerHTML=sectionHead(str(name),btn('chapters',scope<3?T.allVolumes:T.allChapters))+'<div class="ds-list"></div><div class="ds-end"></div>'
    grow(tray,Array.from({length:to-from},(_,i)=>from+i),rows)
   }else if(!list.length)tray.innerHTML=heads||noHit(found)
   else{
    const what=()=>found.kind==='number'?(found.ref&&!found.open?title(data.text(list[0]))+' '+found.ref.n+': '+T.versions(list.length):T.hits(list.length)):T.hits(count)
    tray.label=()=>found.kind==='text'?T.hitsFor(what(),brief(query,24)):what()
    if(found.all){
     const groups=groupsOf(list),chosen=groups.some(g=>g.b===only)?only:data.text(list[0]).b   // until the person chooses: the book of the best result
     // what the person sees is named: the book (if any), the texts that contain the word, the language of their words
     const tongueNote=asked&&asked.lang!==ui&&T.shownIn[asked.lang]?'<p class="ds-tongue">'+T.shownIn[asked.lang]+'</p>':''
     // one book at a time: its results as a long list that grows while scrolling
     tray.innerHTML=heads+sectionHead(T.foundIn(count))+tongueNote+lensRow(groups,chosen)+'<div class="ds-list"></div><div class="ds-end"'+(count>list.length?' data-text="'+T.best(list.length)+'"':'')+'></div>'
     grow(tray,groups.find(g=>g.b===chosen).ids,rows,groups.length>1)
    }else{
     tray.innerHTML=heads+sectionHead(what())+'<div class="ds-list"></div><div class="ds-end"'+(count>list.length?' data-text="'+T.best(list.length)+'"':'')+'></div>'
     grow(tray,list,rows)
    }
   }
  }
  if(entered)fresh(tray)
  liveStatus(!query?'':T.hits(found.count||found.list.length))
  refreshMini()
  if(commit)input.blur()
  return
 }
 const i=found.list[0],d=data.text(i)
 const mark=frontMark(d)
 const changed=now.hidden||now.dataset.track!==mark
 index=i
 syncLink(query||force?d.id:'')
 const ref=found.ref
 note.innerHTML=trail?btn('toTrail',ico('back')+'<span>'+str(trail.label())+'</span>','ds-correct ds-trail'):
  ref?.fuzzy?btn('acceptName',ico('search')+T.didYouMean(T.short[d.b]+' '+d.n)+ico('right'),'ds-correct'):
  ref?.link?'<div class="ds-link">'+ico('check')+T.linkFound(T.short[d.b]+' '+d.n)+'</div>':''
 tray.hidden=true;now.hidden=false
 if(changed){
  now.dataset.track=mark
  now.innerHTML=frontPlayer(d)+excerpt(d)
  if(query)fresh(now)
 }else $('.wh-reader').outerHTML=excerpt(d)
 fitPreview()
 liveStatus(title(d)+' · '+details(d))
 refreshMini();progress()
 if(query||force){
  const save=()=>{if(currentPage().id===d.id&&directText===text&&screen==='tab'&&tab===0)remember(d.id)}
  if(commit)save();else recentTask=setTimeout(save,1250)
 }
 if(commit)input.blur()
}
// the excerpt on the first screen shows as many lines as fit above the bottom bar (the CSS number is the most)
function fitPreview(){
 const box=$('.wh-current:not([hidden]) .wh-reader'),more=box?.querySelector('.wh-more'),chain=box?.querySelector('.wh-chain'),dock=$('.hs-dock nav'),page=$('.hs-page')
 if(chain)chain.hidden=true
 // with the keyboard open the dock is hidden and the CSS keeps three lines; fitted again when it closes
 if(!box||!more||!dock||!page||!dock.offsetHeight||display.classList.contains('ds-keyboard'))return
 // measured where the card comes to rest: a new card still slides in for a moment (fresh)
 let lift=0
 for(let e=box;e&&e!==page;e=e.parentElement){const t=getComputedStyle(e).transform;if(t&&t!=='none')lift+=new DOMMatrix(t).m42}
 const room=el=>el.getBoundingClientRect().bottom-lift+page.scrollTop<=dock.getBoundingClientRect().top-14
 if(box.classList.contains('lr-preview')){
  box.style.removeProperty('--lines')
  let lines=parseInt(getComputedStyle(box).getPropertyValue('--lines'))||12
  while(lines>2&&!room(more))box.style.setProperty('--lines',--lines)
 }
 // the text comes first: the narrators only where all of them fit below the buttons
 if(chain){chain.hidden=false;if(!room(chain))chain.hidden=true}
}
// the chains come a little after the first screen
addEventListener('hadith-ready',()=>{
 const box=$('.wh-current:not([hidden]) .wh-reader')
 if(!box||box.querySelector('.wh-chain'))return
 box.insertAdjacentHTML('beforeend',isnad(currentPage()))
 fitPreview()
})
addEventListener('resize',()=>fitPreview())
document.fonts?.ready.then(()=>fitPreview())
function chooseHit(id){
 const d=pick(id),tray=$('.ds-matches'),page=$('.hs-page')
 if(tray&&!tray.hidden)trail=tray.label?{text:directText,scroll:page.scrollTop,rows:tray.shown,list:tray.list,label:tray.label,asked,scope,chapter}:null
 discover=false
 showDirect(fieldFor(d),true,id)
 page.scrollTop=0
}
function toTrail(){
 const t=trail
 if(!t)return
 chosen=''
 showDirect(t.text,false,'',Math.max(40,t.rows))
 $('.hs-page').scrollTop=t.scroll
}
function searchFor(text){discover=false;showDirect(text,true);$('.hs-page').scrollTop=0}
function openChapter(ch){
 chapterTop=$('.hs-page').scrollTop
 chapter=ch;showDirect('',true);$('.hs-page').scrollTop=0
}
function closeChapter(){chapter=-1;showDirect('',true);$('.hs-page').scrollTop=chapterTop}
function searchFocus(){
 const el=$('.ds-input')
 if(el)el.focus({preventScroll:true})
}
function doneSearch(){
 const input=$('.ds-input')
 if(!input)return
 discover=false
 showDirect(input.value,true,chosen)
 updateKeyboard()
}
function updateKeyboard(){
 const v=window.visualViewport
 const inset=v?Math.max(0,innerHeight-v.height-v.offsetTop):0
 const open=!!$('.ds-input:focus')&&inset>100
 const was=display.classList.contains('ds-keyboard')
 display.classList.toggle('ds-keyboard',open)
 display.style.setProperty('--ds-bottom',(open?inset:0)+'px')
 if(was&&!open)fitPreview()
}
host.addEventListener('focusin',ev=>{
 if(ev.target.matches('.ds-input')){
  $('.hs-page').scrollTop=0
  if(!ev.target.value&&!discover&&scope<0){discover=true;showDirect('')}
  display.classList.add('in-search')
 }
 updateKeyboard()
})
host.addEventListener('focusout',ev=>{
 if(!ev.target.matches('.ds-input'))return
 requestAnimationFrame(()=>{
  if($('.ds-input:focus'))return
  updateKeyboard()
  display.classList.remove('in-search')
 })
})
window.visualViewport?.addEventListener('resize',updateKeyboard)
host.addEventListener('input',ev=>{
 const field=ev.target
 if(!field.matches('.ds-input')||ev.isComposing)return
 clearTimeout(debounce);clearTimeout(recentTask)
 const value=field.value
 chosen='';directText=value;discover=!value.trim()
 debounce=setTimeout(()=>{if(field.isConnected&&field.value===value){showDirect(value);$('.hs-page').scrollTop=0}},value?110:0)
})
host.addEventListener('compositionend',ev=>{if(ev.target.matches('.ds-input'))showDirect(ev.target.value)})
host.addEventListener('click',ev=>{
 if(ev.target.closest('.hd-find')&&!ev.target.closest('button,input'))searchFocus()
})

// The Arabic text stays folded until somebody wants to read it.
const arabicHTML=d=>(original?'<div class="lr-language"><h3>'+T.arabic+'</h3>'+btn('arabic:0',T.hideArabic+ico('down'),'lr-jump','aria-expanded="true"')+'</div>':
 btn('arabic:1',T.showArabic+ico('down'),'lr-unfold','aria-expanded="false"'))+'<div lang="ar" dir="rtl"'+(original?'':' hidden')+'>'+(d.more?.a?'<p class="lr-sanad">'+str(d.more.a)+'</p>':'')+paragraphHTML(d,'ar')+'</div>'
const arabicSize=()=>original?$('.lr-ar [lang=ar]').offsetHeight:0
function foldArabic(on){
 const box=$('.lr-ar')
 if(!box||original===on)return
 original=on
 box.classList.toggle('lr-folded',!on)
 box.innerHTML=arabicHTML(pick(reader))
 readProgress()
 if(on)anim(box.querySelector('[lang=ar]'),[{opacity:0},{opacity:1}],260)
}
function unfoldArabic(on){
 const sc=$('.lr-scroll'),box=$('.lr-ar')
 if(!sc||!box)return
 followVoice=false
 foldArabic(on)
 box.querySelector('button').focus({preventScroll:true})
 // show as much of it as fits, but never scroll past its beginning
 const top=on?Math.min(box.offsetTop,box.offsetTop+box.offsetHeight-sc.clientHeight*.94):Math.min(sc.scrollTop,box.offsetTop)
 if(on?top>sc.scrollTop:top<sc.scrollTop)sc.scrollTo({top,behavior:reduce?'instant':'smooth'})
}
function toArabic(instant=false){
 const sc=$('.lr-scroll'),box=$('.lr-ar')
 if(!sc||!box)return
 foldArabic(true)
 sc.scrollTo({top:box.offsetTop,behavior:reduce||instant?'instant':'smooth'})
}
function readProgress(){
 const sc=$('.lr-scroll')
 if(!sc)return
 const total=Math.max(sc.scrollHeight-sc.clientHeight,1)
 const ratio=Math.max(0,Math.min(1,sc.scrollTop/total))
 places.set(reader,clamp01(sc.scrollTop/Math.max(total-arabicSize(),1)))   // next time the Arabic text is folded again
 const thumb=$('.lr-thumb')
 const fraction=sc.clientHeight/sc.scrollHeight
 thumb.hidden=fraction>.99
 thumb.style.height=(fraction*95)+'%'
 thumb.style.top=(2.5+ratio*95*(1-fraction))+'%'
 $('.lr-progress i').style.transform='scaleX('+ratio+')'
}
function openLong(id,play=false,part='resume'){
 if(!layer.hidden)return
 const d=pick(id)
 clearTimeout(recentTask)
 if(!(tab===0&&screen==='tab'&&$('.wh-current:not([hidden])')&&currentPage().id===id)){asked=null;view=''}
 opener=document.activeElement
 if(current&&current!==id)stop()
 reader=id;remember(id)
 original=part==='ar'||asked?.lang==='ar'
 clearTimeout(toastID);$('.hs-note').classList.remove('hs-shown')
 const head='<div class="lr-grip" aria-hidden="true"></div><header class="lr-top">'+book(d.b)+
 '<div class="lr-meta"><h2>'+title(d)+'</h2><span>'+(d.n?where(d)+'<span class="chapter"> · '+d.at.split(',')[0]+'</span>':d.at)+'</span></div>'+favBtn(d)+rb('collapse','close',T.close,'lr-x')+'</header><div class="lr-progress"><i></i></div>'
 const text='<div class="lr-body"><div class="lr-scroll" role="region" aria-label="'+T.reading+'">'+readerText(d)+'</div><div class="lr-thumb" aria-hidden="true"></div></div>'
 const bottom='<div class="lr-footer">'+footer(d)+'</div>'
 layer.innerHTML='<section class="lr-pane" role="dialog" aria-modal="true" aria-label="'+title(d)+' · '+where(d)+'">'+head+text+bottom+'</section>'
 settle()
 layer.hidden=false
 pages.inert=dock.inert=true
 display.classList.add('lr-open')
 const sc=$('.lr-scroll')
 sc.addEventListener('scroll',readProgress,{passive:true})
 if(typeof ResizeObserver==='function'){
  const ro=new ResizeObserver(()=>{if(sc.isConnected)readProgress();else ro.disconnect()});sc.ro=ro
  ro.observe(sc)
 }
 const narrators=part==='chain'&&$('.lr-chain')
 if(part==='ar')toArabic(true)
 // from the narrators on the first screen: the list is open and in view
 else if(narrators){narrators.open=true;sc.scrollTop=Math.max(0,Math.min(narrators.offsetTop-13,sc.scrollHeight-sc.clientHeight))}
 else sc.scrollTop=(places.get(id)||0)*(sc.scrollHeight-sc.clientHeight-arabicSize())
 prepareReading(sc,part)
 readProgress()
 $('.lr-x').focus({preventScroll:true})
 if(play)toggle(id)
 refreshMini();progress()
 anim(layer,[{opacity:0},{opacity:1}],215)
 anim($('.lr-pane'),[{transform:'translateY(103%)'},{transform:'translateY(0)'}],460,'cubic-bezier(.21,.88,.25,1)')
}
function collapseLong(){
 if(layer.hidden||outgoing)return
 outgoing=true
 readProgress()
 const panel=$('.lr-pane')
 const start=getComputedStyle(panel).transform
 display.classList.remove('lr-open')
 const done=()=>{
  $('.lr-scroll').ro?.disconnect();outgoing=false;layer.hidden=true;layer.innerHTML=''
  settle();pages.inert=false
  if(tab===2||screen==='history')render(0,$('.hs-page').scrollTop)
   else if($('.wh-current:not([hidden])')&&currentPage().id===reader&&$('.wh-reader')){
    if($('.wh-current').dataset.track!==frontMark(currentPage()))render(0,$('.hs-page').scrollTop)
   }
   if($('.wh-current:not([hidden])')&&currentPage().id===reader&&$('.lr-expand')){
    const c=$('.lr-expand')
    const label=readLabel(currentPage())
    c.innerHTML=ico('book')+label+ico('right')
    c.setAttribute('aria-label',label)
   }
  updateNav();refreshMini();progress()
  if(opener?.isConnected&&!opener.matches('input'))opener.focus({preventScroll:true})
  opener=null
 }
 const motion=anim(panel,[{transform:start},{transform:'translateY(104%)'}],300,'cubic-bezier(.41,.05,.79,.53)')
 anim(layer,[{opacity:1},{opacity:0}],300,'ease-in')
 if(motion)motion.onfinish=done;else done()
}
layer.addEventListener('pointerdown',e=>{
 if(e.target.closest('button')||!e.target.closest('.lr-grip,.lr-top')||!e.isPrimary||outgoing)return
 drag={y:e.clientY,at:performance.now(),id:e.pointerId}
 layer.setPointerCapture(e.pointerId)
})
layer.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 const dy=Math.max(0,e.clientY-drag.y)
 $('.lr-pane').style.transform='translateY('+dy+'px)'
})
function endDrag(e){
 if(!drag||drag.id!==e.pointerId)return
 const dy=e.clientY-drag.y,elapsed=performance.now()-drag.at
 drag=null
 if(e.type==='pointerup'&&(dy>82||dy>28&&dy/elapsed>.42)){collapseLong();return}
 const pane=$('.lr-pane')
 if(!pane)return
 const start=pane.style.transform
 pane.style.transform=''
 if(start)anim(pane,[{transform:start},{transform:'none'}],340)
}
layer.addEventListener('pointerup',endDrag)
layer.addEventListener('pointercancel',endDrag)
layer.addEventListener('click',ev=>{if(ev.target===layer&&!drag&&ev.target===ev.currentTarget&&ev.clientY<$('.lr-pane').getBoundingClientRect().top)collapseLong()})
host.addEventListener('keydown',e=>{
 if(layer.hidden||!sheet.hidden)return
 const sc=$('.lr-scroll')
 if(e.key==='Tab'){
  const keys=all('.lr-layer button, .lr-layer a, .lr-layer input')
  if(e.shiftKey&&document.activeElement===keys[0]){e.preventDefault();keys.at(-1).focus()}
  else if(!e.shiftKey&&document.activeElement===keys.at(-1)){e.preventDefault();keys[0].focus()}
 }
 if(e.target.matches('input'))return
 const shift={PageUp:-.87*sc.clientHeight,PageDown:.87*sc.clientHeight,Home:-sc.scrollHeight,End:sc.scrollHeight,ArrowDown:55,ArrowUp:-55}[e.key]
 if(shift){followVoice=false;e.preventDefault();sc.scrollBy({top:shift,behavior:reduce?'instant':'smooth'})}
})

function readerText(d){
 const l=tongue(d),more=d.more
 // the language follows the program (button RU/DE); named only when the text is in the other language or an excerpt
 const languages=d.excerpt||l!==ui?'<h3>'+(d.excerpt?T.excerptOf:T.only[l])+'</h3>':''
 const brief=more.s&&l==='de'&&ui==='de'&&d.de.length>700?'<div class="lr-brief"><h3>'+T.brief+'</h3><p>'+str(more.s)+'</p>'+(more.p?.length?'<ul>'+more.p.map(x=>'<li>'+str(x)+'</li>').join('')+'</ul>':'')+'</div>':''
 const weak=d.weak?'<div class="lr-weak"><em class="hs-weak">'+T.weak+'</em><span>'+T.weakWhy+'</span></div>':''
 // the narrators by name where they are translated; the chain in Arabic stands before the Arabic text, as in the book
 const chain=more.c?'<details class="lr-chain"><summary><span>'+T.chain+'</span>'+ico('down')+'</summary><ol class="lr-isnad">'+more.c.map(x=>'<li>'+str(x)+'</li>').join('')+'</ol></details>':''
 const facts=[d.n?d.at:'',d.kind&&d.b===3?d.kind+(d.source?' · '+d.source:''):'',d.grade?T.graded(d.grade):'',borrowed(d)?'':about(d),missing(d)].filter(Boolean)
 const lent=borrowed(d)?'<a class="cursor-interaction" href="https://isnad.link" target="_blank" rel="noopener noreferrer">'+T.isnad+' '+ico('external')+'</a>':''
 return '<div class="lr-de"><h2>'+str(d.topic)+'</h2><div class="lr-credit">'+credit(d)+'</div>'+weak+brief+
 '<div class="lr-language">'+languages+btn('jump:ar',T.toOriginal+ico('down'),'lr-jump')+'</div><div lang="'+l+'">'+paragraphHTML(d,l)+'</div></div>'+
 '<div class="lr-ar'+(original?'':' lr-folded')+'">'+arabicHTML(d)+'</div>'+chain+
 '<div class="lr-source">'+(d.url?'<a class="cursor-interaction" href="'+d.url+'" target="_blank" rel="noopener noreferrer">'+(d.b===5||d.b===9?T.arabicFrom:d.b>5?T.arabicWiki:T.source)+' '+ico('external')+'</a>':'')+lent+facts.map(x=>'<small>'+str(x)+'</small>').join('')+'</div>'
}
function paragraphHTML(d,l){
 const speech=l!=='ar'&&track(d.id).cue&&track(d.id).lang===l
 // the text keeps its own paragraphs; the passages the voice reads run on inside them
 const blocks=d.raw(l).split(/\n+/).map(b=>b.trim()).filter(Boolean).map(b=>voice.split(b,l).map(t=>data.signs(t,l)))
 // cut exactly like the spoken text, so every passage can be tapped
 const same=speech&&track(d.id).cue.length===blocks.flat().length
 let i=0
 return blocks.map(b=>'<p>'+b.map(t=>{
  const text=highlight(t,l),k=i++
  return same?'<span class="tp-pass cursor-interaction" role="button" tabindex="0" data-do="speak:'+k+'" aria-label="'+T.from(k+1)+' '+str(t)+'">'+text+'</span>':text
 }).join(' ')+'</p>').join('')
}
function setTongue(l){
 if(tongue(pick(reader))===l)return
 if(current===reader)stop(true)
 lang=l;view='';persist()
 const d=pick(reader),sc=$('.lr-scroll')
 sc.innerHTML=readerText(d);sc.scrollTop=0;sc.dataset.voice=''
 $('.lr-footer').innerHTML=footer(d)
 followVoice=true
 readProgress();refreshMini();progress()
 $('.lr-tongue [aria-pressed=true]')?.focus({preventScroll:true})
}
const footer=d=>player(d).slice(0,-6)+rb('share','share',T.share,'lr-share')+'</div>'
let followVoice=false
function prepareReading(sc,part){
 const manual=()=>{followVoice=false}
 for(const event of ['pointerdown','wheel','touchstart'])sc.addEventListener(event,manual,{passive:true})
 followVoice=part!=='ar'&&sc.scrollTop<$('.lr-ar').offsetTop-sc.clientHeight*.2
 const mark=sc.querySelector('mark')
 if(mark&&sc.scrollHeight-sc.clientHeight>64&&(part==='resume'&&(!places.get(reader)||lastTerms.get(reader)!==asked?.text)||part==='ar'&&mark.closest('.lr-ar'))){
  const node=mark.closest('.tp-pass,p')
  sc.scrollTop=Math.max(0,node.offsetTop-13)
  if(mark.closest('.lr-ar'))followVoice=false
 }
 lastTerms.set(reader,asked?.text)
}
function sayFrom(i){
 const cue=track(reader).cue
 if(!cue||!Number.isFinite(cue[i]))return
 if(window.getSelection?.()?.toString().trim()&&window.getSelection().anchorNode?.parentElement?.closest('.tp-pass'))return
 followVoice=true
 loadTrack(reader)
 audio.currentTime=track(reader).cue[i]+.01
 if(audio.paused)toggle(reader)
 progress()
}
function syncVoice(s){
 if(layer.hidden||!track(reader).cue)return
 const sc=$('.lr-scroll')
 if(!sc)return
 const cues=track(reader).cue
 const ready=s>0||current===reader&&!audio.paused||scrubbing?.id===reader
 const i=ready?cues.reduce((a,t,k)=>s>=t?k:a,0):-1
 const status=String(i)+(scrubbing?'seek':audio.paused?'pause':'on')
 if(status===sc.dataset.voice)return
 sc.dataset.voice=status
 const label=$('.lr-footer .hs-times span:nth-child(2)')
 label.textContent=i<0?T.tap:T.part(i+1,cues.length)
 const passages=all('.lr-scroll .tp-pass')
 // marked only while the voice reads (or the position is dragged); paused, the text stays plain
 const lit=current===reader&&!audio.paused||scrubbing?.id===reader?i:-1
 passages.forEach((el,k)=>{
  if(k===lit)el.setAttribute('aria-current','true')
  else el.removeAttribute('aria-current')
 })
 const active=passages[i]
 if(!active||!followVoice||scrubbing||audio.paused)return
 const top=active.offsetTop-sc.scrollTop
 if(top<0||top+active.offsetHeight>sc.clientHeight-12){
  sc.scrollTo({top:Math.max(0,active.offsetTop-sc.clientHeight*.13),behavior:reduce?'instant':'smooth'})
 }
}


const clamp01=x=>Math.min(1,Math.max(0,x))
const bell=x=>Math.exp(-x*x)
const surfaces=new WeakMap()
let scrubbing=null,settleFrame=0
function newSurface(canvas,track){
 const ctx=canvas.getContext('2d')
 const state={ctx,track,prev:-1,depth:0,amp:0,phase:0,lastPos:-1,lastPlaying:false,pressAt:0,releaseAt:0,px:.5,v:0}
 surfaces.set(canvas,state)
 return state
}
// the recording or the voice for a text; while something plays it keeps its language
const track=id=>id===current&&audio.track?audio.track:voice.track(pick(id),tongue(pick(id)))
const heldAt=id=>positions.get(track(id).key)||0
function drawFlow(){
 const slider=$('.tp-field')
 if(!slider||slider.closest('[hidden]'))return
 const d=currentPage(),song=track(d.id)
 let state=surfaces.get(slider)
 if(!state||state.track!==song)state=newSurface(slider,song)
 const held=scrubbing?.id===d.id
 const here=d.id===current
 const pos=held?scrubbing.value*song.sec:here?audio.currentTime||0:heldAt(d.id)
 const on=here&&!audio.paused&&!held
 const now=performance.now()
 if(state.lastPos===pos&&state.lastPlaying===on&&!held&&!state.held&&!state.moving&&!(state.hidden&&layer.hidden))return
 const dt=state.prev>=0?Math.min(.055,Math.max(0,(now-state.prev)*.001)):.016
 state.prev=now
 if(held&&!state.held)state.pressAt=now
 if(!held&&state.held)state.releaseAt=now
 if(!state.lastPlaying&&on)state.playAt=now
 state.held=held;state.lastPlaying=on;state.lastPos=pos
 const frac=clamp01(pos/song.sec)
 const damp=(a,b,t)=>reduce?b:b+(a-b)*Math.exp(-dt/t)
 const pulse=on&&!reduce?voice.beat(pos):0
 state.amp=damp(state.amp,pulse,pulse>state.amp?.076:.21)
 state.depth=damp(state.depth,held?1:0,held?.052:.125)
 const aim=.5
 const count=Math.ceil(dt*160)
 if(reduce){state.px=.5;state.v=0}
 else for(let j=0;j<count;j++){
  const step=dt/count,freq=held?28:13
  state.v+=((aim-state.px)*freq*freq-1.42*freq*state.v)*step
  state.px+=state.v*step
 }
 const depth=state.depth,amp=state.amp
 if(!reduce)state.phase+=dt*(on?.58+amp*.36:depth*.55+amp*.35)
 state.moving=!reduce&&(on||Math.abs(depth-Number(held))>.002||amp>.003||Math.abs(aim-state.px)>.002||Math.abs(state.v)>.003)

 paintSeek(slider,state,frac,false)
 if(!on&&state.moving&&!settleFrame)settleFrame=requestAnimationFrame(()=>{settleFrame=0;drawFlow()})
}
function paintSeek(canvas,state,f,soft){
 const ctx=state.ctx
 ctx.setTransform(3,0,0,3,0,0)
 ctx.clearRect(0,0,360,68)
 const left=21,right=339
 const x=left+(right-left)*f
 const push=reduce?0:state.depth
 const mid=soft?35:41
 const lift=soft?push*6:5+push*13+(reduce?0:state.amp*12)
 const width=soft?26:31+push*9
 const h=soft?3.5:2.3
 const y=mid-lift
 const fill=(a,b,c,thickness)=>{
  if(b<=a)return
  ctx.lineWidth=thickness
  ctx.strokeStyle=c;ctx.lineCap='round';ctx.lineJoin='round'
  ctx.beginPath()
  for(let t=a;t<b+1;t++){
   const u=Math.min(b,t),z=mid-lift*bell((u-x)/width)
   if(t===a)ctx.moveTo(u,z);else ctx.lineTo(u,z)
  }
  ctx.stroke()
 }
 if(!soft){
  const pool=ctx.createRadialGradient(x,y,0,x,y,58)
  pool.addColorStop(0,'rgba(151,212,255,'+(.34+.22*push)+')')
  pool.addColorStop(1,'rgba(85,167,255,0)')
  ctx.fillStyle=pool;ctx.fillRect(0,0,360,68)
  ctx.globalCompositeOperation='destination-in'
  const feather=ctx.createLinearGradient(0,0,0,68)
  feather.addColorStop(0,'transparent');feather.addColorStop(.33,'black')
  feather.addColorStop(.67,'black');feather.addColorStop(1,'transparent')
  ctx.fillStyle=feather;ctx.fillRect(0,0,360,68);ctx.globalCompositeOperation='source-over'
  for(let i=0;i<41;i++){
   const tx=left+(right-left)*i/40
   const near=bell((tx-x)/36)
   ctx.fillStyle='rgba(204,229,255,'+((i%5===0?.52:.29)*(1-.8*near))+')'
   ctx.beginPath();ctx.arc(tx,mid+11+push*1.5,i%5===0?1.18:.82,0,Math.PI*2);ctx.fill()
  }
 }
 const future=ctx.createLinearGradient(x,0,x+(soft?16:65),0)
 future.addColorStop(0,soft?'#e7f2ff63':'#bde6ff')
 future.addColorStop(1,soft?'#e7f2ff47':'#c3d8f653')
 const past=ctx.createLinearGradient(left,0,x+1,0)
 past.addColorStop(0,soft?'#c5edff':'#8fc9ff')
 past.addColorStop(1,'#f5fcff')
 fill(x,right,future,h+push*1.55)
 fill(left,x,past,h+push*1.55)
 const r=(soft?4.7:5.7)+(reduce?0:push*2.35)
 ctx.beginPath();ctx.fillStyle=soft?'#f1f8ff':'#f5fbff'
 ctx.shadowColor='#65c9ff';ctx.shadowBlur=soft?13:24
 const aspect=canvas.clientWidth/Math.max(1,canvas.clientHeight)*68/360
 ctx.ellipse(x,y,r,r*aspect,0,0,Math.PI*2);ctx.fill()
 ctx.shadowBlur=0
}
function frontPlayer(d){
 const song=track(d.id)
 const tools='<div class="wh-tools">'+btn('sendcard',ico('share'),'hd-fav','aria-label="'+T.share+'"')+favBtn(d)+'</div>'
 const main=scope<0||d.b>2?title(d):brief(d.topic,54)
 const meta=scope<0||d.b>2?brief(details(d),88):where(d)
 const heading=btn('read:'+d.id,'<h2>'+main+'</h2><span>'+meta+'</span>','hd-track','aria-haspopup="dialog"')
 const shuttle='<div class="wh-seek"><canvas class="tp-field" width="1080" height="204" aria-hidden="true"></canvas><span class="tp-bubble" aria-hidden="true"></span><input class="wh-range cursor-interaction" aria-label="'+T.position+'" type="range" min="0" max="1000" value="0"></div>'
 const timer='<div class="wh-seconds"><span>0:00</span><span>'+time(Math.round(song.sec))+'</span></div>'
 const lone=scope===4
 const controls=lone?'<div class="hd-knobs solo">'+playBtn(d,true)+'</div>':'<div class="hd-knobs">'+btn('song:-1',ico('prior'),'','aria-label="'+T.previous+'"')+playBtn(d,true)+btn('song:1',ico('next'),'','aria-label="'+T.next+'"')+'</div>'
 const line='<div class="tp-timing">'+shuttle+timer+'</div>'
 const top='<div class="tp-header">'+heading+tools+'</div>'
 return '<section class="hd-album tp-fokus" aria-label="'+T.player+'">'+top+line+controls+'</section>'
}
function scrubFeedback(){
 if(!scrubbing)return
 const {range,value,id}=scrubbing
 const sec=value*track(id).sec
 const bubble=range.parentElement.querySelector('.tp-bubble')
 if(bubble){
  bubble.textContent=time(sec)
  bubble.style.left=(Math.max(.115,Math.min(.885,value))*100)+'%'
 }
 progress()
}
function moveSeek(e){
 if(!scrubbing||scrubbing.pointer!==e.pointerId)return
 const {bounds}=scrubbing
 scrubbing.value=clamp01((e.clientX-bounds.left)/bounds.width)
 scrubFeedback()
}
function endSeek(e,cancel=false){
 if(!scrubbing||scrubbing.pointer!==e.pointerId)return
 if(!cancel)moveSeek(e)
 const {range,value,id,resume}=scrubbing
 scrubbing=null
 range.parentElement.classList.remove('tp-pressed')
 if(range.hasPointerCapture(e.pointerId))range.releasePointerCapture(e.pointerId)
 if(!cancel){
  loadTrack(id)
  audio.currentTime=value*(audio.duration||track(id).sec)
  if(!resume)refreshMini()
 }
 if(resume&&current===id)audio.play().catch(()=>refreshMini())
 progress()
}
host.addEventListener('pointerdown',e=>{
 const range=e.target.closest('.wh-range,.hs-wave input')
 if(!range||!e.isPrimary||e.button!==0||scrubbing)return
 e.preventDefault()
 const id=range.matches('.wh-range')?currentPage().id:reader
 const resume=current===id&&!audio.paused
 scrubbing={id,range,resume,bounds:range.getBoundingClientRect(),pointer:e.pointerId,value:0}
 if(resume)audio.pause()
 range.setPointerCapture(e.pointerId)
 range.parentElement.classList.add('tp-pressed')
 moveSeek(e)
})
host.addEventListener('pointermove',moveSeek)
host.addEventListener('pointerup',e=>endSeek(e))
host.addEventListener('pointercancel',e=>endSeek(e,true))
host.addEventListener('lostpointercapture',e=>endSeek(e,true))
host.addEventListener('keydown',e=>{
 if(!e.target.matches('.wh-range,.hs-wave input')||!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return
 e.preventDefault()
 const id=e.target.matches('.wh-range')?currentPage().id:reader
 loadTrack(id)
 const total=audio.duration||track(id).sec
 audio.currentTime=Math.max(0,Math.min(total,audio.currentTime+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1)*(e.shiftKey?5:1)))
 progress()
})
function liveFront(){
 const album=$('.hd-album')
 if(!album||album.closest('[hidden]'))return false
 const here=currentPage().id===current
 const on=here&&(!audio.paused||scrubbing?.resume)
 album.classList.toggle('audible',on)
 album.querySelector('.hs-play').setAttribute('aria-label',on?T.pause:T.play)
 drawFlow()
 return here
}
function syncFront(){
 const range=$('.wh-range')
 if(!range)return
 const d=currentPage()
 const song=track(d.id)
 const pos=scrubbing?.id===d.id?scrubbing.value*song.sec:current===d.id?audio.currentTime||0:heldAt(d.id)
 const fraction=Math.min(1,pos/song.sec)
 const total=time(Math.round(song.sec)),end=$('.wh-seconds span:last-child')
 if(end.textContent!==total)end.textContent=total
 const sec=time(pos)
 if($('.wh-seconds span').textContent!==sec)$('.wh-seconds span').textContent=sec
 range.value=Math.round(fraction*1000)
 range.setAttribute('aria-valuetext',sec)
 
 drawFlow()
}

function swapSong(step){
 const resume=!!current&&!audio.paused
 // through the list it was opened from, otherwise through the collection in printed order
 let next
 if(trail?.list?.length>1){
  const at=trail.list.indexOf(index)
  next=trail.list[(at+step+trail.list.length)%trail.list.length]
 }else{
  const [a,z]=data.range(currentPage().b)
  if(z-a<2)return
  next=a+(index-a+step+z-a)%(z-a)
 }
 const d=data.text(next)
 if(current)stop()
 chooseHit(d.id)
 if(resume)toggle(d.id)
 anim($('.wh-reader'),[{opacity:.18,transform:'translateX('+16*step+'px)'},{opacity:1,transform:'none'}],340)
}
function playBtn(d,light=false){
 const active=current===d.id&&!audio.paused
 return rb('play:'+d.id,active?'pause':'play',active?T.pause:T.playText(title(d)+' · '+where(d)),'hs-play'+(light||active?' hs-lit':''),'data-song="'+d.id+'"')
}
const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
function player(d){
 const song=track(d.id)
 return '<div class="hs-player hs-glass">'+playBtn(d,true)+'<div class="hs-wavebox"><div class="hs-wave"><canvas class="ds-mini" aria-hidden="true" width="1080" height="204"></canvas><input type="range" min="0" max="1000" value="0" aria-label="'+T.position+'" class="cursor-interaction"></div><div class="hs-times"><span>0:00</span><span>'+T.only[song.lang]+'</span><span>'+time(Math.round(song.sec))+'</span></div></div></div>'
}
function refreshMini(){
 const d=pick(current)
 mini.hidden=liveFront()||!d||screen!=='tab'||!layer.hidden||audio.paused&&!!$('.hd-landing')
 mini.className='hs-glass'
 if(!mini.hidden){
  if(mini.dataset.songid!==current)mini.innerHTML=btn('read:'+current,book(d.b)+info(title(d),where(d)),'hs-item')+playBtn(d,true)+rb('stop','close',T.stop,'hs-tiny')+'<div class="hs-bar"><i></i></div>'
  mini.dataset.songid=current
 }else{mini.dataset.songid='';mini.innerHTML=''}
 all('[data-song]').forEach(b=>{
  const on=b.dataset.song===current&&(!audio.paused||!!scrubbing?.resume)
  const icon=on?'pause':'play'
  if(b.dataset.icon!==icon){b.innerHTML=ico(icon);b.dataset.icon=icon}
  b.classList.toggle('hs-lit',on||!!b.closest('.hs-player,aside'))
  const t=pick(b.dataset.song)
  b.setAttribute('aria-label',on?T.pause:T.playText(title(t)+' · '+where(t)))
 })
}
function progress(){
 const playing=current||(!layer.hidden&&reader)
 const s=scrubbing?scrubbing.value*track(scrubbing.id).sec:current?audio.currentTime||0:reader&&!layer.hidden?heldAt(reader):0
 const f=scrubbing?scrubbing.value:playing?Math.min(1,s/track(playing).sec):0
 if($('.hs-wave')){
  const tiny=$('.hs-wave .ds-mini')
  if(tiny){
   const held=scrubbing?.range===tiny.nextElementSibling
   const scale=held&&!reduce?1:0
   const cache=tiny.frameState||(tiny.frameState={ctx:tiny.getContext('2d'),amp:0,depth:0,f:-1})
   if(cache.f!==f||cache.depth!==scale){
    cache.f=f;cache.depth=scale
    paintSeek(tiny,cache,f,false)
   }
  }
  $('.hs-wave input').value=f*1000
  $('.hs-wave input').setAttribute('aria-valuetext',time(s))
  $('.hs-times span').textContent=time(s)
  syncVoice(s)
 }
 syncFront();if($('.hs-bar i'))$('.hs-bar i').style.transform='scaleX('+f+')'
}
function loadTrack(id){
 if(current===id)return
 if(current)stop()
 const song=track(id)
 current=id;audio.load(song)
 if(positions.has(song.key))audio.currentTime=positions.get(song.key)
}
function stop(forget=false){
 const song=audio.track
 if(song){
  if(forget)positions.delete(song.key)
  else if(audio.currentTime>0&&!audio.ended&&audio.currentTime<song.sec-.25)positions.set(song.key,audio.currentTime)
 }
 current='';audio.unload();refreshMini();progress()
}
function toggle(id){
 if(current===id&&!audio.paused){audio.pause();return}
 loadTrack(id)
 audio.play().then(refreshMini).catch(e=>{
  if(e.name==='AbortError')return
  refreshMini()
  trouble(e.name)
 })
}
function trouble(why){
 announce(why==='NoVoice'?T.noVoice[audio.track?.lang==='ru'?'ru':'de']:why==='NoSpeech'?T.noSpeech:T.noSound,3600)
}
let progressLoop
function follow(){
 progress()
 if(!audio.paused)progressLoop=requestAnimationFrame(follow)
}
audio.ontimeupdate=progress
audio.onloadedmetadata=progress
audio.onpause=()=>{cancelAnimationFrame(progressLoop);refreshMini();progress()}
audio.onplay=()=>{refreshMini();cancelAnimationFrame(progressLoop);follow()}
audio.onended=()=>stop(true)
audio.ontrouble=trouble

function library(){
 // al-Buchari stays in one line
const lib=i=>btn('select:'+i,volume(i)+'<span>'+T.titles[i].replace(/\S+-\S+/,'<nobr>$&</nobr>')+'</span><small>'+amount(i)+'</small>','hd-cover')
 return '<h1 class="hs-title">'+T.nav[1]+'</h1><div class="wh-shelf">'+heading(T.collections)+'<div class="hd-books">'+[0,1,2].map(lib).join('')+'</div>'+heading(T.shelf)+'<div class="hd-books">'+BOOKS.map(lib).join('')+'</div></div>'
}
function backBar(label,right=''){
 return '<header class="hs-top">'+rb('back','back',T.back)+'<b>'+label+'</b>'+right+'</header>'
}
function favorites(){
 return '<h1 class="hs-title">'+T.nav[2]+'</h1>'+(fav.length?entries(fav.map(pick),true):empty('bookmark',T.noFavourites,T.noFavouritesText,btn('tab:0',T.toSearch,'hs-action')))
}
function timeline(){
 return backBar('',history.length?btn('erase',ico('trash')+T.erase,'hs-clear'):'')+'<h1 class="hs-title">'+T.past+'</h1>'+(history.length?entries(history.map(pick)):empty('clock',T.noPast,T.noPastText,btn('tab:0',T.toSearch,'hs-action')))
}

function entries(list,full=false){
 return list.map(d=>'<div class="hs-entry">'+btn('read:'+d.id,book(d.b)+info(title(d),details(d),full?'<span class="hs-ex" lang="'+tongue(d)+'">'+str(brief(shown(d).slice(lead(shown(d))),110))+'</span>':''),'hs-item')+playBtn(d)+'</div>').join('')
}
function showSources(){
 const list=[0,1,2,...BOOKS].map(i=>btn('select:'+i,book(i)+info(T.titles[i],T.authors[i]+' · '+amount(i))+ico(scope===i?'check':'right'),'hs-choice','aria-pressed="'+(scope===i)+'"')).join('')
 const reset=scope>=0?btn('expandScope',ico('search')+T.everywhere,'hs-action hs-soft'):''
 showSheet('sources',T.whereTo,list+reset)
}
function render(direction=0,restorePos=0){
 clearTimeout(recentTask);clearTimeout(debounce)
 clearTimeout(toastID);$('.hs-note').classList.remove('hs-shown')
 display.classList.remove('in-search','ds-keyboard')
 display.toggleAttribute('data-dim',screen==='history'||tab!==0)
 const body=screen==='history'?timeline():tab===1?library():tab===2?favorites():conceptFront()
 pages.innerHTML='<div class="hs-page">'+body+'</div>'
 const p=$('.hs-page')
 if($('.ds-input'))showDirect(directText,false,chosen)
 updateNav();refreshMini();progress()
 p.scrollTop=restorePos
 if(direction)anim(p,[{opacity:.42,transform:'translateX('+direction*14+'px)'},{opacity:1,transform:'none'}],285)
 else appear(p)
}
function goTab(to){
 if(screen==='tab')pageScroll[tab]=$('.hs-page').scrollTop
 const old=tab
 if(to===old&&screen==='tab'){
  $('.hs-page').scrollTo({top:0,behavior:reduce?'instant':'smooth'})
  if(to===0) {searchFocus();$('.ds-input').select()}
  return
 }
 tab=to;screen='tab';discover=false
 render(Math.sign(to-old),pageScroll[to])
}
function setScope(value){
 if(!sheet.hidden)closeSheet(true)
 if(tab!==0||scope<0){
  pageScroll[tab]=$('.hs-page').scrollTop
  origin={tab,text:directText,chosen,index,trail,discover,scroll:pageScroll[tab]}
 }
 scope=value;chapter=-1;tab=0;screen='tab'
 directText='';chosen='';trail=null;discover=true
 render(1)
}
function clearScope(everywhere=false){
 if(!sheet.hidden)closeSheet(true)
 const x=origin
 origin=null;scope=-1;chapter=-1;discover=false;screen='tab';trail=null
 tab=everywhere?0:x?.tab||0
 if(!everywhere){
  directText=x?.text||'';chosen=x?.chosen||'';trail=x?.trail||null
  index=x?.index??index
 }else chosen=''
 render(-1,everywhere?0:x?.scroll||0)
 if(everywhere&&!directText)searchFocus()
}
function goBack(){
 if(!sheet.hidden){closeSheet();return}
 if(!layer.hidden){collapseLong();return}
 if(screen==='history'){screen='tab';render(-1,pageScroll[tab]);return}
 if(tab!==0){goTab(0);return}
 if(trail){toTrail();return}
 if(scope>=0){
  if(scope!==4&&(directText||chosen)){showDirect('',true);return}
  if(chapter>=0){closeChapter();return}
  clearScope();return
 }
 if(directText||discover){discover=false;showDirect('',true);return}
}
const sheetHTML=(label,body)=>'<div role="dialog" aria-modal="true" aria-label="'+label+'" class="hs-sheet"><header><h2>'+label+'</h2>'+rb('dismiss','close',T.close)+'</header>'+body+'</div>'
function showSheet(kind,label,body){
 clearTimeout(toastID);$('.hs-note').classList.remove('hs-shown');modalKind=kind
 lastButton=document.activeElement
 sheet.innerHTML=sheetHTML(label,body)
 settle();sheet.hidden=false;pages.inert=true;dock.inert=true;layer.inert=true
 sheet.querySelector('button').focus({preventScroll:true})
}
function closeSheet(now=false){
 if(sheet.hidden||closing)return
 const done=()=>{
  settle();sheet.hidden=true;sheet.innerHTML='';pages.inert=!layer.hidden;layer.inert=false
  updateNav();if(!layer.hidden)dock.inert=true;modalKind='';closing=false
  if(lastButton?.isConnected&&!lastButton.matches('input'))lastButton.focus({preventScroll:true})
 }
 if(now||reduce){done();return}
 closing=true
 anim($('.hs-sheet'),[{transform:'none'},{transform:'translateY(105%)'}],230,'ease-in')
 const fx=anim(sheet,[{opacity:1},{opacity:0}],245,'ease-in')
 if(fx)fx.onfinish=done;else done()
}
function makeImage(d){
 const can=document.createElement('canvas'),ctx=can.getContext('2d')
 const lines=(msg,font,w,most)=>{
  ctx.font=font
  const out=[]
  for(const block of msg.split('\n')){
   let l=''
   for(const s of block.split(' ')){
    if(l&&ctx.measureText(l+' '+s).width>w){
     out.push(l);l=s
     if(out.length>=most){out[most-1]=out[most-1].replace(/[\s,.;:،]+$/,'')+' …';return out}
    }else l+=(l?' ':'')+s
   }
   if(l)out.push(l)
  }
  return out.slice(0,most)
 }
 const l=tongue(d),de='480 47px HSInter, -apple-system, sans-serif',ar='64px HSAmiri, serif'
 const a=lines(d[l],de,888,24),b=lines(d.ar,ar,888,10)
 can.width=1080;can.height=Math.max(1210,680+a.length*70+b.length*112)
 const h=can.height
 ctx.fillStyle='#2c3038';ctx.fillRect(0,0,1080,h)
 ctx.drawImage(ink,0,0,1200,880,0,0,1080,655)
 const g=ctx.createLinearGradient(0,0,0,655);g.addColorStop(0,'#20283a47');g.addColorStop(1,'#2c3038');ctx.fillStyle=g;ctx.fillRect(0,0,1080,655)
 ctx.fillStyle='#b4d7ff';ctx.font='580 38px HSInter,sans-serif';ctx.fillText('HadithSuche',94,120)
 ctx.font='600 71px HSInter,sans-serif';ctx.fillStyle='#ebf1fa';ctx.fillText(title(d),90,287,906)
 ctx.font='460 36px HSInter,sans-serif';ctx.fillText(where(d)+(d.excerpt?'   ·   '+T.excerpt:'')+(d.weak?'   ·   '+T.weakSmall:''),94,365)
 ctx.font=de
 a.forEach((s,i)=>ctx.fillText(s,94,500+i*70))
 ctx.font=ar;ctx.textAlign='right';ctx.direction='rtl'
 b.forEach((s,i)=>ctx.fillText(s,986,550+a.length*70+i*112))
 ctx.direction='ltr';ctx.textAlign='left';ctx.font='420 30px HSInter,sans-serif';ctx.fillStyle='#c3cddd'
 ctx.fillText(credit(d),94,h-145,892)
 if(about(d)){ctx.font='380 27px HSInter,-apple-system,sans-serif';ctx.fillText(about(d),94,h-88)}
 return can
}
let shareImage
const nl=String.fromCharCode(10)
function shareText(){
 const d=pick(reader)
 return [title(d)+' · '+where(d)+(d.excerpt?' · '+T.excerpt:''),shown(d),d.ar,credit(d),d.weak?T.graded(d.grade):'',about(d),d.url,linkOf(d.id)].filter(Boolean).join(nl+nl)
}
function share(){
 shareImage=makeImage(pick(reader))
 const image=shareImage.toDataURL('image/png')
 const preview='<div class="share-scroll" role="region" aria-label="'+T.card+'" tabindex="0"><img class="hs-sharepic" alt="'+str(T.cardOf(named(pick(reader))))+'" src="'+image+'"></div>'
 const sendBtn=navigator.share?btn('send',ico('share')+T.shareTo,'hs-action hs-mainact'):''
 const copy=btn('copy',ico('copy')+T.copy,'hs-action hs-soft')
 const download='<a class="hs-action cursor-interaction'+(navigator.share?' hs-soft':'')+'" download="HadithSuche-'+reader+'.png" href="'+image+'">'+ico('save')+T.save+'</a>'
 showSheet('share',T.share,preview+'<div class="hs-actions">'+sendBtn+copy+download+'</div>')
 const sc=$('.share-scroll')
 const edge=()=>sc.classList.toggle('has-more',sc.scrollHeight-sc.clientHeight-sc.scrollTop>5)
 sc.addEventListener('scroll',edge,{passive:true})
 sc.firstElementChild.addEventListener('load',edge,{once:true})
 edge()
}
async function send(){
 try{
  const blob=await new Promise(r=>shareImage.toBlob(r))
  const files=[new File([blob],'HadithSuche.png',{type:'image/png'})]
  if(navigator.canShare?.({files}))await navigator.share({files,title:'HadithSuche'})
  else await navigator.share({text:shareText()})
 }catch(e){if(e.name!=='AbortError')announce(T.shareFailed)}
}
async function copyText(){
 try{await navigator.clipboard.writeText(shareText())}
 catch{
  const el=document.createElement('textarea')
  el.value=shareText();el.style.cssText='position:absolute;inset:10%;width:80%;background:#151516;color:white;z-index:10;padding:14px'
  sheet.append(el);el.select()
  try{if(!document.execCommand('copy'))throw Error()}catch{announce(T.marked);el.onblur=()=>el.remove();return}
  el.remove()
 }
 announce(T.copied)
}
host.addEventListener('input',ev=>{
 if(!ev.target.matches('.wh-range')||scrubbing)return
 const id=currentPage().id
 const value=Number(ev.target.value)/1000
 loadTrack(id)
 audio.currentTime=value*track(id).sec
 progress()
})
let startAt
host.addEventListener('touchstart',ev=>{
 startAt=ev.target.closest('.wh-current')&&!ev.target.closest('input,.wh-tools,.hd-knobs')&&ev.touches[0].clientX-display.getBoundingClientRect().left>32?ev.touches[0]:null
},{passive:true})
host.addEventListener('touchend',ev=>{
 if(!startAt||!$('.wh-current:not([hidden])'))return
 const dx=ev.changedTouches[0].clientX-startAt.clientX
 const dy=ev.changedTouches[0].clientY-startAt.clientY
 if(Math.abs(dx)>64&&Math.abs(dy)<40)swapSong(dx<0?1:-1)
 startAt=null
},{passive:true})

host.addEventListener('input',ev=>{
 const el=ev.target
 if(el.matches('.hs-wave input')&&!scrubbing){
  loadTrack(reader)
  audio.currentTime=el.value/1000*(audio.duration||track(reader).sec)
  progress()
 }
})
host.addEventListener('keydown',ev=>{
 // passages are spans inside the running text, so Enter and Space start the voice there too
 if(ev.target.matches('.tp-pass')&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();ev.target.click();return}
 if(ev.target.matches('.ds-input')){
  if(ev.key==='Enter'&&!ev.isComposing){ev.preventDefault();doneSearch();return}
  if(ev.key==='Escape'){ev.preventDefault();doneSearch();return}
  if(ev.key==='ArrowDown'&&!$('.ds-matches').hidden){
   ev.preventDefault();$('.ds-matches button')?.focus();return
  }
 }
 if(ev.target.closest('.ds-matches')&&['ArrowUp','ArrowDown'].includes(ev.key)){
  const buttons=all('.ds-matches button'),n=buttons.indexOf(ev.target)+(ev.key==='ArrowUp'?-1:1)
  ev.preventDefault()
  if(n<0)searchFocus()
  else buttons[n]?.focus()
  return
 }
 if(ev.key==='Escape'){ev.preventDefault();goBack()}
 if(ev.key==='Tab'&&!sheet.hidden){
  const keys=all('.hs-sheet button,.hs-sheet a'),first=keys[0],last=keys.at(-1)
  if(ev.shiftKey&&document.activeElement===first){ev.preventDefault();last.focus()}
  else if(!ev.shiftKey&&document.activeElement===last){ev.preventDefault();first.focus()}
 }
})
let swipe
host.addEventListener('touchstart',ev=>{swipe=ev.target.closest('.share-scroll')?null:ev.touches[0]},{passive:true})
host.addEventListener('touchend',ev=>{
 if(!swipe)return
 const d=ev.changedTouches[0],dx=d.clientX-swipe.clientX,dy=d.clientY-swipe.clientY
 if(!sheet.hidden&&dy>78&&Math.abs(dx)<55&&$('.hs-sheet').scrollTop===0)closeSheet()
 else if(layer.hidden&&swipe.clientX-display.getBoundingClientRect().left<30&&dx>72&&Math.abs(dy)<60)goBack()
 swipe=null
},{passive:true})
host.addEventListener('click',ev=>{
 if(ev.target===sheet){closeSheet();return}
 const el=ev.target.closest('[data-do]')
 if(!el||closing||outgoing)return
 const [action,arg]=el.dataset.do.split(':')

 switch(action){
  case 'tab':goTab(+arg);break
  case 'unfilter':goBack();break
  case 'try':searchFor(arg);break
  case 'chapter':openChapter(+arg);break
  case 'chapters':closeChapter();break
  case 'toTrail':toTrail();break
  case 'tongue':setTongue(arg);break
  case 'ui':setLanguage(arg);break
  case 'help':showHelp();break
  case 'begin':closeSheet();break
  case 'expandScope':clearScope(true);break
  case 'select':setScope(+arg);break
  case 'sources':showSources();break
  case 'resetMain':discover=true;chapter=-1;showDirect('');searchFocus();break
  case 'done':doneSearch();break
  case 'useHit':chooseHit(arg);break
  case 'only':only=+arg;showDirect(directText,true);$('.hs-page').scrollTop=0;break
  case 'acceptName':chooseHit(currentPage().id);break
  case 'original':openLong(arg,false,'ar');break
  case 'flip':flipArabic();break
  case 'translation':openLong(arg,false,'resume');break
  case 'read':openLong(arg);break
  case 'chain':openLong(arg,false,'chain');break
  case 'speak':sayFrom(Number(arg));break
  case 'jump':followVoice=false;toArabic();break
  case 'arabic':unfoldArabic(arg==='1');break
  case 'collapse':collapseLong();break
  case 'song':swapSong(+arg);break
  case 'play':
   if(current!==arg)remember(arg)
   if(screen==='history'){openLong(arg,true);break}
   toggle(arg);break
  case 'stop':stop(true);break
  case 'sendcard':reader=currentPage().id;share();break
  case 'mark':{
   const saved=!fav.includes(arg)
   fav=saved?[arg,...fav]:fav.filter(id=>id!==arg)
   for(const button of all('[data-do="mark:'+arg+'"]')){
    button.innerHTML=ico('bookmark',saved);button.setAttribute('aria-pressed',saved)
   }
   anim(el.firstChild,[{transform:'scale(.7)'},{transform:'scale(1.16)'},{transform:'scale(1)'}],340)
   persist();announce(saved?T.saved:T.removed);break
  }
  case 'history':
   pageScroll[tab]=$('.hs-page').scrollTop;discover=false;screen='history';render(1);break
  case 'back':goBack();break
  case 'erase':showSheet('erase',T.eraseAsk,small(T.eraseText)+'<div class="hs-actions">'+btn('dismiss',T.cancel,'hs-action hs-soft')+btn('confirm',T.erase,'hs-action')+'</div>');break
  case 'confirm':history=[];persist();closeSheet(true);render();break
  case 'dismiss':closeSheet();break
  case 'share':share();break
  case 'copy':copyText();break
  case 'send':send();break
 }
})

// ---------- help and first start
const line=(icon,a,b)=>'<div class="hs-tip"><span class="hs-tipicon">'+ico(icon)+'</span><p><strong>'+a+'</strong>'+b+'</p></div>'
const installed=navigator.standalone===true||matchMedia('(display-mode:standalone)').matches
const iphone=/iPhone|iPad|iPod/.test(navigator.userAgent)
const install=()=>iphone&&!installed?line(...T.install):''
// a keyboard and a mouse: the page is used on a computer
const computer=matchMedia('(hover:hover) and (pointer:fine)').matches&&!iphone
const keysTip=()=>computer?line(...T.keys):''
const basics=()=>T.tips.map(x=>line(...x)).join('')
const sheets={
 welcome:()=>[T.welcome,langSwitch()+small(T.welcomeText)+basics()+install()+'<div class="hs-actions">'+btn('begin',T.begin,'hs-action hs-mainact')+'</div>'],
 help:()=>[T.howTo,langSwitch()+basics()+line(...T.browse)+keysTip()+install()+
 '<h3 class="hs-tiphead">'+T.goodToKnow+'</h3>'+T.facts.map(small).join('')+
 '<a class="hs-choice cursor-interaction" href="https://t.me/AufHadithSuche_bot" target="_blank" rel="noopener noreferrer"><span class="hs-dot">'+ico('chat')+'</span>'+info(...T.bot)+ico('external')+'</a>']
}
const showWelcome=()=>showSheet('welcome',...sheets.welcome()),showHelp=()=>showSheet('help',...sheets.help())
// Builds the first screen anew; an open welcome or help stays open and changes with it.
function refresh(){
 const pane=$('.hs-sheet'),make=sheets[modalKind]
 render(0,$('.hs-page').scrollTop)
 if(sheet.hidden)return
 dock.inert=true
 if(!make)return
 const at=pane.scrollTop
 sheet.innerHTML=sheetHTML(...make())
 $('.hs-sheet').style.animation='none';$('.hs-sheet').scrollTop=at
}
// The whole program in the other language: same page, same text, same search.
function setLanguage(l){
 if(ui===l)return
 if(current)stop()
 const ref=!chosen&&scope<0&&referenceQuery(directText)
 ui=lang=l;view='';T=words[l]
 data.language(l);dress();persist();populate()
 if(chosen)directText=fieldFor(pick(chosen))
 else if(ref&&ref.b>=0&&!ref.link&&!ref.fuzzy)directText=T.short[ref.b]+' '+ref.n
 plain=chosen?trail?.asked?.text||'':directText.trim()
 refresh();settle()
 $(sheet.hidden?'.hs-langbtn':'.hs-lang [aria-pressed=true]')?.focus({preventScroll:true})
}

const gate=$('.hs-start')
async function start(){
 const first=['core','find','ar',...(lang==='ru'?['ru']:[])],total=first.reduce((n,k)=>n+data.files[k][1],0)
 const bar=gate.querySelector('i'),text=gate.querySelector('p')
 let have=0,late=0
 gate.classList.remove('hs-failed')
 text.textContent=T.loading;gate.querySelector('small').textContent=T.once;gate.querySelector('button').textContent=T.again
 const step=n=>{
  have+=n
  const f=Math.min(1,have/total)
  bar.style.transform='scaleX('+f+')'
  if(late)text.textContent=T.loading+' '+Math.round(f*100)+' %'
 }
 const wait=setTimeout(()=>{late=1;gate.classList.add('hs-slow')},450)
 try{await Promise.all(first.map(k=>data.load(k,step)))}
 catch(e){
  clearTimeout(wait)
  gate.classList.add('hs-failed')
  text.textContent=navigator.onLine===false?T.offline:T.failed
  return
 }
 clearTimeout(wait)
 index=data.index('b52')
 try{restore(before)}catch{}
 populate();render()
 openLinked(arrival)
 gate.classList.add('hs-gone')
 setTimeout(()=>gate.remove(),420)
 if(!welcomed){welcomed=true;persist();showWelcome()}
 rest()
}
// Russian texts, summaries and chains follow while the first screen can already be used.
async function rest(){
 const late=!data.ready('ru')
 try{await data.load('ru');await data.load('more')}
 catch{addEventListener('online',rest,{once:true});return}
 if(late&&lang==='ru'&&tab===0&&layer.hidden&&(sheet.hidden||sheets[modalKind])&&!$('.ds-input:focus'))refresh()
 else if(directText&&$('.ds-matches:not([hidden]) > .hs-small'))showDirect(directText)
 dispatchEvent(new Event('hadith-ready'))
}
gate.addEventListener('click',e=>{if(e.target.closest('button'))start()})
addEventListener('hashchange',()=>{if(!gate.isConnected||gate.classList.contains('hs-gone'))openLinked()})
// Keys for the computer; the page is theirs only while no field has the cursor.
addEventListener('keydown',ev=>{
 if(ev.ctrlKey||ev.metaKey||ev.altKey||ev.defaultPrevented||gate.isConnected&&!gate.classList.contains('hs-gone'))return
 const t=ev.target
 if(t.matches?.('input,textarea,select,[contenteditable]'))return
 if(ev.key==='Escape'&&!host.contains(t)){ev.preventDefault();goBack();return}
 if(!sheet.hidden||closing||outgoing)return
 if(ev.key==='/'){
  ev.preventDefault()
  if(!layer.hidden)collapseLong()
  if(tab!==0||screen!=='tab')goTab(0)
  searchFocus()
 }else if(ev.key==='?'){
  ev.preventDefault();showHelp()
 }else if((ev.key==='ArrowLeft'||ev.key==='ArrowRight')&&layer.hidden&&tab===0&&screen==='tab'&&$('.wh-current:not([hidden])')&&!t.matches('.wh-range')){
  ev.preventDefault();swapSong(ev.key==='ArrowRight'?1:-1)
 }
})
start()
})()
