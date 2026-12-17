/* Buthoor add-on: six value features. Loaded after app.js (classic script, shares its globals). */
(function(){
'use strict';
if(window.__bfx)return;window.__bfx=1;
S.cel=S.cel||{};S.bfs=S.bfs||{};
const st=document.createElement('style');
st.textContent=`
.bfo{position:fixed;inset:0;z-index:9999;background:rgba(32,48,40,.62);display:flex;align-items:center;justify-content:center;padding:16px;overflow:auto}
.bfo .bfc{background:#fffdf4;border:3px solid #f2c14e;border-radius:22px;width:100%;max-width:330px;padding:18px;text-align:center;display:flex;flex-direction:column;align-items:stretch;gap:8px;color:var(--t)}
.bfo .bfc h2{margin:0;color:var(--gd);font-size:26px}.bfo .bfc p{margin:0;font-size:19px;line-height:1.6}
.bfo .bfc .btn{margin:4px 0}.bfo svg.burst{width:100%;height:150px}
.bfo .bfw{font-size:44px;font-weight:900;color:var(--gd)}
@keyframes bfpop{0%{transform:scale(.2);opacity:0}60%{transform:scale(1.15);opacity:1}100%{transform:scale(1)}}
@keyframes bfdot{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1);opacity:0}}
.bfstar{animation:bfpop .7s ease-out both;display:flex;justify-content:center;position:relative}
.bfdot{position:absolute;left:50%;top:60px;width:12px;height:12px;border-radius:50%;animation:bfdot 1.4s ease-out infinite}
.bfburst{position:relative;height:150px}
.bfdemo{background:linear-gradient(#fff6e4,#fbe3bf);border:2px solid var(--line);border-radius:20px;margin:8px 0;padding:6px}
.bfdemo svg{display:block;width:100%;height:150px}.bfdemo.bf3{display:flex;align-items:center;justify-content:center;gap:14px;height:150px}.bfdemo.bf3 img{height:110px;width:auto;max-width:44%;object-fit:contain;animation:bf3b 2s ease-in-out infinite}@keyframes bf3b{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.bfsq{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:8px 0}
.bfopt{flex:1 1 90px;display:flex;flex-direction:column;align-items:center;gap:4px;background:#fff;border:3px solid var(--line);border-radius:18px;padding:8px;font:inherit;font-size:20px;font-weight:800;cursor:pointer;color:var(--t)}
.bfopt.ok{border-color:var(--g);background:#e6f4ea}.bfopt.no{border-color:#e9a89f;background:#fdecea}
.bfstory{font-size:25px;line-height:2.1;text-align:center;font-weight:700;color:var(--t)}
#bfprint{display:none}
.bfpg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}#bfprint{box-sizing:border-box;overflow-x:hidden}.bfcard img,.bfcard svg{max-width:100%;height:auto}
.bfcard{border:2px dashed #999;border-radius:12px;padding:8px;text-align:center;break-inside:avoid;page-break-inside:avoid}
.bfcard b{display:block;font-size:26px;margin-top:4px;color:#000}
body.bfp #bfprint{display:block;position:fixed;inset:0;z-index:9998;background:#fff;overflow:auto;padding:14px}
@media print{body.bfp #app,body.bfp .bfo,body.bfp .bfnoprint{display:none!important}body.bfp #bfprint{position:static;display:block}}
`;
document.head.appendChild(st);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const strip=t=>String(t).replace(/[\u064B-\u0652\u0670\u0640]/g,'');
function ov(html){closeOv();const o=document.createElement('div');o.className='bfo';o.id='bfo';o.innerHTML=html;document.body.appendChild(o);return o}
function closeOv(){const o=document.getElementById('bfo');if(o)o.remove()}
function iconOf(w){const k=strip(w);const it=ALLI().find(x=>strip(x.ar)===k);return it?it.icon:null}

/* robustness: a failed pack download must not stay cached */
getPack=function(n){if(!PK[n]){const p=PF[n]||('bclips-'+n+'.pack');const one=u=>fetch(u).then(r=>{if(!r.ok)throw new Error('pack');return r.arrayBuffer()});PK[n]=(Array.isArray(p)?Promise.all(p.map(one)).then(bs=>{const tot=bs.reduce((a,b)=>a+b.byteLength,0),out=new Uint8Array(tot);let o=0;for(const b of bs){out.set(new Uint8Array(b),o);o+=b.byteLength}return out.buffer}):one(p)).catch(e=>{delete PK[n];throw e})}return PK[n]};

/* ---------- 1) record and compare ---------- */
let REC=null;
function recHtml(it){
 return `<div class="bfc"><h2>${L('قلّد ثم قارن','Imitate and compare')}</h2><div class="bfw">${esc(it.ar)}</div>
 <button class="btn sm alt" data-bf="rm">${L('اسمع الصوت النموذجي','Hear the model')}</button>
 ${S.micOK?`<button class="btn sm" data-bf="rr" id="bfrr">${L('سجّل صوتك ثلاث ثوانٍ','Record 3 seconds')}</button><button class="btn sm alt" data-bf="rp" id="bfrp" ${REC?'':'disabled style="opacity:.5"'}>${L('اسمع صوتك','Hear yours')}</button>`
 :`<p>${L('التسجيل يحتاج إلى موافقة ولي الأمر من إعدادات الأهل. يبقى التسجيل على الجهاز فقط ولا يُرسل.','Recording needs a parent to allow it in Parent settings. It stays on this device and is never sent.')}</p>`}
 <p id="bfrs"></p><button class="btn sm" data-bf="close" style="background:#fff;color:var(--t);border:2px solid var(--line)">${L('إغلاق','Close')}</button></div>`}
async function doRecord(){
 const s=document.getElementById('bfrs');
 try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const mr=new MediaRecorder(stream);const ch=[];
  mr.ondataavailable=e=>ch.push(e.data);
  mr.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(REC)URL.revokeObjectURL(REC);REC=URL.createObjectURL(new Blob(ch,{type:mr.mimeType||'audio/webm'}));const p=document.getElementById('bfrp');if(p){p.disabled=false;p.style.opacity=1}if(s)s.textContent=L('تم التسجيل. اسمع صوتك.','Saved. Listen to yours.')};
  if(s)s.textContent=L('جارٍ التسجيل… تكلّم الآن','Recording... speak now');mr.start();setTimeout(()=>{if(mr.state!=='inactive')mr.stop()},3000)
 }catch(e){if(s)s.textContent=L('تعذّر الوصول إلى الميكروفون. اسمحي به من إعدادات المتصفح. تقدّم طفلك محفوظ.','The microphone is not available. Allow it in your browser settings. Your child\'s progress is saved.')}}

