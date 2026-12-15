// Wickstorm: Shop (Lantern Bazaar): chests, rotating deals.
/* Lantern Bazaar (shop look): one art piece per chest */
const BZT={pouch:'About 400 kills of Gold at your stage',eggs:'Eggs to hatch in your nests',ember:'Embers for one Rekindle at your best stage',arms:()=>`Uncommon or better gear, item level ${shopIl()}`,hoard:()=>`Rare or better gear, four Rekindles of Embers, skill points and rare eggs`};
const BZS={gold:'Gold',wild:'Wild Egg',glow:'Glowing Egg',star:'Starlit Egg',emb:'Embers',fs:'Forge Shards',gear:'Gear',sp:'Skill point'};
const bzLbl=(k,v)=>{const n=BZS[k]||'';return v>1&&/(Egg|point)$/.test(n)?n+'s':n};
const bzBox=(c,l,bd,front,top)=>`<ellipse cx="60" cy="93" rx="46" ry="5" fill="rgba(0,0,0,.35)"/><path d="M16 48h88v36a6 6 0 0 1-6 6H22a6 6 0 0 1-6-6z" fill="${c}" stroke="#2a190f" stroke-width="3.5"/><path d="M16 48c0-22 14-30 44-30s44 8 44 30z" fill="${l}" stroke="#2a190f" stroke-width="3.5"/><path d="M22 30c8-8 22-10 38-10" stroke="#fff" stroke-opacity=".45" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M16 48h88" stroke="#2a190f" stroke-width="3.5"/><path d="M32 20v70M88 20v70" stroke="${bd}" stroke-width="7"/><path d="M32 20v70M88 20v70" stroke="#2a190f" stroke-width="1.4" opacity=".45"/>${front}${top||''}`;
const BZLOCK='<rect x="50" y="42" width="20" height="22" rx="4" fill="#ffd36b" stroke="#2a190f" stroke-width="3"/><circle cx="60" cy="51" r="3" fill="#2a190f"/><path d="M60 52v6" stroke="#2a190f" stroke-width="2.4"/>';
const BZART={
 pouch:`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="93" rx="40" ry="5" fill="rgba(0,0,0,.35)"/><path d="M38 40C18 56 22 90 60 90S102 56 82 40z" fill="#c98a4a" stroke="#2a190f" stroke-width="3.5" stroke-linejoin="round"/><path d="M34 54c-4 10-2 22 6 28" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M40 40l-6-12q26-10 52 0l-6 12z" fill="#a8703a" stroke="#2a190f" stroke-width="3.5" stroke-linejoin="round"/><path d="M38 41q22 8 44 0" stroke="#ffd36b" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="60" cy="66" r="13" fill="#ffcf4a" stroke="#7a4a0a" stroke-width="3"/><circle cx="60" cy="66" r="7.5" fill="none" stroke="#c98a14" stroke-width="2.4"/>${[[24,86,7],[96,85,6],[86,92,5],[14,90,4]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#ffcf4a" stroke="#7a4a0a" stroke-width="2"/>`).join('')}</svg>`,
 eggs:()=>`<svg viewBox="0 0 120 100"><ellipse cx="60" cy="93" rx="46" ry="5" fill="rgba(0,0,0,.35)"/><path d="M26 54Q60 -6 94 54" fill="none" stroke="#2a190f" stroke-width="9"/><path d="M26 54Q60 -6 94 54" fill="none" stroke="#a86a32" stroke-width="5"/>${[[38,30,'wild',-12],[60,24,'glow',0],[82,30,'wild',12]].map(([x,y,t,r])=>`<g transform="translate(${x-14} ${y}) rotate(${r} 14 17) scale(.7)">${eggSvg(EGI[t]).replace('<svg viewBox="0 0 40 48">','').replace('</svg>','')}</g>`).join('')}<path d="M18 52h84l-10 38H28z" fill="#c4863f" stroke="#2a190f" stroke-width="3.5" stroke-linejoin="round"/><path d="M22 64h76M25 76h70M37 52l4 38M60 52v38M83 52l-4 38" stroke="#8a5428" stroke-width="2.4"/><rect x="14" y="47" width="92" height="9" rx="4" fill="#d9a05a" stroke="#2a190f" stroke-width="3"/></svg>`,
 ember:`<svg viewBox="0 0 120 100"><g class="bz-fl"><path d="M44 30q-6-14 4-24q-2 10 8 14q-2-10 6-18q4 14 14 16q4-6 2-12q10 10 4 26z" fill="#ff7a3d" stroke="#2a190f" stroke-width="2.4" stroke-linejoin="round"/><path d="M52 28q-2-8 4-12q0 6 6 8q2-6 6-8q2 8-2 14z" fill="#ffd36b"/></g>${bzBox('#9a2e1c','#c4462a','#3a2a22','<path d="M60 40c-8 8-10 14-6 20 2 4 10 4 12 0 4-6 2-12-6-20z" fill="#ffcf4a" stroke="#2a190f" stroke-width="2.6"/><path d="M60 50c-3 4-3 7-1 9" stroke="#ff7a3d" stroke-width="2.4" fill="none"/>')}</svg>`,
 arms:`<svg viewBox="0 0 120 100">${bzBox('#4f6f8f','#6f90b0','#2a3440','<g stroke="#2a190f" stroke-width="2.6" stroke-linejoin="round"><path d="M44 72l30-30 4 4-30 30z" fill="#e8eef4"/><path d="M76 72L46 42l-4 4 30 30z" fill="#e8eef4"/><path d="M40 70l10 10M80 70l-10 10" stroke="#ffd36b" stroke-width="5"/></g>'+[[22,56],[22,80],[98,56],[98,80]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#c9d6e2" stroke="#2a190f" stroke-width="1.2"/>`).join(''))}</svg>`,
 hoard:`<svg viewBox="0 0 120 100">${bzBox('#c99316','#f0c23a','#7a4a0a',BZLOCK,'<g stroke="#2a190f" stroke-width="2.2" stroke-linejoin="round"><circle cx="40" cy="20" r="7" fill="#ffcf4a"/><circle cx="80" cy="22" r="6" fill="#ffcf4a"/><path d="M60 2l9 9-9 13-9-13z" fill="#7cc8ff"/><path d="M47 14l6 6-6 9-6-9z" fill="#b07cff"/><path d="M73 10l6 6-6 9-6-9z" fill="#ff6a8a"/></g>')}</svg>`};
const bzArt=id=>{const a=BZART[id];return typeof a==='function'?a():a};
const bzChip=([k,v])=>`<span class="bz-chip">${shopIco(k)}<b>${k==='gold'||k==='emb'?fmt(v):'×'+fmt(v)}</b><small>${bzLbl(k,v)}</small></span>`;
const BZHERO=`<svg class="bz-sky" viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="bzS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#160c2e"/><stop offset=".7" stop-color="#3a1f4a"/><stop offset="1" stop-color="#6a3040"/></linearGradient><radialGradient id="bzG"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient></defs><rect width="360" height="150" fill="url(#bzS)"/>${[[30,40],[70,18],[120,52],[200,14],[250,44],[300,22],[340,58],[160,30],[275,70],[20,80]].map(([x,y],i)=>`<circle class="bz-tw" style="animation-delay:${(i*.37).toFixed(2)}s" cx="${x}" cy="${y}" r="${i%3?1:1.6}" fill="#fff"/>`).join('')}<path d="M0 118Q60 100 120 112T240 106T360 114V150H0z" fill="#24122e"/><path d="M-10 22Q90 56 180 34T370 26" fill="none" stroke="#2a190f" stroke-width="2"/>${[[40,30],[110,44],[180,34],[250,36],[320,28]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><g class="bz-ln" style="animation-delay:${(-i*.6).toFixed(1)}s"><circle cx="0" cy="22" r="20" fill="url(#bzG)"/><path d="M0 0v8" stroke="#2a190f" stroke-width="2"/><rect x="-7" y="8" width="14" height="4" rx="1.5" fill="#3a2414"/><path d="M-8 12h16l-2 16h-12z" fill="${['#ffb347','#ff7a5a','#ffd36b','#ff9b5e','#ffcf4a'][i]}" stroke="#2a190f" stroke-width="2" stroke-linejoin="round"/><rect x="-6" y="28" width="12" height="3" rx="1.5" fill="#3a2414"/></g></g>`).join('')}<path d="M0 0h360v14H0z" fill="#7a1f1a"/>${Array.from({length:12},(_,i)=>`<path d="M${i*30} 14h30v6a15 12 0 0 1-30 0z" fill="${i%2?'#f3e4c4':'#b3302a'}" stroke="#2a190f" stroke-width="1.5"/>`).join('')}</svg>`;
/* rotating deals */
const DEAL_H=8,DGC=[0,0,600,1500,4000,10000];let shView='c';
const dayKey=()=>new Date().toDateString();
function rollDealR(){const r=Math.random();return r<.02?5:r<.12?4:r<.40?3:2}
function dealMake(k){
 if(k==='gear'){const p=genPiece(rollDealR(),null,shopIl());return{k,p,cost:DGC[p.r]}}
 if(k==='sh'){const own=COMPS.filter(c=>S.own[c.id]);const nm=own.filter(c=>cx(c.id).st<5);const L=nm.length?nm:own;const c=L[Math.floor(Math.random()*L.length)],r=CR[CI[c.id]],n=[20,40,60][Math.floor(Math.random()*3)];return{k,id:c.id,n,cost:Math.round(n*25*(1+.6*r)/10)*10}}
 if(k==='sp')return{k,n:1,cost:2500};
 if(k==='egg'){const t=Math.random()<.7?'glow':'star';return{k,t,cost:t==='star'?3500:1200}}
 if(k==='emb')return{k,v:shopEmb(2),cost:1800};
 return{k:'fs',v:150,cost:900}}
function dealsGen(){const extra=['gear','sh','sp','egg','emb','fs','gear','sh'].sort(()=>Math.random()-.5).slice(0,4);return['gear','sh',...extra].map(dealMake)}
function deals(){const D=S.deals;if(!D||!D.list||Date.now()>=D.end){const rf=D&&D.rf&&D.rf.d===dayKey()?D.rf:{d:dayKey(),n:0};S.deals={end:Date.now()+DEAL_H*36e5,list:dealsGen(),rf};dirty=true}if(S.deals.rf.d!==dayKey())S.deals.rf={d:dayKey(),n:0};return S.deals}
const rfCost=()=>{const n=deals().rf.n;return n===0?0:150*Math.pow(2,n-1)};
function dealRefresh(){const c=rfCost();if(S.gems<c){toast('Not enough Starglass');return}S.gems-=c;const D=deals();D.rf.n++;D.list=dealsGen();sfx('skill');toast(c?`Deals refreshed for ${c} Starglass`:'Deals refreshed (free)');dirty=true;save()}
const dealName=d=>d.k==='gear'?`${RAR[d.p.r].n} ${pName(d.p)}`:d.k==='sh'?`${COMPS[CI[d.id]].n} shards`:d.k==='sp'?'Skill point':d.k==='egg'?EGI[d.t].n:d.k==='emb'?'Ember bundle':'Forge Shards';
const dealSub=d=>d.k==='gear'?`${SLN[d.p.s]} · item level ${d.p.il}<br>${stTxt(d.p.m,mainVal(d.p))}`:d.k==='sh'?`×${d.n} for ${COMPS[CI[d.id]].n} (★${cx(d.id).st})`:d.k==='sp'?'+1 permanent skill point':d.k==='egg'?'Hatch it in a nest':d.k==='emb'?`×${fmt(d.v)} Embers`:`×${d.v} Forge Shards`;
const dealIco=d=>d.k==='gear'?pIco(d.p):d.k==='sh'?`<div class="dlsh">${portrait(d.id)}<b>×${d.n}</b></div>`:d.k==='sp'?`<div class="dli">${SPI}</div>`:d.k==='egg'?`<div class="dli egi">${eggSvg(EGI[d.t])}</div>`:d.k==='emb'?`<div class="dli">${EMBI}</div>`:`<div class="dli">${FSI}</div>`;
function dealBuy(i){const d=deals().list[i];if(!d||d.sold)return;if(S.gems<d.cost){toast('Not enough Starglass');return}
 modal(`<h2>${dealName(d)}</h2><div class="dlm">${dealIco(d)}</div><p>${dealSub(d)}</p>`,[['Not now','ghost',null],[`Buy for ${fmt(d.cost)} Starglass`,'',()=>{if(S.gems<d.cost||d.sold)return;S.gems-=d.cost;d.sold=1;
  if(d.k==='gear'){const nw=addPiece(d.p);toast(`${dealName(d)} added to your bag${nw?' (new!)':''}`)}
  else if(d.k==='sh'){cx(d.id).sh+=d.n;toast(`+${d.n} ${COMPS[CI[d.id]].n} shards`)}
  else if(d.k==='sp'){S.xpts=(S.xpts||0)+1;toast('+1 skill point')}
  else if(d.k==='egg'){eggs()[d.t]++;toast(`${EGI[d.t].n} added`)}
  else if(d.k==='emb'){S.emb=S.emb.add(d.v);toast(`+${fmt(D(d.v))} Embers`)}
  else{S.fs+=d.v;toast(`+${d.v} Forge Shards`)}
  sfx('buy');gDirty=1;dirty=true;save()}]])}
function rollMin(m){let r;do{r=rollG()}while(r<m);return r}
function shopBuy(id){const C=SHOPC.find(c=>c.id===id);if(!C)return;if(S.gems<C.cost){toast('Not enough Starglass');return}
 const L=C.it();modal(`<div class="bz-mart" style="--cc:${C.col}">${bzArt(C.id)}</div><h2>${C.n}</h2><div class="szd">${L.map(([k,v,n])=>`<div>${shopIco(k)}<b>×${fmt(v)}</b><span>${n}</span></div>`).join('')}</div>`,[['Not now','ghost',null],[`Buy for ${fmt(C.cost)} Starglass`,'',()=>shopOpen(C,L)]])}
function shopOpen(C,L){if(S.gems<C.cost)return;S.gems-=C.cost;S.st.shop=(S.st.shop||0)+1;const cards=grantCards(L,C.big?2:1);
 sfx('buy');save();dirty=true;gDirty=1;
 showPulls({title:C.n,sub:()=>`${fmt(S.gems)} Starglass left`,cost:C.cost,count:cards.length,noAgain:1,again:()=>{},msg:b=>b>=5?'A legendary glow!':b>=3?'The chest blazes!':'The chest creaks open...'},cards)}
function grantCards(L,gmin){const cards=[];
 for(let [k,v,n] of L){
  if(k==='gems'){S.gems+=v;cards.push({r:2,front:`<div class="shcard">${GEMI}<b>${fmt(v)}</b></div>`,label:'Starglass',name:`+${fmt(v)} Starglass`})}
  else if(k==='look'){S.looks=S.looks||[];if(!S.looks.includes(v))S.looks.push(v);if(!S.look)S.look=v;cards.push({r:5,front:`<div class="shcard">${scarfSvg(v)}</div>`,label:'Scarf',name:n})}
  else if(k==='gold'){v=D(v);S.gold=S.gold.add(v);cards.push({r:1,front:`<div class="shcard">${COINI}<b>${fmt(v)}</b></div>`,label:'Gold',name:`+${fmt(v)} Gold`})}
  else if(k==='emb'){v=D(v);S.emb=S.emb.add(v);cards.push({r:3,front:`<div class="shcard">${EMBI}<b>${fmt(v)}</b></div>`,label:'Embers',name:`+${fmt(v)} Embers`})}
  else if(k==='fs'){S.fs+=v;cards.push({r:0,front:`<div class="shcard">${FSI}<b>${v}</b></div>`,label:'Shards',name:`+${v} Forge Shards`})}
  else if(k==='sp'){S.xpts=(S.xpts||0)+v;cards.push({r:4,front:`<div class="shcard">${SPI}<b>+${v}</b></div>`,label:'Skill pts',name:`+${v} skill points`})}
  else if(EGI[k]){eggs()[k]+=v;cards.push({r:lootR({k:'egg',t:k}),front:`<div class="shcard">${eggSvg(EGI[k])}<b>×${v}</b></div>`,label:EGI[k].n.split(' ')[0],name:`${v} ${EGI[k].n}${v>1?'s':''}`})}
  else if(k==='gear'){for(let i=0;i<v;i++){const p=genPiece(rollMin(gmin),null,shopIl());const nw=addPiece(p);cards.push({r:p.r,front:pIco(p),nw,label:SLN[p.s],name:`${RAR[p.r].n} ${pName(p)}`})}}}
 gDirty=1;return cards}
function showPulls(M,items){
 const cost=M.cost,count=M.count,bi=items.reduce((a,it,k)=>it.r>items[a].r?k:a,0),B0=items[bi],br=B0.r,bc=RAR[br].c,big=count>11;
 const X=$('#sumx');sumTimers.forEach(clearTimeout);sumTimers=[];
 const T=(f,ms)=>sumTimers.push(setTimeout(f,ms));
 const msg=M.msg?M.msg(br):br>=5?'Something legendary stirs...':br>=3?'The shrine blazes!':br>=2?'The light grows...':'The shrine awakens...';
 X.innerHTML=`<div class="starsbg"></div><div class="sx-rays"></div><div class="pillar"></div><div class="portal">${PORTAL}<div class="core"></div></div>
  <div class="sparks">${Array.from({length:16},(_,k)=>{const a=k/16*6.283,d=150+(k%3)*50;return`<i style="--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d).toFixed(0)}px;animation-delay:${((k*7)%16)*.05}s"></i>`}).join('')}</div>
  <div class="sx-top"><span>${M.title}</span><button class="btn ghost" id="sxSkip">Skip</button></div>
  <div class="sx-msg">${msg}</div>
  <div class="sx-res"><div class="sx-grid ${big?'big':''}">${items.map((it,k)=>{const r=it.r;return`<div class="sc ${r>=3?'hi':''} ${r>=5?'my':''}" style="--rc:${RAR[r].c};animation-delay:${(k*(big?.02:.06)).toFixed(2)}s"><div class="in"><div class="bk"></div><div class="fr">${it.front}${it.nw?'<em>NEW</em>':''}</div></div>${big?'':`<b>${it.label}</b>`}</div>`}).join('')}</div>
   <div class="sx-foot"><div class="sx-best"><span class="rb" style="--rc:${bc}">${RAR[br].n}</span><span>${B0.name}</span>${B0.nw?'<em>NEW</em>':''}</div>
    <div class="sx-lv">${M.sub()}</div>
    <div class="mbtn"><button class="btn ghost" id="sxDone">Done</button>${M.noAgain?'':`<button class="buy gem" id="sxAgain" ${S.gems<cost?'disabled':''}><span>Summon ×${count}</span><small>${fmt(cost)}</small></button>`}</div></div></div>
  <div class="flash"></div>`;
 X.style.setProperty('--c','#ffe08a');X.className='';X.hidden=false;
 requestAnimationFrame(()=>requestAnimationFrame(()=>X.classList.add('on','charge')));
 let revealed=false;
 const chargeT=RM?250:br>=5?2300:br>=3?1750:1250;
 tone(110,520,chargeT/1000,'sawtooth',.025);
 if(br>=2)T(()=>X.style.setProperty('--c',bc),chargeT*.5);
 if(br>=3)T(()=>{X.classList.add('epic');tone(320,1100,.6,'square',.02);buzz(15)},chargeT*.65);
 if(br>=5)T(()=>{X.classList.add('mythic');tone(200,1600,.7,'sawtooth',.03);buzz(40)},chargeT*.8);
 T(reveal,chargeT);
 function flip(c,quiet){if(c.classList.contains('flip'))return;c.classList.add('flip');if(quiet)return;
  if(c.classList.contains('hi')){tone(880,1760,.25,'sine',.06);setTimeout(()=>tone(1320,2640,.35,'sine',.05),90);if(c.classList.contains('my'))setTimeout(()=>tone(660,1980,.6,'triangle',.05),180)}else tone(520+Math.random()*240,980,.05,'triangle',.025)}
 function reveal(){if(revealed)return;revealed=true;
  X.classList.remove('charge');X.classList.add('reveal','shake');X.querySelector('.flash').classList.add('go');tone(1500,160,.5,'triangle',.07);buzz(br>=3?60:20);
  const cards=[...X.querySelectorAll('.sc')],step=big?55:140,start=big?650:600;
  let t=start;cards.forEach(c=>{const hi=c.classList.contains('hi');if(hi)t+=big?250:420;T(()=>flip(c),t);t+=step+(hi?(big?150:250):0)});
  T(()=>X.classList.add('done'),t+350)}
 function skip(){if(!revealed)reveal();sumTimers.forEach(clearTimeout);sumTimers=[];X.querySelectorAll('.sc').forEach(c=>flip(c,true));tone(880,1760,.2,'sine',.05);T(()=>X.classList.add('done'),400)}
 X.onclick=e=>{audioInit();
  if(e.target.closest('#sxDone')){X.classList.remove('on');sumTimers.forEach(clearTimeout);setTimeout(()=>{X.hidden=true;X.innerHTML=''},260);dirty=true;return}
  if(e.target.closest('#sxAgain')){M.again();return}
  if(!X.classList.contains('done'))skip()};
}

