// Wickstorm: Finding companions: Pond 2.0 fishing, eggs and nests.
/* ---------- finding companions ---------- */
const CRW=[40,28,18,9,4,1];
// Pond 2.0: up to 3 rods, free worms, species to log, a timing reel for double rewards, and "Reel all" for idle play
const BAIT=[{id:'worm',n:'Worm',t:120,cc:.02,w:[50,30,15,5,0,0],fw:[58,28,10,3,.9,.1]},{id:'fly',n:'Glowfly',t:300,cc:.25,w:[25,30,25,13,6,1],fw:[15,30,30,17,6.5,1.5]},{id:'star',n:'Starfly',t:300,cc:1,w:[5,15,30,25,17,8],fw:[0,10,30,32,20,8]}];
const BI={};BAIT.forEach(b=>BI[b.id]=b);
const baitCost=b=>b.id==='worm'?{}:b.id==='fly'?{fs:3}:{gems:120};
const baitOk=b=>{const c=baitCost(b);return!(c.fs&&S.fs<c.fs||c.gems&&S.gems<c.gems)};
const baitTxt=b=>{const c=baitCost(b);return c.fs?c.fs+' Forge Shards':c.gems?c.gems+' Starglass':'Free'};
const baitIco=b=>{const c=baitCost(b);return c.fs?FSI+c.fs:c.gems?GEMI+c.gems:'Free'};
const POND_U=200,RODU=[200,400,800];const qL=()=>QUESTS0.filter(q=>q.id!=='fish'||S.best>=POND_U);
const rods=()=>{if(!Array.isArray(S.rods))S.rods=[];while(S.rods.length<3)S.rods.push(null);return S.rods};
const rodOpen=k=>S.best>=RODU[k];
const rodReady=k=>{const r=rods()[k];return!!r&&Date.now()>=r.end};
const pondReady=()=>[0,1,2].filter(rodReady).length;
const FISH=[
 {id:'minnow',n:'Mudminnow',r:0,c:'#a08c66',f:'#6f5d3e',kg:[.05,.3]},
 {id:'perch',n:'Reedperch',r:0,c:'#8fbf5e',f:'#4e7d33',kg:[.2,1.2],p:'stripe'},
 {id:'carp',n:'Copper Carp',r:1,c:'#d9893a',f:'#8a4a14',kg:[1,6]},
 {id:'glass',n:'Glassfin',r:1,c:'#bfe9f5',f:'#5aa7c0',kg:[.3,2],p:'glass'},
 {id:'trout',n:'Lantern Trout',r:2,c:'#ffb347',f:'#c96a12',kg:[1,8],p:'glow'},
 {id:'pike',n:'Moss Pike',r:2,c:'#6f9a52',f:'#3e5f2a',kg:[3,18],sh:'long',p:'spot'},
 {id:'eel',n:'Static Eel',r:3,c:'#f5df4a',f:'#8a7a10',kg:[2,15],sh:'eel'},
 {id:'puff',n:'Bramble Puffer',r:3,c:'#d27aa8',f:'#8a3a66',kg:[.5,4],sh:'round'},
 {id:'moon',n:'Moonscale',r:4,c:'#cdd6ff',f:'#7a86d0',kg:[4,25],p:'glow'},
 {id:'sturg',n:'Ember Sturgeon',r:4,c:'#d4553a',f:'#7a2414',kg:[20,120],sh:'long',p:'spot'},
 {id:'mon',n:'Gilded Monarch',r:5,c:'#ffd84a',f:'#b07a10',kg:[10,60],p:'glow'},
 {id:'whisk',n:'Elder Whiskerfin',r:5,c:'#6a7a9a',f:'#2a3450',kg:[60,400],sh:'cat'}];
