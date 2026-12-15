// Wickstorm: Seasons: themed 4-week seasons, XP, reward track.
/* ---------- seasons: 4-week themed seasons with a 50-tier reward track ---------- */
const SS_EPOCH=Date.UTC(2026,11,12),SS_LEN=28*864e5,SS_T=50,SS_QXP=150,SS_DAY=600;
const SSTH=[{id:'frost',n:'Frostwake',el:'frost',c:'#5fd4ff',sc:'#5ec8f2',bg:'#1d4a6b',a:'#8fe9ff',a2:'#3fa9e0',dk:'#0f3a66',sky:['#050f24','#0f3a66','#4b9bd1'],mt:['#173e63','#25608f','#e8f7ff'],au:['#58ffc8','#7fd3ff']},{id:'flame',n:'Emberfall',el:'flame',c:'#ff7a3d',sc:'#ff9b2f',bg:'#6b2a14',a:'#ffc061',a2:'#ff7a2d',dk:'#5a1608',sky:['#150404','#5a1608','#d2541c'],mt:['#2c0a06','#4a140a','#ff9b3d'],au:['#ff7a3d','#ffcf4a']},{id:'storm',n:'Stormcall',el:'storm',c:'#ffe04a',sc:'#f2c418',bg:'#4a4a14',a:'#ffe86b',a2:'#d9b21a',dk:'#1f2f55',sky:['#070b18','#1f2f55','#5a6fae'],mt:['#161e38','#263461','#cfe0ff'],au:['#ffe04a','#9fd0ff']},{id:'shade',n:'Duskveil',el:'shade',c:'#c08bff',sc:'#9a6bff',bg:'#3b1f6e',a:'#d6b0ff',a2:'#8d5ae6',dk:'#2a1450',sky:['#090413','#2a1450','#6b3aa8'],mt:['#1a0d31','#2e1857','#c9a8ff'],au:['#c08bff','#ff8ad8']}];
const SSI={};SSTH.forEach(t=>SSI[t.id]=t);
const ssNum=()=>Math.max(1,Math.floor((Date.now()-SS_EPOCH)/SS_LEN)+1);
const ssTh=n=>SSTH[(n-1)%SSTH.length];
const ssEnd=n=>SS_EPOCH+n*SS_LEN;
const ssCost=t=>200+8*t;
const ssTierOf=xp=>{let t=0;while(t<SS_T&&xp>=ssCost(t+1)){xp-=ssCost(t+1);t++}return t};
const ssInto=xp=>{let t=0;while(t<SS_T&&xp>=ssCost(t+1)){xp-=ssCost(t+1);t++}return xp};
const scarfC=()=>S.look&&SSI[S.look]?SSI[S.look].sc:'#e0503f';
const scarfSvg=id=>`<svg viewBox="0 0 40 40"><path d="M6 12h28a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8z" fill="${id&&SSI[id]?SSI[id].sc:'#e0503f'}" stroke="#2a190f" stroke-width="2"/><path d="M10 19l-4 16 7-2 3-14z" fill="${id&&SSI[id]?SSI[id].sc:'#e0503f'}" stroke="#2a190f" stroke-width="2" stroke-linejoin="round"/><path d="M9 14v4M15 14v4M21 14v4M27 14v4" stroke="rgba(255,255,255,.55)" stroke-width="1.6"/></svg>`;
function ssRew(t,id){const th=ssTh(id);
 if(t===50)return[['look',th.id,`${th.n} Scarf`],['sp',1,'Skill point (permanent)'],['gems',500,'Starglass']];
 if(t===10)return[['glow',1,'Glowing Egg'],['gems',100,'Starglass']];
 if(t===20)return[['star',1,'Starlit Egg'],['gems',150,'Starglass']];
 if(t===30)return[['sp',1,'Skill point (permanent)'],['gems',200,'Starglass']];
 if(t===40)return[['star',1,'Starlit Egg'],['emb',shopEmb(2),'Embers (two Rekindles)']];
 if(t===15||t===35)return[['gear',3,`Gear, Uncommon or better, item level ${shopIl()}`]];
 if(t%5===0)return[['emb',shopEmb(t===45?2:1),t===45?'Embers (two Rekindles)':'Embers (one Rekindle)']];
 return[[['wild',1,'Wild Egg'],['gems',40,'Starglass'],['gold',shopGold(),'Gold (about 400 kills)'],['fs',15,'Forge Shards']][t%4]]}
