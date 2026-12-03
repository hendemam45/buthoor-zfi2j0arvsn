'use strict';
const KEY=APP.key+'.v1';
const def={motor:{},lang:'ar',dia:'eg',sound:true,limit:10,setup:false,mastered:{},again:{},days:{},plan:{},games:{},badges:{}};
let S;try{S=Object.assign({},def,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){S=Object.assign({},def)}
if(/[?&]demo/.test(location.search)){S.setup=true;S.mastered={'تفاحة':1,'موزة':1,'أرنب':1,'فيل':1,'مواء':1,'نباح':1,'يد':1,'عين':1,'سيارة':1};S.again={'عنب':2,'جمل':1};S.days[new Date().toISOString().slice(0,10)]={min:8,words:5};}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const L=(a,e)=>S.lang==='en'?e:a;
const $=s=>document.querySelector(s);
const today=()=>new Date().toISOString().slice(0,10);
// ---------- عناصر التعلم ----------
function items(kind,id){
 if(kind==='cat'){const c=CATS.find(x=>x.id===id);return c.w.map(w=>({id:w[0],ar:w[0],eg:w[1],gu:w[2],en:w[3],icon:w[4],cat:c.id,color:c.color}))}
 if(kind==='letters')return LETTERS.map(l=>({id:'l'+l[0],ar:l[1],eg:l[1],gu:l[1],en:l[2],icon:l[3],letter:l[0],cat:'letters',color:'#5f8a4d'}));
 if(kind==='phrases')return PHRASES.map((p,i)=>({id:'p'+i,ar:p[0],eg:p[1],gu:p[2],en:p[3],icon:'#'+(PH_PIC[i]||'u_picture'),tag:p[4],cat:'phrases',color:'#d9824b'}));
 return[]}
const ALL=()=>CATS.flatMap(c=>items('cat',c.id));
const ALLI=()=>[...ALL(),...items('letters'),...items('phrases')];
const total=()=>ALLI().length;
const masteredCount=()=>Object.keys(S.mastered).length;
// ---------- صوت ----------
let voices=[];function loadVoices(){try{voices=speechSynthesis.getVoices()||[]}catch(e){voices=[]}}
try{loadVoices();speechSynthesis.onvoiceschanged=loadVoices}catch(e){}
const normT=t=>String(t).replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[\s.,،؟?!:]+/g,' ').trim();
const STAR=(sz=34)=>{const i='st'+Math.floor(Math.random()*1e6);return `<svg class="ob ui" width="${sz}" height="${sz}" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="${i}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset=".55" stop-color="#f5b52e"/><stop offset="1" stop-color="#d98a12"/></linearGradient><radialGradient id="${i}b" cx=".35" cy=".3" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><path d="M32 4l8.2 17.4 19 2.3-14 13 3.7 18.8L32 46.4 15.1 55.5l3.7-18.8-14-13 19-2.3z" fill="url(#${i}a)" stroke="#c9801a" stroke-width="2" stroke-linejoin="round"/><path d="M32 4l8.2 17.4 19 2.3-14 13 3.7 18.8L32 46.4 15.1 55.5l3.7-18.8-14-13 19-2.3z" fill="url(#${i}b)"/></svg>`};
const NAVI=(n,sz=34)=>{const i='nv'+n+Math.floor(Math.random()*1e6);const d=(a,b)=>`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;const hi=`<ellipse cx="24" cy="15" rx="16" ry="6" fill="#fff" opacity=".22"/>`;let g='';
if(n==='home')g=`<defs>${d('#f3a37a','#d4623a')}${d('#fff6e4','#f1dcb4').replace(i,i+'b')}</defs><path d="M10 28V50a4 4 0 0 0 4 4h36a4 4 0 0 0 4-4V28L32 12z" fill="url(#${i}b)" stroke="#c7a46a" stroke-width="2" stroke-linejoin="round"/><path d="M5 31L32 7l27 24-4 4.5L32 15 9 35.500z" fill="url(#${i})" stroke="#b44f2b" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="36" width="12" height="18" rx="3" fill="#8d6137"/><circle cx="35" cy="46" r="1.300" fill="#ffe3a3"/>`;
else if(n==='games')g=`<defs>${d('#69c8b8','#2a8a7d')}</defs><path d="M16 22h32c7 0 11 6 12 14l1.500 10c.8 6-3 10-8 10-4 0-6-3-9-6H19c-3 3-5 6-9 6-5 0-8.800-4-8-10L3 36c1-8 5-14 13-14z" fill="url(#${i})" stroke="#1d6b60" stroke-width="2" stroke-linejoin="round"/><rect x="14" y="30" width="14" height="5" rx="2.500" fill="#fff"/><rect x="18.500" y="25.500" width="5" height="14" rx="2.500" fill="#fff"/><circle cx="44" cy="29" r="3.500" fill="#ffd36b"/><circle cx="51" cy="35" r="3.500" fill="#ff8f7a"/>`;
else if(n==='calendar')g=`<defs>${d('#ffb86b','#e0782a')}</defs><rect x="8" y="12" width="48" height="44" rx="8" fill="#fffaf0" stroke="#d9b98a" stroke-width="2"/><path d="M8 20a8 8 0 0 1 8-8h32a8 8 0 0 1 8 8v8H8z" fill="url(#${i})" stroke="#c0661c" stroke-width="2" stroke-linejoin="round"/><rect x="19" y="5" width="6" height="14" rx="3" fill="#8d6137"/><rect x="39" y="5" width="6" height="14" rx="3" fill="#8d6137"/><path d="M21 43l8 7 15-16" fill="none" stroke="#3f9d75" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
else g=`<defs>${d('#f08aa6','#c24a6c')}${d('#9fd3ff','#4b8fd8').replace(i,i+'b')}</defs><path d="M32 4l22 8v18c0 14-9 25-22 30C19 55 10 44 10 30V12z" fill="url(#${i}b)" stroke="#2f6aab" stroke-width="2" stroke-linejoin="round"/><path d="M32 45S19 37 19 28c0-5 4-8 8-8 3 0 5 1.500 5 4 0-2.500 2-4 5-4 4 0 8 3 8 8 0 9-13 17-13 17z" fill="url(#${i})" stroke="#9c3556" stroke-width="2" stroke-linejoin="round"/>`;
return `<svg class="ob ui" width="${sz}" height="${sz}" viewBox="0 0 64 64" aria-hidden="true">${g}</svg>`};
let IDX=null,PK={},AUD=null;const PF={ar:['2-bclips-ar.pack.1','2-bclips-ar.pack.2','2-bclips-ar.pack.3','2-bclips-ar.pack.4'],eg:'62-3-bclips-eg.pack',gu:'63-4-bclips-gu.pack',en:['1-bclips-en.pack.1','1-bclips-en.pack.2','1-bclips-en.pack.3','1-bclips-en.pack.4']};
function loadIdx(){if(!IDX)IDX=fetch('2-bclips-index.json?v=4').then(r=>r.json()).catch(()=>({}));return IDX}
function getPack(n){if(!PK[n]){const p=PF[n]||('bclips-'+n+'.pack');PK[n]=Array.isArray(p)?Promise.all(p.map(u=>fetch(u).then(r=>r.arrayBuffer()))).then(bs=>{const tot=bs.reduce((a,b)=>a+b.byteLength,0),out=new Uint8Array(tot);let o=0;for(const b of bs){out.set(new Uint8Array(b),o);o+=b.byteLength}return out.buffer}):fetch(p).then(r=>r.arrayBuffer())}return PK[n]}
function speak(text,lang,rate=.8){if(!S.sound)return false;
 const order=lang==='en-US'?['en']:lang==='ar-EG'?['eg','ar']:(S.dia==='gu'?['gu','ar']:['ar']);
 (async()=>{try{const ix=await loadIdx();const k=normT(text);let hit=null;for(const p of order){if(ix[p]&&ix[p][k]){hit=[p,ix[p][k]];break}}
 if(!hit)return;const buf=await getPack(hit[0]);const e=hit[1];const u=URL.createObjectURL(new Blob([buf.slice(e[0],e[0]+e[1])],{type:'audio/mpeg'}));
 if(AUD){try{AUD.pause()}catch(_){}}AUD=new Audio(u);AUD.playbackRate=rate<.7?.75:1;AUD.onended=()=>URL.revokeObjectURL(u);await AUD.play()}catch(_){}})();return true}