const FI={};FISH.forEach(f=>FI[f.id]=f);
const FKILL=[10,20,40,80,160,320],FFS=[0,0,1,3,8,20],FGEM=[0,0,0,4,12,40];
const kgTxt=kg=>kg<1?Math.round(kg*1000)+' g':kg<10?kg.toFixed(1)+' kg':Math.round(kg)+' kg';
function fishSvg(f,sil){const o='stroke="#3a2414" stroke-width="1.6" stroke-linejoin="round"',c=sil?'#1d2a3a':f.c,fn=sil?'#0f1824':f.f,ey=sil?'':'<circle cx="15" cy="18" r="2.6" fill="#fff" stroke="#3a2414" stroke-width="1"/><circle cx="14.4" cy="18" r="1.3" fill="#1a0f08"/>';
 let b;
 if(f.sh==='eel')b=`<path d="M6 20C14 9 22 31 32 20S50 10 60 20" fill="none" stroke="#3a2414" stroke-width="11" stroke-linecap="round"/><path d="M6 20C14 9 22 31 32 20S50 10 60 20" fill="none" stroke="${c}" stroke-width="7.6" stroke-linecap="round"/><path d="M20 14C26 10 32 13 36 15" fill="none" stroke="${fn}" stroke-width="2"/>${sil?'':'<circle cx="9" cy="18" r="1.8" fill="#1a0f08"/>'}`;
 else if(f.sh==='round')b=`<path d="M44 20L58 11L55 20L58 29z" fill="${fn}" ${o}/>${sil?'':[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*6.283;return`<path d="M${(28+13*Math.cos(a)).toFixed(1)} ${(20+13*Math.sin(a)).toFixed(1)}L${(28+18*Math.cos(a)).toFixed(1)} ${(20+18*Math.sin(a)).toFixed(1)}" stroke="#3a2414" stroke-width="1.6"/>`}).join('')}<circle cx="28" cy="20" r="14" fill="${c}" ${o}/>${sil?'':'<circle cx="21" cy="17" r="2.6" fill="#fff" stroke="#3a2414" stroke-width="1"/><circle cx="20.4" cy="17" r="1.3" fill="#1a0f08"/>'}`;
 else{const sy=f.sh==='long'?.78:1,tr=`transform="translate(0 ${(20*(1-sy)).toFixed(1)}) scale(1 ${sy})"`;
  b=`<g ${tr}><path d="M50 20L62 9L59 20L62 31z" fill="${fn}" ${o}/><path d="M22 9Q31 0 40 9z" fill="${fn}" ${o}/><path d="M6 20C12 7 40 5 51 20C40 35 12 33 6 20z" fill="${c}" ${o} ${f.p==='glass'&&!sil?'fill-opacity=".7"':''}/>`
  +(sil?'':f.p==='stripe'?'<path d="M22 11V29M30 10V30M38 12V28" stroke="'+fn+'" stroke-width="2.4" stroke-opacity=".55"/>':f.p==='spot'?`<circle cx="26" cy="15" r="2.2" fill="${fn}"/><circle cx="34" cy="23" r="2.6" fill="${fn}"/><circle cx="41" cy="16" r="1.8" fill="${fn}"/><circle cx="24" cy="25" r="1.6" fill="${fn}"/>`:f.p==='glass'?'<path d="M16 20H46M24 14V26M32 13V27M40 15V25" stroke="#5aa7c0" stroke-width="1.2" stroke-opacity=".8"/>':f.p==='glow'?'<circle cx="31" cy="20" r="6" fill="#fff" fill-opacity=".45"/>':'')
  +`<path d="M24 22Q30 28 34 23" fill="${fn}" fill-opacity=".6"/>`+(f.sh==='cat'&&!sil?'<path d="M8 22Q2 26 1 33M9 21Q3 21 0 25" fill="none" stroke="#3a2414" stroke-width="1.3"/>':'')+ey+'</g>'}
 return`<svg class="pd-fish" viewBox="0 0 64 40">${f.p==='glow'&&!sil?`<circle cx="32" cy="20" r="19" fill="${f.c}" fill-opacity=".25"/>`:''}${b}</svg>`}