const SSQ=[{id:'ek',n:()=>'Defeat 1,500 enemies',st:()=>'kills',g:1500},{id:'bosses',n:()=>'Beat 60 bosses',st:()=>'bosses',g:60},{id:'skills',n:()=>'Cast 40 spells',st:()=>'skills',g:40},{id:'flares',n:()=>'Fire 15 Flares',st:()=>'flares',g:15},{id:'glints',n:()=>'Hit 150 glints',st:()=>'glints',g:150},{id:'hatch',n:()=>'Hatch 2 eggs',st:()=>'hatch',g:2},{id:'reks',n:()=>'Rekindle 3 times',st:()=>'reks',g:3},{id:'moths',n:()=>'Catch 4 golden moths',st:()=>'moths',g:4}];
const ssWk=()=>Math.max(0,Math.min(3,Math.floor((Date.now()-ssEnd(S.ss.id-1))/(7*864e5))));
const ssQs=()=>{const w=ssWk(),r=SSQ.slice(1),o=S.ss.id+w*2;return[SSQ[0],r[o%r.length],r[(o+1)%r.length]]};
const ssQp=q=>{const k=q.st(ssTh(S.ss.id));return Math.max(0,Math.min(q.g,(S.st[k]||0)-(S.ss.wq.base[k]||0)))};
function ssCheck(){const n=ssNum();
 if(!S.ss||S.ss.id!==n){const old=S.ss;S.ss={id:n,xp:0,cl:{},wq:null};
  if(old&&old.id&&old.xp>0){const t=ssTierOf(old.xp),L=[];for(let k=1;k<=t;k++)if(!old.cl[k])L.push(...ssRew(k,old.id));const th=ssTh(old.id);
   S.sbd=S.sbd||{};S.sbd[old.id]=t;if(L.length)grantCards(L,1);
   setTimeout(()=>modal(`<h2>${th.n} has ended</h2><p>You reached tier <b>${t}</b> of ${SS_T}.${L.length?' Rewards you had not claimed yet were added to your account.':''}</p><p>Season ${n}, ${ssTh(n).n}, starts now!</p>`,[['Let\'s go','',null]]),1200)}}
 if(!S.ss.wq||S.ss.wq.w!==ssWk())S.ss.wq={w:ssWk(),base:Object.assign({},S.st),done:{}}}
const ssOn=()=>!!S&&!ATT&&UL('season');
const ssMul=i=>ssOn()&&ROLE[COMPS[i].id]===ssRole(ssNum())?3:1;
const ssDay=()=>{if(!S.ss.d||S.ss.d.day!==today())S.ss.d={day:today(),xp:0};return S.ss.d};
// play XP (bosses, Rekindles, hatching, expeditions) is capped per day so a season takes weeks at any stage; quest XP is not capped
function ssXP(n,play){if(!ssOn())return;ssCheck();if(play){const d=ssDay(),room=SS_DAY-d.xp;n=Math.min(n,room);if(n<=0)return;d.xp+=n;if(d.xp>=SS_DAY)toast('Daily play XP is full. Quests still give Season XP today.')}const t0=ssTierOf(S.ss.xp);S.ss.xp+=n;const t1=ssTierOf(S.ss.xp);if(t1>t0){toast(`Season tier ${t1}! Claim your reward in Season`);sfx('flare')}}
const ssClaimable=()=>{if(!S.ss)return[];const t=ssTierOf(S.ss.xp),a=[];for(let k=1;k<=t;k++)if(!S.ss.cl[k])a.push(k);return a};
const ssQReady=()=>S.ss&&S.ss.wq?ssQs().filter(q=>!S.ss.wq.done[q.id]&&ssQp(q)>=q.g).length:0;
function ssClaim(list){list=list.filter(k=>!S.ss.cl[k]&&k<=ssTierOf(S.ss.xp));if(!list.length)return;const L=[];for(const k of list){S.ss.cl[k]=1;L.push(...ssRew(k,S.ss.id))}
 const cards=grantCards(L,1);sfx('buy');save();dirty=true;
 showPulls({title:list.length>1?`Season rewards (${list.length} tiers)`:`Season tier ${list[0]}`,sub:()=>`${fmt(S.gems)} Starglass`,cost:0,count:cards.length,noAgain:1,again:()=>{},msg:b=>b>=5?'A season treasure!':'Rewards unlocked!'},cards)}