/* ---------- 2) celebration ---------- */
function burst(){const cols=['#f2c14e','#e8935a','#3f8f6f','#c7746a','#8a7aa6','#6fb7e9'];let d='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2,r=70+(i%3)*18;d+=`<i class="bfdot" style="background:${cols[i%6]};--dx:${Math.round(Math.cos(a)*r)}px;--dy:${Math.round(Math.sin(a)*r*.8)}px;animation-delay:${(i%4)*.12}s"></i>`}
 return `<div class="bfburst">${d}<span class="bfstar">${STAR(110)}</span></div>`}
function celebrate(title,sub){ov(`<div class="bfc">${burst()}<h2>${esc(title)}</h2><p>${esc(sub)}</p><button class="btn" data-bf="close">${L('أكمل','Continue')}</button></div>`)}
const _mark=mark;
mark=function(good){const kind=CUR.kind,id=CUR.id;_mark(good);if(!good)return;
 const key=kind==='cat'?id:kind;const its=items(kind,id);
 if(its.length&&its.every(x=>S.mastered[x.id])&&!S.cel[key]){S.cel[key]=1;
  let title=L('أتممت مجموعة كاملة!','You finished a whole set!'),sub='';
  const c=kind==='cat'?CATS.find(x=>x.id===id):null;
  sub=c?L('أتقنت كل كلمات «'+c.ar+'».','You mastered every word in '+c.en+'.'):(kind==='letters'?L('أتقنت كل الحروف.','You mastered all the letters.'):L('أتقنت كل العبارات.','You mastered all the phrases.'));
  const lv=LEVELS.find(l=>l.cats&&l.cats.includes(id));
  if(lv&&lv.cats.every(cid=>items('cat',cid).every(x=>S.mastered[x.id]))&&!S.cel['L'+lv.n]){S.cel['L'+lv.n]=1;title=L('أتممت المستوى '+ad(lv.n)+'!','Level '+lv.n+' complete!');sub=L(lv.ar,lv.en)}
  save();setTimeout(()=>celebrate(title,sub),1000)}};