function fishRoll(b){const tw=b.fw.reduce((a,x)=>a+x,0);let r=Math.random()*tw,k=0;while(k<5&&r>=b.fw[k]){r-=b.fw[k];k++}const L=FISH.filter(f=>f.r===k),f=L[Math.floor(Math.random()*L.length)];return{f,kg:f.kg[0]*Math.pow(f.kg[1]/f.kg[0],Math.pow(Math.random(),1.6))}}
function fishPay(f,q){const g=GOLD(Math.max(1,S.stage)).mul(goldMul()).mul(FKILL[f.r]*q),fs=Math.round(FFS[f.r]*q),gm=Math.round(FGEM[f.r]*q);S.gold=S.gold.add(g);S.fs+=fs;S.gems+=gm;return{g,fs,gm}}
function fishLog(f,kg){const L=S.fl||(S.fl={}),e=L[f.id],kgr=Math.round(kg*1000)/1000;L[f.id]={n:(e?e.n:0)+1,kg:Math.max(kgr,e?e.kg:0)};return{nw:!e,rec:!!e&&kgr>e.kg}}
const payTxt=p=>[`+${fmt(p.g)} Gold`,p.fs?`+${p.fs} Forge Shards`:'',p.gm?`+${p.gm} Starglass`:''].filter(Boolean).join(' · ');
// a water companion on the line; repeats give shards, and bad luck is capped like eggs
function pondComp(b){const pool=COMPS.filter(c=>SRC[c.id]==='pond').map(c=>c.id),id=pityPick('pond',pool,()=>pickFrom(pool,b.w));if(findComp(id))return{id,nw:1};cx(id).sh+=5;return{id,nw:0}}
function castRod(k,bid,quiet){const b=BI[bid],R=rods();if(!b||!rodOpen(k)||R[k]||S.best<POND_U)return false;
 if(!baitOk(b)){if(!quiet)toast(`Not enough ${baitTxt(b).replace(/^\d+ /,'')}`);return false}const c=baitCost(b);if(c.fs)S.fs-=c.fs;if(c.gems)S.gems-=c.gems;
 const du=b.t*1000*Math.max(.4,1-hs('pond'));R[k]={b:bid,end:Date.now()+du,dur:du};if(!quiet)sfx('skill');dirty=true;return true}
function castAll(bid){let n=0;for(let k=0;k<3;k++)if(castRod(k,bid,1))n++;if(n){sfx('skill');toast(`Cast ${n} ${BI[bid].n.toLowerCase()}${n>1?'s':''}`);save()}else toast('No free rod')}
function reelAll(){const R=rods();let g=D0,fs=0,gm=0,n=0;const nf=[],comp=[];
 for(let k=0;k<3;k++){if(!rodReady(k))continue;const b=BI[R[k].b]||BAIT[0];R[k]=null;n++;S.st.fish=(S.st.fish||0)+1;
  if(Math.random()<b.cc)comp.push(pondComp(b));else{const {f,kg}=fishRoll(b),p=fishPay(f,1);g=g.add(p.g);fs+=p.fs;gm+=p.gm;if(fishLog(f,kg).nw)nf.push(f.n)}
  castRod(k,b.id,1)}
 if(!n)return;sfx('buy');dirty=true;save();
 const cs=comp.filter(c=>!c.nw).map(c=>`${COMPS[CI[c.id]].n} +5 shards`);
 toast(`Reeled in ${n}: ${payTxt({g,fs,gm})}${nf.length?` · New fish: ${nf.join(', ')}`:''}${cs.length?' · '+cs.join(', '):''}`);
 const nc=comp.find(c=>c.nw);if(nc)newCompModal(nc.id,'Caught at the Pond!')}
