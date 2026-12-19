(()=>{
'use strict'
const host=document.getElementById('wh-app')
let snapshot=window.openai?.widgetState?.privateContent||{}
const items=window.hadithDemo.items
const music=window.hadithDemo.music
const variant=2
const $=sel=>host.querySelector(sel), all=sel=>Array.from(host.querySelectorAll(sel))
const display=$('.hs-display'), pages=$('main'),nav=$('nav'), dock=$('.hs-dock'), sheet=$('.hs-dialog'), mini=$('aside'), audio=$('audio')
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches


const ink=$('.hs-silk')
let index=items.findIndex(d=>d.id==="b52")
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
  const n=(rnd()-.5)*(variant===0&&p<ink.width*4200?11:4)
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
function book(b){
 const levels=[8,10,12,8,6][b]
 let work=''
 for(let i=0;i<levels;i++) work+='<g transform="rotate('+360*i/levels+' 56 65)"><path d="M56 65q-12-10 0-24 12 14 0 24Zm0-29 1.6 2-1.6 2-1.6-2Z" stroke-width="1.25"/></g>'
 for(let y of [16,111])for(let x=22;x<92;x+=7) work+='<path d="M'+x+' '+y+'l3 3-3 3-3-3Z" fill="currentColor" stroke="none"/>'
 return '<span class="hs-book" aria-hidden="true" data-b="'+b+'"><svg viewBox="0 0 100 130" fill="none" stroke="currentColor"><path d="M6 12h8m-8 5h8M6 110h8m-8 5h8" stroke-width="2"/><rect x="17" y="6" width="77" height="116" rx="3" stroke-width="1.6"/><path stroke-width="1.8" d="M20 13h71M20 24h71M20 108h71M20 101h71M21 25q12 0 12 8H77q2-8 13-8v76q-12 0-13-7H33q0 7-12 7Z"/><g transform="translate(0 -8) scale(1 1.1)">'+work+'</g><circle cx="56" cy="63" r="3" fill="currentColor"/></svg></span>'
}

const iconPath={
 filter:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm7 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
 sliders:'M3 5h18M6 12h12m-9 7h6',
 next:'M5 5.2v13.6L16 12Zm13.5-.3v14.2',prior:'M19 5.2v13.6L8 12ZM5.5 4.9v14.2',
 wave:'M3 10v4m4-8v12m5-15v18m5-14v10m4-7v4',
 tiles:'M3 4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5H3zm11-1h6a1 1 0 0 1 1 1v5h-7zM3 14h7v7H4a1 1 0 0 1-1-1zm11 0h7v6a1 1 0 0 1-1 1h-6z'
}
Object.assign(paths,iconPath)

function volume(i){
 const colors=[['#102d27','#235646','#dfc07d'],['#492719','#7d3e2e','#e7c68c'],['#202434','#324362','#e5c992'],['#33212b','#754457','#e2c6a0'],['#2a2a27','#545953','#e9c68e']][i]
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
 return '<span class="hd-copy" style="--deep:'+colors[0]+';--cloth:'+colors[1]+';--foil:'+colors[2]+'"><svg viewBox="0 0 103 150" fill="none" stroke="currentColor" stroke-width=".54" aria-hidden="true"><rect x="11" y="5" width="87" height="138" stroke-width=".92"/><rect x="17" y="13" width="75" height="121"/><path d="M1 7h7M1 11h7M1 132h7M1 136h7M1 40h7M1 108h7M20 63Q21 61 24 61H34Q37 58 41 59Q53 46 68 59Q73 58 76 61H85L89 64V84L85 87H76Q73 90 68 89Q54 101 41 89Q37 90 34 87H24L20 84Z" stroke-width="1"/>'+ornament+'</svg><span lang="ar" dir="rtl">'+['صحيح البخاري','صحيح مسلم','سنن أبي داود','كتاب التوحيد','مجموع الفتاوى'][i]+'</span></span>'
}

const longText=d=>d.de.length>205||d.ar.replace(/\p{M}/gu,'').length>135
const layer=$('.lr-layer'),places=new Map()
let opener=null,drag=null,outgoing=false
const brief=(s,n)=>{
 if(s.length<=n)return s
 return s.slice(0,s.lastIndexOf(' ',n+1)).replace(/[,،.]$/,'')+' …'
}
const books=[
 ['Sahih al-Buchari','Imam al-Buchari','bukhari buchari buhari bokhari bukhary albukhari bukhary albukhary buchaari البخاري'],
 ['Sahih Muslim','Imam Muslim','muslim moslem moslim مسلم'],
 ['Sunan Abi Dawud','Abu Dawud','abi dawud abu dawood daud dawud davud abudawud abudaud abidawud داود'],
 ['Kitab at-Tauhid','Muhammad ibn ʿAbd al-Wahhāb','kitab at tawhid tauhid tawheed tauheed kitabut tauhid kitabuttauhid التوحيد'],
 ['Madschmuʿ al-Fatawa','Ibn Taimiyya','majmu majmoo majmū madschmu madshmu madjmu fatwa fatawa fatawaa fatava ibn taymiyya مجموع الفتاوى']
]
const pick=id=>items.find(d=>d.id===id)
const str=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const btn=(a,t,c='',extra='')=>'<button type="button" class="cursor-interaction '+c+'" data-do="'+a+'" '+extra+'>'+t+'</button>'
const rb=(a,i,label,c='',more='')=>btn(a,ico(i),'hs-round '+c,'aria-label="'+label+'" '+more)
const small=(txt)=>'<p class="hs-small">'+txt+'</p>'
const title=d=>books[d.b][0]
const where=d=>d.n?'Hadith '+d.n:d.at
const details=d=>where(d)+' · '+d.topic
const info=(a,b,c='')=>'<span class="hs-info"><strong>'+a+'</strong><small>'+b+'</small>'+c+'</span>'
const heading=(a,b='')=>'<div class="hs-blockhead"><h2>'+a+'</h2>'+b+'</div>'
const empty=(icon,a,b,c='')=>'<div class="hs-empty">'+ico(icon)+'<h3>'+a+'</h3><p>'+b+'</p>'+c+'</div>'
const clean=x=>x.toLowerCase().replaceAll('ä','ae').replaceAll('ö','oe').replaceAll('ü','ue').replaceAll('ß','ss').normalize('NFD').replace(/[\p{M}’'ʿʾ‘]/gu,'').replace(/[أإآ]/g,'ا').replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/(\p{L})([0-9])/gu,'$1 $2').replace(/[^\p{L}0-9]+/gu,' ').trim()
const short=x=>x.replaceAll(' ','')
const choose=d=>d.b>2?1:0

const playlist=items.map(d=>d.id)
const currentPage=()=>items[index]||items[0]
const defaultHistory=['b10','m55','d48','f10','t1','b1']
let history=defaultHistory.slice(),fav=['b13','f10'],tab=0,mode=0,scope=-1,screen='tab',reader='',modalKind='',current='',lastButton=null,toastID,closing=false
let directText='',directTerm='',recentTask=0,debounce=0,chosen='',discover=false, origin=null
const pageScroll=[0,0,0], positions=new Map(), lastTerms=new Map()
const key='hadithsuche.linie.v1'
const restore=s=>{
 if(!s)return
 if(Number.isInteger(s.index)&&items[s.index]&&layer.hidden)index=s.index
 const valid=a=>Array.isArray(a)&&a.every(x=>typeof x==='string'&&pick(x))
 if(valid(s.history))history=s.history
 if(valid(s.fav))fav=s.fav
 if(s.lastMode===0||s.lastMode===1)mode=s.lastMode
}
try{restore(window.openai?.widgetState?.privateContent?.[key]||JSON.parse(localStorage.getItem(key)))}catch{}
function persist(){
 const privateContent={...snapshot,[key]:{history,fav,lastMode:mode,index}};snapshot=privateContent
 if(window.openai?.setWidgetState){window.openai.setWidgetState({modelContent:null,privateContent}).catch(()=>{})}
 else{try{localStorage.setItem(key,JSON.stringify(privateContent[key]))}catch{}}
}
window.addEventListener('openai:set_globals',ev=>{
 const saved=ev.detail?.globals?.widgetState?.privateContent?.[key]
 if(saved&&JSON.stringify(saved)!==JSON.stringify({history,fav,lastMode:mode,index})){
  restore(saved);scope=-1;directText='';chosen='';render()
 }
})
function announce(text){
 const note=$('.hs-note')
 note.textContent=text;note.classList.add('hs-shown')
 clearTimeout(toastID);toastID=setTimeout(()=>note.classList.remove('hs-shown'),1800)
}
function anim(el,frames,dur=410,easing='cubic-bezier(.16,.88,.17,1)'){
 if(!reduce&&el?.animate)return el.animate(frames,{duration:dur,easing})
}
function appear(el){
 anim(el,[{opacity:.15,transform:'translateY(6px)'},{opacity:1,transform:'none'}],275)
}
function populate(){
 nav.innerHTML='<div class="hs-lens"></div>'+['Suche','Bibliothek','Favoriten'].map((a,i)=>btn('tab:'+i,ico(['search','books','bookmark'][i])+'<span>'+a+'</span>')).join('')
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
 ['muslim','moslem','moslim','муслим','مسلم'],
 ['dawud','dawood','daud','davud','давуд','дауд','داود']
]
const shortName=['Buchari','Muslim','Abu Dawud']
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
 token=token.replace(/\b(?:nr|no|nummer|hadith|hadis)\b/g,'').replace(/хадис|номер/g,'').trim()
 const ref=token.match(/^([\p{L}]+)\s*(\d+[a-z]?)$/u)
 if(!ref)return null
 const [,word,n]=ref
 let b=collectionTerms.findIndex(names=>names.includes(word))
 if(b!==-1)return {b,n}
 const maybe=collectionTerms.map((names,i)=>names.some(x=>oneEdit(word,x))?i:-1).filter(i=>i>=0)
 if(maybe.length===1)return {b:maybe[0],n,fuzzy:true}
 return null
}
function matches(value,category,filterBy=-1){
 const list=items.filter(d=>choose(d)===category&&(filterBy<0||d.b===filterBy))
 const ref=category?null:referenceQuery(value)
 if(ref)return list.filter(d=>d.b===ref.b&&(d.n===ref.n||d.n.replace(/[a-z]$/,'')===ref.n))
 const text=clean(value)
 if(!text)return list
 const words=text.split(' ').filter(x=>!['al','nr','no','hadith','hadis','nummer','sahih','sunan','abu','abi','at','ut','band','seite','buch','kapitel'].includes(x))
 const number=words.find(x=>/^[0-9]/.test(x))
 return list.map(d=>{
  if(number&&d.n&&d.n!==number&&d.n.replace(/[a-z]/g,'')!==number)return [d,0]
  const source=clean(books[d.b].join(' '))
  const speech=clean(d.de+' '+d.ar)
  const content=clean([d.topic,d.by,d.n,d.at].join(' '))+' '+source+' '+speech
  if(content.includes(text)||short(content).includes(short(text)))return [d,100]
  if(!words.length)return [d,0]
  const score=words.filter(t=>content.includes(t)||short(source).includes(t)).length/words.length
  return [d,score>=((words.length>4)?.6:1)?score:0]
 }).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1]).map(r=>r[0])
}

// Filtered and global searches share the same number handling and text matching.
function queryMain(text){
 const ref=referenceQuery(text)
 const fragment=clean(text).replace(/^(al|аль) /,'')
 const pool=items.filter(d=>scope<0||scope===d.b)
 const prefix=(list)=>{list.prefixOnly=true;return list}
 if(!fragment)return []
 if(fragment.length<2&&!ref&&!/[0-9]/.test(fragment)){
  const group=pool.filter(d=>clean(books[d.b][0]).split(' ').some(x=>x.startsWith(fragment)))
  return Object.assign(group.length?group:pool,{prefixOnly:true})
 }
 if(ref){
  const found=matches(text,0,scope)
  if(found.length||ref.link)return found
  return prefix(pool.filter(d=>d.b===ref.b&&d.n.startsWith(ref.n)))
 }
 if(/^\d+[a-z]?$/.test(fragment)&&scope<3){
  const exact=pool.filter(d=>d.n===fragment||d.n.replace(/[a-z]$/,'')===fragment)
  return exact.length?exact:prefix(pool.filter(d=>d.n.startsWith(fragment)))
 }
 const cols=collectionTerms.map((names,i)=>names.some(n=>n.startsWith(fragment))?i:-1)
 const names=pool.filter(d=>cols.includes(d.b))
 if(names.length)return prefix(names)
 const list=matches(text,0,scope).concat(matches(text,1,scope))
 if(!list.length&&fragment.length>=3){
  const b=collectionTerms.findIndex(names=>names.some(n=>oneEdit(fragment,n)))
  if(b>=0)return prefix(pool.filter(d=>d.b===b))
 }
 return fragment.length<3?prefix(list):list
}
function matchRange(t,term){
 if(!term||clean(term).length<2)return null
 const chars=[],offsets=[]
 let pos=0
 for(const c of t){
  const end=pos+c.length
  if(/\p{M}/u.test(c)){if(offsets.length)offsets.at(-1).end=end}
  else{
   const unit=clean(c)||' '
   if(unit!==' '||chars.at(-1)!==' ')for(const u of unit){chars.push(u);offsets.push({start:pos,end})}
  }
  pos=end
 }
 const needle=clean(term),i=chars.join('').indexOf(needle)
 return i<0||!offsets[i+needle.length-1]?null:[offsets[i].start,offsets[i+needle.length-1].end]
}
function highlight(t,term='',limit=Infinity){
 const range=matchRange(t,term)
 if(!range)return str(brief(t,limit))
 const [i,j]=range
 const from=i>limit*.54?t.lastIndexOf(' ',Math.max(0,i-Math.round(limit*.32)))+1:0
 const edge=t.indexOf(' ',Math.max(j,from+limit-7))
 const to=edge<0||t.length<=limit?t.length:edge
 return (from?'… ':'')+str(t.slice(from,i))+'<mark>'+str(t.slice(i,j))+'</mark>'+str(t.slice(j,to))+(to<t.length?' …':'')
}
function excerpt(d){
 const term=directTerm
 const long=longText(d)
 let ar=highlight(d.ar,term),de=highlight(d.de,term)
 if(long){
  // Use matching paragraphs for the original and the translation.
  const part=(lang,i)=>d[lang].slice(d.stops[lang][i],d.stops[lang][i+1]).trim()
  const at=d.stops?d.stops.de.findIndex((_,i)=>matchRange(part('de',i),term)||matchRange(part('ar',i),term)):-1
  if(at<0&&d.id==='b52'){
   ar=str(d.ar.split(' ').slice(0,6).join(' ')).replace('، ','،<br>')+' …'
   de=str(d.de.split(' ').slice(0,13).join(' ').replace(/,$/,''))+' …'
  }else{
   const snippet=(lang,n)=>{
    const sample=at<0?d[lang]:part(lang,at)
    if(matchRange(sample,term))return highlight(sample,term,n)
    return highlight(sample,'',n)
   }
   ar=snippet('ar',67);de=snippet('de',92)
   if(at===3&&d.id==='b52'&&matchRange(part('de',3).split('. ').slice(-2).join('. '),term)){
    const german=part('de',3),arabic=part('ar',3)
    de='… '+highlight(german.split('. ').slice(-2).join('. '),term)
    ar='… '+str(arabic.slice(arabic.lastIndexOf('،')+1).trim())
   }
  }
 }
 const credit=d.by?'Überliefert von '+d.by:books[d.b][1]+' · Quelle'
 const label=long?(places.get(d.id)>.06&&lastTerms.get(d.id)===term&&!term.match(/\p{Script=Arabic}/u)?'Weiterlesen':d.n?'Ganzen Hadith lesen':'Textstelle lesen'):credit
 const alt=long?label:'Quelle und Details · '+credit
 return '<section class="wh-reader '+(long?'lr-preview':'short-preview')+'" data-entry="'+d.id+'" aria-label="Original und Übersetzung">'+
 '<div class="wh-words">'+btn('original:'+d.id,ar,'wh-ar','dir="rtl" lang="ar" aria-label="Arabisches Original öffnen"')+
 '<i aria-hidden="true"></i>'+btn('translation:'+d.id,de,'wh-de')+'</div>'+
 btn('read:'+d.id,(long?ico('book'):'')+label+ico('right'),long?'lr-expand':'wh-author','aria-label="'+str(alt)+'" aria-haspopup="dialog"')+'</section>'
}
const favBtn=d=>btn('mark:'+d.id,ico('bookmark',fav.includes(d.id)),'hd-fav','aria-label="Favorit" aria-pressed="'+fav.includes(d.id)+'"')
const logBtn=()=>rb('history','clock','Suchverlauf','hd-history')
function wordmark(){
 return '<svg class="hs-logo" viewBox="0 0 34 32" fill="none" aria-hidden="true"><path d="M2.5 9v14.3c5.8-.5 10 1.1 14.5 4 4.5-2.9 8.7-4.5 14.5-4V9" stroke="#90c6ff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 4.8v14m4.7-12v13.6m4.8-11.1v13.2m4.8-15.7v13.6m4.7-15.6v14" stroke="#d4eaff" stroke-width="2.55" stroke-linecap="round"/></svg>'
}
function headingBar(){
 return '<header class="hd-head">'+(scope<0?wordmark()+'<h1>HadithSuche</h1>':rb('unfilter','back','Zurück','return-scope')+btn('sources','<span>'+books[scope][0]+'</span>'+ico('down'),'scope-title'))+logBtn()+'</header>'
}
function conceptFront(){
 const hint=scope<0?'Suche, z. B. Buchari 10':scope>=3?'Zitat oder Textstelle':'Hadith-Nr. oder Text'
 const filter=btn('sources',ico('filter'),'hd-filter','aria-label="Sammlung oder Buch wählen" aria-haspopup="dialog"')
 const reset=btn('resetMain',ico('close'),'ds-reset','aria-label="Suche löschen"'+(directText?'':' hidden'))
 const input='<input type="text" class="ds-input" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" aria-label="'+hint+'" placeholder="'+hint+'" dir="auto" value="'+str(directText)+'">'
 return '<div class="hd-landing'+(scope>=0?' scoped':'')+'">'+headingBar()+'<div class="hd-query" role="search"><div class="hd-find">'+ico('search')+input+reset+filter+'</div>'+btn('done','Fertig','end-search')+'</div><div class="ds-note"></div><div class="ds-matches" hidden></div><div class="wh-current" hidden></div><span class="sr-status" role="status"></span></div>'
}
function resultRows(list,term=''){
 const same=list.length>1&&list.every(d=>d.b===list[0].b)
 const numeric=(same||scope>=0)&&list[0]?.n
 const sorted=numeric?[...list].sort((a,b)=>parseInt(a.n)-parseInt(b.n)):list
 return sorted.map(d=>{
  const line1=numeric||scope>=0?d.topic:title(d)
  const line2=numeric?highlight(d.de,term,48):scope>=0?where(d):details(d)
  const leading=numeric?'<span class="result-no">'+d.n+'</span>':book(d.b)
  return btn('useHit:'+d.id,leading+info(line1,line2)+ico('right'),'hs-item ds-item')
 }).join('')
}
function sectionHead(title,action=''){
 return '<div class="list-intro"><h2>'+title+'</h2>'+action+'</div>'
}
function suggestions(){
 const list=scope<0?history.map(pick).slice(0,4):items.filter(d=>d.b===scope)
 const label=scope<0?'Zuletzt geöffnet':scope<3?'Hadithe':'Textstellen'
 const viewAll=scope<0&&history.length>4?btn('history','Alle'+ico('right')):''
 if(scope<0&&!list.length)return sectionHead('Beispiele')+resultRows([pick('b10'),pick('m55'),pick('f10')])
 return sectionHead(label,viewAll)+resultRows(list)
}
function noHit(){
 const samples=scope<0?[pick('b10'),pick('m55'),pick('f10')]:items.filter(d=>d.b===scope).slice(0,3)
 const action=scope>=0?btn('expandScope','Überall suchen','search-other'):''
 return empty('search','Kein Treffer','Die Vorschau enthält nur wenige Texte.',action)+sectionHead('Beispiele zum Ausprobieren')+resultRows(samples)
}
function liveStatus(text){
 const node=$('.sr-status')
 if(node&&node.textContent!==text)node.textContent=text
}
function showDirect(text,commit=false,force=''){
 const input=$('.ds-input')
 if(!input)return
 clearTimeout(recentTask);clearTimeout(debounce)
 const tray=$('.ds-matches'),now=$('.wh-current'),note=$('.ds-note')
 directText=text;chosen=force;directTerm=''
 $('.ds-reset').hidden=!text
 input.value=text
 const query=text.trim()
 note.innerHTML=''
 const scopeEntries=scope<0?[]:items.filter(d=>d.b===scope)
 const hits=force?[pick(force)]:query?queryMain(query):scopeEntries
 const ref=referenceQuery(query)
 if(!force&&(query?(hits.length!==1||hits.prefixOnly):scope>=0?hits.length!==1:discover)){
  const group=hits.length>1&&hits.every(d=>d.b===hits[0].b)
  const caption=group&&scope<0?title(hits[0]):hits.length+' Treffer'
  const html=!query?suggestions():hits.length?sectionHead(caption)+resultRows(hits,query):noHit()
  const entered=tray.hidden
  now.hidden=true;tray.hidden=false
  if(tray.cache!==html){tray.innerHTML=html;tray.cache=html}
  if(entered)appear(tray)
  liveStatus(!query?'':hits.length+' Treffer')
  refreshMini()
  if(commit)input.blur()
  return
 }
 const d=hits[0]||currentPage()
 const changed=now.hidden||now.dataset.track!==d.id
 directTerm=query
 index=playlist.indexOf(d.id)
 if(ref?.fuzzy)note.innerHTML=btn('acceptName',ico('search')+'Meintest du „'+shortName[d.b]+' '+d.n+'“?'+ico('right'),'ds-correct')
 if(ref?.link)note.innerHTML='<div class="ds-link">'+ico('check')+'Link erkannt · '+shortName[d.b]+' '+d.n+'</div>'
 tray.hidden=true;now.hidden=false
 if(changed){
  now.dataset.track=d.id
  now.innerHTML=frontPlayer(d)+excerpt(d)
  if(query)anim(now,[{opacity:.55,transform:'translateY(4px)'},{opacity:1,transform:'none'}],195)
 }else $('.wh-reader').outerHTML=excerpt(d)
 liveStatus(title(d)+' · '+details(d))
 refreshMini();progress()
 if(query){
  const save=()=>{if(currentPage().id===d.id&&directText===text&&screen==='tab'&&tab===0)remember(d.id)}
  if(commit)save();else recentTask=setTimeout(save,1250)
 }
 if(commit)input.blur()
}
function chooseHit(id){
 const d=pick(id)
 const text=d.n?((scope<0?shortName[d.b]+' ':'')+d.n):d.topic
 discover=false;showDirect(text,true,id)
 $('.hs-page').scrollTop=0
}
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
 display.classList.toggle('ds-keyboard',open)
 display.style.setProperty('--ds-bottom',(open?inset:0)+'px')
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
 const ref=referenceQuery(value)
 const mayContinue=ref&&!ref.link&&items.some(d=>d.b===ref.b&&d.n.startsWith(ref.n)&&/[0-9]/.test(d.n.charAt(ref.n.length)))
 if(mayContinue&&ev.inputType==='insertText')debounce=setTimeout(()=>{if(field.isConnected&&field.value===value)showDirect(value)},170)
 else showDirect(value)
})
host.addEventListener('compositionend',ev=>{if(ev.target.matches('.ds-input'))showDirect(ev.target.value)})
host.addEventListener('click',ev=>{
 if(ev.target.closest('.hd-find')&&!ev.target.closest('button,input'))searchFocus()
})

