// Wickstorm screen: the "team" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='comp'. Add to the panel html h and return it.
function pnCompHead(P,h){if(cView==='find'&&S.best<POND_U||cView==='exp'&&!UL('exp')||cView==='eggs'&&!UL('eggs'))cView='team';
  h+=`<div class="seg gseg"><button data-cv="team" class="${cView==='team'?'on':''}">Team</button>${S.best>=POND_U?`<button data-cv="find" class="${cView==='find'?'on':''}">Find${pondReady()?' (!)':''}</button>`:''}${UL('exp')?`<button data-cv="exp" class="${cView==='exp'?'on':''}">Expeditions${expReady()?` (${expReady()})`:''}</button>`:''}${UL('eggs')?`<button data-cv="eggs" class="${cView==='eggs'?'on':''}">Eggs${nestReady()?` (${nestReady()})`:''}</button>`:''}</div>`;
 
return h}

// renderPanel0 calls this when tab==='comp' (tab==='comp'&&cDet). Add to the panel html h and return it.
function pnCompDetail(P,h){
  const id=cDet,i=CI[id],c=COMPS[i],X=cx(id),tr=TRAIT[id],sp=SPEC[id],bl=bondLv(id),inF=activeForm().includes(id),need=STAR_NEED[X.st],r=ROLE[id],RO=ROLES[r],isL=S.form[0]===id,syn=SYN.filter(s=>s.ids.includes(id));
  h+=`<button class="btn ghost" data-cd="" style="margin-bottom:8px">← All companions</button>`;
  h+=`<div class="card cdet"><div class="who"><div class="pw">${portrait(id)}<i class="lv g">Lv ${S.cl[i]}</i></div><div><h3>${esc(c.n)}</h3><p class="ti"><span class="kn-role sm" style="--c:${RO.c}">${RO.ic()}${RO.n}</span> <span class="kn-rar" style="--r:${RAR[CR[i]].c}">${RAR[CR[i]].n}</span>${X.aw?' <span class="kn-awt">Awakened</span>':''}</p><p class="ti">${esc(c.t)}</p>${cStars(X.st)}<div class="stats"><span class="st">${IC.paw}<b id="dDps"></b></span><span class="st">♥ <b>Bond ${bl}</b></span>${isAway(id)?'<span class="away">On expedition</span>':''}</div></div></div><p class="lore">${LORE[id]}</p></div>`;
  h+=`<div class="card tm-dl"><div class="row"><span class="st">${IC.paw}<b id="dDps2"></b></span>${isAway(id)?'<span class="tog">Away</span>':`<button class="tog ${inF?'rmv':''}" data-tog="${id}">${inF?'Remove from team':'+ Add to team'}</button>`}</div>${buyMode()}<div class="row"><p class="nx" id="cd${i}"></p>${buyBtn('bc'+i,'')}</div></div>`;
  h+=`<div class="card kn-ls" style="--c:${RO.c}"><div class="row"><h3><i class="kn-cr">${CROWN}</i> Leader skill</h3>${isL?'<span class="tag">Leading</span>':`<button class="btn" data-lead="${id}" ${isAway(id)?'disabled':''}>Make leader</button>`}</div><p><b>×${ldPow(id).toFixed(2)}</b> ${RO.lead}.</p><p class="sub">${isL?'Active now.':'Works when this companion is first in your team.'} Gets stronger with rarity, stars and awakening.</p></div>`;
  if(syn.length)h+=`<div class="card kn-b"><h3>Synergies</h3><div class="kn-syn">${syn.map(sy=>`<div class="kn-sy"><div class="kn-sm">${sy.ids.map(x=>S.own[x]?`<span class="in">${portrait(x)}</span>`:'<span class="q">?</span>').join('')}</div><div class="kn-st"><b>${sy.n}</b><small>${synTxt(sy)} with all of them in your team</small></div></div>`).join('')}</div></div>`;
  h+=`<div class="card"><div class="row"><h3>${X.st>=5?'Awakening':'Ascension'} ${cStars(X.st)}</h3>${X.st<5?`<button class="buy sh" data-noh data-asc="${id}" ${X.sh>=need?'':'disabled'}><span>Ascend</span><small>${need}</small></button>`:X.aw?'<span class="tag">Awakened</span>':`<button class="buy sh" data-noh data-awk="${id}" ${X.sh>=AWK?'':'disabled'}><span>Awaken</span><small>${AWK}</small></button>`}</div>
   <div class="cbar"><i style="width:${X.aw?100:Math.min(100,X.sh/(X.st>=5?AWK:need)*100)}%"></i><span>${X.aw?`${X.sh} shards`:`${X.sh} / ${X.st>=5?AWK:need} shards`}</span></div>
   ${hw('Stars',`Each star: ×1.6 damage, a stronger trait, special and Leader skill. At 5 stars, Awaken for ×3 damage, a ×1.5 stronger Leader skill and a glowing aura. Shards come from hatching an egg of someone you already have, crates, expeditions, the Pond and bond levels.`)}</div>`;
  h+=`<div class="card"><div class="ab"><span class="ai" style="--e:${RO.c}">${IC.crit}</span><div><h3 style="margin:0">Trait: ${tr.n} <span class="bk">${BUILDK[TK[id][0]]}</span></h3><p>${tr.d((1+.5*X.st)*RF[CR[i]])}${X.st<5?` <span class="sub">(next star: ${tr.d((1.5+.5*X.st)*RF[CR[i]])})</span>`:''}</p><p class="sub">${inF?'Active: in your team':'Only works while in your team'}</p></div></div></div>`;
  h+=`<div class="card"><div class="ab"><span class="ai" style="--e:${RO.c}">${SKI.sun}</span><div><h3 style="margin:0">Special: ${sp.n}</h3><p>Every ${sp.cd} s: ${sp.k} seconds of ${esc(c.n.split(' ').pop())}'s damage${X.st?` ×${(1+.5*X.st).toFixed(1)}`:''}. ${sp.d} ${SPX[TK[id][0]]}</p><p class="sub">${S.cl[i]>=10?'Ready in battle. Watch the ring around them.':'Unlocks at level 10'}</p></div></div></div>`;
  h+=`<div class="card"><h3>Bond level ${bl}${bl>=10?' (max)':''}</h3><div class="cbar bd"><i style="width:${bl>=10?100:Math.min(100,(X.bx-(BOND_T[bl-1]||0))/(BOND_T[bl]-(BOND_T[bl-1]||0))*100)}%"></i><span>${bl>=10?'Max':`${fmt(X.bx)} / ${fmt(BOND_T[bl])}`}</span></div>${hw('Bond',`Grows with every enemy defeated while in your team (bosses count 5). Each level: +5% damage, plus shards and Starglass.`)}</div>`;
  P.innerHTML=h;reg('dDps',el=>setText(el,fmt(cDps(i))+'/s'));reg('dDps2',el=>setText(el,fmt(cDps(i))+'/s'));
  reg('cd'+i,el=>{const b=cB(i),L=S.cl[i];setText(el,L===0?'Not hired yet':!b.n?'Max level for now':`Lv ${L} → ${L+b.n}`)});regBuy('bc'+i,()=>cB(i));
 
return h}

