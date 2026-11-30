// Illustrations: Twemoji (CC-BY 4.0, graphics (c) Twitter/jdecked) + custom glossy SVG + mascot
const AN={cat:'1f408',dog:'1f415',cow:'1f404',sheep:'1f411',horse:'1f40e',lion:'1f981',rooster:'1f413',duck:'1f986',rabbit:'1f407',elephant:'1f418',fish:'1f41f',bird:'1f426',camel:'1f42a',giraffe:'1f992',turtle:'1f422',bee:'1f41d',fox:'1f98a',frog:'1f438'};
const ecode=e=>[...e].filter(c=>c.codePointAt(0)!==0xfe0f).map(c=>c.codePointAt(0).toString(16)).join('-');
const tw=(c,s=64,cls='')=>`<img class="tw ${cls}" src="tw/${c}.svg" width="${s}" height="${s}" alt="" draggable="false">`;
const EMO_RE=/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}][\uFE0F]?/gu;
function twemojify(html){return html}
const DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="gO" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd2ad"/><stop offset=".55" stop-color="#f0924f"/><stop offset="1" stop-color="#c8651f"/></radialGradient>
<radialGradient id="gG" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9be0bd"/><stop offset=".55" stop-color="#3f9d75"/><stop offset="1" stop-color="#1f6a4c"/></radialGradient>
<radialGradient id="gY" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff0a8"/><stop offset=".55" stop-color="#f2c230"/><stop offset="1" stop-color="#c8920f"/></radialGradient>
<radialGradient id="gP" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffd0dc"/><stop offset=".55" stop-color="#ec7f9c"/><stop offset="1" stop-color="#b94a69"/></radialGradient>
<radialGradient id="gB" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#b9dcff"/><stop offset=".55" stop-color="#4b95e0"/><stop offset="1" stop-color="#2a5fa6"/></radialGradient>
<radialGradient id="gR" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffb3a8"/><stop offset=".55" stop-color="#e5443a"/><stop offset="1" stop-color="#a8231c"/></radialGradient>
<radialGradient id="gW" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".7" stop-color="#f1ece2"/><stop offset="1" stop-color="#cfc7b6"/></radialGradient>
<radialGradient id="gK" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7a7a7a"/><stop offset=".6" stop-color="#2c2c2c"/><stop offset="1" stop-color="#0f0f0f"/></radialGradient>
<linearGradient id="sSeed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd3a8"/><stop offset="1" stop-color="#f4a468"/></linearGradient>
<radialGradient id="gBody" cx=".4" cy=".3" r=".85"><stop offset="0" stop-color="#7fd0a6"/><stop offset=".6" stop-color="#3a9672"/><stop offset="1" stop-color="#216b4f"/></radialGradient>
<linearGradient id="gWing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8460"/><stop offset="1" stop-color="#17543c"/></linearGradient>
<radialGradient id="gBelly" cx=".5" cy=".35" r=".8"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#f3dfbf"/></radialGradient>
<linearGradient id="gBeak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc08f"/><stop offset="1" stop-color="#ec8b4c"/></linearGradient>
<linearGradient id="gGlass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9f6ff"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#cfe7f7"/></linearGradient>
<linearGradient id="gWater" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0ee"/><stop offset="1" stop-color="#3b92c4"/></linearGradient>
</defs></svg>`;
const GR={o:'gO',g:'gG',y:'gY',p:'gP',b:'gB',r:'gR',w:'gW',k:'gK'};
const shine=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.6}" fill="#fff" opacity=".55" transform="rotate(-30 ${x} ${y})"/>`;
const sh=(y=92,rx=30)=>`<ellipse cx="50" cy="${y}" rx="${rx}" ry="5" fill="#000" opacity=".13"/>`;
const svgw=(s,b)=>`<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true">${b}</svg>`;
function shapeSVG(n,s=120){const o={circle:`<circle cx="50" cy="48" r="36" fill="url(#gO)"/>${shine(36,32,12)}`,
square:`<rect x="16" y="14" width="68" height="68" rx="10" fill="url(#gG)"/>${shine(32,28,12)}`,
triangle:`<path d="M50 12L90 80Q92 84 86 84H14Q8 84 10 80Z" fill="url(#gY)" stroke="#c8920f" stroke-width="2" stroke-linejoin="round"/>${shine(44,44,9)}`,
rect:`<rect x="8" y="28" width="84" height="44" rx="10" fill="url(#gB)"/>${shine(26,38,11)}`,
heart:`<path d="M50 86C8 56 14 18 36 18C45 18 50 25 50 31C50 25 55 18 64 18C86 18 92 56 50 86Z" fill="url(#gP)"/>${shine(32,32,9)}`,
diamond:`<path d="M50 6L90 48L50 90L10 48Z" fill="url(#gG)"/><path d="M50 6L90 48L50 48Z" fill="#fff" opacity=".25"/>`,
moon:`<path d="M62 8A40 40 0 1 0 62 90A31 31 0 1 1 62 8Z" fill="url(#gY)"/>${shine(30,40,9)}`,
oval:`<ellipse cx="50" cy="48" rx="44" ry="28" fill="url(#gR)"/>${shine(30,38,12)}`};return svgw(s,sh(90,34)+o[n])}
function numSVG(n,s=120){const cols=['o','g','y','p','b','r','o','g'];let d='';const per=n<=4?n:Math.ceil(n/2);for(let i=0;i<n;i++){const r=n<=4?0:(i<per?0:1);const idx=n<=4?i:(r?i-per:i);const cnt=n<=4?n:(r?n-per:per);const gap=n<=4?24:20;const x=50+(idx-(cnt-1)/2)*gap;const y=n<=4?50:(r?66:34);const rad=n<=4?11:9.5;d+=`<circle cx="${x}" cy="${y}" r="${rad}" fill="url(#g${cols[i].toUpperCase()==='O'?'O':({g:'G',y:'Y',p:'P',b:'B',r:'R'})[cols[i]]})"/>${shine(x-3,y-4,rad*.45)}`}return svgw(s,d)}
function ball(c,s){return svgw(s,sh(90,32)+`<circle cx="50" cy="48" r="38" fill="url(#${c})"/>${shine(36,32,13)}`)}
function colorSVG(v,s){const m={'#e53935':'gR','#1e88e5':'gB','#43a047':'gG','#fdd835':'gY','#fb8c00':'gO','#f48fb1':'gP','#ffffff':'gW','#212121':'gK'};return ball(m[v]||'gW',s)}
const duo=(a,b,s,sa,sb)=>`<span class="duo" style="width:${s}px;height:${s}px">${tw(a,sa,'d1')}${tw(b,sb,'d2')}</span>`;
function oppPic(n,s=120){const k=s/120;const f=x=>Math.round(x*k);
 if(n==='big')return duo('1f418','1f42d',s,f(86),f(40));
 if(n==='long')return duo('1f992','1f41b',s,f(92),f(40));
 if(n==='up')return duo('1f388','2b07',s,f(70),f(46));
 if(n==='open')return duo('1f513','1f512',s,f(58),f(58));
 if(n==='near')return duo('1f3e0','1f3e0',s,f(76),f(34));
 if(n==='full')return svgw(s,`<rect x="8" y="18" width="38" height="66" rx="8" fill="url(#gGlass)" stroke="#9cc6e0" stroke-width="2.5"/><rect x="11" y="30" width="32" height="51" rx="6" fill="url(#gWater)"/><rect x="54" y="18" width="38" height="66" rx="8" fill="url(#gGlass)" stroke="#9cc6e0" stroke-width="2.5"/><rect x="58" y="76" width="30" height="5" rx="2" fill="url(#gWater)" opacity=".7"/>`);
 return ''}