function ssQClaim(id){const q=ssQs().find(x=>x.id===id);if(!q||S.ss.wq.done[id]||ssQp(q)<q.g)return;S.ss.wq.done[id]=1;ssXP(SS_QXP);sfx('buy');toast(`+${SS_QXP} Season XP`);dirty=true;save()}
const ssLeft=()=>{const m=ssEnd(ssNum())-Date.now(),d=Math.floor(m/864e5),h=Math.floor(m/36e5)%24;return d>0?`${d} d ${h} h`:`${h} h ${Math.floor(m/6e4)%60} min`};
/* season screen art */
let szJump=true,szX=null;
function szScene(th){const [s0,s1,s2]=th.sky,[m0,m1,cap]=th.mt,[u0,u1]=th.au,id='g'+th.id;
 const bolt=th.id==='storm'?`<path d="M300 30l-14 30h12l-16 34 34-44h-13l13-20z" fill="#fff6b0" class="sz-bolt"/>`:'';
 const moon=th.id==='shade'?`<circle cx="285" cy="38" r="22" fill="#f3e6ff" opacity=".9"/><circle cx="295" cy="32" r="20" fill="${s1}"/>`:th.id==='flame'?`<circle cx="285" cy="140" r="60" fill="#ffb347" opacity=".35"/>`:th.id==='storm'?`<g fill="#0d1430" opacity=".75"><ellipse cx="250" cy="20" rx="70" ry="18"/><ellipse cx="320" cy="28" rx="60" ry="20"/><ellipse cx="60" cy="14" rx="80" ry="16"/></g>`:`<circle cx="290" cy="34" r="14" fill="#fff" opacity=".85"/>`;
 return`<svg class="scn" viewBox="0 0 360 168" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s0}"/><stop offset=".6" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient><linearGradient id="${id}a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${u0}" stop-opacity="0"/><stop offset=".5" stop-color="${u0}" stop-opacity=".75"/><stop offset="1" stop-color="${u1}" stop-opacity="0"/></linearGradient></defs>
 <rect width="360" height="168" fill="url(#${id}s)"/>${moon}
 <path class="sz-aur" d="M-20 60C60 20 120 70 190 40S310 10 380 46L380 70C300 40 250 80 180 66S60 50-20 86z" fill="url(#${id}a)"/>
 <path class="sz-aur" style="animation-delay:-3s" d="M-20 30C80 0 140 40 220 18S320 4 380 22L380 34C300 18 240 50 200 40S80 20-20 50z" fill="url(#${id}a)" opacity=".6"/>${bolt}
 <path d="M0 168V112l40-34 30 22 44-46 38 36 28-20 46 40 40-30 36 24 30-18 28 22V168z" fill="${m1}"/>
 <path d="M114 54l-14 14 8-2 6 6 6-8 8 4zM234 74l-10 10 7-1 5 5 4-6 6 2z" fill="${cap}" opacity=".9"/>
 <path d="M0 168v-34l52-30 40 26 50-34 46 32 54-28 44 30 40-22 34 20V168z" fill="${m0}"/>
 <path d="M0 168v-14c60-10 120-12 180-8s120 6 180-2V168z" fill="${cap}" opacity=".25"/></svg>`}
function szCrest(th,n){const id='c'+th.id;return`<svg class="sz-crest" viewBox="0 0 92 108"><defs><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".5" stop-color="#ffcf4a"/><stop offset="1" stop-color="#b8780f"/></linearGradient><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.a}"/><stop offset="1" stop-color="${th.dk}"/></linearGradient></defs>
 <path d="M46 4l38 12v34c0 26-18 42-38 52C26 92 8 76 8 50V16z" fill="url(#${id}g)" stroke="#2a190f" stroke-width="3" stroke-linejoin="round"/>
 <path d="M46 13l29 9v28c0 20-13 33-29 41C30 83 17 70 17 50V22z" fill="url(#${id}f)" stroke="#2a190f" stroke-width="2"/>
 <g transform="translate(26 24) scale(2.5)">${ELI[th.el].replace('<svg viewBox="0 0 16 16">','').replace('</svg>','')}</g>
 <path d="M2 74h88l-7 10 7 10H2l7-10z" fill="#d4472f" stroke="#2a190f" stroke-width="2.5" stroke-linejoin="round"/>
 <text x="46" y="89" text-anchor="middle" font-family="Fredoka" font-weight="600" font-size="13" fill="#fff" stroke="#2a190f" stroke-width="2.5" paint-order="stroke">SEASON ${n}</text></svg>`}