function say(it){if(S.lang==='en'){return speak(it.en,'en-US')}
 if(S.dia==='gu')return speak(it.gu,'ar-SA');if(S.dia==='eg')return speak(it.eg,'ar-EG');return speak(it.ar,'ar-SA')}
function beep(ok){if(!S.sound)return;try{const c=new (window.AudioContext||window.webkitAudioContext)();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=ok?660:220;g.gain.value=.08;o.start();o.stop(c.currentTime+(ok?.18:.25));setTimeout(()=>c.close(),400)}catch(e){}}
// ---------- مساعدات ----------
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,n)=>shuffle(a).slice(0,n);
const dpick=(a,n)=>{const seen=new Set(),w=new Set(),o=[];for(const x of shuffle(a)){const s=slugOf(x.icon);if(seen.has(s)||w.has(x.ar))continue;seen.add(s);w.add(x.ar);o.push(x);if(o.length===n)break}return o};
const name=it=>S.lang==='en'?it.en:it.ar;
const ad=n=>S.lang==='en'?String(n):String(n).replace(/[0-9]/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function ring(p,c,s=64,txt=''){const r=26,C=2*Math.PI*r;return `<svg viewBox="0 0 64 64" width="${s}" height="${s}"><circle cx="32" cy="32" r="${r}" fill="none" stroke="#e4d8c3" stroke-width="7"/><circle cx="32" cy="32" r="${r}" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p)}" transform="rotate(-90 32 32)"/><text x="32" y="37" text-anchor="middle" font-size="14" font-weight="800" fill="#2f6f57">${txt}</text></svg>`}
const catProg=id=>{const w=items('cat',id);const m=w.filter(x=>S.mastered[x.id]).length;return[m,w.length]};
function log(minutes,words){const d=today();S.days[d]=S.days[d]||{min:0,words:0};S.days[d].min+=minutes;S.days[d].words+=words;save()}
function streak(){let n=0;const d=new Date();for(;;){const k=d.toISOString().slice(0,10);if(S.days[k]&&(S.days[k].words>0||S.days[k].min>=1)){n++;d.setDate(d.getDate()-1)}else if(n===0&&k===today()){d.setDate(d.getDate()-1)}else break}return n}
// ---------- الشاشات ----------
const V={};
function head(title,back){return `<header class="top">${back?`<button class="back" data-go="${back}" aria-label="${L('رجوع','Back')}">${S.lang==='en'?'‹':'›'}</button>`:''}<h1 class="${(title===APP.ar||title===APP.en)?'logo-h':''}">${title}</h1></header>`}
function tabs(cur){const t=[['home','home',L('الرئيسية','Home')],['games','games',L('ألعاب','Games')],['album','medal',L('ملصقاتي','Stickers')],['plan','calendar',L('الخطة','Plan')],['parent','parent',L('الأهل','Parents')]];return `<nav class="tabs">${t.map(x=>`<button data-go="${x[0]}" class="${cur===x[0]?'on':''}"><span>${x[1]==='medal'?STAR(34):NAVI(x[1],34)}</span>${x[2]}</button>`).join('')}</nav>`}
V.welcome=()=>`<main class="center"><div class="hero">${mascot(300,'cheer')}</div><h1 class="big">${L(APP.ar,APP.en)}</h1><p class="lead">${L('تكلّم معي، وردّد بعدي','Talk with me, say it after me')}</p>
<div class="card"><h3>${L('لغة التطبيق','App language')}</h3><div class="chips"><button class="chip ${S.lang==='ar'?'on':''}" data-set="lang:ar">العربية</button><button class="chip ${S.lang==='en'?'on':''}" data-set="lang:en">English</button></div></div>
<div class="card"><h3>${L('لهجة الصوت','Voice dialect')}</h3><div class="chips"><button class="chip ${S.dia==='eg'?'on':''}" data-set="dia:eg">${L('مصرية','Egyptian')}</button><button class="chip ${S.dia==='gu'?'on':''}" data-set="dia:gu">${L('خليجية','Gulf')}</button><button class="chip ${S.dia==='fu'?'on':''}" data-set="dia:fu">${L('فصحى','Standard')}</button></div><small>${L('النص المكتوب بالفصحى المبسطة. اللهجة للاستماع والمساعدة.','Written text is simple Standard Arabic. The dialect is for listening.')}</small></div>
<button class="btn" data-act="start">${L('هيا نبدأ','Let\'s start')}</button><p class="note">${L('كل البيانات تبقى على هذا الجهاز. لا حساب ولا إعلانات.','All data stays on this device. No account, no ads.')}</p></main>`;
V.home=()=>{const nx=ALLI().find(x=>!S.mastered[x.id]);const m=masteredCount(),t=total();
 return head(L(APP.ar,APP.en))+`<main><div class="hello card">${mascot(110)}<div><h2>${L('أهلًا يا صديقي','Hello, friend')}</h2><p>${L('لقد تعلمتَ','You learned')} <b>${ad(m)}</b> ${L('من','of')} ${ad(t)} ${L('كلمة وعبارة','words and phrases')}</p></div></div>
${nx?`<button class="btn" data-act="cont">${L('تابع التعلم','Continue')}: ${name(nx)}</button>`:`<div class="card">${L('أتممتَ كل شيء. راجع ما تحتاج إلى تكراره.','All done. Review what needs repeating.')}</div>`}
<button class="pathbtn" data-go="path"><span class="pn">${L('المسار','Path')}</span><b>${L('مسار التعلم: ٦ مستويات بأهداف واضحة','Learning path: 6 levels with clear goals')}</b></button>
<button class="pathbtn mo" data-go="motor"><span class="pn">${OB('smile',40)}</span><b>${L('تمارين الفم اليومية','Daily mouth exercises')}</b></button>
${LEVELS.filter(l=>l.cats).map(l=>`<h3 class="sec">${L('المستوى','Level')} ${ad(l.n)}: ${L(l.ar,l.en)}</h3><div class="grid">${l.cats.map(id=>{const c=CATS.find(x=>x.id===id);const[a,b]=catProg(c.id);return `<button class="tile" style="--c:${c.color}" data-go="cat/${c.id}">${ring(a/b,c.color,52,ad(a))}<span>${L(c.ar,c.en)}</span></button>`}).join('')}</div>`).join('')}
<h3 class="sec">${L('الحروف والجمل والأناشيد','Letters, sentences and rhymes')}</h3><div class="grid">
<button class="tile" style="--c:#5f8a4d" data-go="list/letters"><span class="big2">أ ب ت</span><span>${L('الحروف','Letters')}</span></button>
<button class="tile" style="--c:#d9824b" data-go="list/phrases"><span class="big2">${ui('chat',48)}</span><span>${L('عبارات وجمل','Phrases')}</span></button>
<button class="tile" style="--c:#c7746a" data-go="rhymes"><span class="big2">${ui('music',48)}</span><span>${L('أناشيد','Rhymes')}</span></button></div></main>`+tabs('home')};
V.cat=id=>{const c=CATS.find(x=>x.id===id);return head(L(c.ar,c.en),'home')+`<main><button class="btn" data-go="learn/cat/${id}/0">${L('ابدأ التدريب','Start training')}</button><div class="grid g2">${items('cat',id).map((it,i)=>`<button class="wcard ${S.mastered[it.id]?'ok':''}" data-go="learn/cat/${id}/${i}"><div class="pic">${pic(it.icon,84)}</div><b>${name(it)}</b>${S.mastered[it.id]?'<i class="tick">✓</i>':''}</button>`).join('')}</div></main>`+tabs('home')};
const pw=p=>p.ar.trim().split(/\s+/).length;
V.list=k=>{
 if(k==='phrases'){
  const its=items('phrases');
  const G3=[[2,'عبارات من كلمتين','Two-word phrases'],[3,'عبارات من ثلاث كلمات','Three-word phrases'],[4,'عبارات من أربع كلمات','Four-word phrases']];
  return head(L('عبارات وجمل','Phrases'),'home')+`<main><button class="btn" data-go="learn/phrases/x/0">${L('ابدأ التدريب','Start training')}</button>`+
   G3.map(g=>{const grp=its.filter(x=>pw(x)===g[0]);if(!grp.length)return '';
    return `<section class="psec"><h3 class="psech">${L(g[1],g[2])}<span class="pchip">${ad(grp.length)}</span></h3><div class="pgrid">`+
     grp.map(x=>`<button class="pcard ${S.mastered[x.id]?'ok':''}" data-go="learn/phrases/x/${its.indexOf(x)}"><span class="pimg">${pic(x.icon,112)}</span><b>${x.ar}</b><small>${x.en}</small>${S.mastered[x.id]?'<i class="tick">✓</i>':''}</button>`).join('')+
     `</div></section>`}).join('')+`</main>`+tabs('home');
 }
 const its=items(k);
 return head(k==='letters'?L('الحروف','Letters'):L('عبارات وجمل','Phrases'),'home')+`<main><button class="btn" data-go="learn/${k}/x/0">${L('ابدأ التدريب','Start training')}</button><div class="grid g2">${its.map((it,i)=>`<button class="wcard ${S.mastered[it.id]?'ok':''}" data-go="learn/${k}/x/${i}"><div class="pic">${it.icon?pic(it.icon,70):ui('chat',80)}</div>${it.letter?`<div class="let">${it.letter}</div>`:''}<b>${name(it)}</b>${S.mastered[it.id]?'<i class="tick">✓</i>':''}</button>`).join('')}</div></main>`+tabs('home')};
let CUR={kind:'none',id:'',i:0,t0:0};
V.learn=(kind,id,i)=>{i=+i;const its=items(kind,id);const it=its[i];if(!it)return V.home();CUR={kind,id,i,t0:CUR.t0||Date.now()};
 const dtxt=S.dia==='gu'?it.gu:S.dia==='eg'?it.eg:'';const dname=S.dia==='gu'?L('بالخليجية','In Gulf'):L('بالمصرية','In Egyptian');
 setTimeout(()=>say(it),350);
 const back=kind==='cat'?`cat/${id}`:`list/${kind}`;
 return head(`\u2066${ad(i+1)} / ${ad(its.length)}\u2069`,back)+`<main class="center learn"><div class="bigpic" style="--c:${it.color}">${it.icon?pic(it.icon,170):ui('chat',80)}</div>
${it.letter?`<div class="letter">${it.letter}</div>`:''}<h2 class="word">${it.ar}</h2>
${S.lang==='en'||true?`<div class="en">${it.en}</div>`:''}
${dtxt&&dtxt!==it.ar&&S.lang==='ar'?`<div class="dia">${dname}: <b>${dtxt}</b></div>`:''}
<div class="row"><button class="btn sm" data-act="listen">${spk} ${L('استمع','Listen')}</button><button class="btn sm alt" data-act="slow">${ui('turtle',28)} ${L('ببطء','Slowly')}</button></div>
<div class="say" id="say">${L('الآن قل: ','Now say: ')}<b>${it.ar}</b></div>
<div class="row"><button class="btn good" data-act="good">${L('نطقها جيدًا','Said it well')}</button><button class="btn again" data-act="again">${L('مرة أخرى','Again')}</button></div>
<small class="note">${L('يختار الوالد أو المعلّم التقدير بعد أن يسمع الطفل.','A parent or teacher picks the rating after listening.')}</small></main>`};

V.path=()=>head(L('مسار التعلم','Learning path'),'home')+`<main><div class="card">${L('ست مراحل من الأسهل إلى الأصعب. ابدأ بالمستوى الأول وانتقل عندما يتقن الطفل معظم الكلمات.','Six stages from easier to harder. Start at level 1 and move on when the child has most words.')}</div>${LEVELS.map(l=>{let a=0,b=0;if(l.cats)l.cats.forEach(id=>{const p=catProg(id);a+=p[0];b+=p[1]});if(l.phr){items('phrases').forEach(x=>{b++;if(S.mastered[x.id])a++})}if(l.motor){b=MOTOR.length;a=MOTOR.filter(m=>S.motor[m.id]).length}const go1=l.motor?'motor':l.phr?'list/phrases':'cat/'+l.cats[0];return `<div class="card lvl"><div class="lv">${ad(l.n)}</div><div class="lb"><h3>${L(l.ar,l.en)}</h3><small>${L('العمر التقريبي','Approx. age')}: ${S.lang==='en'?l.age.replace(/[١-٩]/g,x=>'١٢٣٤٥٦٧٨٩'.indexOf(x)+1):l.age}</small><ul>${(S.lang==='en'?l.goalE:l.goal).map(g=>`<li>${g}</li>`).join('')}</ul><div class="prow"><div class="bar"><i style="width:${b?a/b*100:0}%;background:#2f8460"></i></div><small>${ad(a)}/${ad(b)}</small></div><button class="btn sm alt" data-go="${go1}">${L('ابدأ','Start')}</button></div></div>`}).join('')}<small class="note">${L('الأعمار تقريبية. كل طفل يتقدم بإيقاعه.','Ages are approximate. Each child moves at their own pace.')}</small></main>`+tabs('home');
V.motor=()=>head(L('تمارين الفم','Mouth exercises'),'home')+`<main><div class="card warn">${L('بإشراف الوالد دائمًا. توقفوا إذا تعب الطفل أو انزعج. هذه تمارين عامة، وقد يقترح الطبيب تمارين أخرى.','Always with a parent. Stop if the child is tired or upset. These are general exercises. The doctor may suggest other exercises.')}</div><div class="grid">${MOTOR.map(m=>`<button class="wcard ${S.motor[m.id]?'ok':''}" data-go="mex/${m.id}"><div class="pic">${pic(m.icon,84)}</div><b>${L(m.ar,m.en)}</b>${S.motor[m.id]?'<i class="tick">✓</i>':''}</button>`).join('')}</div></main>`+tabs('home');
let MT=null;
V.mex=id=>{const m=MOTOR.find(x=>x.id===id);if(!m)return V.motor();if(MT){clearInterval(MT);MT=null}const i=MOTOR.indexOf(m);
 return head(`${ad(i+1)} / ${ad(MOTOR.length)}`,'motor')+`<main class="center"><div class="bigpic" style="--c:#ef8a45">${pic(m.icon,150)}</div><h2 class="word" style="font-size:40px">${L(m.ar,m.en)}</h2><div class="card" style="text-align:start"><ol>${(S.lang==='en'?m.e:m.s).map(x=>`<li>${x}</li>`).join('')}</ol></div><div class="timer" id="mt">${ad(m.sec)}</div><div class="row"><button class="btn sm" data-act="mstart" data-id="${m.id}">${L('ابدأ المؤقت','Start timer')}</button><button class="btn sm alt" data-act="mdone" data-id="${m.id}">${L('تم','Done')}</button></div></main>`};
// ---------- الألعاب ----------
V.games=()=>head(L('الألعاب','Games'))+`<main><div class="grid g1">
${[['pick','picture',L('أين الصورة؟','Which picture?'),L('استمع واختر الصورة الصحيحة','Listen and choose the picture')],['sound','paw',L('من يقول؟','Who says it?'),L('اختر صوت الحيوان','Pick the animal sound')],['letter','abc',L('أول حرف','First letter'),L('بأي حرف يبدأ؟','Which letter does it start with?')],['odd','magnify',L('من لا ينتمي؟','Which one is different?'),L('اختر الصورة المختلفة','Pick the odd one out')],['memory','puzzle',L('أزواج الذاكرة','Memory pairs'),L('اقلب البطاقات وطابق','Flip and match')],['build','bricks',L('رتّب الجملة','Build the sentence'),L('رتّب الكلمات','Put the words in order')]].map(g=>`<button class="gcard" data-go="game/${g[0]}"><span class="gi">${ui(g[1],56)}</span><div><b>${g[2]}</b><small>${g[3]}</small></div></button>`).join('')+(window.G2LIST?G2LIST():'')}</div></main>`+tabs('games');
let G=null;
function newGame(type){G={type,r:0,n:8,ok:0,q:null,done:false};if(type==='memory'){G.n=1;G.cards=null}nextQ()}
function nextQ(){if(G.type==='memory')return;if(G.r>=G.n){G.done=true;return}G.r++;
 if(G.type==='odd'){const gs=['fruits','veg','animals','clothes','house','vehicles','food','body'];const ab=pick(gs,2);const A=pick(items('cat',ab[0]),2),B=pick(items('cat',ab[1]),1)[0];G.q={ans:B,opts:shuffle([A[0],A[1],B])}}
 else if(G.type==='pick'){const a=dpick(ALL().filter(x=>x.icon&&!['two','sounds','opp'].includes(x.cat)),3);G.q={ans:a[0],opts:shuffle(a)};setTimeout(()=>say(a[0]),300)}
 else if(G.type==='sound'){const s=items('cat','sounds');const a=pick(s,3);G.q={ans:a[0],opts:shuffle(a)}}
 else if(G.type==='letter'){const l=LETTERS;const a=pick(l,3);G.q={ans:a[0],opts:shuffle(a)};setTimeout(()=>speak(a[0][1],'ar-SA'),300)}
 else if(G.type==='build'){const ph=PHRASES.map((p,i)=>({p,i})).filter(x=>x.p[0].replace('؟','').split(' ').length>=2);const x=pick(ph,1)[0];const words=x.p[0].replace('؟','').split(' ');G.q={ph:x.p,words,chosen:[],pool:shuffle(words.map((w,i)=>({w,i}))),used:[]};if(G.q.pool.every((e,k)=>e.i===k)&&words.length>1)G.q.pool.reverse()}}
V.game=type=>{if(!G||G.type!==type)newGame(type);
 const titles={pick:L('أين الصورة؟','Which picture?'),sound:L('من يقول؟','Who says it?'),letter:L('أول حرف','First letter'),odd:L('من لا ينتمي؟','Which one is different?'),memory:L('أزواج الذاكرة','Memory pairs'),build:L('رتّب الجملة','Build the sentence')};
 let body='';
 if(G.done)body=`<div class="center"><div class="hero">${mascot(260,'cheer')}</div><h2>${L('أحسنت','Well done')}</h2><p class="lead">${G.type==='memory'?`${ad(G.moves)} ${L('محاولة','moves')}`:`${ad(G.ok)} / ${ad(G.n)}`}</p><button class="btn" data-act="replay">${L('العب مرة أخرى','Play again')}</button><button class="btn alt" data-go="games">${L('كل الألعاب','All games')}</button></div>`;
 else if(type==='odd'){const q=G.q;body=`<p class="prog" dir="ltr">${ad(G.r)} / ${ad(G.n)}</p><div class="center"><h3>${L('ما الذي لا ينتمي؟','Which one is different?')}</h3></div><div class="grid g3">${q.opts.map((o,i)=>`<button class="opt" data-act="ans" data-i="${i}">${pic(o.icon,90)}<small>${name(o)}</small></button>`).join('')}</div>`}
 else if(type==='pick'){const q=G.q;body=`<p class="prog" dir="ltr">${ad(G.r)} / ${ad(G.n)}</p><div class="center"><h2 class="word">${name(q.ans)}</h2><button class="btn sm" data-act="repeatq">${spk} ${L('استمع','Listen')}</button></div><div class="grid g3">${q.opts.map((o,i)=>`<button class="opt" data-act="ans" data-i="${i}">${pic(o.icon,90)}</button>`).join('')}</div>`}
 else if(type==='sound'){const q=G.q;body=`<p class="prog" dir="ltr">${ad(G.r)} / ${ad(G.n)}</p><div class="center"><div class="bigpic">${pic(q.ans.icon,150)}</div><h3>${L('ما صوت هذا الحيوان؟','What sound does it make?')}</h3></div><div class="grid g1">${q.opts.map((o,i)=>`<button class="optw" data-act="ans" data-i="${i}">${o.ar}<small>${o.en}</small></button>`).join('')}</div>`}
 else if(type==='letter'){const q=G.q;body=`<p class="prog" dir="ltr">${ad(G.r)} / ${ad(G.n)}</p><div class="center"><div class="bigpic">${pic(q.ans[3],150)}</div><h2 class="word">${q.ans[1]}</h2><button class="btn sm" data-act="repeatq">${spk}</button></div><div class="grid g3">${q.opts.map((o,i)=>`<button class="optw big2" data-act="ans" data-i="${i}">${o[0]}</button>`).join('')}</div>`}
 else if(type==='memory'){if(!G.cards){const pairs=dpick(ALL().filter(x=>x.icon&&!['sounds','opp','phrases','letters'].includes(x.cat)),6);G.cards=shuffle(pairs.flatMap(p=>[{k:p.id,it:p,f:false,m:false},{k:p.id,it:p,f:false,m:false}]));G.flip=[];G.moves=0}
  const all=G.cards.every(c=>c.m);if(all)G.done=true;
  body=all?`<div class="center"><div class="hero">${mascot(260,'cheer')}</div><h2>${L('أحسنت','Well done')}</h2><p class="lead">${ad(G.moves)} ${L('محاولة','moves')}</p><button class="btn" data-act="replay">${L('العب مرة أخرى','Play again')}</button></div>`:`<p class="prog" dir="ltr">${L('محاولات','Moves')}: ${ad(G.moves)}</p><div class="grid g3 mem">${G.cards.map((c,i)=>`<button class="mcard ${c.f||c.m?'up':''} ${c.m?'ok':''}" data-act="flip" data-i="${i}">${c.f||c.m?pic(c.it.icon,64):`<span class="mback">${OB('u_paw',30)}</span>`}</button>`).join('')}</div>`}
 else if(type==='build'){const q=G.q;body=`<p class="prog" dir="ltr">${ad(G.r)} / ${ad(G.n)}</p><div class="center"><small>${L('رتّب الكلمات لتكوّن جملة','Order the words')}: ${S.lang==='en'?q.ph[3]:''}</small></div><div class="slot">${q.chosen.map(e=>`<span class="chipw">${e.w}</span>`).join('')||'&nbsp;'}</div><div class="chips">${q.pool.map((e,k)=>`<button class="chipw ${q.used.includes(k)?'used':''}" data-act="pw" data-i="${k}">${e.w}</button>`).join('')}</div><div class="row"><button class="btn sm alt" data-act="clear">${L('مسح','Clear')}</button></div>`}
 return head(titles[type],'games')+`<main>${body}</main>`+tabs('games')};
// ---------- الملصقات ----------
function medal(c,n){const F={'#5f8a4d':'none','#d9824b':'none','#c9a043':'none','#8a7aa6':'none','#c7746a':'none'};const lock=!F[c];return `<span class="mdl ${lock?'lk':''}">${STAR(72)}<i>${ad(n)}</i></span>`.replace('<img ',`<img style="filter:${lock?'grayscale(1) opacity(.55)':F[c]}" `)}
const BADGES=[[5,'#5f8a4d'],[20,'#d9824b'],[50,'#c9a043'],[100,'#8a7aa6']];
V.album=()=>head(L('ملصقاتي','My stickers'))+`<main><div class="card"><h3>${L('الأوسمة','Badges')}</h3><div class="medals">${BADGES.map(b=>{const got=masteredCount()>=b[0];return `<div class="medal ${got?'':'lock'}">${medal(got?b[1]:'#cfc4ae',b[0])}<small>${ad(b[0])} ${L('كلمة','words')}</small></div>`}).join('')}<div class="medal ${streak()>=3?'':'lock'}">${medal(streak()>=3?'#c7746a':'#cfc4ae','3')}<small>${L('٣ أيام متتالية','3-day streak')}</small></div></div></div>
${CATS.map(c=>{const w=items('cat',c.id);return `<div class="card"><h3 style="color:${c.color}">${L(c.ar,c.en)} · ${ad(catProg(c.id)[0])}/${ad(w.length)}</h3><div class="stick">${w.map(it=>S.mastered[it.id]?`<div class="st" style="--c:${c.color}">${pic(it.icon,44)}</div>`:`<div class="st lock">?</div>`).join('')}</div></div>`}).join('')}</main>`+tabs('album');
// ---------- الأناشيد ----------
V.rhymes=()=>head(L('أناشيد','Rhymes'),'home')+`<main>${RHYMES.map((r,i)=>`<div class="card"><h3>${L(r[0],r[2])}</h3>${(S.lang==='en'?r[3]:r[1]).map(l=>`<div class="line">${l}</div>`).join('')}<button class="btn sm" data-act="rhyme" data-i="${i}">${spk} ${L('استمع','Listen')}</button></div>`).join('')}<small class="note">${L('الأناشيد بالفصحى المبسطة وتُسمع بصوت مسجَّل.','The rhymes are in simple Standard Arabic and play from recorded voice.')}</small></main>`+tabs('home');
// ---------- الخطة ----------
V.plan=()=>head(L('خطة ٨ أسابيع','8-week plan'))+`<main><div class="card">${L('عشر دقائق يوميًا. ضعوا علامة على كل يوم تدرّبتم فيه.','Ten minutes a day. Tick each day you practised.')}</div>${PLAN.map((p,w)=>`<div class="card"><h3>${L(p[0],p[3])}</h3><p>${L(p[1],p[4])}</p><div class="chips">${p[2].map(id=>`<button class="chip" data-go="cat/${id}">${L(CATS.find(c=>c.id===id).ar,CATS.find(c=>c.id===id).en)}</button>`).join('')}</div><div class="days">${[0,1,2,3,4,5,6].map(d=>`<button class="day ${S.plan[w+'-'+d]?'on':''}" data-act="day" data-k="${w}-${d}">${ad(d+1)}</button>`).join('')}</div></div>`).join('')}</main>`+tabs('plan');
// ---------- الأهل ----------
let gate=null,unlocked=false;
V.parent=()=>{if(!unlocked){if(!gate){const a=3+Math.floor(Math.random()*6),b=3+Math.floor(Math.random()*6);gate={a,b}}
 return head(L('للأهل فقط','For parents'))+`<main class="center"><div class="card"><h3>${L('سؤال للأهل','Question for parents')}</h3><p class="lead" dir="ltr" style="text-align:center">${ad(gate.a)} × ${ad(gate.b)} = ؟</p><input id="gin" type="text" inputmode="numeric" class="inp" aria-label="answer"><button class="btn" data-act="gate">${L('فتح','Open')}</button><small id="gerr"></small></div></main>`+tabs('parent')}
 const days=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=d.toISOString().slice(0,10);days.push([k.slice(5),(S.days[k]||{}).min||0])}
 const mx=Math.max(10,...days.map(d=>d[1]));const needs=Object.entries(S.again).filter(([id])=>!S.mastered[id]).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([id])=>ALLI().find(x=>x.id===id)).filter(Boolean);
 return head(L('تقرير الأهل','Parent report'))+`<main>
<div class="card"><h3>${L('ملخص','Summary')}</h3><p>${L('أتقن','Mastered')}: <b>${ad(masteredCount())}</b> / ${ad(total())} · ${L('أيام متتالية','Streak')}: <b>${ad(streak())}</b></p></div>
<div class="card"><h3>${L('الدقائق في آخر ٧ أيام','Minutes, last 7 days')}</h3><div class="bars">${days.map(d=>`<div><i style="height:${Math.round(d[1]/mx*70)+2}px"></i><small>${ad(d[1])}</small><small>${ad(d[0])}</small></div>`).join('')}</div></div>
<div class="card"><h3>${L('بحسب المجموعة','By collection')}</h3>${CATS.map(c=>{const[a,b]=catProg(c.id);return `<div class="prow"><span>${L(c.ar,c.en)}</span><div class="bar"><i style="width:${a/b*100}%;background:${c.color}"></i></div><small>${ad(a)}/${ad(b)}</small></div>`}).join('')}</div>
<div class="card"><h3>${L('يحتاج إلى تكرار','Needs repeating')}</h3>${needs.length?needs.map(n=>`<span class="chip">${name(n)}</span>`).join(''):`<small>${L('لا شيء الآن','Nothing yet')}</small>`}</div>
<div class="card"><h3>${L('إعدادات','Settings')}</h3><div class="chips"><button class="chip ${S.lang==='ar'?'on':''}" data-set="lang:ar">العربية</button><button class="chip ${S.lang==='en'?'on':''}" data-set="lang:en">English</button></div>
<div class="chips"><button class="chip ${S.dia==='eg'?'on':''}" data-set="dia:eg">${L('مصرية','Egyptian')}</button><button class="chip ${S.dia==='gu'?'on':''}" data-set="dia:gu">${L('خليجية','Gulf')}</button><button class="chip ${S.dia==='fu'?'on':''}" data-set="dia:fu">${L('فصحى','Standard')}</button></div>
<div class="chips"><button class="chip ${S.sound?'on':''}" data-set="sound:${S.sound?0:1}">${L('الصوت','Sound')}: ${S.sound?L('يعمل','On'):L('متوقف','Off')}</button></div>
<div class="chips">${[5,10,15,20].map(m=>`<button class="chip ${S.limit===m?'on':''}" data-set="limit:${m}">${ad(m)} ${L('دقيقة','min')}</button>`).join('')}</div></div>
<div class="card"><h3>${L('نصائح','Tips')}</h3>${TIPS.map(t=>`<p><b>${L(t[0],t[2])}</b><br>${L(t[1],t[3])}</p>`).join('')}</div>
<div class="card warn"><h3>${L('متى نراجع الطبيب؟','When to see the doctor')}</h3><ul>${FLAGS.map(f=>`<li>${L(f[0],f[1])}</li>`).join('')}</ul><small>${L('هذا التطبيق وسيلة مساعدة ولا يغني عن الطبيب.','This app supports but never replaces the doctor.')}</small></div>
<div class="card"><button class="btn sm" data-act="print">${prn} ${L('طباعة التقرير','Print report')}</button><button class="btn sm alt" data-act="lock">${L('قفل','Lock')}</button><button class="btn sm danger" data-act="reset">${L('مسح كل البيانات','Erase all data')}</button><small style="display:block;width:100%;margin-top:10px;text-align:center">${L('كل البيانات على هذا الجهاز فقط.','All data stays on this device.')}</small></div><p class="credit" style="text-align:center;margin:18px 0 90px;opacity:.8;font-size:14px">${L('إعداد ومراجعة د. هند أحمد • طبيبة تخاطب','Prepared and reviewed by Dr. Hend Ahmed, phoniatrician.')}</p></main>`+tabs('parent')};
// ---------- الموجّه ----------
function route(){const h=(location.hash||'#/').slice(2);let [v,a,b,c]=h.split('/');
 if(!S.setup&&v!=='welcome'){v='welcome'}if(!v)v='home';
 if(v!=='game')G=G;
 let html;try{html=v==='welcome'?V.welcome():v==='home'?V.home():v==='cat'?V.cat(a):v==='list'?V.list(a):v==='learn'?V.learn(a,a==='cat'?b:'x',a==='cat'?c:(b==='x'?c:b)):v==='games'?V.games():v==='game'?V.game(a):v==='game2'?(V.game2?V.game2(a):V.games()):v==='album'?V.album():v==='path'?V.path():v==='motor'?V.motor():v==='mex'?V.mex(a):v==='rhymes'?V.rhymes():v==='plan'?V.plan():v==='parent'?V.parent():V.home()}catch(e){html=`<main><p>${e.message}</p></main>`;console.error(e)}
 document.title=APP.ar+' · '+APP.en;document.documentElement.lang=S.lang==='en'?'en':'ar';document.documentElement.dir=S.lang==='en'?'ltr':'rtl';
 $('#app').innerHTML=twemojify(html);window.scrollTo(0,0)}