let pdG=null,pdRe='';
function reelRod(k){if(!rodReady(k)||pdG)return;const R=rods(),b=BI[R[k].b]||BAIT[0];R[k]=null;S.st.fish=(S.st.fish||0)+1;dirty=true;
 if(Math.random()<b.cc){const c=pondComp(b);save();if(c.nw){newCompModal(c.id,`Caught at the Pond with a ${b.n}!`);return}const i=CI[c.id];sfx('flare');modal(`<div class="hnew"><div class="por big" style="--e:${RAR[CR[i]].c}">${portrait(c.id).replace(/^<div class="por[^"]*"[^>]*>|<\/div>$/g,'')}</div><h2>${esc(COMPS[i].n)} again!</h2><p>+5 shards</p></div>`,[['Nice','',null]]);return}
 const {f,kg}=fishRoll(b),zw=.34-.035*f.r,pw=.1-.01*f.r,c=zw/2+Math.random()*(1-zw);
 pdG={k,b:b.id,f,kg,zw,pw,c,sp:.85+.17*f.r,t0:performance.now(),x:0,done:0};
 const o=document.createElement('div');o.id='pdx';o.innerHTML=`<div class="pd-card"><small>Something is on the line!</small><h2>Reel it in!</h2><div class="pd-sil">${fishSvg(f,1)}</div><div class="pd-bar"><i class="pd-z" style="left:${((c-zw/2)*100).toFixed(1)}%;width:${(zw*100).toFixed(1)}%"></i><i class="pd-p" style="left:${((c-pw/2)*100).toFixed(1)}%;width:${(pw*100).toFixed(1)}%"></i><b class="pd-n"></b></div><p class="pd-h">Tap when the needle is in the gold</p></div>`;
 document.body.appendChild(o);o.addEventListener('pointerdown',pdTap);sfx('skill');requestAnimationFrame(pdAnim)}
function pdAnim(){const G=pdG;if(!G||G.done)return;const ph=((performance.now()-G.t0)/1000*G.sp)%2;G.x=ph<1?ph:2-ph;const n=document.querySelector('#pdx .pd-n');if(n)n.style.left=(G.x*100).toFixed(2)+'%';requestAnimationFrame(pdAnim)}
function pdTap(e){const G=pdG,o=$('#pdx');if(!G||!o)return;e.preventDefault();e.stopPropagation();
 if(G.done){const t=e.target.closest('button');if(!t||performance.now()-G.dt<400)return;o.remove();pdG=null;if(t.dataset.pdre)castRod(G.k,G.b);dirty=true;save();return}
 G.done=1;G.dt=performance.now();const d=Math.abs(G.x-G.c),q=d<=G.pw/2?2:d<=G.zw/2?1:.5,kg=G.kg*(q===2?1.25:1),p=fishPay(G.f,q),L=fishLog(G.f,kg),f=G.f,b=BI[G.b];
 sfx(q===2?'flare':'buy');buzz(q===2?50:20);dirty=true;save();
 o.innerHTML=`<div class="pd-card pd-res" style="--r:${RAR[f.r].c}"><small class="pd-q q${q*2}">${q===2?'Perfect catch! ×2':q===1?'Good catch':'Sloppy catch, half reward'}</small><div class="pd-big">${fishSvg(f)}</div><h2>${f.n}</h2><p><span class="pd-rar">${RAR[f.r].n}</span> <b>${kgTxt(kg)}</b>${L.nw?' <em class="pd-tag">NEW</em>':L.rec?' <em class="pd-tag">RECORD</em>':''}</p><p class="pd-pay">${payTxt(p)}</p><div class="pd-btns">${baitOk(b)&&rodOpen(G.k)?`<button class="btn grn" data-pdre="1">Cast another ${b.n.toLowerCase()}${b.id==='worm'?'':` (${baitTxt(b)})`}</button>`:''}<button class="btn ghost" data-pdok="1">Done</button></div></div>`}
