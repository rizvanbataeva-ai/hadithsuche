// Loads the texts (data/*.bin, made by tools/build-data.mjs) and hands them out one at a time.
(root=>{
'use strict'
const files=root.hadithFiles,STORE='hadithsuche-data'
const dec=new TextDecoder()
const {Engine}=root.HadithSearch
const open={}          // name -> {head,part}
const COLS=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18] // Buchari, Muslim, Abu Dawud, Tauhid, Fatawa, Wasitiyya, Usul, Qawaid, Nawaqid, Kaschf, Tadmuriyya, Hamawiyya, Furqan, Ubudiyya, Wasila, Arshiyya, Madaniyya, Fatawa 18, Fatawa 19
let first=[],count=0,nums=[],ids=[],place=new Map(),byNumber=new Map(),engines={},boost
const seen=new Map()
let W=root.HadithWords.de   // the language of names and notes
const named=t=>W.code==='ru'?root.hadithNamesRu?.[t]??t:t

async function bytes(name,step){
 const [file,size]=files[name],url=new URL('data/'+file,document.baseURI).href
 let store=null
 try{
  store=await caches.open(STORE)
  const saved=await store.match(url)
  if(saved){
   const data=new Uint8Array(await saved.arrayBuffer())
   if(data.length===size){step(size);return data}
  }
 }catch{}
 const res=await fetch(url)
 if(!res.ok)throw Error('HTTP '+res.status)
 let data
 if(res.body?.getReader){
  data=new Uint8Array(size)
  const reader=res.body.getReader()
  let at=0
  for(;;){
   const {done,value}=await reader.read()
   if(done)break
   if(at+value.length>size)throw Error('size')
   data.set(value,at);at+=value.length;step(value.length)
  }
  if(at!==size)throw Error('size')
 }else{data=new Uint8Array(await res.arrayBuffer());if(data.length!==size)throw Error('size');step(size)}
 store?.put(url,new Response(data,{headers:{'Content-Type':'application/octet-stream'}})).catch(()=>{})
 return data
}
async function load(name,step=()=>{}){
 if(open[name])return
 const raw=await bytes(name,step)
 const buffer=await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
 const size=new DataView(buffer).getUint32(0,true),start=4+size
 const head=JSON.parse(dec.decode(new Uint8Array(buffer,4,size)))
 open[name]={head,part:key=>{const [at,length]=head.parts[key];return new Uint8Array(buffer,start+at,length)}}
 const u32=key=>{const p=open[name].part(key);return new Uint32Array(p.buffer,p.byteOffset,p.length/4)}
 const u16=key=>{const p=open[name].part(key);return new Uint16Array(p.buffer,p.byteOffset,p.length/2)}
 open[name].u16=u16;open[name].u32=u32
 if(name==='core')readCore()
 else if(name==='find')readIndex()
 if(open[name].head.parts.text){open[name].text=open[name].part('text');open[name].at=u32('at')}
 seen.clear()
}
function readCore(){
 const {head,u16}=open.core,c=head.counts
 first=[0]
 for(const key of ['bukhari','muslim','abudawud','tauhid','fatawa','wasitiyya','usul','qawaid','nawaqid','kashf','tadmuriyya','hamawiyya','furqan','ubudiyya','wasila','arshiyya','madaniyya','vol18','vol19'])first.push(first.at(-1)+c[key])
 count=first.at(-1)
 nums=head.n.split(' ')
 const special=new Map(head.ids)
 ids=nums.map((n,i)=>special.get(i)||(i<first[1]?'b':i<first[2]?'m':'a')+n)
 place=new Map(ids.map((id,i)=>[id,i]))
 // "55" also finds 55a, 55b … and "8.1"
 for(let i=0;i<first[3];i++){
  const key=bookOf(i)+':'+nums[i].replace(/[a-z]$|\.\d+$/,'')
  const list=byNumber.get(key)
  if(list)list.push(i);else byNumber.set(key,[i])
 }
 open.core.chapter=u16('ch');open.core.inside=u16('in');open.core.teller=u16('by')
 open.core.grades=open.core.part('grade');open.core.kinds=open.core.part('kind');open.core.flags=open.core.part('flag')
 open.core.noLink=new Set(head.noLink);open.core.sources=new Map(head.src)
}
function readIndex(){
 const f=open.find,b=f.part('boost')
 boost=Float32Array.from(new Int8Array(b.buffer,b.byteOffset,b.length),x=>x/10)
 for(const lang of ['de','ru','ar']){
  engines[lang]=new Engine({lang,words:dec.decode(f.part(lang+'.words')).split('\n'),df:f.u32(lang+'.df'),at:f.u32(lang+'.at'),post:f.part(lang+'.post'),len:f.u16(lang+'.len'),avg:f.head.avg[lang]},boost,i=>raw(FILE[lang],i))
 }
}
const FILE={de:'core',ar:'ar',ru:'ru'}
function raw(name,i){
 const f=open[name]
 return f?.text?dec.decode(f.text.subarray(f.at[i],f.at[i+1])):''
}
const bookOf=i=>{let b=0;while(i>=first[b+1])b++;return b}
// Many phones cannot show the small honorific signs, so they are written out as (r.a.) and (a.s.).
const SIGNS={de:[' (r.a.)',' (a.s.)',' (r.)'],ru:[' (р.а.)',' (а.с.)',' (р.)']}
const signs=(t,lang='de')=>{const s=SIGNS[lang]||SIGNS.de;return t.replace(/\s*[\ufd41-\ufd44]/g,s[0]).replace(/\s*[\ufd47-\ufd49]/g,s[1]).replace(/\s*\ufd40/g,s[2])}
const chapters=b=>W.contentsOf?(W.ready||={})[b]??=open.core.head.chapters[b].map((c,i)=>({...c,name:W.contentsOf[b][i]})):open.core.head.chapters[b]

class Text{
 constructor(i){
  const c=open.core,b=bookOf(i),flag=c.flags[i],ch=c.chapter[i],chapter=chapters(b)[ch]
  this.i=i;this.id=ids[i];this.b=b;this.n=nums[i];this.ch=ch
  this.topic=chapter.name
  this.free=!!(flag&1);this.weak=!!(flag&2);this.ruAi=!!(flag&4);this.hasRu=!!(flag&8)
  const inside=c.inside[i]
  this.kind=W.kind(c.head.kind[c.kinds[i]])
  this.at=W.place(b,chapter.no,inside)
  this.teller=c.head.by[c.teller[i]].replace(/^–$/,'')
  this.by=signs(named(this.teller),W.code)
  this.grade=W.grade(c.head.grade[c.grades[i]].replace(/!$/,''))
  this.excerpt=b===4
  this.source=named(c.sources.get(i)||'')
  this.url=b<3?(c.noLink.has(i)?'':'https://sunnah.com/'+['bukhari','muslim','abudawud'][b]+':'+this.n.replace(/\.\d+$/,'')):b===4?'https://babelmadina.com/livre/s_fmajfatawa/163':(c.head.urls||{})[b]||''
 }
 raw(lang){const k='_'+lang;return this[k]??(open[FILE[lang]]?this[k]=raw(FILE[lang],this.i):'')}
 get de(){return this._showDe??=signs(this.raw('de'))}
 get ru(){return this.hasRu?signs(this.raw('ru'),'ru'):''}
 get ar(){return this.raw('ar')}
 // summary {s,p}, names of the narrators {c}, narrators in Arabic {a}
 // names translated from the Arabic chain come as numbers {k} into the list of names [German, Russian]
 get more(){
  if(!open.more)return {}
  if(!this._more){
   const t=raw('more',this.i),names=t&&W.code!=='de'&&JSON.parse(t).c
   this._more=t?JSON.parse(signs(t)):{}
   if(names)this._more.c=names.map(x=>signs(named(x),W.code))
   const k=this._more.k,all=open.more.head.names
   if(k&&all)this._more.c=k.map(n=>signs(all[n][W.code==='ru'?1:0],W.code))
  }
  return this._more
 }
}
function text(i){
 let t=seen.get(i)
 if(!t){
  if(seen.size>600)seen.clear()
  seen.set(i,t=new Text(i))
 }
 return t
}

root.hadithData={
 load,files,COLS,
 // names, places and grades in another language
 language(l){W=root.HadithWords[l];seen.clear()},
 ready:name=>!!open[name],
 engine:lang=>lang==='de'||open[FILE[lang]]?engines[lang]:undefined,
 text,signs,
 index:id=>place.get(id)??-1,
 id:i=>ids[i],
 num:i=>nums[i],
 range:b=>b<0?[0,count]:[first[b],first[b+1]],
 size:b=>first[b+1]-first[b],
 chapters,
 // where each chapter of a collection starts: [[chapter,from,to] …]
 parts(b){
  const c=open.core
  return c.partList?.[b]||((c.partList||={})[b]=(()=>{
   const out=[]
   for(let i=first[b];i<first[b+1];i++){
    const ch=c.chapter[i],last=out.at(-1)
    if(last&&last[0]===ch)last[2]=i+1;else out.push([ch,i,i+1])
   }
   return out
  })())
 },
 // a number as people write it: "52", "55a", "55" (all versions)
 number(b,n){
  const exact=place.get('bma'[b]+n)
  const all=byNumber.get(b+':'+n)
  if(all)return all
  if(exact!==undefined&&exact<first[3])return [exact]
  return (byNumber.get(b+':'+n.replace(/[a-z]$/,''))||[]).filter(i=>nums[i]===n)
 },
 startsWith(b,n,max=60){
  const out=[]
  for(let i=first[b];i<first[b+1]&&out.length<max;i++)if(nums[i].startsWith(n))out.push(i)
  return out
 }
}
})(window)