const szGem=th=>`<svg viewBox="0 0 64 70"><defs><linearGradient id="gm${th.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${th.a}"/><stop offset="1" stop-color="${th.dk}"/></linearGradient></defs><path d="M32 3l27 15v34L32 67 5 52V18z" fill="url(#gm${th.id})" stroke="#ffcf4a" stroke-width="3.5" stroke-linejoin="round"/><path d="M32 9l21 12v8L32 18 11 29v-8z" fill="#fff" opacity=".35"/></svg>`;
const szWarden=sc=>`<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="#2a3f7a" opacity=".55"/><path d="M5 40c1-12 6-19 13-19s12 7 13 19z" fill="#24306e" stroke="#1d120b" stroke-width="2"/><circle cx="18" cy="17" r="10" fill="#2b3a7a" stroke="#1d120b" stroke-width="2"/><ellipse cx="19.5" cy="18.5" rx="6" ry="6.5" fill="#0b0f22"/><circle cx="17.5" cy="18" r="1.4" fill="#ffd27a"/><circle cx="22" cy="18" r="1.4" fill="#ffd27a"/><path d="M8 26.5c6 2.5 15 2.5 21 0l.5 4c-7 2.8-15 2.8-22 0z" fill="${sc}" stroke="#1d120b" stroke-width="1.5" stroke-linejoin="round"/><path d="M11 30l-4 9 5-1 3-8z" fill="${sc}" stroke="#1d120b" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const szIco=k=>k==='gems'?GEMI:k==='gold'?COINI:k==='emb'?EMBI:k==='fs'?FSI:k==='sp'?SPI:k==='gear'?GEARI:'';
function szCard(t,n,th,tier){const L=ssRew(t,n),[k,v]=L[0],got=S.ss.cl[t],can=!got&&t<=tier,r=t===SS_T?3:t%10===0?2:t%5===0?1:0;
 const ic=k==='look'?scarfSvg(v):EGI[k]?`<span class="egi">${eggSvg(EGI[k])}</span>`:szIco(k);
 const am=k==='look'?'Scarf':EGI[k]?EGI[k].n.split(' ')[0]:k==='sp'?'+'+v+' point':k==='gear'?v+' gear':fmt(D(v));
 return`<div class="sz-col" id="szc${t}"><button class="sz-card r${r} ${got?'got':''} ${can?'can':''} ${!got&&!can?'lock':''}" data-sztier="${t}" aria-label="Tier ${t} reward"><span class="ri">${ic}</span><span class="am">${am}</span>${L.length>1?`<span class="x2">+${L.length-1}</span>`:''}${got?'<span class="ck"><i>✓</i></span>':''}${!got&&!can?`<span class="lkc">${IC.lock}</span>`:''}</button>
  <div class="sz-node ${t<=tier?'on':''} ${r>=2?'big':''}"><span class="fl" style="width:${t<=tier?'calc(100% + 6px)':t===tier+1?Math.round(ssInto(S.ss.xp)/ssCost(t)*100)+'%':'0'}"></span><b>${t}</b></div>
  ${can?`<button class="btn sz-cbtn" data-sst="${t}">Claim</button>`:''}</div>`}
function szDetail(t){const n=S.ss.id,L=ssRew(t,n),got=S.ss.cl[t],can=!got&&t<=ssTierOf(S.ss.xp);
 modal(`<h2>Tier ${t} reward</h2><div class="shl">${L.map(([k,v,nm])=>`<div>${k==='look'?szWarden(SSI[v].sc):szIco(k)||shopIco(k)}<b>${k==='look'?'':'×'+fmt(D(v))}</b><span>${nm}</span></div>`).join('')}</div>${got?'<p>Already claimed.</p>':can?'':`<p>Reach tier ${t} to claim it.</p>`}`,can?[['Close','ghost',null],['Claim','',()=>ssClaim([t])]]:[['Close','',null]])}
const SZQI={bosses:()=>IC.sword,skills:()=>SKI.sun,flares:()=>NIC.flare,glints:()=>IC.crit,hatch:()=>eggSvg(EGI.wild),reks:()=>ICO.rek,moths:()=>NIC.moth};