function jumpTo(part,instant=false){
 const sc=$('.lr-scroll'),target=$('.lr-ar')
 if(!sc||!target)return
 const top=part==='ar'?target.offsetTop:0
 sc.scrollTo({top,behavior:reduce||instant?'instant':'smooth'})
}
function readProgress(){
 const sc=$('.lr-scroll')
 if(!sc)return
 const total=Math.max(sc.scrollHeight-sc.clientHeight,1)
 const ratio=Math.max(0,Math.min(1,sc.scrollTop/total))
 places.set(reader,ratio)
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
 const needle=tab===0&&screen==='tab'&&$('.wh-current:not([hidden])')?.dataset.track===id?directTerm:''
 opener=document.activeElement
 if(current&&current!==id)stop()
 reader=id;remember(id)
 clearTimeout(toastID);$('.hs-note').classList.remove('hs-shown')
 const paragraphs=lang=>paragraphHTML(d,lang,needle)
 const group=(label,action,text)=>'<div class="lr-language"><h3>'+label+'</h3>'+btn('jump:'+action,text+ico('down'),'lr-jump')+'</div>'
 const head='<div class="lr-grip" aria-hidden="true"></div><header class="lr-top">'+book(d.b)+
 '<div class="lr-meta"><h2>'+title(d)+'</h2><span>'+(d.n?where(d)+'<span class="chapter"> · '+d.at+'</span>':d.at)+'</span></div>'+favBtn(d)+rb('collapse','close','Schließen','lr-x')+'</header><div class="lr-progress"><i></i></div>'
 const text='<div class="lr-body"><div class="lr-scroll" role="region" aria-label="Lesebereich"><div class="lr-de"><h2>'+d.topic+'</h2><div class="lr-credit">'+(d.by?'Überliefert von '+d.by:books[d.b][1])+'</div>'+
 group(d.excerpt?'Deutsch · Auszug':'Deutsch','ar','Zum Original')+paragraphs('de')+'</div>'+
 '<div class="lr-ar">'+group('Arabisch','de','Zur Übersetzung')+'<div lang="ar" dir="rtl">'+paragraphs('ar')+'</div></div>'+
 '<div class="lr-source">'+(d.n?'<div class="chapter-mobile">'+d.at+'</div>':'')+'<a class="cursor-interaction" href="'+d.url+'" target="_blank" rel="noopener noreferrer">Quelle ansehen '+ico('external')+'</a><small>Sinngemäße Übersetzung für die Vorschau</small></div></div><div class="lr-thumb" aria-hidden="true"></div></div>'
 const bottom='<div class="lr-footer">'+player(d).slice(0,-6)+rb('share','share','Teilen','lr-share')+'</div></div>'
 layer.innerHTML='<section class="lr-pane" role="dialog" aria-modal="true" aria-label="'+title(d)+' · '+where(d)+'">'+head+text+bottom+'</section>'
 layer.hidden=false
 pages.inert=dock.inert=true
 display.classList.add('lr-open')
 const sc=$('.lr-scroll')
 sc.addEventListener('scroll',readProgress,{passive:true})
 if(typeof ResizeObserver==='function'){
  const ro=new ResizeObserver(()=>{if(sc.isConnected)readProgress();else ro.disconnect()});sc.ro=ro
  ro.observe(sc)
 }
 if(part!=='resume')jumpTo(part,true)
 else sc.scrollTop=(places.get(id)||0)*(sc.scrollHeight-sc.clientHeight)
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
  pages.inert=false
  if(tab===2||screen==='history')render(0,$('.hs-page').scrollTop)
   else if($('.wh-current:not([hidden])')?.dataset.track===reader&&$('.lr-expand')){
    const c=$('.lr-expand')
    const label=places.get(reader)>.06?'Weiterlesen':'Ganzen Hadith lesen'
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

function paragraphHTML(d,lang,needle){
 const lines=d.stops?d.stops[lang].map((at,i)=>d[lang].slice(at,d.stops[lang][i+1]||undefined).trim()):[d[lang]]
 return lines.map((t,i)=>{
  const text=highlight(t,needle)
  if(lang!=='de'||!music[d.id]?.cue)return '<p>'+text+'</p>'
  return '<p>'+btn('speak:'+i,text,'tp-pass','aria-label="Ab Absatz '+(i+1)+' anhören. '+str(t)+'"')+'</p>'
 }).join('')
}
let followVoice=false
function prepareReading(sc,part){
 const manual=()=>{followVoice=false}
 for(const event of ['pointerdown','wheel','touchstart'])sc.addEventListener(event,manual,{passive:true})
 followVoice=part!=='ar'&&sc.scrollTop<$('.lr-ar').offsetTop-sc.clientHeight*.2
 const mark=sc.querySelector('mark')
 if(mark&&sc.scrollHeight-sc.clientHeight>64&&(part==='resume'&&(!places.get(reader)||lastTerms.get(reader)!==directTerm)||part==='ar'&&mark.closest('.lr-ar'))){
  const node=mark.closest('.tp-pass,p')
  sc.scrollTop=Math.max(0,node.offsetTop-13)
  if(mark.closest('.lr-ar'))followVoice=false
 }
 lastTerms.set(reader,directTerm)
}
function sayFrom(i){
 const track=music[reader]
 if(!track?.cue||!Number.isFinite(track.cue[i]))return
 if(window.getSelection?.()?.toString().trim()&&window.getSelection().anchorNode?.parentElement?.closest('.tp-pass'))return
 followVoice=true
 loadTrack(reader)
 audio.currentTime=track.cue[i]
 if(audio.paused)toggle(reader)
 progress()
}
function syncVoice(s){
 if(layer.hidden||!music[reader]?.cue)return
 const sc=$('.lr-scroll')
 if(!sc)return
 const cues=music[reader].cue
 const ready=s>0||current===reader&&!audio.paused||scrubbing?.id===reader
 const i=ready?cues.reduce((a,t,k)=>s>=t?k:a,0):-1
 const status=String(i)+(scrubbing?'seek':audio.paused?'pause':'on')
 if(status===sc.dataset.voice)return
 sc.dataset.voice=status
 const label=$('.lr-footer .hs-times span:nth-child(2)')
 label.textContent=i<0?'Absatz antippen':'Absatz '+(i+1)+' von '+cues.length
 const passages=all('.lr-scroll .tp-pass')
 passages.forEach((el,k)=>{
  if(k===i)el.setAttribute('aria-current','true')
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
 const env=track.power.map((_,j,p)=>{
  let sum=0,weight=0
  for(let k=-13;k<=8;k++){
   const w=bell(k/(k<0?6.2:3.75))
   sum+=w*(p[j+k]||0);weight+=w
  }
  return clamp01(sum/(weight*73))
 })
 const state={ctx,track,env,prev:-1,depth:0,amp:0,phase:0,lastPos:-1,lastPlaying:false,pressAt:0,releaseAt:0,px:.5,v:0}
 surfaces.set(canvas,state)
 return state
}
function envelopeAt(env,t){
 if(t<0||t>=env.length-1)return 0
 const i=Math.floor(t),u=t-i
 return env[i]*(1-u)+env[i+1]*u
}
function drawFlow(){
 const slider=$('.tp-field')
 if(!slider||slider.closest('[hidden]'))return
 const d=currentPage(),track=music[d.id]
 let state=surfaces.get(slider)
 if(!state||state.track!==track)state=newSurface(slider,track)
 const {env}=state
 const held=scrubbing?.id===d.id
 const here=d.id===current
 const pos=held?scrubbing.value*track.sec:here?audio.currentTime||0:positions.get(d.id)||0
 const on=here&&!audio.paused&&!held
 const now=performance.now()
 if(state.lastPos===pos&&state.lastPlaying===on&&!held&&!state.held&&!state.moving&&!(state.hidden&&layer.hidden))return
 const dt=state.prev>=0?Math.min(.055,Math.max(0,(now-state.prev)*.001)):.016
 state.prev=now
 if(held&&!state.held)state.pressAt=now
 if(!held&&state.held)state.releaseAt=now
 if(!state.lastPlaying&&on)state.playAt=now
 state.held=held;state.lastPlaying=on;state.lastPos=pos
 const frac=clamp01(pos/track.sec)
 const damp=(a,b,t)=>reduce?b:b+(a-b)*Math.exp(-dt/t)
 const pulse=on&&!reduce?envelopeAt(env,pos*36):0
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
 const track=music[d.id]
 const tools='<div class="wh-tools">'+btn('sendcard',ico('share'),'hd-fav','aria-label="Teilen"')+favBtn(d)+'</div>'
 const main=scope<0?title(d):d.topic
 const meta=scope<0?details(d):where(d)+(d.excerpt?' · Auszug':'')
 const heading=btn('read:'+d.id,'<h2>'+main+'</h2><span>'+meta+'</span>','hd-track','aria-haspopup="dialog"')
 const shuttle='<div class="wh-seek"><canvas class="tp-field" width="1080" height="204" aria-hidden="true"></canvas><span class="tp-bubble" aria-hidden="true"></span><input class="wh-range cursor-interaction" aria-label="Wiedergabeposition" type="range" min="0" max="1000" value="0"></div>'
 const timer='<div class="wh-seconds"><span>0:00</span><span>'+time(Math.round(track.sec))+'</span></div>'
 const lone=scope>=0&&items.filter(t=>t.b===scope).length===1
 const controls=lone?'<div class="hd-knobs solo">'+playBtn(d,true)+'</div>':'<div class="hd-knobs">'+btn('song:-1',ico('prior'),'','aria-label="Vorheriger Text"')+playBtn(d,true)+btn('song:1',ico('next'),'','aria-label="Nächster Text"')+'</div>'
 const line='<div class="tp-timing">'+shuttle+timer+'</div>'
 const top='<div class="tp-header">'+heading+tools+'</div>'
 return '<section class="hd-album tp-fokus" aria-label="Audioplayer">'+top+line+controls+'</section>'
}
function scrubFeedback(){
 if(!scrubbing)return
 const {range,value,id}=scrubbing
 const sec=value*music[id].sec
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
  audio.currentTime=value*(audio.duration||music[id].sec)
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
 const total=audio.duration||music[id].sec
 audio.currentTime=Math.max(0,Math.min(total,audio.currentTime+(['ArrowLeft','ArrowDown'].includes(e.key)?-1:1)*(e.shiftKey?5:1)))
 progress()
})
function liveFront(){
 const album=$('.hd-album')
 if(!album||album.closest('[hidden]'))return false
 const here=currentPage().id===current
 const on=here&&(!audio.paused||scrubbing?.resume)
 album.classList.toggle('audible',on)
 album.querySelector('.hs-play').setAttribute('aria-label',on?'Pause':'Anhören')
 drawFlow()
 return here
}
function syncFront(){
 const range=$('.wh-range')
 if(!range)return
 const d=currentPage()
 const pos=scrubbing?.id===d.id?scrubbing.value*music[d.id].sec:current===d.id?audio.currentTime||0:positions.get(d.id)||0
 const fraction=Math.min(1,pos/music[d.id].sec)
 const sec=time(pos)
 if($('.wh-seconds span').textContent!==sec)$('.wh-seconds span').textContent=sec
 range.value=Math.round(fraction*1000)
 range.setAttribute('aria-valuetext',sec)
 
 drawFlow()
}

function swapSong(step){
 const resume=!!current&&!audio.paused
 const list=items.filter(d=>scope<0||scope===d.b)
 if(list.length<2)return
 const d=list[(list.findIndex(i=>i.id===currentPage().id)+step+list.length)%list.length]
 if(current)stop()
 chooseHit(d.id)
 if(resume)toggle(d.id)
 anim($('.wh-reader'),[{opacity:.18,transform:'translateX('+16*step+'px)'},{opacity:1,transform:'none'}],340)
}
function playBtn(d,light=false){
 const active=current===d.id&&!audio.paused
 return rb('play:'+d.id,active?'pause':'play',active?'Pause':title(d)+' · '+where(d)+' vorlesen','hs-play'+(light||active?' hs-lit':''),'data-song="'+d.id+'"')
}
const time=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
function player(d){
 const track=music[d.id]
 return '<div class="hs-player hs-glass">'+playBtn(d,true)+'<div class="hs-wavebox"><div class="hs-wave"><canvas class="ds-mini" aria-hidden="true" width="1080" height="204"></canvas><input type="range" min="0" max="1000" value="0" aria-label="Wiedergabeposition" class="cursor-interaction"></div><div class="hs-times"><span>0:00</span><span>Deutsch</span><span>'+time(Math.round(track.sec))+'</span></div></div></div>'
}
function refreshMini(){
 const d=pick(current)
 mini.hidden=liveFront()||!d||screen!=='tab'||!layer.hidden||audio.paused&&!!$('.hd-landing')
 mini.className='hs-glass'
 if(!mini.hidden){
  if(mini.dataset.songid!==current)mini.innerHTML=btn('read:'+current,book(d.b)+info(title(d),where(d)),'hs-item')+playBtn(d,true)+rb('stop','close','Wiedergabe beenden','hs-tiny')+'<div class="hs-bar"><i></i></div>'
  mini.dataset.songid=current
 }else{mini.dataset.songid='';mini.innerHTML=''}
 all('[data-song]').forEach(b=>{
  const on=b.dataset.song===current&&(!audio.paused||!!scrubbing?.resume)
  const icon=on?'pause':'play'
  if(b.dataset.icon!==icon){b.innerHTML=ico(icon);b.dataset.icon=icon}
  b.classList.toggle('hs-lit',on||!!b.closest('.hs-player,aside'))
  const t=pick(b.dataset.song)
  b.setAttribute('aria-label',on?'Pause':title(t)+' · '+where(t)+' vorlesen')
 })
}
function progress(){
 const track=current||(!layer.hidden&&reader)
 const s=scrubbing?scrubbing.value*music[scrubbing.id].sec:current?audio.currentTime||0:positions.get(reader)||0
 const f=scrubbing?scrubbing.value:track?Math.min(1,s/(current&&audio.duration||music[track].sec)):0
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
 current=id;audio.src=music[id].url
 if(positions.has(id))audio.currentTime=positions.get(id)
}
function stop(forget=false){
 if(forget)positions.delete(current)
 else if(current&&audio.currentTime>0&&!audio.ended&&audio.currentTime<music[current].sec-.25)positions.set(current,audio.currentTime)
 current='';audio.pause();audio.removeAttribute('src');audio.load();refreshMini();progress()
}
function toggle(id){
 if(current===id&&!audio.paused){audio.pause();return}
 loadTrack(id)
 audio.play().then(refreshMini).catch(e=>{if(e.name!=='AbortError')announce('Audio in dieser Vorschau nicht verfügbar')})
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

function library(){
 const lib=i=>btn('select:'+i,volume(i)+'<span>'+books[i][0]+'</span>','hd-cover')
 return '<h1 class="hs-title">Bibliothek</h1><div class="wh-shelf">'+heading('Hadith-Sammlungen')+'<div class="hd-books">'+[0,1,2].map(lib).join('')+'</div>'+heading('Bücher')+'<div class="hd-books">'+[3,4].map(lib).join('')+'</div></div>'
}
function backBar(label,right=''){
 return '<header class="hs-top">'+rb('back','back','Zurück')+'<b>'+label+'</b>'+right+'</header>'
}
function favorites(){
 return '<h1 class="hs-title">Favoriten</h1>'+(fav.length?entries(fav.map(pick),true):empty('bookmark','Noch keine Favoriten','Mit dem Lesezeichen speicherst du einen Hadith oder eine Textstelle.',btn('tab:0','Zur Suche','hs-action')))
}
function timeline(){
 return backBar('',history.length?btn('erase',ico('trash')+'Löschen','hs-clear'):'')+'<h1 class="hs-title">Verlauf</h1>'+(history.length?entries(history.map(pick)):empty('clock','Verlauf ist leer','Hier findest du die zuletzt geöffneten Texte.',btn('tab:0','Zur Suche','hs-action')))
}

function entries(list,full=false){
 return list.map(d=>'<div class="hs-entry">'+btn('read:'+d.id,book(d.b)+info(title(d),details(d),full?'<span class="hs-ex">'+str(brief(d.de,82))+'</span>':''),'hs-item')+playBtn(d)+'</div>').join('')
}
function showSources(){
 const list=books.map((d,i)=>btn('select:'+i,book(i)+info(d[0],d[1])+ico(scope===i?'check':'right'),'hs-choice','aria-pressed="'+(scope===i)+'"')).join('')
 const reset=scope>=0?btn('expandScope',ico('search')+'Überall suchen','hs-action hs-soft'):''
 showSheet('sources','Wo möchtest du suchen?',list+reset)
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
 if(value===scope&&tab===0){searchFocus();return}
 if(tab!==0||scope<0){
  pageScroll[tab]=$('.hs-page').scrollTop
  origin={tab,text:directText,chosen,index,scroll:pageScroll[tab]}
 }
 scope=value;tab=0;mode=scope>=3?1:0;screen='tab'
 directText='';chosen='';discover=true
 render(1);searchFocus()
}
function clearScope(everywhere=false){
 if(!sheet.hidden)closeSheet(true)
 const x=origin
 origin=null;scope=-1;mode=0;discover=false;screen='tab'
 tab=everywhere?0:x?.tab||0
 if(!everywhere){
  directText=x?.text||'';chosen=x?.chosen||''
  index=x?.index??index
 }
 render(-1,everywhere?0:x?.scroll||0)
 if(everywhere&&!directText)searchFocus()
}
function goBack(){
 if(!sheet.hidden){closeSheet();return}
 if(!layer.hidden){collapseLong();return}
 if(screen==='history'){screen='tab';render(-1,pageScroll[tab]);return}
 if(tab!==0){goTab(0);return}
 if(scope>=0){clearScope();return}
 if(directText||discover){chosen='';discover=false;showDirect('');return}
}
function showSheet(kind,label,body){
 clearTimeout(toastID);$('.hs-note').classList.remove('hs-shown');modalKind=kind
 lastButton=document.activeElement
 sheet.innerHTML='<div role="dialog" aria-modal="true" aria-label="'+label+'" class="hs-sheet"><header><h2>'+label+'</h2>'+rb('dismiss','close','Schließen')+'</header>'+body+'</div>'
 sheet.hidden=false;pages.inert=true;dock.inert=true;layer.inert=true
 sheet.querySelector('button').focus({preventScroll:true})
}
function closeSheet(now=false){
 if(sheet.hidden||closing)return
 const done=()=>{
  sheet.hidden=true;sheet.innerHTML='';pages.inert=!layer.hidden;layer.inert=false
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
 const lines=(msg,font,w)=>{
  ctx.font=font
  let out=[],l=''
  for(const s of msg.split(' ')){
   if(ctx.measureText(l+' '+s).width>w){out.push(l);l=s}
   else l+=(l?' ':'')+s
  }
  out.push(l);return out
 }
 const de='480 47px HSInter, sans-serif',ar='64px HSAmiri, serif'
 const a=lines(d.de,de,888),b=lines(d.ar,ar,888)
 can.width=1080;can.height=Math.max(1210,680+a.length*70+b.length*112)
 const h=can.height
 ctx.fillStyle='#2c3038';ctx.fillRect(0,0,1080,h)
 ctx.drawImage(ink,0,0,1200,880,0,0,1080,655)
 const g=ctx.createLinearGradient(0,0,0,655);g.addColorStop(0,'#20283a47');g.addColorStop(1,'#2c3038');ctx.fillStyle=g;ctx.fillRect(0,0,1080,655)
 ctx.fillStyle='#b4d7ff';ctx.font='580 38px HSInter,sans-serif';ctx.fillText('HadithSuche',94,120)
 ctx.font='600 71px HSInter,sans-serif';ctx.fillStyle='#ebf1fa';ctx.fillText(title(d),90,287,906)
 ctx.font='460 36px HSInter,sans-serif';ctx.fillText(where(d)+(d.excerpt?'   ·   Auszug':''),94,365)
 ctx.font=de
 a.forEach((s,i)=>ctx.fillText(s,94,500+i*70))
 ctx.font=ar;ctx.textAlign='right';ctx.direction='rtl'
 b.forEach((s,i)=>ctx.fillText(s,986,550+a.length*70+i*112))
 ctx.direction='ltr';ctx.textAlign='left';ctx.font='420 30px HSInter,sans-serif';ctx.fillStyle='#c3cddd'
 ctx.fillText(d.by?'Überliefert von '+d.by:books[d.b][1],94,h-145)
 ctx.font='380 27px HSInter,sans-serif';ctx.fillText('Sinngemäße Übersetzung   ·   Vorschau',94,h-88)
 return can
}
let shareImage
const nl=String.fromCharCode(10)
function shareText(){
 const d=pick(reader)
 return [title(d)+' · '+where(d)+(d.excerpt?' · Auszug':''),d.de,d.ar,d.by?'Überliefert von '+d.by:books[d.b][1],'Sinngemäße Übersetzung · Vorschau',d.url].join(nl+nl)
}
function share(){
 shareImage=makeImage(pick(reader))
 const image=shareImage.toDataURL('image/png')
 const preview='<div class="share-scroll" role="region" aria-label="Zitatkarte mit Übersetzung und Original" tabindex="0"><img class="hs-sharepic" alt="'+str(shareText())+'" src="'+image+'"></div>'
 const sendBtn=navigator.share?btn('send',ico('share')+'Teilen …','hs-action hs-mainact'):''
 const copy=btn('copy',ico('copy')+'Text kopieren','hs-action hs-soft')
 const download='<a class="hs-action cursor-interaction'+(navigator.share?' hs-soft':'')+'" download="HadithSuche-'+reader+'.png" href="'+image+'">'+ico('save')+'Bild sichern</a>'
 showSheet('share','Teilen',preview+'<div class="hs-actions">'+sendBtn+copy+download+'</div>')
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
 }catch(e){if(e.name!=='AbortError')announce('Bitte Text kopieren oder Bild sichern.')}
}
async function copyText(){
 try{await navigator.clipboard.writeText(shareText())}
 catch{
  const el=document.createElement('textarea')
  el.value=shareText();el.style.cssText='position:absolute;inset:10%;width:80%;background:#151516;color:white;z-index:10;padding:14px'
  sheet.append(el);el.select()
  try{if(!document.execCommand('copy'))throw Error()}catch{announce('Text zum Kopieren markiert');el.onblur=()=>el.remove();return}
  el.remove()
 }
 announce('Text kopiert')
}
host.addEventListener('input',ev=>{
 if(!ev.target.matches('.wh-range')||scrubbing)return
 const id=currentPage().id
 const value=Number(ev.target.value)/1000
 loadTrack(id)
 audio.currentTime=value*music[id].sec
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
  audio.currentTime=el.value/1000*(audio.duration||music[reader].sec)
  progress()
 }
})
host.addEventListener('keydown',ev=>{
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
  case 'unfilter':clearScope();break
  case 'expandScope':clearScope(true);break
  case 'select':setScope(+arg);break
  case 'sources':showSources();break
  case 'resetMain':discover=true;showDirect('');searchFocus();break
  case 'done':doneSearch();break
  case 'useHit':chooseHit(arg);break
  case 'acceptName':chooseHit(currentPage().id);break
  case 'original':openLong(arg,false,'ar');break
  case 'translation':openLong(arg,false,matchRange(pick(arg).de,directTerm)?'resume':'de');break
  case 'read':openLong(arg);break
  case 'speak':sayFrom(Number(arg));break
  case 'jump':followVoice=arg==='de';jumpTo(arg);break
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
   persist();announce(saved?'In Favoriten gespeichert':'Aus Favoriten entfernt');break
  }
  case 'history':
   pageScroll[tab]=$('.hs-page').scrollTop;discover=false;screen='history';render(1);break
  case 'back':goBack();break
  case 'erase':showSheet('erase','Suchverlauf löschen?',small('Alle Einträge im Verlauf werden entfernt. Deine Favoriten bleiben erhalten.')+'<div class="hs-actions">'+btn('dismiss','Abbrechen','hs-action hs-soft')+btn('confirm','Löschen','hs-action')+'</div>');break
  case 'confirm':history=[];persist();closeSheet(true);render();break
  case 'dismiss':closeSheet();break
  case 'share':share();break
  case 'copy':copyText();break
  case 'send':send();break
 }
})
populate();render()
})()