const PM={'🖼':'u_picture','x:door_open':'door_open','x:sleeping':'sleeping','x:sleepbed':'sleepbed',"🍎": "apple", "🍌": "banana", "🍊": "orange", "🍇": "grapes", "🍓": "strawberry", "🍉": "watermelon", "🥭": "mango", "🍋": "lemon", "🍅": "tomato", "🥒": "cucumber", "🥕": "carrot", "🥔": "potato", "🧅": "onion", "🌽": "corn", "🌶": "pepper", "🥬": "lettuce", "✋": "hand", "🦵": "leg", "👁": "eye", "👃": "nose", "👄": "mouth", "👂": "ear", "🦶": "foot", "🦷": "tooth", "👕": "shirt", "👖": "trousers", "👟": "shoe", "🧦": "sock", "🧢": "cap", "🧥": "coat", "🎒": "bag", "🧣": "scarf", "🚪": "door", "🪟": "window", "🛏": "bed", "🪑": "chair", "💡": "lamp", "🔑": "key", "🕰": "clock", "🧹": "broom", "🚗": "car", "🚌": "bus", "🚆": "train", "✈": "plane", "🚲": "bicycle", "🚢": "ship", "🚚": "truck", "🚁": "helicopter", "🍽": "eats", "🥤": "drinks", "🖍": "draws", "🧼": "washes", "🔓": "opens", "🔒": "closes", "📖": "reads", "🍞": "bread", "💧": "water", "🥛": "milk", "🧃": "juice", "🍚": "rice", "🥚": "egg", "🧀": "cheese", "🍯": "honey", "☀": "sun", "🌙": "moon", "☁": "cloud", "🌧": "rain", "🌳": "tree", "🌸": "flower", "⛰": "mountain", "🌊": "sea", "🪶": "feather", "✉": "envelope", "🎈": "balloon", "🏠": "house", "🐄": "cow", "🍪": "biscuit", "✂": "scissors", "☂": "umbrella", "🎤": "microphone", "🍦": "icecream", "👑": "crown", "📺": "television", "🐊": "crocodile", "🐻": "bear", "🐔": "hen", "🪣": "bucket", "🐅": "tiger", "👓": "glasses", "⚽": "ball", "🐕": "dog", "☕": "cup", "🍰": "cake", "🐒": "monkey", "🐈": "cat", "🏰": "castle", "⛵": "boat", "🪜": "ladder", "🎧": "headphones", "🦀": "crab", "🐿": "squirrel", "🍴": "fork", "🕯": "candle", "🍵": "tea", "🫒": "olives", "🧊": "coldwater", "🏀": "bigball", "🍏": "apple", "🏎": "fastcar", "🐱": "kitten", "🐠": "fishswim", "🌞": "sun", "📚": "reads", "😴": "bed", "🫧": "bubbles", "😁": "smile", "👅": "tongue_up", "↔": "tongue_side"};
const SL=Object.assign({},...['cat','dog','cow','sheep','horse','lion','rooster','duck','rabbit','elephant','fish','bird','camel','giraffe','turtle','bee','fox','frog'].map(x=>({['a:'+x]:x})),...['circle','square','triangle','heart','diamond','oval'].map(x=>({['s:'+x]:x})),{'s:rect':'rectangle','s:moon':'crescent'},...[1,2,3,4,5,6,7,8].map(x=>({['n:'+x]:'n'+x})),...['big','long','up','full','open','near'].map(x=>({['o:'+x]:'o_'+x})),{'c:#e53935':'c_red','c:#1e88e5':'c_blue','c:#43a047':'c_green','c:#fdd835':'c_yellow','c:#fb8c00':'c_orange','c:#f48fb1':'c_pink','c:#ffffff':'c_white','c:#212121':'c_black'});
const slugOf=icon=>SL[icon]||PM[[...icon].filter(c=>c.codePointAt(0)!==0xfe0f).join('')]||'';
const OB=(slug,s,cls='')=>`<img class="ob ${cls}" src="${PICS[slug]}" width="${s}" height="${s}" alt="" draggable="false" loading="eager">`;
function pic(icon,s=120){const sl=(typeof icon==='string'&&icon[0]==='#')?icon.slice(1):slugOf(icon);return `<span class="pw">${OB(sl||'u_picture',s)}</span>`}
const ui=(n,s=36)=>OB('u_'+n,s,'ui');
const spk=`<svg class="ico" viewBox="0 0 24 24" width="1.2em" height="1.2em" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9z" fill="currentColor"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;
const prn=`<svg class="ico" viewBox="0 0 24 24" width="1.2em" height="1.2em" aria-hidden="true"><path d="M7 3h10v5H7zM5 9h14a2 2 0 0 1 2 2v6h-4v4H7v-4H3v-6a2 2 0 0 1 2-2zM9 15h6v4H9z" fill="currentColor"/></svg>`;
function mascot(s=110,mood='happy'){const m=({cheer:'cheer',think:'think'})[mood]||'happy';return `<img class="mas" src="${PICS['mascot_'+m]}" width="${s}" height="${s}" alt="" draggable="false">`}
document.body.insertAdjacentHTML('afterbegin',DEFS);
