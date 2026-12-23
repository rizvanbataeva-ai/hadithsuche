// The computer version around the phone screen: a rail with the books on the left, a column with the
// hadith of the day and the last texts on the right, and a quiet background. Only a wide window with a mouse
// shows it (see desk.css). All buttons carry data-do="…": app.js, which listens on the whole page, does the work.
(()=>{
'use strict'
const host=document.getElementById('wh-app')
if(!host||!window.HadithWords)return
const wide=matchMedia('(min-width:900px) and (hover:hover) and (pointer:fine)')
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
const BOOKS=[3,5,6,7,8,9,10,11,12,13,14,15,16,4]
// the cloth colours of the volumes, the same as on the shelf: [deep, cloth, foil]
const CLOTH=[['#102d27','#235646','#dfc07d'],['#492719','#7d3e2e','#e7c68c'],['#202434','#324362','#e5c992'],['#33212b','#754457','#e2c6a0'],['#2a2a27','#545953','#e9c68e'],['#122f36','#2a5c64','#e8cc94'],['#1d2147','#3e4586','#ecd29a'],['#30301a','#5f5e2c','#efd495'],['#3b171a','#7c2c30','#f0d4a6'],['#3a2b14','#7d5c2a','#f1dba6'],['#2a1838','#5e3a7a','#ecd6a2'],['#16283d','#2e5a86','#eed7a0'],['#42200e','#b5651d','#f6dca8'],['#0f2e2a','#2f8f7b','#d6f0e6'],['#2a1f3d','#6b4fa0','#e3d9f5'],['#3a1b2e','#b04a7d','#f5d9e6'],['#27300f','#8aa335','#f0f5d0']]
const PATH={
 search:'M18.5 10.6a7.95 7.95 0 1 1-15.9 0 7.95 7.95 0 0 1 15.9 0Zm-2.3 5.6 5.3 5.3',
 books:'M3 4v16M7 4v16m4-16v16m4-15 2.9-.8 4 15-3 .8Z',
 bookmark:'M7 3h10a2 2 0 0 1 2 2v16l-7-4.3L5 21V5a2 2 0 0 1 2-2Z',
 clock:'M3.3 10a9 9 0 1 1 1 6.5M3 5v5h5m4-2.7V12l3.3 2',
 help:'M8.2 8.6a3.9 3.9 0 1 1 5.7 3.5c-1.2.7-1.9 1.5-1.9 3M12 19.4v.2',
 arrow:'M4.2 12h15.6m-7-7 7 7-7 7',
 swap:'M4 8h13m-3.5-3.5L17 8l-3.5 3.5M20 16H7m3.5-3.5L7 16l3.5 3.5'
}
const ico=k=>'<svg class="dk-i" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+PATH[k]+'"/></svg>'
const WORDS={
 de:{sub:['nach Wort oder Nummer','Bücher und Kapitel','gespeicherte Texte','zuletzt gelesen'],how:'So geht es',
  s1:'Wort oder Nummer eingeben',s1d:'z. B. „Buchari 3272“ oder „Absichten“',s2:'Links ein Buch wählen',s2d:'dann wird nur in diesem Buch gesucht',s3:'„Ganz lesen“ oder ▶ drücken',s3d:'der Text öffnet sich, die Stimme liest vor',
  nTexts:'Texte',nBooks:'Bücher',nLangs:'Sprachen',
  day:'Hadith des Tages',read:'Ganz lesen',other:'Anderer Text',recent:'Zuletzt geöffnet',none:'Noch nichts geöffnet. Hier erscheinen deine letzten Texte.',keys:'Tastatur',kSearch:'Zur Suche springen',kStep:'Voriger oder nächster Text',kBack:'Einen Schritt zurück',kHelp:'Hilfe zeigen',lang:'Sprache',help:'Hilfe'},
 ru:{sub:['по слову или номеру','книги и главы','сохранённые тексты','недавно читали'],how:'Как пользоваться',
  s1:'Введите слово или номер',s1d:'например «Бухари 3272» или «намерения»',s2:'Выберите книгу слева',s2d:'тогда поиск идёт только по ней',s3:'Нажмите «Читать» или ▶',s3d:'текст откроется, голос прочитает вслух',
  nTexts:'текстов',nBooks:'книг',nLangs:'языка',
  day:'Хадис дня',read:'Читать полностью',other:'Другой текст',recent:'Недавно открытые',none:'Пока ничего не открыто. Здесь появятся последние тексты.',keys:'Клавиатура',kSearch:'Перейти к поиску',kStep:'Предыдущий или следующий текст',kBack:'Назад на шаг',kHelp:'Показать подсказку',lang:'Язык',help:'Помощь'}
}
const lang=()=>document.documentElement.lang==='ru'?'ru':'de'
const T=()=>window.HadithWords[lang()],D=()=>WORDS[lang()]
const data=()=>window.hadithData
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const brief=(s,n)=>s.length<=n?s:s.slice(0,s.lastIndexOf(' ',n+1)>20?s.lastIndexOf(' ',n+1):n).replace(/[,،.;:]$/,'')+' …'
const spine=i=>{const c=CLOTH[i]||CLOTH[0];return '<span class="dk-spine" style="--deep:'+c[0]+';--cloth:'+c[1]+';--foil:'+c[2]+'"></span>'}
const el=(cls,html='')=>{const e=document.createElement('div');e.className=cls;e.innerHTML=html;return e}

let rail,right,bg,built=false
const LOGO='<svg viewBox="0 0 34 32" fill="none" aria-hidden="true"><path d="M2.5 9v14.3c5.8-.5 10 1.1 14.5 4 4.5-2.9 8.7-4.5 14.5-4V9" stroke="#90c6ff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/><path d="M7.5 4.8v14m4.7-12v13.6m4.8-11.1v13.2m4.8-15.7v13.6m4.7-15.6v14" stroke="#d4eaff" stroke-width="2.55" stroke-linecap="round"/></svg>'

function railHTML(){
 const t=T(),d=D(),db=data(),core=!!db?.ready('core')
 const book=i=>'<button type="button" class="dk-book" data-do="select:'+i+'" data-i="'+i+'">'+spine(i)+'<span class="dk-t"><b>'+esc(t.titles[i])+'</b><small>'+esc(core?t.amount(i,db.size(i)):t.authors[i])+'</small></span></button>'
 const item=(k,tab,label,sub,keycap)=>'<button type="button" class="dk-item" data-do="'+(tab<0?'history':'tab:'+tab)+'" data-tab="'+tab+'">'+ico(k)+'<span class="dk-tx"><b>'+esc(label)+'</b><small>'+esc(sub)+'</small></span>'+(keycap?'<kbd>'+keycap+'</kbd>':'')+'</button>'
 return '<div class="dk-brand">'+LOGO+'<b>HadithSuche</b></div>'+
  '<div class="dk-nav" role="group" aria-label="'+esc(t.menu)+'"><i class="dk-lens"></i>'+
   item('search',0,t.nav[0],d.sub[0],'/')+item('books',1,t.nav[1],d.sub[1])+item('bookmark',2,t.nav[2],d.sub[2])+item('clock',-1,t.past,d.sub[3])+'</div>'+
  '<div class="dk-books">'+
   '<div class="dk-label">'+esc(t.collections)+'</div>'+[0,1,2].map(book).join('')+
   '<div class="dk-label">'+esc(t.shelf)+'</div>'+BOOKS.map(book).join('')+
  '</div>'+
  '<div class="dk-foot"><div class="dk-seg" role="group" aria-label="'+esc(d.lang)+'">'+
   ['de','ru'].map(l=>'<button type="button" data-do="ui:'+l+'" aria-pressed="'+(lang()===l)+'">'+l.toUpperCase()+'</button>').join('')+
  '</div><button type="button" class="dk-help" data-do="help" aria-label="'+esc(d.help)+'">'+ico('help')+'</button></div>'
}

// the hadith of the day: from al-Buchari or Muslim, checked translation only, the same one all day
let shift=0,dayText=null
function chooseDay(){
 const db=data(),l=lang()
 if(!db?.ready('core')||!db.ready('ar')||(l==='ru'&&!db.ready('ru')))return null
 const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)
 const b=(day+shift)%2,[a,z]=db.range(b),n=z-a
 let k=((day+1)*7919+shift*104729)%n
 for(let j=0;j<700;j++,k=(k+9973)%n){
  const t=db.text(a+k)
  if(t.weak)continue
  const body=l==='ru'?(t.hasRu&&!t.ruAi?t.ru:''):(t.free?'':t.de)
  if(body.length<90||body.length>210||!t.ar||t.ar.length>240)continue
  return {t,body}
 }
 return null
}
function dayHTML(c){
 const t=T(),d=D(),x=c.t
 const credit=lang()==='ru'?'<small class="dk-credit">'+esc(t.isnad)+'</small>':''
 return '<h3>'+esc(d.day)+'</h3>'+
  '<div class="dk-dayhead">'+spine(x.b)+'<span><b>'+esc(t.titles[x.b])+'</b><small>'+esc(t.hadith(x.n))+'</small></span></div>'+
  '<p class="dk-ar" lang="ar" dir="rtl">'+esc(x.ar)+'</p>'+
  '<p class="dk-tr">'+esc(c.body)+'</p>'+credit+
  '<div class="dk-row"><button type="button" class="dk-btn dk-main" data-do="read:'+x.id+'"><span>'+esc(d.read)+'</span>'+ico('arrow')+'</button>'+
  '<button type="button" class="dk-btn dk-round" data-dk="other" aria-label="'+esc(d.other)+'" title="'+esc(d.other)+'">'+ico('swap')+'</button></div>'
}
function recentHTML(){
 const t=T(),d=D(),db=data()
 let ids=[]
 try{ids=JSON.parse(localStorage.getItem('hadithsuche.v2')).history||[]}catch{}
 const rows=[]
 for(const id of ids){
  const i=db?.ready('core')?db.index(id):-1
  if(i<0)continue
  const x=db.text(i)
  rows.push('<button type="button" class="dk-row-item" data-do="read:'+esc(id)+'">'+spine(x.b)+'<span class="dk-t"><b>'+esc(t.titles[x.b]+(x.n?' '+x.n:''))+'</b><small>'+esc(brief(x.topic||'',52))+'</small></span></button>')
  if(rows.length===4)break
 }
 return '<h3>'+esc(d.recent)+'</h3>'+(rows.length?rows.join(''):'<p class="dk-none">'+esc(d.none)+'</p>')
}
// how it works (the first step is a button to the search) and the size of the library
function howHTML(){
 const d=D(),t=T(),db=data()
 let total=0
 if(db?.ready('core'))for(const b of [0,1,2,...BOOKS])total+=db.size(b)
 const step=(n,a,b,act)=>'<'+(act?'button type="button" data-do="'+act+'"':'div')+' class="dk-step"><i>'+n+'</i><span><b>'+esc(a)+'</b><small>'+esc(b)+'</small></span></'+(act?'button':'div')+'>'
 const stat=(v,l)=>'<div class="dk-stat"><b>'+esc(v)+'</b><small>'+esc(l)+'</small></div>'
 const num=new Intl.NumberFormat(lang()==='ru'?'ru-RU':'de-DE').format(total)
 return '<h3>'+esc(d.how)+'</h3><div class="dk-steps">'+step(1,d.s1,d.s1d,'tab:0')+step(2,d.s2,d.s2d)+step(3,d.s3,d.s3d)+'</div>'+
  '<div class="dk-stats">'+stat(total?num:'…',d.nTexts)+stat(String(3+BOOKS.length),d.nBooks)+stat('3',d.nLangs)+'</div>'
}
function keysHTML(){
 const d=D()
 const row=(k,txt)=>'<div class="dk-key"><span>'+k.map(x=>'<kbd>'+x+'</kbd>').join('')+'</span><em>'+esc(txt)+'</em></div>'
 return '<h3>'+esc(d.keys)+'</h3>'+row(['/'],d.kSearch)+row(['←','→'],d.kStep)+row(['Esc'],d.kBack)+row(['?'],d.kHelp)
}

// a star of eight points drawn with two squares and a few circles (the geometry of the lattice)
const STAR='<svg viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="1.1" vector-effect="non-scaling-stroke" aria-hidden="true">'+
 '<g vector-effect="non-scaling-stroke"><rect x="-58" y="-58" width="116" height="116"/><rect x="-58" y="-58" width="116" height="116" transform="rotate(45)"/>'+
 '<rect x="-34" y="-34" width="68" height="68" transform="rotate(22.5)"/><rect x="-34" y="-34" width="68" height="68" transform="rotate(67.5)"/>'+
 '<circle r="94"/><circle r="80"/><circle r="62"/><circle r="18"/><path d="M0-94V94M-94 0H94M-66.5-66.5 66.5 66.5M-66.5 66.5 66.5-66.5"/></g></svg>'
function motes(){
 let h=''
 for(let i=0;i<14;i++){
  const x=(7+i*6.7+(i%3)*2.3)%96,s=2+(i*7%4),d=22+(i*5%17),w=-(i*3.1%d)
  h+='<i class="dk-mote" style="--x:'+x.toFixed(1)+'%;--s:'+s+'px;--d:'+d+'s;--w:'+w.toFixed(1)+'s;--dx:'+((i%2?1:-1)*(14+i*3))+'px;--o:'+(.35+(i%4)*.12).toFixed(2)+'"></i>'
 }
 return h
}
let cardDay,cardRecent,cardKeys,cardHow
function build(){
 if(built)return
 built=true
 bg=el('dk-bg','<i class="dk-glow g1"></i><i class="dk-glow g2"></i><i class="dk-glow g3"></i><i class="dk-lattice"></i>'+
  '<i class="dk-star s1">'+STAR+'</i><i class="dk-star s2">'+STAR+'</i><i class="dk-cursor"></i>'+motes())
 bg.setAttribute('aria-hidden','true')
 document.body.insertBefore(bg,host)
 rail=el('dk-rail');right=el('dk-right')
 cardDay=el('dk-card dk-day');cardDay.hidden=true
 cardRecent=el('dk-card dk-recent');cardHow=el('dk-card dk-how');cardKeys=el('dk-card dk-keys')
 right.append(cardDay,cardRecent,cardHow,cardKeys)
 host.append(rail,right)
 paintAll()
 watch()
}
let railKey='',recentKey='',dayKey=''
function paintAll(){
 const db=data(),core=!!db?.ready('core')
 const k=lang()+core
 if(k!==railKey){railKey=k;rail.innerHTML=railHTML();cardKeys.innerHTML=keysHTML();cardHow.innerHTML=howHTML();recentKey='';dayKey=''}
 const r=recentHTML();if(r!==recentKey){recentKey=r;cardRecent.innerHTML=r}
 const l=lang(),ready=!!(db?.ready('core')&&db.ready('ar')&&(l!=='ru'||db.ready('ru')))
 if(ready&&dayKey!==l+shift){
  dayText=chooseDay()
  dayKey=l+shift
  if(dayText){cardDay.innerHTML=dayHTML(dayText);cardDay.hidden=false}
  else cardDay.hidden=true
 }
 sync()
}
// which entry is lit: the tab of the program, the book searched in
function sync(){
 if(!rail)return
 const tabs=[...host.querySelectorAll('.hs-dock nav button')]
 const at=Math.max(0,tabs.findIndex(b=>b.hasAttribute('aria-current')))
 rail.style.setProperty('--i',at)
 rail.classList.toggle('dk-away',!!host.querySelector('.hs-dock.hs-away'))
 rail.querySelectorAll('.dk-item').forEach(b=>{if(+b.dataset.tab===at)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 const name=host.querySelector('.hd-landing.scoped .scope-title span')?.textContent
 const titles=T().titles,sel=name?titles.indexOf(name):-1
 let lit=null
 rail.querySelectorAll('.dk-book').forEach(b=>{if(+b.dataset.i===sel){b.setAttribute('aria-current','true');lit=b}else b.removeAttribute('aria-current')})
 // the lit book is brought into view once, when it changes
 if(lit&&litBook!==sel)lit.scrollIntoView({block:'nearest',behavior:reduce?'instant':'smooth'})
 litBook=sel
}
let litBook=-1
let queued=0
const later=()=>{if(!queued)queued=requestAnimationFrame(()=>{queued=0;paintAll()})}
function watch(){
 const mo=new MutationObserver(later)
 const pages=host.querySelector('main'),dock=host.querySelector('.hs-dock'),gate=host.querySelector('.hs-start')
 if(pages)mo.observe(pages,{childList:true})
 if(dock)mo.observe(dock,{attributes:true,attributeFilter:['class','aria-current'],subtree:true,childList:true})
 new MutationObserver(later).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 if(gate)new MutationObserver(later).observe(gate.parentNode,{childList:true})
 addEventListener('hadith-ready',later)
 addEventListener('storage',later)
 host.addEventListener('click',e=>{
  if(e.target.closest('[data-do="read"],[data-do^="read:"],[data-do^="play:"]'))setTimeout(later,350)
  const o=e.target.closest('[data-dk="other"]')
  if(!o)return
  shift++
  const next=chooseDay()
  if(!next)return
  dayText=next;dayKey=lang()+shift
  const swap=()=>{cardDay.innerHTML=dayHTML(next)}
  if(reduce||!cardDay.animate){swap();return}
  // the old text goes out quickly, the new one comes in a little slower; a short blur hides the swap
  const out=cardDay.animate([{opacity:1,filter:'blur(0)'},{opacity:0,filter:'blur(3px)'}],{duration:110,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'})
  out.finished.then(()=>{
   swap()
   cardDay.animate([{opacity:0,filter:'blur(3px)',transform:'translateY(4px)'},{opacity:1,filter:'blur(0)',transform:'none'}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'})
   out.cancel()
  }).catch(swap)
 })
}

// a soft light under the pointer on cards, rows and buttons (decorative; set only on the one element)
let frame=0,spot=null
addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||!built)return
 const t=e.target.closest?.('.dk-card,.dk-book,.dk-item,.dk-row-item,.dk-btn,.dk-step')
 if(t){
  spot=[t,e.clientX,e.clientY]
  if(!frame)frame=requestAnimationFrame(()=>{
   frame=0
   const [n,x,y]=spot,r=n.getBoundingClientRect()
   n.style.setProperty('--mx',(x-r.left)+'px');n.style.setProperty('--my',(y-r.top)+'px')
  })
 }
 aim.x=e.clientX/innerWidth-.5;aim.y=e.clientY/innerHeight-.5
 if(!drift&&!reduce)drift=requestAnimationFrame(glide)
},{passive:true})
// the lattice of the background follows the pointer a little, with some inertia (decorative only)
const aim={x:0,y:0},pos={x:0,y:0}
let drift=0
function glide(){
 drift=0
 pos.x+=(aim.x-pos.x)*.06;pos.y+=(aim.y-pos.y)*.06
 if(bg){
  bg.style.setProperty('--px',(pos.x*-26).toFixed(2)+'px');bg.style.setProperty('--py',(pos.y*-18).toFixed(2)+'px')
  bg.style.setProperty('--cx',((pos.x+.5)*innerWidth).toFixed(1)+'px');bg.style.setProperty('--cy',((pos.y+.5)*innerHeight).toFixed(1)+'px')
 }
 if(Math.abs(aim.x-pos.x)+Math.abs(aim.y-pos.y)>.0008)drift=requestAnimationFrame(glide)
}

// pressing a button of the phone screen: a light squeeze that follows the finger and comes back smoothly,
// also when let go early (the animation is reversed from where it is, never restarted)
let held=null
host.addEventListener('pointerdown',e=>{
 if(e.pointerType!=='mouse'||e.button!==0||!built||reduce)return
 const b=e.target.closest?.('button:not(:disabled)')
 if(!b||!b.closest('.hs-device')||!b.animate)return
 const w=b.offsetWidth,s=w>260?.988:w>110?.975:.94
 held=b.animate([{transform:'scale('+s+')'}],{duration:120,easing:'cubic-bezier(.23,1,.32,1)',fill:'forwards'})
})
const letGo=()=>{
 const a=held
 if(!a)return
 held=null
 a.onfinish=()=>a.cancel()
 a.reverse()
}
addEventListener('pointerup',letGo,true);addEventListener('pointercancel',letGo,true);addEventListener('dragend',letGo,true)
// keys on the keyboard light their caps in the list
const CAP={'/':'/','ArrowLeft':'←','ArrowRight':'→','Escape':'Esc','?':'?'}
addEventListener('keydown',e=>{
 const k=CAP[e.key]
 if(!k||!cardKeys||e.target.matches?.('input,textarea,select,[contenteditable]'))return
 cardKeys.querySelectorAll('kbd').forEach(n=>{if(n.textContent===k)n.classList.add('dk-down')})
})
addEventListener('keyup',()=>cardKeys?.querySelectorAll('.dk-down').forEach(n=>n.classList.remove('dk-down')))

if(wide.matches)build()
wide.addEventListener?.('change',()=>{if(wide.matches)build()})
})()
