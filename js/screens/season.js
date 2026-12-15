// Wickstorm screen: the "season" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='season'. Add to the panel html h and return it.
function pnSeason(P,h){ssCheck();const n=S.ss.id,th=ssTh(n),t=ssTierOf(S.ss.xp),into=ssInto(S.ss.xp),cl=ssClaimable(),Q=ssQs(),dx=ssDay().xp;
  h+=`<div class="sz" style="--a:${th.a};--a2:${th.a2};--dk:${th.dk}">`;
  h+=`<div class="sz-hero">${szScene(th)}<div class="sz-fx ${th.id}"></div>${szCrest(th,n)}<div class="sz-time">${IC.clock}<span id="ssLeft">${ssLeft()}</span></div>
   <div class="sz-tt"><small>4-week season</small><h2>${th.n}</h2></div>
   <div class="sz-rule"><span class="el" style="color:${ROLES[ssRole(n)].c}">${ROLES[ssRole(n)].ic()}</span><span><b>${ROLES[ssRole(n)].n}s deal ×3 damage</b> this season.</span></div></div>`;
  h+=`<div class="sz-prog"><div class="sz-gem">${szGem(th)}<b>${t}</b><i>TIER</i></div><div class="sz-pm">
   <div class="row1"><span><b>Tier ${t}</b> of ${SS_T}</span><span>${t<SS_T?`Next: tier ${t+1}`:'Complete!'}</span></div>
   <div class="sz-bar"><i style="width:${t<SS_T?Math.round(into/ssCost(t+1)*100):100}%"></i><span>${t<SS_T?`${fmt(into)} / ${fmt(ssCost(t+1))} XP`:'All 50 tiers reached'}</span></div>
   <div class="sz-day"><span>Play XP today</span><div class="sz-bar"><i style="width:${Math.round(Math.min(1,dx/SS_DAY)*100)}%"></i></div><span>${fmt(Math.min(dx,SS_DAY))}/${SS_DAY}</span></div></div></div>`;
  if(cl.length)h+=`<button class="btn sz-claim" data-ssall>Claim ${cl.length>1?cl.length+' rewards':'reward'}</button>`;
  h+=`<div class="sz-h"><span>Reward track</span><small>Swipe →</small></div><div class="sz-track" id="szTrack">${Array.from({length:SS_T},(_,k)=>szCard(k+1,n,th,t)).join('')}</div>`;
  h+=`<div class="sz-grand"><div class="ped"><span class="ray"></span>${szWarden(th.sc)}</div><div><small>Tier ${SS_T} grand prize</small><h3>${th.n} Scarf</h3><p>Your Warden wears it in every fight. Yours to keep forever, plus a skill point and 500 Starglass.</p></div></div>`;
  {const m=Math.min(ssEnd(n),ssEnd(n-1)+(ssWk()+1)*7*864e5)-Date.now();
   h+=`<div class="sz-h"><span>Season quests</span><small>New in ${Math.floor(m/864e5)} d ${Math.floor(m/36e5)%24} h</small></div>`}
  h+=Q.map(q=>{const p=ssQp(q),dn=S.ss.wq.done[q.id],ok=!dn&&p>=q.g,ic=q.id==='ek'?IC.sword:(SZQI[q.id]||SZQI.bosses)();
   return`<div class="sz-q ${dn?'done':''}"><span class="sz-qi">${ic}</span><div class="sz-qm"><b>${q.n(th)}</b><div class="sz-bar"><i style="width:${Math.round(p/q.g*100)}%"></i><span>${fmt(p)} / ${fmt(q.g)}</span></div></div>${ok?`<button class="buy xpb2" data-noh data-ssq="${q.id}">Claim</button>`:`<span class="xpb2">${dn?'✓ Done':`+${SS_QXP} XP`}</span>`}</div>`}).join('');
  const own=['',...(S.looks||[])];
  h+=`<div class="sz-h"><span>Wardrobe</span></div><div class="sz-ward">${own.map(id=>`<button data-look="${id}" class="${(S.look||'')===id?'on':''}">${szWarden(id&&SSI[id]?SSI[id].sc:'#e0503f')}<span>${id?SSI[id].n:'Classic'}</span></button>`).join('')}${(S.looks||[]).includes(th.id)?'':`<button disabled>${szWarden(th.sc)}<span>Tier ${SS_T}</span></button>`}</div>`;
  {const past=Object.entries(S.sbd||{});if(past.length)h+=`<div class="sz-h"><span>Past seasons</span></div><div class="sz-past">${past.map(([id,tt])=>`<span>S${id} ${ssTh(+id).n} · tier ${tt}</span>`).join('')}</div>`}
  h+=`<div class="sz-foot">${hw('Season XP',`Play XP: boss 4, Rekindle 40, hatched egg 10, finished expedition 10, up to ${SS_DAY} a day. Quest XP has no daily limit: daily quest 15 (all done +40), weekly quest 50 (all done +150), season quest ${SS_QXP}. Each season lasts 4 weeks. Rewards you reached but did not claim are added when the season ends.`)}<button class="btn ghost" data-ssrk>Season ranks</button></div></div>`;
  P.innerHTML=h;reg('ssLeft',el=>setText(el,ssLeft()));
  {const tr=document.getElementById('szTrack');if(tr){if(szJump||szX==null){const c=document.getElementById('szc'+Math.min(SS_T,Math.max(1,(cl[0]||t+1))));tr.scrollLeft=c?c.offsetLeft-tr.clientWidth/2+39:0;szJump=false}else tr.scrollLeft=szX;tr.onscroll=()=>{szX=tr.scrollLeft}}}
 
return h}