// renderPanel0 calls this when tab==='comp' (tab==='comp'&&cView==='exp'). Add to the panel html h and return it.
function pnCompExp(P,h){
  if(S.best<11)h+=`<div class="card"><p>Beat the stage 10 boss to unlock expeditions.</p></div>`;
  else CAMPS.forEach((c,ci)=>{const e=S.exp[c],lock=S.best<CAMPU[ci];
   if(lock){h+=`<div class="dest" style="--e:#6b4329"><div class="dh"><h3>Camp ${ci+1}</h3><span class="tag">🔒 Stage ${CAMPU[ci]}</span></div><p class="dd" style="padding-bottom:10px">Reach stage ${CAMPU[ci]} to open this camp.</p></div>`;return}
   if(e){const r=e.rw,done=Date.now()>=e.end;
    h+=`<div class="dest" style="--e:#c98a3a"><div class="dh"><h3>Camp ${ci+1} · Stage ${fmt(r.st)}</h3><span class="tag">${r.h} h</span></div><p class="dd">Bosses · winning ${r.won} of ${r.fights} fights</p>
     <div class="chips"><span>${fmt(r.gold)} Gold</span>${r.gc?`<span>~${(r.won*r.gc).toFixed(1)} gear · item level ${r.il}</span>`:''}<span>${FSI} ${r.f}</span><span>${GEMI} ${r.g}</span><span>${SHI} ${r.sh} each</span></div>
     <div class="sent">${e.ids.map(id=>portrait(id)).join('')}</div><div class="df"><div class="pb2"><i id="xb-${c}"></i><span id="xt-${c}"></span></div>${done?`<button class="buy gem" data-noh data-xc="${c}"><span>Collect</span><small>${r.g}</small></button>`:`<button class="btn ghost" data-xr="${c}">Recall</button>`}</div></div>`;return}
   const u=xui(c);if(u.s>xTopStage())u.s=xTopStage();
   const sel=(expSel[c]||[]).filter(id=>!isAway(id));expSel[c]=sel;const st=u.s||xAuto(sel,u.h),el=xEl(st);const pv=expPreview(st,u.h,sel);const av=COMPS.filter((x,i)=>unlockedC(i)&&!isAway(x.id)&&S.cl[i]>0);
   h+=`<div class="dest" style="--e:#c98a3a"><div class="dh"><h3>Camp ${ci+1}</h3><span class="tag">Boss fights</span></div>
    <div class="xst"><button class="btn ghost" data-xst="${c}:-100">−100</button><button class="btn ghost" data-xst="${c}:-10">−10</button><b>Stage ${fmt(st)}${u.s?'':' · auto'}</b><button class="btn ghost" data-xst="${c}:10" ${st>=xTopStage()?'disabled':''}>+10</button><button class="btn ghost" data-xst="${c}:auto" ${u.s?'':'disabled'}>Auto</button></div>
    <div class="xh">${XH.map(x=>`<button class="${u.h===x?'on':''}" data-xh="${c}:${x}">${x} h</button>`).join('')}</div>
    <div class="pick">${av.length?av.map(x=>`<button class="${sel.includes(x.id)?'on':''} " data-xp="${c}:${x.id}" aria-label="${esc(x.n)}">${portrait(x.id)}</button>`).join(''):'<span class="dd">Everyone is busy or not hired yet.</span>'}</div>
    ${sel.length?`<p class="dd">Win chance <b>${Math.round(pv.ch*100)}%</b> · about ${pv.won} of ${pv.fights} fights${pv.tsec<1e9?` · ${pv.tsec<30?'beats a boss in '+(pv.tsec<1?'under 1':Math.round(pv.tsec))+' s':'needs '+fmt(pv.tsec)+' s, timer is 30 s'}`:''}</p>
    <div class="chips"><span>${fmt(pv.gold)} Gold</span>${pv.gc?`<span>~${(pv.won*pv.gc).toFixed(1)} gear · item level ${pv.il}</span>`:''}<span>${FSI} ${pv.f}</span><span>${GEMI} ${pv.g}</span><span>${SHI} ${pv.sh} each</span></div>
    <p class="dd">${sel.map(id=>`${COMPS[CI[id]].n}: ${XPERK[TK[id][0]][1]}`).join(' · ')}</p>`:''}
    <div class="df"><span class="dd" style="padding:0">${sel.length?`${sel.length}/3 picked${sel.some(id=>S.form.slice(0,slots()).includes(id))?' · they leave the team while away':''}`:''}</span><button class="btn" data-xs="${c}" ${sel.length&&pv.won?'':'disabled'}>Send</button></div></div>`});
  h+=`<div class="sz-foot">${hw('Expeditions',`Pick a boss stage you have already beaten (Auto picks the highest stage they always win) and send up to 3 companions. They fight ${XFIGHT} bosses an hour using their real damage, with the normal 30 s timer. Each win pays that stage's boss Gold, Starglass and Forge Shards, and has a ${Math.round(XGEAR*100)}% chance to drop gear with that stage's item level. Their builds add perks: Gold build +25% Gold, Tap and Glint builds +5% gear chance, Boss and Companion builds +25% power, Flare and Skill builds +50% Forge Shards. They leave your team while away.`)}</div>`;
  P.innerHTML=h;
  for(const c of CAMPS){const e=S.exp[c];if(!e)continue;const tot=e.dur||36e5;
   reg('xb-'+c,el=>el.style.width=pct(clamp(1-(e.end-Date.now())/tot,0,1)));
   reg('xt-'+c,el=>{const m=e.end-Date.now();if(m<=0){setText(el,'Back!');if(!e._d){e._d=1;dirty=true}return}const hh=Math.floor(m/36e5),mm=Math.floor(m/6e4)%60,ss=Math.floor(m/1e3)%60;setText(el,hh?`${hh} h ${mm} min`:`${mm}:${String(ss).padStart(2,'0')}`)})}
 
return h}