/* ---------- 3) printable flashcards, 4) share summary ---------- */
function flash(){const m=ALLI().filter(x=>S.mastered[x.id]);
 let p=document.getElementById('bfprint');if(!p){p=document.createElement('div');p.id='bfprint';document.body.appendChild(p)}
 p.innerHTML=`<div class="bfnoprint" style="display:flex;gap:8px;margin-bottom:12px"><button class="btn sm" data-bf="doprint">${L('طباعة / PDF','Print / PDF')}</button><button class="btn sm alt" data-bf="closeprint">${L('إغلاق','Close')}</button></div>
 <h2 style="text-align:center;margin:0 0 10px">${L('بطاقات الكلمات المتقنة','Mastered word cards')}</h2>
 ${m.length?`<div class="bfpg">${m.map(it=>`<div class="bfcard">${it.icon?pic(it.icon,72):''}<b>${esc(it.ar)}</b></div>`).join('')}</div>`:`<p style="text-align:center;font-size:20px">${L('لم يتقن الطفل كلمات بعد. ابدأوا بالتعلم ثم عودوا لطباعة البطاقات.','No mastered words yet. Learn a few, then come back.')}</p>`}`;
 document.body.classList.add('bfp')}
function summary(){const days=[];let sum=0;for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);sum+=(S.days[d.toISOString().slice(0,10)]||{}).min||0}
 const needs=Object.entries(S.again).filter(([id])=>!S.mastered[id]).slice(0,5).map(([id])=>ALLI().find(x=>x.id===id)).filter(Boolean).map(x=>x.ar);
 return [L('تقرير '+APP.ar+' الأسبوعي','Weekly report: '+APP.en),
  L('أتقن الطفل ','Mastered: ')+ad(masteredCount())+L(' من ',' of ')+ad(total()),
  L('أيام متتالية: ','Streak days: ')+ad(streak()),
  L('الدقائق في آخر ٧ أيام: ','Minutes in the last 7 days: ')+ad(sum),
  needs.length?L('يحتاج إلى تكرار: ','Needs repeating: ')+needs.join('، '):L('لا كلمات تحتاج إلى تكرار الآن.','Nothing needs repeating now.'),
  L('هذا التقرير للمتابعة وليس تشخيصًا.','This report is for follow-up, not a diagnosis.')].join('\n')}

const _parent=V.parent;
V.parent=function(){const h=_parent();const i=h.indexOf('<p class="credit"');if(i<0)return h;
 const card=`<div class="card"><h3>${L('أدوات إضافية','Extra tools')}</h3>
 <div class="chips"><button class="chip ${S.micOK?'on':''}" data-bf="mic">${L('تسجيل صوت الطفل: ','Child voice recording: ')}${S.micOK?L('مسموح','Allowed'):L('غير مسموح','Not allowed')}</button></div>
 <small>${L('يحفظ التسجيل مؤقتًا على الجهاز فقط ولا يُرسل.','The recording is kept briefly on this device only and never sent.')}</small>
 <button class="btn sm" id="bfpr" data-bf="flash">${L('بطاقات الكلمات المتقنة للطباعة','Printable cards of mastered words')}</button>
 <button class="btn sm alt" id="bfwa" data-bf="wa">${L('مشاركة الملخص عبر واتساب','Share the summary on WhatsApp')}</button></div>`;
 return h.slice(0,i).replace(/(<\/div>)(?=\s*$)/,'$1')+card+h.slice(i)};

