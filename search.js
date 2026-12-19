// Full text search in German, Russian and Arabic. Same method as the Telegram bot (bot/search.py):
// word stems, synonyms, compound words, typing errors, BM25 and closeness of the words.
// The word index is prepared by tools/build-data.mjs, which loads this very file, so both sides always agree.
(root=>{
'use strict'
const set=s=>new Set(s.split(/\s+/).filter(Boolean))

const STOP={
de:set(`der die das den dem des ein eine einen einem einer eines und oder aber doch nicht kein keine
ist sind war waren wird werden wurde wurden hat haben hatte hatten sein ihr ihm ihn sie er es wir mich mir dich
dir sich auf in im an am zu zum zur von vom mit bei aus nach vor fur uber unter durch als wie wenn dass so auch
nur noch schon mehr sehr dann da hier dort ich du man was wer wo
etwas anderes anderem anderen andere anderer jemand jemanden jemandem diese dieser dieses diesem diesen jene jener jenes
mein meine dein deine seine seiner seinen seinem ihre ihrer ihren ihrem unser unsere euer eure euch uns
dies denn weil ob bis also etwa gegen ohne um welche welcher welches alle allen aller alles beim ins
kann konnte will wollte muss musste darf hatte habe hast bin bist seid gibt gab geht ging kam kamen
hadith uberliefert uberlieferung berichtet berichtete sagte sagt steht stelle`),
ru:set(`и в во не что он на я с со как а то все она так его но да ты к у же вы за бы по только ее мне было вот от меня еще нет о из ему
теперь когда даже ну вдруг ли если уже или ни быть был него до вас нибудь опять уж вам сказал сказала ведь там потом себя ничего ей может они тут где есть
надо ней для мы тебя их чем была сам чтоб без будто чего раз тоже себе под будет ж тогда кто этот того потому этого какой совсем ним здесь этом один почти
мой тем чтобы нее сейчас были куда зачем всех никогда можно при наконец два об другой хоть после над больше тот через эти нас про них какая много разве три
эту моя впрочем свою этой перед иногда лучше чуть том нельзя такой им более всегда конечно всю между хадис хадисе хадисы передают сообщается передал
рассказал пророк посланник аллаха аллах`),
ar:set(`من في علي عن ان الي ما لا هو هي هذا هذه ذلك قال قالت قالوا يقول فقال وقال ثم او قد لم لن اذا كان كانت له لها به بها انه انها يا
صلي الله عليه وسلم رسول النبي رضي عنه عنها عنهما عنهم ابن بن ابي ابو حدثنا اخبرنا سمعت`)
}

// words of one line count as the same
const SYN={
de:`gebet beten salah salat namaz pflichtgebet
gebetswaschung wudu wudhu abdest waschung teilwaschung
ganzwaschung ghusl vollwaschung ganzkorperwaschung
trockenreinigung tayammum tajammum
gebetsruf adhan azan ezan muezzin
iqama ikama gebetsaufruf
moschee masdschid masjid gebetsstatte gebetsplatz
freitagsgebet dschumua jumua juma freitag
nachtgebet tahadschud tahajjud qiyam
verbeugung ruku
niederwerfung sudschud sujud sadschda niederwerfen
gebetsrichtung qibla kibla
vorbeter imam
predigt khutba chutba ansprache
fasten saum sawm siyam fastet fastende oruc
ramadan ramadhan ramazan fastenmonat
fastenbrechen iftar
almosen sadaqa sadaka spende spenden wohltatigkeit
zakat zakah pflichtabgabe almosensteuer armensteuer
pilgerfahrt hadsch hajj hadj wallfahrt
umra umrah
weihezustand ihram
kaaba kaba
opfertier schlachten schlachtung opfer opfern kurban udhiya
paradies dschanna jannah janna
holle hollenfeuer feuer dschahannam jahannam hollenstrafe
engel malak malaika
teufel satan schaitan shaytan iblis
dschinn ginn jinn geister
auferstehung qiyama abrechnung jenseits gericht weltuntergang endzeit
grab graber friedhof grabstatte
tod sterben stirbt gestorben verstorben tote toter
beerdigung begrabnis bestattung totengebet dschanaza janaza totenbegleitung
prophet gesandter gesandte rasul nabi
gefahrten sahaba gefahrte
glaube iman glauben glaubige glaubiger
unglaube kufr unglaubige unglaubiger kafir
beigesellung schirk shirk gotzendienst vielgotterei gotzen gotze beigesellen polytheismus
einheit tauhid tawhid monotheismus eingottglaube
heuchler heuchelei munafiq nifaq
augendienerei riya zurschaustellung angeberei prahlen
neuerung bida bidah
reue tauba tawba bereuen vergebung verzeihung vergeben verzeihen istighfar
sunde sunden vergehen fehltritt sundigen
todsunden kabair hauptsunden
bittgebet dua bitten anrufung anrufen flehen
gedenken dhikr zikr lobpreisung lobpreisen tasbih
koran quran kuran
sure sura
vers aya ayah verse
segen baraka segnung gesegnet
barmherzigkeit erbarmen gnade rahma barmherzig gnadig
geduld sabr geduldig standhaft ausdauer standhaftigkeit
dankbarkeit schukr dankbar danken dank
gottesfurcht taqwa furcht ehrfurcht frommigkeit fromm
vertrauen tawakkul gottvertrauen
absicht niyya vorsatz absichten beweggrund
aufrichtigkeit ikhlas aufrichtig
wissen ilm gelehrte gelehrter kenntnis lernen bildung
zinsen riba wucher zins
handel kauf verkauf geschaft geschafte kaufen verkaufen handler
betrug betrugen tauschen tauschung schwindel
luge lugen lugner unwahrheit belugen
ehrlichkeit wahrhaftigkeit wahrheit ehrlich wahrhaftig
verleumdung ghiba ghibah lastern ublenachrede nachrede tratsch
zorn wut arger wutend zornig
neid neidisch missgunst hasad eifersucht
hochmut stolz arroganz uberheblichkeit kibr eingebildet
geiz geizig knauserig
bescheidenheit demut demutig bescheiden
scham schamhaftigkeit haya schamgefuhl
eltern elternteil
mutter mama mutti
vater papa
kinder kind nachkommen nachwuchs
ehefrau gattin ehefrauen gemahlin
ehemann gatte
ehe heirat hochzeit nikah heiraten eheschliessung verheiraten
brautgabe mahr morgengabe
scheidung talaq scheiden verstossen trennung
verwandte verwandtschaft verwandtschaftsbande familie angehorige
nachbar nachbarn nachbarschaft
gast gaste gastfreundschaft bewirten
waise waisen waisenkind
arme arm bedurftige bedurftig mittellos armut
reiche reichtum vermogen besitz geld wohlstand reich
sklave sklavin sklaven diener knecht freilassen
herrscher fuhrer anfuhrer emir befehlshaber kalif khalifa regent machthaber
gehorsam gehorchen
kampf dschihad jihad krieg feldzug kampfen schlacht
martyrer schahid shahid gefallene
beute kriegsbeute ghanima
auswanderung hidschra hijra auswandern
essen speise nahrung mahlzeit speisen
trinken getrank getranke
wein alkohol berauschendes rauschgetrank khamr rauschmittel betrunken
schweinefleisch schwein
verboten haram verbot untersagt unerlaubt
erlaubt halal zulassig gestattet
kleidung gewand kleid kleider gewander
seide seidenkleidung
gold goldring schmuck
bart barthaare
schnurrbart oberlippenbart
haare haar frisur
zahnholz siwak miswak zahnstocher zahnputzholz zahnburste zahneputzen
beschneidung beschneiden
reinheit reinigung tahara sauberkeit rein
menstruation periode monatsblutung hayd
toilette abort notdurft klo
krankheit kranke krank erkrankung leiden
heilung arznei medizin heilmittel behandlung
ruqya ruqia beschworung heilspruch besprechen
amulett amulette talisman tamima gluckbringer
zauberei magie sihr hexerei zauber zauberer hexe
wahrsager wahrsagerei hellseher kahin sterndeuter astrologie horoskop
omen vorzeichen tiyara aberglaube unglucksbringer
neidblick ayn
traum traume traumdeutung getraumt
bilder bild bildnis abbildung statuen figuren bildermacher zeichnen maler
hund hunde
katze katzen
pferd pferde
kamel kamele kamelstute
tiere tier vieh
reise reisen reisende unterwegs fahrt
gruss friedensgruss salam grussen begrussen
niesen niest
gahnen
schlaf schlafen einschlafen bett
lachen lacht lacheln
weinen weint tranen
zunge reden sprechen
schwur eid schworen beschworen schwort
gelubde nadhr geloben versprechen
zeuge zeugnis bezeugen zeugen
diebstahl stehlen dieb
unzucht zina ehebruch
mord toten totung umbringen
blutgeld diya suhne vergeltung qisas
strafe bestrafung hadd
erbe erbschaft erben erbteil vermachtnis testament
schulden schuld schuldner darlehen leihen kredit
lohn belohnung verdienst
vorherbestimmung qadar schicksal bestimmung
antichrist daddschal dajjal
jesus isa
moses musa
abraham ibrahim
noah nuh
maria maryam
mekka makka
medina madina
jerusalem quds
juden jude jahud
christen christ nasara
buchbesitzer schriftbesitzer
furbitte schafaa fursprache fursprecher
thron arsch
fursprecher heilige auliya gottesfreunde rechtschaffene fromme
segenssuche tabarruk
schutzsuche zuflucht istiadha schutz
hilfesuche istighatha hilfe hilferuf
aischa aisha aysha ayscha aysche
umar omar ömer
uthman osman othman
huraira hurayra hureyra hurairah
dschibril jibril gabriel dschabrail
dschabir jabir
chadidscha khadidscha khadija chadidja
hudhaifa hudhayfa huzaifa
khalid chalid halid
ishaq isaak ishak`,
ru:`намаз молитва салят салат молиться
пост ураза сыям поститься
закят закят милостыня садака
хадж паломничество умра
омовение вуду тахара ритуальное
жена супруга
муж супруг
ребёнок дитя дети малыш
родители отец мать
долг долги задолженность
ложь лгать обман
клятва клясться присяга
развод талак
брак никах свадьба женитьба
наследство наследовать
торговля продажа купля
проценты риба ростовщичество
вино опьяняющее хамр спиртное
свинина свинья
собака пес
сон видение
смерть умирать кончина
могила кладбище
рай джанна
джаханнам огонь
терпение сабр
покаяние тауба раскаяние
намерение ният
вера иман
единобожие таухид
многобожие ширк
азан призыв
джихад борьба
сумерки закат
утро фаджр рассвет
сунна обычай
дуа мольба просьба
зикр поминание`,
ar:''}

const RU_END=`ами ями ого его ому ему ыми ими ией ией ать ять еть ить ует уют ают яют ает ет ут ют ит ат ят ешь ишь ете ите ем им ом ой ей ий ый ая яя ое ее ые ие
ых их ах ях ов ев ам ям ою ею ью ия ие ию ии у ю а я о е ы и ь й`.split(/\s+/).sort((a,b)=>b.length-a.length)
const DE_END=['ungen','ung','ten','tem','ter','tes','en','er','es','em','st','te','e','n','s','t']
const AR_PRE=['وال','فال','بال','كال','ال','لل'],AR_END=['ها','ان','ات','ون','ين','يه','ه','ي']

const LANG={
de:{
 word:/[\p{Script=Latin}\p{M}0-9]+/gu,
 norm:w=>w.toLowerCase().replace(/ß/g,'ss').normalize('NFKD').replace(/[^a-z0-9]+/g,''),
 stem(w){for(const s of DE_END)if(w.length-s.length>=4&&w.endsWith(s))return w.slice(0,-s.length);return w},
 min:3},
ru:{
 word:/[\p{Script=Cyrillic}\p{M}0-9]+/gu,
 norm:w=>w.toLowerCase().normalize('NFC').replace(/ё/g,'е').replace(/[^а-я0-9]+/g,''),
 stem(w){for(const s of RU_END)if(w.length-s.length>=3&&w.endsWith(s))return w.slice(0,-s.length);return w},
 min:3},
ar:{
 word:/[\p{Script=Arabic}\p{M}\u06400-9]+/gu,
 norm:w=>w.replace(/[\p{M}\u0640\ufdf0-\ufdff\ufd40-\ufd4f]/gu,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/[^\u0620-\u064a0-9]+/g,'').replace(/ء/g,''),
 stem(w){
  for(const s of AR_PRE)if(w.length-s.length>=3&&w.startsWith(s)){w=w.slice(s.length);break}
  if(w.length>4&&w[0]==='و')w=w.slice(1)
  for(const s of AR_END)if(w.length-s.length>=3&&w.endsWith(s)){w=w.slice(0,-s.length);break}
  return w},
 min:2}
}
for(const [name,L] of Object.entries(LANG)){
 L.name=name;L.stop=STOP[name]
 const memo=new Map()
 // a word as written in the text -> its stem, '' for filler words
 L.key=raw=>{
  let k=memo.get(raw)
  if(k===undefined){
   const n=L.norm(raw)
   k=n.length<L.min||L.stop.has(n)?'':L.stem(n)
   if(memo.size>60000)memo.clear()
   memo.set(raw,k)
  }
  return k
 }
 L.groups=new Map()
 for(const line of SYN[name].split('\n')){
  const stems=new Set(line.split(' ').filter(Boolean).map(w=>L.stem(L.norm(w))))
  for(const s of stems){
   const all=L.groups.get(s)||new Set()
   for(const x of stems)if(x!==s)all.add(x)
   L.groups.set(s,all)
  }
 }
}
const langOf=text=>/\p{Script=Arabic}/u.test(text)?'ar':/\p{Script=Cyrillic}/u.test(text)?'ru':'de'
const tokens=(text,lang)=>{
 const L=LANG[lang],out=[]
 for(const raw of text.match(L.word)||[]){const k=L.key(raw);if(k)out.push(k)}
 return out
}
// the bare text: lower case, no accents, single spaces
const plain=(text,lang)=>(text.match(LANG[lang].word)||[]).map(LANG[lang].norm).filter(Boolean).join(' ')

// share of letters two words have in common, in order (like Python's difflib)
function alike(a,b){
 let row=new Uint8Array(b.length+1)
 for(let i=1;i<=a.length;i++){
  let diag=0
  for(let j=1;j<=b.length;j++){
   const up=row[j]
   row[j]=a[i-1]===b[j-1]?diag+1:Math.max(up,row[j-1])
   diag=up
  }
 }
 return 2*row[b.length]/(a.length+b.length)
}

const K1=1.4,B=.6
class Engine{
 // data: {lang,words (sorted),df,at,post,len,avg}, boost: one number per text, read(i): the text itself
 constructor(data,boost,read){
  Object.assign(this,data)
  this.L=LANG[data.lang];this.n=data.len.length;this.boost=boost;this.read=read;this.memo=new Map()
 }
 find(word){
  const a=this.words
  let lo=0,hi=a.length-1
  while(lo<=hi){const m=lo+hi>>1;if(a[m]===word)return m;if(a[m]<word)lo=m+1;else hi=m-1}
  return -1
 }
 idf(i){return Math.log(1+(this.n-this.df[i]+.5)/(this.df[i]+.5))}
 // which words of the collection stand for the word that was typed, and how much each one counts
 expand(w,open){
  const key=w+(open?'*':'')
  const known=this.memo.get(key)
  if(known)return known
  const out=new Map(),{words}=this,exact=this.find(w)
  if(exact>=0)out.set(exact,1)
  for(const s of this.L.groups.get(w)||[]){const i=this.find(s);if(i>=0&&!out.has(i))out.set(i,.85)}
  const extra=[]
  const add=(i,weight)=>{if(!out.has(i))extra.push([i,weight])}
  if(w.length>=3)for(let i=0;i<words.length;i++){
   const v=words[i]
   if(v.length>w.length&&v.startsWith(w)){if(open||w.length>=5)add(i,open&&exact<0?.8:.6)}
   else if(w.length>=5&&v.length>w.length&&v.endsWith(w))add(i,.6)
   else if(w.length>=4&&v.length>=5&&w.length>v.length+2&&(w.startsWith(v)||w.endsWith(v)))add(i,.55)
   else if(w.length>=4&&v.length>=4&&v[0]===w[0]&&Math.abs(v.length-w.length)<=2&&v!==w&&alike(w,v)>=(w.length<6?.84:.78))add(i,exact<0?.75:.5)
  }
  extra.sort((a,b)=>b[1]-a[1]||this.df[b[0]]-this.df[a[0]])
  for(const [i,weight] of extra.slice(0,90))out.set(i,weight)
  if(this.lang==='de'&&exact<0&&w.length>=9)for(let i=4;i<w.length-3;i++){
   const a=this.find(this.L.stem(w.slice(0,i).replace(/s+$/,''))),b=this.find(this.L.stem(w.slice(i)))
   if(a>=0&&b>=0&&words[a].length>=4&&words[b].length>=4){if(!out.has(a))out.set(a,.6);if(!out.has(b))out.set(b,.6)}
  }
  if(this.memo.size>400)this.memo.clear()
  this.memo.set(key,out)
  return out
 }
 query(text){
  const {L}=this,raw=text.match(L.word)||[]
  let q=[...new Set(raw.map(L.key).filter(Boolean))]
  if(!q.length)q=[...new Set(raw.map(L.norm).filter(w=>w.length>=L.min).map(L.stem))].slice(0,6)
  if(this.lang==='de')q=q.map(w=>this.find(w)<0&&/ae|oe|ue/.test(w)?L.stem(w.replace(/ae/g,'a').replace(/oe/g,'o').replace(/ue/g,'u')):w)
  return q.slice(0,24)
 }
 // -> {hits:[index …] best first, terms:Set of matched words, sure:all words found}
 search(text,{from=0,to=this.n,limit=400}={}){
  const q=this.query(text)
  if(!q.length)return {hits:[],terms:new Set(),sure:false}
  const open=/[\p{L}]$/u.test(text)
  const lex=new Float32Array(this.n),cov=new Float32Array(this.n),best=new Float32Array(this.n),hold=new Float32Array(this.n)
  const terms=new Set(),spread=[],touched=[]
  const {post,len,avg,at}=this
  let total=0
  q.forEach((w,nr)=>{
   const ex=this.expand(w,open&&nr===q.length-1)
   const own=this.find(w)
   let weight=own>=0?this.idf(own):0
   if(own<0){for(const i of ex.keys())weight=Math.max(weight,this.idf(i));weight=weight||Math.log(1+(this.n+.5)/.5)*.6}
   total+=weight
   const seen=[],map=new Map()
   for(const [i,wt] of ex){
    map.set(this.words[i],wt)
    let p=at[i],d=-1
    for(let left=this.df[i];left>0;left--){
     let shift=0,byte,gap=0
     do{byte=post[p++];gap|=(byte&127)<<shift;shift+=7}while(byte&128)
     d+=gap+1
     const tf=post[p++]
     if(d<from)continue
     if(d>=to)break
     const score=tf?wt*(tf*(K1+1))/(tf+K1*(1-B+B*len[d]/avg)):.55*wt
     if(best[d]===0)seen.push(d)
     if(score>best[d]){best[d]=score;hold[d]=tf?wt:wt*.8}
    }
   }
   for(const d of seen){
    if(cov[d]===0)touched.push(d)
    lex[d]+=weight*best[d];cov[d]+=weight*Math.min(1,hold[d]+.15)
    best[d]=0
   }
   spread.push(map)
   for(const v of map.keys())terms.add(v)
  })
  let top=0
  for(const d of touched){cov[d]/=total;if(cov[d]>top)top=cov[d]}
  // keep what matches about as many of the words as the best one does
  const floor=q.length===1?0:Math.max(.34,top*(q.length>4?.6:.8))
  let list=[]
  for(const d of touched)if(cov[d]>=floor)list.push({d,s:lex[d]*(.25+.75*cov[d]*cov[d])+this.boost[d]})
  list.sort((a,b)=>b.s-a.s)
  const count=list.length
  const bare=plain(text,this.lang)
  const exact=this.lang==='ar'&&q.length===1
  if(q.length>1||bare.length>10||exact){
   const head=list.slice(0,Math.min(list.length,160))
   for(const h of head){
    const body=this.read(h.d)
    // Arabic roots bring many relatives, the very word that was typed comes first
    if(exact&&(' '+plain(body,'ar')+' ').includes(' '+bare+' '))h.s+=.4*total
    if(bare.length>10&&plain(body,this.lang).includes(bare)){h.s+=.6*total;h.exact=true}
    if(q.length>1)h.s+=this.near(body,q,spread)
   }
   head.sort((a,b)=>b.s-a.s)
   list=head.concat(list.slice(head.length))
  }
  return {hits:list.slice(0,limit).map(h=>h.d),count,terms,sure:top>=.9,exact:!!list[0]?.exact&&!list[1]?.exact}
 }
 // bonus when the words stand close together and in the order of the question
 near(body,q,spread){
  const t=tokens(body,this.lang),found=[]
  const chosen=spread.map(map=>{let b='',w=0;for(const x of t){const v=map.get(x);if(v>w){w=v;b=x}}return b})
  const want=new Set(chosen.filter(Boolean))
  if(want.size<2)return 0
  t.forEach((w,i)=>{if(want.has(w))found.push([i,w])})
  let most=0,j=0
  for(let i=0;i<found.length;i++){
   while(found[i][0]-found[j][0]>12)j++
   const here=new Set()
   for(let k=j;k<=i;k++)here.add(found[k][1])
   if(here.size>most)most=here.size
  }
  const pairs=new Set()
  for(let i=1;i<found.length;i++)pairs.add(found[i-1][1]+' '+found[i][1])
  let order=0
  for(let i=1;i<chosen.length;i++)if(chosen[i-1]&&chosen[i]&&pairs.has(chosen[i-1]+' '+chosen[i]))order++
  return 1.2*(most-1)+1.5*order
 }
}

// where the found words stand in a text: [[start,end] …]
function marks(text,terms,lang){
 const out=[],L=LANG[lang]
 if(!terms?.size)return out
 for(const m of text.matchAll(L.word)){
  const k=L.key(m[0])
  if(k&&terms.has(k))out.push([m.index,m.index+m[0].length])
 }
 return out
}

root.HadithSearch={Engine,langOf,tokens,plain,marks,LANG}
})(globalThis)