// renderPanel0 calls this when tab==='comp' (tab==='comp'&&cView==='find'). Add to the panel html h and return it.
function pnCompFind(P,h){
  if(S.best<POND_U)h+=`<div class="card locked"><h3>The Pond</h3><p>Reach stage ${POND_U} to go fishing for water companions.</p></div>`;
  else{const R=rods(),nr=pondReady(),ne=[0,1,2].filter(k=>rodOpen(k)&&!R[k]).length,BX=[150,222,294];
   h+=`<div class="card dk pd-wrap"><svg class="pd-sc" viewBox="0 0 360 130" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="pdS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b2050"/><stop offset="1" stop-color="#e0835e"/></linearGradient><linearGradient id="pdW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f86ad"/><stop offset="1" stop-color="#0f3352"/></linearGradient></defs>
    <rect width="360" height="70" fill="url(#pdS)"/><circle cx="300" cy="56" r="15" fill="#ffd27a"/><path d="M0 60Q50 40 110 57T230 52T360 58V70H0z" fill="#3b2c55"/><path d="M0 66Q70 54 150 64T360 63V70H0z" fill="#2a2140"/>
    <rect y="68" width="360" height="62" fill="url(#pdW)"/><path d="M286 74h28M291 79h18M296 84h8" stroke="#ffd27a" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    <g class="pd-wv"><path d="M-40 82q10-4 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="#fff" stroke-opacity=".18" stroke-width="1.5"/><path d="M-40 104q10-4 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1.5"/></g>
    <g transform="translate(0 112)"><g class="pd-sw a"><path d="M0 0c6-5 18-5 24 0c-6 5-18 5-24 0zM24 0l7-5v10z" fill="#0b2236" opacity=".55"/></g></g><g transform="translate(0 94)"><g class="pd-sw b"><path d="M0 0c5-4 14-4 19 0c-5 4-14 4-19 0zM19 0l6-4v8z" fill="#0b2236" opacity=".45"/></g></g>
    <rect x="0" y="76" width="78" height="9" rx="2" fill="#8a5428" stroke="#3a2414" stroke-width="1.5"/><rect x="10" y="84" width="6" height="30" fill="#5e3818"/><rect x="58" y="84" width="6" height="30" fill="#5e3818"/>
    ${[0,1,2].map(k=>{if(!rodOpen(k))return'';const r=R[k],x0=18+20*k,tx=92+24*k,ty=26+6*k,bx=BX[k],rd=rodReady(k);return`<path d="M${x0} 78L${tx} ${ty}" stroke="#3a2414" stroke-width="4" stroke-linecap="round"/><path d="M${x0} 78L${tx} ${ty}" stroke="#c98a4a" stroke-width="2.2" stroke-linecap="round"/>${r?`<path d="M${tx} ${ty}Q${(tx+bx)/2} ${ty+30} ${bx} 88" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".9"/><g transform="translate(${bx} 88)"><g class="pd-bob ${rd?'bite':''}"><path d="M-5 0a5 5 0 0 1 10 0z" fill="#ff5a4a" stroke="#3a2414" stroke-width="1.3"/><path d="M-5 0a5 5 0 0 0 10 0z" fill="#fff" stroke="#3a2414" stroke-width="1.3"/></g>${rd?`<g class="pd-ex"><circle cx="0" cy="-18" r="8" fill="#ffcf4a" stroke="#3a2414" stroke-width="1.5"/><text x="0" y="-13.5" text-anchor="middle" font-size="13" font-weight="700" fill="#3a2414">!</text></g><ellipse class="pd-rip" cx="0" cy="2" rx="10" ry="3" fill="none" stroke="#fff" stroke-width="1.2"/>`:''}</g>`:''}<text x="${tx}" y="${ty-5}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff" opacity=".75">${k+1}</text>`}).join('')}
   </svg><div class="row pd-hd"><h3>The Pond</h3>${hw('The Pond',`Up to 3 rods fish at once (rod 2 at stage ${RODU[1]}, rod 3 at stage ${RODU[2]}). Worms are free. Glowflies and Starflies cost a little but bring rarer fish and water companions more often. A Starfly always brings a companion. Casts keep waiting while you're away. When a fish bites, tap Reel! and stop the needle in the green for a normal catch, or in the gold for a Perfect catch: double rewards and a bigger fish. Reel all catches everything at a normal catch and casts the same bait again. Every fish pays Gold. Rarer fish also pay Forge Shards and Starglass. Your Fish log keeps your best catch of each species, and a full log gives a Ledger page (×2 all damage).`)}</div>
   <div class="pd-rods">${[0,1,2].map(k=>{const r=R[k];if(!rodOpen(k))return`<div class="pd-rod lk"><b>Rod ${k+1}</b><small>Unlocks at stage ${RODU[k]}</small></div>`;
    if(!r)return`<div class="pd-rod"><b>Rod ${k+1}</b><div class="pd-bt">${BAIT.map(b=>`<button class="pd-b ${b.id}" data-pdc="${k}:${b.id}" ${baitOk(b)?'':'disabled'}><b>${b.n}</b><span>${baitIco(b)}</span><small>${b.t/60} min</small></button>`).join('')}</div></div>`;
    if(rodReady(k))return`<button class="pd-rod bite" data-pdr="${k}"><b>Rod ${k+1}</b><span>Bite! Tap to reel</span></button>`;
    return`<div class="pd-rod"><b>Rod ${k+1}</b><div class="pd-w"><div class="pd-pb"><i id="pdb${k}"></i></div><small>${BI[r.b].n} · <span id="pdt${k}"></span></small></div></div>`}).join('')}</div>
   ${nr||ne?`<div class="pd-all">${nr?`<button class="btn grn" id="pdAll">Reel all (${nr})</button>`:''}${ne?`<button class="btn" data-pdca="worm">Cast worms (${ne})</button>`:''}</div>`:''}</div>`;
   const FL=S.fl||{},fg=FISH.filter(f=>FL[f.id]).length;
   h+=`<div class="ttl">Fish log <span style="font-size:14px;color:#f3e2c0">${fg}/${FISH.length} caught</span></div><div class="card dk"><div class="pd-log">${FISH.map(f=>{const e=FL[f.id];return`<div class="pd-fc ${e?'got':''}" style="--r:${RAR[f.r].c}">${fishSvg(f,!e)}<b>${e?f.n:'???'}</b>${e?`<small>${fmt(e.n)} caught</small><small>Best ${kgTxt(e.kg)}</small>`:`<small>${RAR[f.r].n}</small>`}</div>`}).join('')}</div></div>`}
  P.innerHTML=h;
  for(let k=0;k<3;k++){reg('pdb'+k,el=>{const r=rods()[k];if(r)el.style.width=pct(clamp(1-(r.end-Date.now())/r.dur,0,1))});
   reg('pdt'+k,el=>{const r=rods()[k];if(!r)return;const l=Math.ceil((r.end-Date.now())/1000);if(l<=0){const q=k+':'+r.end;if(pdRe!==q){pdRe=q;dirty=true}return}setText(el,l>=60?`${Math.floor(l/60)} min ${l%60} s`:`${l} s`)})}
 
return h}

// renderPanel0 calls this when tab==='comp' (tab==='comp'&&cView==='eggs'). Add to the panel html h and return it.
function pnCompEggs(P,h){
  h+=`<div class="card dk"><div class="kn-pity">${['wild','glow','star'].map(t=>{const n=pityLeft(t);return`<span><span class="egg">${eggSvg(EGI[t])}</span><b>${EGI[t].n}</b><small>${n?`New companion within ${n} hatch${n>1?'es':''}`:'Everyone found'}</small></span>`}).join('')}</div></div>`;
  h+=`<div class="nests">${nests().map((n,k)=>{if(S.best<NESTU[k])return`<div class="nest lock"><span class="qm">🔒</span><small>Stage ${NESTU[k]}</small></div>`;if(!n)return`<div class="nest"><span class="straw"></span><small>Empty nest</small></div>`;const e=EGI[n.t],rd=nestLeft(k)<=0;
   return`<div class="nest ${rd?'ready':''}"><span class="egg">${eggSvg(e)}</span><b>${e.n}</b><small id="nt${k}"></small>${rd?`<button class="btn grn" data-hatch="${k}">Hatch!</button>`:`<button class="buy gem" data-noh data-crack="${k}"><span>Crack now</span><small id="nc${k}"></small></button>`}</div>`}).join('')}</div>`;
  h+=`<div class="ttl">Your eggs</div>`;
  for(const e of EGGS){const n=eggs()[e.id];h+=`<div class="card dk eggc"><div class="row"><div class="who"><span class="egg big">${eggSvg(e)}</span><div><h3>${e.n} <span class="tag">×${n}</span></h3><p class="sub">Hatches in ${e.min<60?e.min+' min':e.min/60+' h'}</p></div></div><button class="btn" data-egg="${e.id}" ${n&&freeNest()>=0?'':'disabled'}>Put in nest</button></div>
   <div class="eodds">${eggOdds(e.id).map(o=>`<span style="--r:${RAR[o.k].c}"><i class="rdot"></i>${RAR[o.k].n} ${Math.round(o.p*100)}%: ${o.ids.map(c=>unlockedC(CI[c.id])?esc(c.n.split(' ').pop()):'???').join(', ')}</span>`).join('')}</div></div>`}
  h+=`<div class="sz-foot">${hw('Eggs',`Eggs are rare. Bosses drop them now and then (Wild 0.4%, Glowing 0.08%, Starlit 0.01%; Scout leaders and the Golden Hoard raise this). The first 10 islands you clear each give a Wild Egg, then every 10th island gives a Glowing Egg and every 50th a Starlit Egg. Eggs also come from the free chest, the Season track and sometimes expeditions. Put an egg in a nest to hatch it: Wild 10 min, Glowing 1 h, Starlit 4 h. A new companion joins you, and one you already have gives shards instead. Bad luck is capped: after a few repeats in a row, the next hatch of that egg is always someone new.`)}</div>`;
  P.innerHTML=h;
  nests().forEach((n,k)=>{if(!n)return;reg('nt'+k,el=>{const m=nestLeft(k);if(m<=0){setText(el,'Ready to hatch!');if(!n._d){n._d=1;dirty=true}return}const hh=Math.floor(m/36e5),mm=Math.floor(m/6e4)%60,ss=Math.floor(m/1e3)%60;setText(el,hh?`${hh} h ${mm} min`:`${mm}:${String(ss).padStart(2,'0')}`)});reg('nc'+k,el=>setText(el,String(crackCost(k))))});
 
return h}

// renderPanel0 calls this when tab==='comp'. Add to the panel html h and return it.
function pnCompTeam(P,h){tpInit();
  // v65 Team screen: 1) your team (presets, slots, leader, active bonuses), 2) level up the team, 3) collection grid. Details live on each companion's page.
  const nS=slots(),UF=S.form.slice(0,nS).filter(id=>unlockedC(CI[id])&&!isAway(id)),fx=kinFx(UF),sn=ssNum(),inT=id=>S.form.slice(0,nS).includes(id);
  const canAsc=id=>{const X=cx(id);return X.st<5?X.sh>=STAR_NEED[X.st]:!X.aw&&X.sh>=AWK};
  h+=`<div class="card kn-f tm-team ${teamEd?'tmed':''}"><div class="tm-hd"><h3>Your team</h3><div class="tm-pre">${[0,1,2].map(k=>`<button data-tpi="${k}" class="${S.tpi===k?'on':''}" aria-label="Team ${k+1}">${k+1}${S.tpb===k?`<i>${IC.shield}</i>`:''}</button>`).join('')}</div>${teamEd?'<button class="btn ghost" id="tmCx">Cancel</button><button class="btn grn" id="tmOk">Done</button>':'<button class="btn ghost" id="tmEd">Edit</button>'}</div>`;
  if(teamEd)h+=`<p class="tmhint">Tap a companion below to add them, or a team slot to remove them. The first one leads.</p>`;
  h+=`<div class="kn-slots">`;
  for(let i=0;i<6;i++){const id=S.form[i];if(i>=nS){h+=`<div class="kn-s x">${IC.lock}<small>Sixth Light</small></div>`;continue}
   if(id&&unlockedC(CI[id])){const c=COMPS[CI[id]],r=ROLE[id];h+=`<button class="kn-s f ${i===0?'ld':''} ${isAway(id)?'aw':''}" ${teamEd?`data-rm="${id}"`:`data-cd="${id}"`} aria-label="${esc(c.n)}">${i===0?`<i class="kn-cr">${CROWN}</i>`:''}${teamEd?'<i class="rmx">✕</i>':''}${portrait(id)}<span class="kn-ri" style="--c:${ROLES[r].c}">${ROLES[r].ic()}</span><b>${esc(c.id==='bram'?'Bramble':c.n.split(' ').pop())}</b>${cStars(cx(id).st)}</button>`}
   else h+=`<div class="kn-s e ${i===0?'ld':''}">${i===0?`<i class="kn-cr">${CROWN}</i>`:''}<small>${i===0?'Leader':'Empty'}</small></div>`}
  h+=`</div>`;
  {const L=fx.lead;h+=L?`<div class="kn-lead" style="--c:${ROLES[L.r].c}"><i class="kn-cr">${CROWN}</i><div><b>${esc(COMPS[CI[L.id]].n)} leads</b><span>×${L.L.toFixed(2)} ${ROLES[L.r].lead}</span></div></div>`:`<div class="kn-lead off"><i class="kn-cr">${CROWN}</i><div><b>No leader yet</b><span>The first companion in your team leads it.</span></div></div>`}
  // only the bonuses that are on right now; the full list opens below
  {const ch=[];for(const r of fx.pairs)ch.push(`<span class="tm-ch" style="--c:${ROLES[r].c}">${ROLES[r].ic()}${ROLES[r].n} pair +${Math.round(pairV(r)*100)}%</span>`);
   if(fx.full)ch.push(`<span class="tm-ch" style="--c:#2fcfc0">${IC.up}Full Circle ×1.3</span>`);
   for(const s of fx.syns){const sy=SYN.find(x=>x.id===s);ch.push(`<span class="tm-ch" style="--c:#1fa596">${IC.link||IC.up}${sy.n} ${synTxt(sy).replace(/ (companion|boss|tap|all) damage| spell power| Gold| egg drops/,'')}</span>`)}
   if(ssOn())ch.push(`<span class="tm-ch" style="--c:${ROLES[ssRole(sn)].c}">${ROLES[ssRole(sn)].ic()}Season: ${ROLES[ssRole(sn)].n}s ×3</span>`);
   h+=`<div class="tm-chs">${ch.length?ch.join(''):'<span class="tm-none">No team bonuses yet</span>'}</div><div class="tm-ft"><button class="tm-bt ${S.tpb>=0?'on':''}" data-tpb>${IC.shield}<span>Boss team: <b>${S.tpb<0?'Off':'Team '+(S.tpb+1)}</b></span></button><button class="tm-more" data-tmb>${tmBon?'Hide':'All'} bonuses ${tmBon?'▲':'▼'}</button></div>`}
  if(tmBon)h+=`<div class="tm-bon"><div class="row"><b>Role pairs</b>${hw('Team bonuses',`<b>Leader:</b> the first companion in your team leads it. Their role decides the Leader skill, and rarity, stars and awakening make it stronger.<br><b>Role pairs:</b> 2 or more of the same role give that role's bonus. 4 different roles give Full Circle.<br><b>Synergies:</b> put every member of a named group in your team.<br><b>Boss team:</b> pick one of your 3 teams to swap in for every boss fight.`)}</div>
   <div class="kn-pairs">${RL.map(r=>{const n=fx.cnt[r]||0,on=n>=2;return`<span class="kn-p ${on?'on':''}" style="--c:${ROLES[r].c}">${ROLES[r].ic()}<b>${ROLES[r].n} ×${n}</b><small>${on?'+':'2 for +'}${Math.round(pairV(r)*100)}% ${ROLES[r].pair}</small></span>`}).join('')}<span class="kn-p full ${fx.full?'on':''}" style="--c:#2fcfc0">${IC.up}<b>Full Circle</b><small>4 roles: ×1.3 all damage</small></span></div>
   <div class="kn-sh">Synergies</div><div class="kn-syn">${SYN.slice().sort((a,b)=>b.ids.filter(x=>UF.includes(x)).length/b.ids.length-a.ids.filter(x=>UF.includes(x)).length/a.ids.length).map(sy=>{const on=fx.syns.includes(sy.id);return`<div class="kn-sy ${on?'on':''}"><div class="kn-sm">${sy.ids.map(id=>S.own[id]?`<span class="${UF.includes(id)?'in':''}">${portrait(id)}</span>`:'<span class="q">?</span>').join('')}</div><div class="kn-st"><b>${sy.n}</b><small>${synTxt(sy)}</small></div>${on?'<em>Active</em>':''}</div>`}).join('')}</div></div>`;
  h+=`</div>`;
  // 2) level up: only companions in the team deal damage, so only they are here
  const TI=teamEd?[]:S.form.slice(0,nS).filter(id=>unlockedC(CI[id])).map(id=>CI[id]);
  if(!teamEd)h+=`<div class="card dk tm-up"><div class="tm-hd2"><div><h3>Level up</h3><span class="tm-dps">${IC.paw}<b id="cdps"></b></span></div>${buyMode()}</div>`;
  if(!teamEd)h+=TI.length?TI.map(i=>{const c=COMPS[i];return`<div class="tm-r" style="--r:${RAR[CR[i]].c}"><button class="pw pbtn" data-cd="${c.id}" aria-label="${esc(c.n)} details">${portrait(c.id)}<i class="lv g" id="cl${i}"></i></button><div class="tm-rn"><b>${esc(c.n)}</b><small id="cv${i}"></small><small class="nx" id="cd${i}"></small></div>${buyBtn('bc'+i,'')}</div>`}).join(''):'<p class="sub">Add companions to your team to level them up here.</p>';
  if(!teamEd)h+=`</div>`;
  // 3) collection: every companion as a tile; tap for details (or to add while editing)
  const own=COMPS.map((c,i)=>i).filter(i=>unlockedC(i)).sort((a,b)=>(CR[b]-CR[a])||(S.cl[b]-S.cl[a])),nf=COMPS.map((c,i)=>i).filter(i=>!unlockedC(i)).sort((a,b)=>CR[a]-CR[b]);
  h+=`<div class="card dk tm-col"><div class="row"><h3>Companions <span class="sub">${own.length}/${COMPS.length} found</span></h3></div><div class="tm-grid">`;
  for(const i of own){const c=COMPS[i],id=c.id,r=ROLE[id],t=inT(id);
   h+=`<button class="tm-t ${t?'in':''} ${isAway(id)?'aw':''}" style="--r:${RAR[CR[i]].c}" ${teamEd?`data-tog="${id}"`:`data-cd="${id}"`} aria-label="${esc(c.n)}">${portrait(id)}<span class="kn-ri" style="--c:${ROLES[r].c}">${ROLES[r].ic()}</span>${t?'<i class="tm-in">✓</i>':teamEd?'<i class="tm-add">+</i>':''}${canAsc(id)?'<i class="tm-dot"></i>':''}<b>${esc(c.id==='bram'?'Bramble':c.n.split(' ').pop())}</b><small>${isAway(id)?'Away':'Lv '+S.cl[i]}</small></button>`}
  for(const i of nf){const c=COMPS[i];h+=`<button class="tm-t q" data-src="${c.id}" aria-label="Not found yet"><span class="tm-qp" style="--r:${RAR[CR[i]].c}">?</span><b style="color:${RAR[CR[i]].c}">${RAR[CR[i]].n}</b><small>Not found</small></button>`}
  h+=`</div></div>`;
  P.innerHTML=h;
  reg('cdps',el=>setText(el,`${fmt(dpsN())}/s`));
  for(const i of TI){reg('cl'+i,el=>setText(el,'Lv '+S.cl[i]));
   reg('cv'+i,el=>setText(el,fmt(cDps(i))+'/s'));
   reg('cd'+i,el=>{const b=cB(i),L=S.cl[i];const nx=ms(L+b.n).mul(COMPS[i].b*(L+b.n)*starMul(i)*bondMul(i));setText(el,L===0?'Not hired yet':!b.n?'':`Next +${fmt(Decimal.max(0,nx.sub(cDps(i))))}/s${ms(L+b.n).gt(ms(L))?'  ×3 milestone!':''}`)});
   regBuy('bc'+i,()=>cB(i))}
 
return h}