/* ---------- learn card: record button ---------- */
const _learn=V.learn;
V.learn=function(kind,id,i){const h=_learn(kind,id,i);const j=h.lastIndexOf('<small class="note">');if(j<0)return h;
 return h.slice(0,j)+`<div class="row"><button class="btn sm alt" id="bfrec" data-bf="rec">${L('قلّد ثم قارن','Imitate and compare')}</button></div>`+h.slice(j)};

/* ---------- 5) listening stories ---------- */
const STORIES=[
{id:'s1',t:'الأَرْنَبُ وَالجَزَرَةُ',x:'خَرَجَ الأَرْنَبُ مِنْ بَيْتِهِ. رَأَى جَزَرَةً حَمْرَاءَ تَحْتَ الشَّجَرَةِ. أَكَلَهَا وَفَرِحَ.',pic:'أرنب',
 q:[['مَنْ خَرَجَ مِنَ البَيْتِ؟',['أرنب','قطة','كلب'],0],['مَاذَا رَأَى الأَرْنَبُ؟',['تفاحة','جزر','موزة'],1],['أَيْنَ كَانَتِ الجَزَرَةُ؟',['بحر','بيت','شجرة'],2]]},
{id:'s2',t:'القِطَّةُ وَالحَلِيبُ',x:'اسْتَيْقَظَتِ القِطَّةُ فِي الصَّبَاحِ. شَرِبَتِ الحَلِيبَ. ثُمَّ نَامَتْ تَحْتَ الشَّمْسِ.',pic:'قطة',
 q:[['مَنِ اسْتَيْقَظَ؟',['قطة','كلب','بطة'],0],['مَاذَا شَرِبَتِ القِطَّةُ؟',['ماء','حليب','عصير'],1],['تَحْتَ مَاذَا نَامَتْ؟',['شمس','قمر','مطر'],0]]},
{id:'s3',t:'البَطَّةُ فِي البَحْرِ',x:'ذَهَبَتِ البَطَّةُ إِلَى البَحْرِ. سَبَحَتْ مَعَ السَّمَكَةِ. ثُمَّ رَجَعَتْ إِلَى البَيْتِ.',pic:'بطة',
 q:[['إِلَى أَيْنَ ذَهَبَتِ البَطَّةُ؟',['بحر','بيت','شجرة'],0],['مَعَ مَنْ سَبَحَتْ؟',['فيل','جمل','سمكة'],2],['إِلَى أَيْنَ رَجَعَتْ؟',['قمر','بيت','بحر'],1]]}];
let SQ=null;
function sOpt(w,k){const ic=iconOf(w);return `<button class="bfopt" data-bf="sa" data-k="${k}">${ic?pic(ic,64):''}<span>${esc(w)}</span></button>`}
function storyList(){return head(L('حكايات قصيرة','Short stories'),'home')+`<main><div class="card"><small>${L('يقرأ الوالد الحكاية بصوت عالٍ ثم يجيب الطفل عن الأسئلة بالنقر على الصورة.','A parent reads the story aloud, then the child answers by tapping a picture.')}</small></div>
 <div class="grid">${STORIES.map(s=>`<button class="wcard ${S.bfs[s.id]?'ok':''}" data-bf="so" data-id="${s.id}"><div class="pic">${pic(iconOf(s.pic)||'',84)}</div><b>${s.t}</b></button>`).join('')}</div></main>`+tabs('home')}
