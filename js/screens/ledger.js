// Wickstorm screen: the "ledger" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='ledger'. Add to the panel html h and return it.
function pnLedger(P,h){lgInit();const xp=lgXP(),{L,into}=lgLvOf(xp),need=lgNeed(L),fi=lgFi(L),t=lgTitle(),rd=DEEDS.filter(dReady),xf=x=>x<100?x.toFixed(2).replace(/\.?0+$/,''):fmt(D(x));
  const nxt=[...TITLES.filter(x=>x.lv!=null&&x.lv>L).map(x=>({lv:x.lv,s:`${x.n} title`})),...LGF.filter(f=>f.lv>L).map(f=>({lv:f.lv,s:`${f.n} frame`}))].sort((a,b)=>a.lv-b.lv)[0];
  h+=`<div class="lgw"><div class="lg-hero"><div class="lg-bg"></div><div class="lg-ring f${fi}">${WPOR}</div>
   <div class="lg-who"><small>${esc(CLD.name||'Warden')}</small><button class="lg-title" data-lgv="t">${t?t.n:'Wickling'}<i>✎</i></button></div>
   <div class="lg-lv"><b>${L}</b><span>Ledger<br>level</span></div>
   <div class="lg-xp"><div class="sz-bar"><i style="width:${Math.round(into/need*100)}%"></i><span>${fmt(into)} / ${fmt(need)} XP</span></div><p>${nxt?`Level ${nxt.lv}: ${nxt.s}`:'Every level: ×1.04 all damage, +2% Gold'}</p></div>
   <div class="lg-bon"><span><b>×${xf(lgDmg())}</b>all damage</span><span><b>+${Math.round((lgGold()-1)*100)}%</b>Gold</span><span><b>${LGF[fi].n}</b>frame</span></div></div>`;
  h+=`<div class="seg gseg">${[['d','Deeds'+(rd.length?` (${rd.length})`:'')],['c','Collection'],['t','Titles']].map(([k,n])=>`<button data-lgv="${k}" class="${lgView===k?'on':''}">${n}</button>`).join('')}</div>`;
  if(lgView==='d'){
   if(rd.length)h+=`<button class="btn sz-claim" data-lgall>Claim ${rd.length>1?'all '+rd.length+' Deeds':'Deed'}</button>`;
   const list=DEEDS.map(d=>{const k=dTier(d),mx=k>=dMax(d),tg=mx?dTgt(d,dMax(d)-1):dTgt(d,k),v=d.v();return{d,k,mx,tg,v,ok:!mx&&v>=tg,f:Math.min(1,v/tg)}}).sort((a,b)=>(b.ok-a.ok)||(a.mx-b.mx)||(b.f-a.f));
   for(const x of list)h+=`<div class="lg-d ${x.ok?'ok':''} ${x.mx?'mx':''}"><span class="lg-di">${x.d.ic()}</span><div class="lg-dm"><div class="lg-dt"><b>${x.d.n(x.tg)}</b><em>${x.mx?'Complete':'Tier '+(x.k+1)}</em></div><div class="sz-bar"><i style="width:${Math.round(x.f*100)}%"></i><span>${fmt(Math.floor(Math.min(x.v,x.tg)))} / ${fmt(x.tg)}</span></div></div>${x.mx?'<span class="lg-rw done">✓</span>':x.ok?`<button class="lg-rw can" data-lgc="${x.d.id}"><b>Claim</b><small>+${dXP(x.k)} XP</small></button>`:`<span class="lg-rw"><b>+${dXP(x.k)} XP</b><small>${GEMI}${dGems(x.k)}</small></span>`}</div>`;
  }else if(lgView==='c'){
   for(const p of LGP){const hv=p.have(),al=p.all(),dn=hv>=al,tt=TITLES.find(x=>x.pg===p.id);
    h+=`<div class="lg-pg ${dn?'dn':''}"><div class="lg-ph"><span class="lg-di">${p.ic()}</span><div class="lg-pn"><b>${p.n}</b><small>${dn?`Complete: ${tt.n} title and ×2 all damage`:`Full page: ${tt.n} title and ×2 all damage`}</small></div><em>${hv}/${al}</em></div><div class="sz-bar"><i style="width:${Math.round(hv/al*100)}%"></i></div><div class="lg-grid g-${p.id}">`;
    if(p.id==='comp')h+=COMPS.map(c=>{const got=!!S.own[c.id],st=got?cx(c.id).st:0;return`<div class="lg-c ${got?'':'no'}">${portrait(c.id)}${st?`<span class="lg-st">${'★'.repeat(st)}</span>`:''}<small>${got?esc(c.n.split(' ').pop()):'???'}</small></div>`}).join('');
    if(p.id==='heir')h+=HEIR.map(x=>S.h[x.id]!=null||S.hb[x.id]!=null?`<div class="lg-h" title="${esc(x.n)}">${hIco(x)}</div>`:`<div class="lg-h no"><i>?</i></div>`).join('');
    if(p.id==='gear')h+=SETS.map(st=>`<div class="lg-s ${setDone(st.id)?'on':''}" style="--r:${RAR[st.r].c}"><b>${esc(st.n)}</b><span>${setCnt(st.id)}/${SL.length}</span></div>`).join('')+UNIQ.map(U=>{const got=!!S.eqc['u_'+U.id];return`<div class="lg-s ${got?'on':''}" style="--r:${RAR[6].c}"><b>${got?esc(U.n):'Unique ???'}</b><span>${got?'✓':'0/1'}</span></div>`}).join('');
    if(p.id==='fish')h+=FISH.map(f=>{const e=(S.fl||{})[f.id];return`<div class="lg-c ${e?'':'no'}">${fishSvg(f,!e)}<small>${e?f.n:'???'}</small></div>`}).join('');
    if(p.id==='scarf')h+=SSTH.map(x=>{const got=(S.looks||[]).includes(x.id);return`<div class="lg-c ${got?'':'no'}">${szWarden(x.sc)}<small>${got?x.n:'???'}</small></div>`}).join('');
    h+=`</div></div>`}
  }else{
   h+=`<div class="lg-sec">Titles</div><div class="lg-tl">${TITLES.map(x=>{const ok=tOk(x),on=t&&t.id===x.id;return`<button class="lg-t ${ok?'':'lk'} ${on?'on':''}" data-lgt="${x.id}" ${ok?'':'disabled'}><b>${x.n}</b><small>${on?'Shown':ok?'Tap to show':tReq(x)}</small></button>`}).join('')}</div>`;
   h+=`<div class="lg-sec">Frames</div><div class="lg-fr">${LGF.map((f,i)=>`<div class="lg-fx ${L>=f.lv?'':'lk'}"><div class="lg-ring f${i}">${WPOR}</div><b>${f.n}</b><small>${f.lv?'Level '+f.lv:'Start'}</small></div>`).join('')}</div>`;
   h+=`<p class="sub" style="margin-top:10px">Your title, frame and Ledger level show on the leaderboard and in your Order.</p>`}
  h+=`<div class="sz-foot">${hw('Wick Ledger','Deeds never reset, not even when you Rekindle. Each Deed tier gives Ledger XP and Starglass, and most Deeds go on forever. Finding companions, companion stars, heirlooms, gear, fish species and season scarves also gives Ledger XP. Every Ledger level gives ×1.04 all damage and +2% Gold for good. Each full collection page gives ×2 all damage and a title. Titles and frames show on the leaderboard and in your Order.')}</div></div>`;
  P.innerHTML=h;
 
return h}