function pondFix(){const R=rods();if(S.pond){if(!R[0]){const b=BI[S.pond.b]||BAIT[0];R[0]={b:b.id,end:S.pond.end,dur:b.t*1000}}S.pond=null}for(let k=0;k<3;k++)if(R[k]&&!BI[R[k].b])R[k].b='worm';if(!S.fl||typeof S.fl!=='object')S.fl={}}
function pickFrom(pool,w){const ws=pool.map(id=>w[CR[CI[id]]]||0),tw=ws.reduce((a,b)=>a+b,0);if(!tw)return pool[0];let r=Math.random()*tw,k=0;while(r>ws[k]){r-=ws[k];k++}return pool[k]}
function findComp(id,how){if(S.own[id])return false;S.own[id]=1;if(!(S.cl[CI[id]]>0))S.cl[CI[id]]=1;const f=S.form.filter(x=>S.own[x]);if(f.length<slots()&&!f.includes(id)){S.form=f.concat(id)}S.st.found=(S.st.found||0)+1;dirty=true;return true}
function newCompModal(id,how){const c=COMPS[CI[id]];sfx('flare');buzz(40);modal(`<div class="hnew"><div class="por big" style="--e:${RAR[CR[CI[id]]].c}">${portrait(id).replace(/^<div class="por[^"]*"[^>]*>|<\/div>$/g,'')}</div><h2>${esc(c.n)} joins you!</h2><p class="sub">${RAR[CR[CI[id]]].n} · ${esc(c.t)}</p><p>${how}</p><p class="sub">Hire and level them with Gold in the Team list.</p></div>`,[['Great','',null]])}
function openCrates(n){n=Math.min(n,S.crates);if(n<=0)return;S.crates-=n;const out=[];
 const pool=COMPS.filter(c=>SRC[c.id]==='crate').map(c=>c.id);
 for(let j=0;j<n;j++){let id=!S.own.marrow?'marrow':pityPick('crate',pool,()=>pickFrom(pool,CRW));const nw=findComp(id);let sh=0;if(!nw){sh=5;cx(id).sh+=sh}out.push({id,nw,sh})}
 save();
 showPulls({title:`Kin Crate ×${n}`,sub:()=>`${S.crates} crate${S.crates===1?'':'s'} left`,cost:0,count:n,noAgain:1,again:()=>{}},
  out.map(o=>{const i=CI[o.id];return{r:CR[i],front:`${portrait(o.id)}${o.sh?`<span class="gs n">+${o.sh}</span>`:''}`,nw:o.nw,label:COMPS[i].n.split(' ').pop(),name:o.nw?`${COMPS[i].n} joins you!`:`${COMPS[i].n} +${o.sh} shards`}}))}