function storyView(){const s=STORIES.find(x=>x.id===SQ.id);
 if(SQ.n>=s.q.length){const good=SQ.ok>=2;if(good){S.bfs[s.id]=1;save()}
  return head(s.t,'home')+`<main class="center"><div class="card"><div style="display:flex;justify-content:center">${STAR(90)}</div><h2>${good?L('أحسنت! فهمت الحكاية','Well done! You understood the story'):L('اقتربت! اسمعوا الحكاية مرة أخرى','Close! Listen to the story again')}</h2><p>${L('الإجابات الصحيحة: ','Correct answers: ')}${ad(SQ.ok)} / ${ad(s.q.length)}</p></div><button class="btn" data-bf="sl">${L('كل الحكايات','All stories')}</button><button class="btn alt" data-bf="so" data-id="${s.id}">${L('أعد الحكاية','Again')}</button></main>`+tabs('home')}
 const q=s.q[SQ.n];const ans=SQ.pickd;
 return head(s.t,'home')+`<main class="center"><div class="card"><div class="bfstory">${s.x}</div></div><div class="card"><small>${L('السؤال ','Question ')}${ad(SQ.n+1)} / ${ad(s.q.length)}</small><h3 style="font-size:24px">${q[0]}</h3><div class="bfsq">${q[1].map((w,k)=>{let o=sOpt(w,k);if(ans!=null){if(k===q[2])o=o.replace('class="bfopt"','class="bfopt ok" disabled');else if(k===ans)o=o.replace('class="bfopt"','class="bfopt no" disabled');else o=o.replace('class="bfopt"','class="bfopt" disabled')}return o}).join('')}</div>${ans!=null?`<button class="btn" data-bf="sn">${L('التالي','Next')}</button>`:''}</div></main>`+tabs('home')}