const go=p=>{location.hash='#/'+p};
function rerender(){route()}
// ---------- الأحداث ----------
function mark(good){const it=items(CUR.kind,CUR.id)[CUR.i];if(!it)return;
 if(good){S.mastered[it.id]=1;delete S.again[it.id];log(0,1);beep(true)}else{S.again[it.id]=(S.again[it.id]||0)+1;beep(false)}save();
 const its=items(CUR.kind,CUR.id);const nxt=CUR.i+1;const back=CUR.kind==='cat'?`cat/${CUR.id}`:`list/${CUR.kind}`;
 if(good){const el=$('#say');if(el)el.innerHTML=twemojify(`<span class="pop">${(it.icon?pic(it.icon,80):STAR(80))}</span> ${L('ملصق جديد!','New sticker!')}`)}
 setTimeout(()=>{if(nxt<its.length)go(`learn/${CUR.kind}/${CUR.kind==='cat'?CUR.id+'/':''}${nxt}`);else go(back)},good?900:250)}
document.addEventListener('click',e=>{const t=e.target.closest('[data-go],[data-act],[data-set]');if(!t)return;
 if(t.dataset.go){go(t.dataset.go);return}
 if(t.dataset.set){const[k,v]=t.dataset.set.split(':');S[k]=k==='limit'?+v:k==='sound'?v==='1':v;save();rerender();return}
 const a=t.dataset.act,it=CUR&&items(CUR.kind,CUR.id)[CUR.i];
 if(a==='start'){S.setup=true;save();go('home')}
 else if(a==='cont'){const nx=ALLI().find(x=>!S.mastered[x.id]);if(!nx)return;if(nx.cat==='letters'){go(`learn/letters/x/${items('letters').findIndex(x=>x.id===nx.id)}`)}else if(nx.cat==='phrases'){go(`learn/phrases/x/${items('phrases').findIndex(x=>x.id===nx.id)}`)}else go(`learn/cat/${nx.cat}/${items('cat',nx.cat).findIndex(x=>x.id===nx.id)}`)}
 else if(a==='listen'&&it)say(it);else if(a==='slow'&&it){if(S.lang==='en')speak(it.en,'en-US',.5);else speak(S.dia==='gu'?it.gu:S.dia==='eg'?it.eg:it.ar,S.dia==='eg'?'ar-EG':'ar-SA',.5)}
 else if(a==='good')mark(true);else if(a==='again')mark(false);
 else if(a==='repeatq'&&G&&G.q){const q=G.q;G.type==='letter'?speak(q.ans[1],'ar-SA'):say(q.ans)}
 else if(a==='ans'&&G&&G.q){if(t.classList.contains('right')||t.classList.contains('wrong'))return;const o=G.q.opts[+t.dataset.i];const ok=G.type==='letter'?o[0]===G.q.ans[0]:o.id===G.q.ans.id;beep(ok);if(ok){G.ok++;t.classList.add('right');setTimeout(()=>{nextQ();rerender()},600)}else{t.classList.add('wrong');setTimeout(()=>t.classList.remove('wrong'),500)}}
 else if(a==='replay'){G=null;rerender()}
 else if(a==='flip'){const c=G.cards[+t.dataset.i];if(c.f||c.m||G.flip.length>=2)return;c.f=true;G.flip.push(c);if(G.flip.length===2){G.moves++;const[x,y]=G.flip;if(x.k===y.k){x.m=y.m=true;x.f=y.f=false;G.flip=[];beep(true);rerender()}else{rerender();setTimeout(()=>{x.f=y.f=false;G.flip=[];rerender()},900);return}}rerender()}
 else if(a==='pw'){const q=G.q,k=+t.dataset.i;if(q.used.includes(k))return;q.used.push(k);q.chosen.push(q.pool[k]);if(q.chosen.length===q.words.length){const ok=q.chosen.every((e,i)=>e.i===i);beep(ok);if(ok){G.ok++;S.lang==='en'?speak(q.ph[3],'en-US'):speak(q.ph[S.dia==='gu'?2:1],S.dia==='gu'?'ar-SA':'ar-EG');setTimeout(()=>{nextQ();rerender()},900)}else{setTimeout(()=>{q.chosen=[];q.used=[];rerender()},700)}}rerender()}
 else if(a==='clear'){G.q.chosen=[];G.q.used=[];rerender()}
 else if(a==='mstart'){let s=MOTOR.find(x=>x.id===t.dataset.id).sec;if(MT)clearInterval(MT);MT=setInterval(()=>{s--;const el=$('#mt');if(!el){clearInterval(MT);MT=null;return}el.textContent=ad(Math.max(s,0));if(s<=0){clearInterval(MT);MT=null;beep(true)}},1000)}
 else if(a==='mdone'){S.motor[t.dataset.id]=(S.motor[t.dataset.id]||0)+1;log(1,0);save();if(MT){clearInterval(MT);MT=null}beep(true);const i=MOTOR.findIndex(x=>x.id===t.dataset.id);go(i+1<MOTOR.length?'mex/'+MOTOR[i+1].id:'motor')}
 else if(a==='day'){const k=t.dataset.k;S.plan[k]=!S.plan[k];save();rerender()}
 else if(a==='rhyme'){const r=RHYMES[+t.dataset.i];S.lang==='en'?speak(r[3].join('. '),'en-US',.75):speak(r[1].join('. '),'ar-SA',.75)}
 else if(a==='gate'){const v=+($('#gin').value.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)));if(gate&&v===gate.a*gate.b){unlocked=true;rerender()}else{$('#gerr').textContent=L('إجابة غير صحيحة','Wrong answer');gate=null}}
 else if(a==='lock'){unlocked=false;gate=null;rerender()}
 else if(a==='print'){window.print()}
 else if(window.G2H&&G2H(a,t)){}
 else if(a==='reset'){if(t.dataset.sure){S=Object.assign({},def);save();unlocked=false;go('')}else{t.dataset.sure=1;t.textContent=L('اضغط مرة أخرى للتأكيد','Tap again to confirm')}}
});
window.addEventListener('hashchange',route);
// وقت الاستخدام والاستراحة
let acc=0;setInterval(()=>{if(document.hidden||!S.setup)return;acc+=1;if(acc%60===0){log(1,0)}if(acc>=S.limit*60){acc=0;const o=document.createElement('div');o.className='overlay';o.innerHTML=twemojify(`<div class="card center">${mascot(250,'think')}<h2>${L('حان وقت الاستراحة','Time for a break')}</h2><p>${L('اشرب ماءً وتحرّك قليلًا ثم عُد.','Drink water and move a little, then come back.')}</p><button class="btn" id="ovk">${L('حسنًا','OK')}</button></div>`);document.body.appendChild(o);setTimeout(()=>{const b=$('#ovk');if(b)b.onclick=()=>o.remove()},0)}},1000);
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){navigator.serviceWorker.register('sw.js').catch(()=>{})}
route();