const EGGS=[{id:'wild',n:'Wild Egg',c:'#9fd27a',sp:'#4e7d33',min:10,w:[55,35,10,0,0,0]},{id:'glow',n:'Glowing Egg',c:'#ffd36b',sp:'#c98a14',min:60,w:[0,0,65,28,7,0]},{id:'star',n:'Starlit Egg',c:'#a98bff',sp:'#3b1f6e',min:240,w:[0,0,0,60,30,10]}];
const EGI={};EGGS.forEach(e=>EGI[e.id]=e);const NESTU=[0,50,200];
const eggSvg=e=>`<svg viewBox="0 0 40 48"><path d="M20 3C10 3 4 20 4 30a16 16 0 0 0 32 0C36 20 30 3 20 3z" fill="${e.c}" stroke="#3a2414" stroke-width="2.2"/><circle cx="14" cy="22" r="3" fill="${e.sp}"/><circle cx="25" cy="31" r="4" fill="${e.sp}"/><circle cx="16" cy="38" r="2.4" fill="${e.sp}"/><circle cx="26" cy="17" r="2" fill="${e.sp}"/><path d="M12 13c2-3 4-4 6-4" stroke="#fff" stroke-opacity=".7" stroke-width="2.4" fill="none" stroke-linecap="round"/></svg>`;
const eggs=()=>S.eggs||(S.eggs={wild:0,glow:0,star:0});
const nests=()=>S.nest||(S.nest=[null,null,null]);
function gainEgg(t,why){eggs()[t]++;toast(`${why}: a ${EGI[t].n}!`);dirty=true}
function eggPick(t){const e=EGI[t],tot=e.w.reduce((a,b)=>a+b);let r=Math.random()*tot,k=0;while(r>=e.w[k]){r-=e.w[k];k++}const pool=COMPS.filter((c,i)=>SRC[c.id]==='crate'&&CR[i]===k).map(c=>c.id);return pool[Math.floor(Math.random()*pool.length)]}
const eggOdds=t=>{const e=EGI[t],tot=e.w.reduce((a,b)=>a+b);return e.w.map((w,k)=>w?{k,p:w/tot,ids:COMPS.filter((c,i)=>SRC[c.id]==='crate'&&CR[i]===k)}:null).filter(Boolean)};
const freeNest=()=>nests().findIndex((x,i)=>!x&&S.best>=NESTU[i]);
function nestPut(t){const k=freeNest();if(k<0){toast('All open nests are busy');return}if(!eggs()[t])return;eggs()[t]--;{const du=EGI[t].min*6e4*Math.max(.4,1-hs('hatch'))*(res('w',2)?.8:1);nests()[k]={t,end:Date.now()+du,dur:du}};sfx('skill');dirty=true;save()}
const nestLeft=k=>{const n=nests()[k];return n?Math.max(0,n.end-Date.now()):0};
const crackCost=k=>Math.max(10,Math.ceil(nestLeft(k)/6e3));
function hatch(k,pay,quiet){const N=nests(),n=N[k];if(!n)return;if(nestLeft(k)>0){if(!pay)return;const c=crackCost(k);if(S.gems<c){toast('Not enough Starglass');return}S.gems-=c}
 N[k]=null;const id=!S.st.hatch&&!S.own.marrow&&n.t==='wild'?'marrow':pityPick(n.t,eggPool(n.t),()=>eggPick(n.t)),i=CI[id],nw=findComp(id);let sh=0;if(!nw){sh=5*(1+Math.floor(CR[i]/2));cx(id).sh+=sh}
 S.st.hatch=(S.st.hatch||0)+1;ssXP(10,1);dirty=true;save();
 if(quiet){toast(nw?`${EGI[n.t].n} hatched: ${COMPS[i].n} joins you!`:`${EGI[n.t].n} hatched: ${COMPS[i].n} +${sh} shards`);return}
 showPulls({title:`${EGI[n.t].n} hatched!`,sub:()=>'',cost:0,count:1,noAgain:1,again:()=>{}},[{r:CR[i],front:`${portrait(id)}${sh?`<span class="gs n">+${sh}</span>`:''}`,nw,label:COMPS[i].n.split(' ').pop(),name:nw?`${COMPS[i].n} joins you!`:`${COMPS[i].n} +${sh} shards`}])}
const nestReady=()=>nests().filter((n,k)=>n&&nestLeft(k)<=0).length;
function buyCrates(n){const c=n===1?500:4500;if(S.gems<c){toast('Not enough Starglass');return}S.gems-=c;S.crates+=n;sfx('buy');toast(`+${n} Kin Crate${n>1?'s':''}`);dirty=true}
function kSummon(count){const cost=count===11?500:1500;if(S.gems<cost){toast('Not enough Starglass');return}
 const pool=COMPS.map((c,i)=>i).filter(i=>unlockedC(i));if(!pool.length)return;S.gems-=cost;
 const w=pool.map(i=>1/(1+i*.45)),tw=w.reduce((a,b)=>a+b),out=[];
 for(let j=0;j<count;j++){let r=Math.random()*tw,k=0;while(r>w[k]){r-=w[k];k++}const i=pool[k],n=1+(Math.random()<.35?1:0)+(Math.random()<.08?3:0);cx(COMPS[i].id).sh+=n;out.push([i,n]);S.st.pulls++}
 dirty=true;save();
 showPulls({title:`Kindred Shrine ×${count}`,sub:()=>`Shards go straight to each companion · ${fmt(S.gems)} Starglass left`,cost,count,again:()=>kSummon(count)},
  out.map(([i,n])=>({r:CR[i],front:`${portrait(COMPS[i].id)}<span class="gs n">+${n}</span>`,nw:false,label:COMPS[i].n.split(' ').pop(),name:`${COMPS[i].n} +${n} shards`})))}
let gStatOpen=false,hColOpen=false,cView='team',cDet=null,teamEd=false,teamSnap=null,tmBon=false;
let gView='eq',qView='q',gPick=null,gF='all',gSlot='staff';const gSel={w:null,c:null};