const _home=V.home;
V.home=function(){if(/^#\/bfstory/.test(location.hash)){return SQ?storyView():storyList()}
 const h=_home();const j=h.lastIndexOf('</main>');if(j<0)return h;
 return h.slice(0,j)+`<button class="pathbtn" data-go="bfstory"><span class="pn">${pic(iconOf('أرنب')||'',40)}</span><b>${L('حكايات قصيرة: استمع وأجب','Short stories: listen and answer')}</b></button>`+h.slice(j)};

/* ---------- 6) animated mouth demos ---------- */
const GR=`<defs><linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ef7c8e"/><stop offset="1" stop-color="#c43d5a"/></linearGradient><linearGradient id="bt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9db0"/><stop offset="1" stop-color="#e0607a"/></linearGradient><clipPath id="bmc"><ellipse cx="100" cy="82" rx="52" ry="32"/></clipPath><linearGradient id="bs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6fb7e9"/><stop offset="1" stop-color="#3b82c4"/></linearGradient></defs>`;
const KISS='M75 72 C80 94 120 94 125 72 C120 56 80 56 75 72 Z',SMILE='M32 68 C60 116 140 116 168 68 C140 84 60 84 32 68 Z';
const lips=(d,x)=>`<path d="${d}" fill="url(#bl)" stroke="#a82f4c" stroke-width="3" stroke-linejoin="round">${x||''}</path>`;
const openM=t=>`<ellipse cx="100" cy="82" rx="52" ry="32" fill="#6b1a2e"/><g clip-path="url(#bmc)"><rect x="50" y="50" width="100" height="14" rx="5" fill="#fff"/>${t}</g><ellipse cx="100" cy="82" rx="52" ry="32" fill="none" stroke="url(#bl)" stroke-width="9"/>`;
const tongue=a=>`<ellipse cx="100" cy="98" rx="28" ry="15" fill="url(#bt)" stroke="#c4506a" stroke-width="2">${a}</ellipse>`;
const at=(n,v,d)=>`<animateTransform attributeName="transform" type="translate" values="${v}" dur="${d||'2.4s'}" repeatCount="indefinite"/>`;
const M3={m1:['feather','m3d_kiss.webp'],m2:['bubbles','m3d_kiss.webp'],m3:['m3d_smile.webp','m3d_kiss.webp'],m4:['balloon'],m5:['tongue_up'],m6:['tongue_side'],m7:['drinks','m3d_kiss.webp'],m8:['bread']};
const DEMO={
m1:()=>lips(KISS)+`<g>${at('',"0 0;10 -5;0 0;-6 5;0 0",'2s')}<path d="M118 66 Q150 40 188 56 Q156 66 124 70 Z" fill="#7fc4a8" stroke="#3f8f6f" stroke-width="2"/><path d="M124 68 Q155 56 186 57" stroke="#3f8f6f" stroke-width="2" fill="none"/></g><g stroke="#8bb8d8" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M130 76h18"/><path d="M130 84h26"/></g>`,
m2:()=>lips(KISS)+[0,1,2].map(i=>`<circle cx="${135+i*14}" cy="70" r="6" fill="#dff1ff" stroke="#6fb7e9" stroke-width="2"><animate attributeName="cy" values="72;18" dur="${2+i*.5}s" begin="${i*.6}s" repeatCount="indefinite"/><animate attributeName="r" values="4;16" dur="${2+i*.5}s" begin="${i*.6}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="${2+i*.5}s" begin="${i*.6}s" repeatCount="indefinite"/></circle>`).join(''),
m3:()=>lips(SMILE,`<animate attributeName="d" values="${SMILE};${KISS};${SMILE}" dur="3s" repeatCount="indefinite"/>`),
m4:()=>`<circle cx="52" cy="78" r="18" fill="#ffd9b8" stroke="#e8935a" stroke-width="3"><animate attributeName="r" values="18;32;18" dur="2.6s" repeatCount="indefinite"/></circle><circle cx="148" cy="78" r="18" fill="#ffd9b8" stroke="#e8935a" stroke-width="3"><animate attributeName="r" values="18;32;18" dur="2.6s" repeatCount="indefinite"/></circle><path d="M78 78 Q100 90 122 78 Q100 70 78 78Z" fill="url(#bl)" stroke="#a82f4c" stroke-width="3" stroke-linejoin="round"/>`,
m5:()=>openM(tongue(at('',"0 -22;0 12;0 -22",'2.6s'))),
m6:()=>openM(tongue(at('',"-22 -8;22 -8;-22 -8",'2.6s'))),
m7:()=>`<rect x="94" y="8" width="14" height="64" rx="5" fill="#fff" stroke="#3b82c4" stroke-width="3" transform="rotate(8 101 40)"/><rect x="97" y="40" width="8" height="30" rx="3" fill="url(#bs)" transform="rotate(8 101 40)"><animate attributeName="y" values="62;18;62" dur="3s" repeatCount="indefinite"/><animate attributeName="height" values="8;52;8" dur="3s" repeatCount="indefinite"/></rect>`+lips(KISS),
m8:()=>`<rect x="52" y="64" width="96" height="6" fill="#6b1a2e"><animate attributeName="height" values="4;26;4" dur="1.6s" repeatCount="indefinite"/></rect><path d="M52 64 Q100 38 148 64 Q100 56 52 64Z" fill="url(#bl)" stroke="#a82f4c" stroke-width="3" stroke-linejoin="round"/><path d="M52 70 Q100 100 148 70 Q100 82 52 70Z" fill="url(#bl)" stroke="#a82f4c" stroke-width="3" stroke-linejoin="round"><animateTransform attributeName="transform" type="translate" values="0 0;0 22;0 0" dur="1.6s" repeatCount="indefinite"/></path><ellipse cx="100" cy="82" rx="14" ry="8" fill="#e8c07a" stroke="#c9a043" stroke-width="2" opacity=".0"><animate attributeName="opacity" values="0;0;1;0" dur="1.6s" repeatCount="indefinite"/></ellipse>`};
const _mex=V.mex;
V.mex=function(id){const h=_mex(id);const d=DEMO[id];if(!d)return h;const j=h.indexOf('<div class="card" style="text-align:start">');if(j<0)return h;
 return h.slice(0,j)+`<div class="bfdemo bf3" aria-hidden="true">${M3[id].map((x,i)=>`<img src="${x.indexOf('.')>0?x:PICS[x]}" alt="" draggable="false" style="animation-delay:${i*.4}s">`).join('')}</div>`+h.slice(j)};

/* ---------- events ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-bf]');if(!t)return;const a=t.dataset.bf;
 if(a==='close'){closeOv();return}
 if(a==='rec'){const it=items(CUR.kind,CUR.id)[CUR.i];if(it)ov(recHtml(it));return}
 if(a==='rm'){const it=items(CUR.kind,CUR.id)[CUR.i];if(it)say(it);return}
 if(a==='rr'){doRecord();return}
 if(a==='rp'){if(REC){const au=new Audio(REC);au.play().catch(()=>{})}return}
 if(a==='mic'){S.micOK=!S.micOK;save();rerender();return}
 if(a==='flash'){flash();return}
 if(a==='doprint'){window.print();return}
 if(a==='closeprint'){document.body.classList.remove('bfp');return}
 if(a==='wa'){window.open('https://wa.me/?text='+encodeURIComponent(summary()),'_blank','noopener');return}
 if(a==='so'){SQ={id:t.dataset.id,n:0,ok:0,pickd:null};if(location.hash==='#/bfstory')rerender();else go('bfstory');return}
 if(a==='sl'){SQ=null;rerender();return}
 if(a==='sa'){const s=STORIES.find(x=>x.id===SQ.id);const q=s.q[SQ.n];const k=+t.dataset.k;if(SQ.pickd!=null)return;SQ.pickd=k;if(k===q[2]){SQ.ok++;beep(true)}else beep(false);rerender();return}
 if(a==='sn'){SQ.n++;SQ.pickd=null;rerender();return}
});
window.addEventListener('hashchange',()=>{closeOv();document.body.classList.remove('bfp');if(!/^#\/bfstory/.test(location.hash))SQ=null});
rerender();
})();

;(function(){try{var s=document.createElement('script');s.src='care.js?v=1';document.body.appendChild(s)}catch(e){}})();
(function(){
var EM=/(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})\uFE0F?(?:\u200D(?:\p{Emoji_Presentation}|\p{Extended_Pictographic})\uFE0F?)*|\uFE0F/gu;
var COL={'🔴':'#e53935','🔵':'#1e66d0','🟢':'#2e9e4f','🟡':'#f6c915','🟠':'#f57c00','🟣':'#8e44ad','⚫':'#222','⚪':'#fff','🟤':'#7b4a2a'};
function dot(c){return '<span style="display:inline-block;width:1em;height:1em;border-radius:50%;vertical-align:-.12em;background:'+c+';border:1px solid rgba(0,0,0,.25)"></span>';}
function fixText(n){var v=n.nodeValue;if(!v||!EM.test(v)){EM.lastIndex=0;return;}EM.lastIndex=0;
 var hasCol=false;for(var k in COL){if(v.indexOf(k)>=0){hasCol=true;break;}}
 if(hasCol&&n.parentNode&&n.parentNode.nodeType===1){var p=n.parentNode;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return;
  var h=v.replace(/[<&]/g,function(c){return c==='<'?'&lt;':'&amp;'}).replace(EM,function(m){return COL[m.replace(/\uFE0F/g,'')]?dot(COL[m.replace(/\uFE0F/g,'')]):''});
  var s=document.createElement('span');s.innerHTML=h;p.replaceChild(s,n);return;}
 var t=v.replace(EM,'').replace(/[ \t]{2,}/g,' ').replace(/^\s+(?=\S)/,function(m){return v.indexOf('\n')>=0?m:''});
 if(t!==v)n.nodeValue=t;}
function walk(r){if(!r)return;if(r.nodeType===3){fixText(r);return;}if(r.nodeType!==1)return;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(r.tagName))return;
 var w=document.createTreeWalker(r,4,null),a=[],x;while((x=w.nextNode()))a.push(x);a.forEach(fixText);
 var els=r.querySelectorAll?r.querySelectorAll('[placeholder],[aria-label],[title]'):[];
 for(var i=0;i<els.length;i++){['placeholder','aria-label','title'].forEach(function(at){var v=els[i].getAttribute(at);if(v&&EM.test(v)){els[i].setAttribute(at,v.replace(EM,'').trim())}EM.lastIndex=0;});}}

setInterval(function(){if(document.body)walk(document.body)},250);
try{var os=window.speechSynthesis&&speechSynthesis.speak;}catch(e){}
})();
