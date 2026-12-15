// Wickstorm screen: the "quest" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='quest'. Add to the panel html h and return it.
function pnQuest(P,h){
  const all=qL().every(q=>S.q.done[q.id]),wall=WEEKLY.every(q=>S.q2.done[q.id]);
  h+=`<div class="wallet"><span>${GEMI}<b>${fmt(S.gems)}</b></span><span>${FSI}<b>${fmt(S.fs)}</b></span></div>`;
  const cnt=n=>n?` (${n})`:'';
  h+=`<div class="seg gseg qseg"><button data-qv="q" class="${qView==='q'?'on':''}">Daily${cnt(qReady()+(loginReady()?1:0))}</button><button data-qv="w" class="${qView==='w'?'on':''}">Weekly${cnt(wReady())}</button><button data-qv="m" class="${qView==='m'?'on':''}">Mail${cnt(S.mail.length)}</button></div>`;
  if(qView==='q'){
   const k=S.login.n%7;
   h+=`<div class="card"><div class="row"><div><h3>Daily login · day ${loginReady()?k+1:(k||7)}</h3><p style="font-size:13px">${loginReady()?`Today: ${LOGIN[k]} Starglass`:`Tomorrow: ${LOGIN[k]} Starglass`}</p></div>${loginReady()?`<button class="buy gem" data-noh data-lc><span>Claim</span><small>${LOGIN[k]}</small></button>`:`<button class="btn ghost" data-login>Calendar</button>`}</div></div>`;
   h+=`<div class="card"><div class="row"><h3>Daily quests</h3><span class="sub" id="qT"></span></div>`;
   for(const q of qL()){const pr=qProg(q),dn=S.q.done[q.id],ok=pr>=q.g&&!dn;
    h+=`<div class="qrow ${dn?'done':''}"><b>${q.n}</b><button class="buy gem" data-noh data-qc="${q.id}" ${ok?'':'disabled'}><span>${dn?'Claimed':'Claim'}</span><small>${q.r}</small></button><div class="qb"><i id="qp-${q.id}"></i></div><span class="qr"><span id="qn-${q.id}"></span><span>${GEMI} ${q.r} · ${FSI} 2</span></span></div>`}
   h+=`<div class="qrow ${S.q.bonus?'done':''}"><b>Finish all daily quests</b><button class="buy gem" data-noh data-qb ${all&&!S.q.bonus?'':'disabled'}><span>${S.q.bonus?'Claimed':'Claim'}</span><small>${QBONUS}</small></button><span class="qr">${GEMI} ${QBONUS} · ${FSI} 20</span></div></div>`;
  }else if(qView==='w'){
   h+=`<div class="card"><div class="row"><h3>Weekly quests</h3><span class="sub">New every Monday</span></div>`;
   for(const q of WEEKLY){const pr=wProg(q),dn=S.q2.done[q.id],ok=pr>=q.g&&!dn;
    h+=`<div class="qrow ${dn?'done':''}"><b>${q.n}</b><button class="buy gem" data-noh data-wc="${q.id}" ${ok?'':'disabled'}><span>${dn?'Claimed':'Claim'}</span><small>${q.r}</small></button><div class="qb"><i style="width:${pct(pr/q.g)}"></i></div><span class="qr"><span>${fmt(pr)} / ${fmt(q.g)}</span><span>${GEMI} ${q.r} · ${FSI} 6</span></span></div>`}
   h+=`<div class="qrow ${S.q2.bonus?'done':''}"><b>Finish all weekly quests</b><button class="buy gem" data-noh data-wb ${wall&&!S.q2.bonus?'':'disabled'}><span>${S.q2.bonus?'Claimed':'Claim'}</span><small>${WBONUS}</small></button><span class="qr">${GEMI} ${WBONUS} · ${FSI} 70</span></div></div>`;
  }else{
   h+=`<div class="card"><div class="row"><h3>Mail</h3>${S.mail.length?`<button class="buy gem" data-noh data-mall><span>Claim all</span><small>${fmt(S.mail.reduce((a,m)=>a+m.g,0))}</small></button>`:''}</div>`;
   if(!S.mail.length)h+=`<p>No mail right now. A gift arrives every day, and shrine level ups send rewards here.</p>`;
   for(const m of S.mail.slice().reverse())h+=m.cl?`<div class="qrow clm"><b>${esc(m.t)}</b><button class="buy" data-noh data-mc="${m.id}"><span>Got it</span></button><span class="qr cl-t">${esc(m.txt)}</span><ul class="cl-l">${m.cl.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`:`<div class="qrow"><b>${esc(m.t)}</b><button class="buy gem" data-noh data-mc="${m.id}"><span>Claim</span><small>${fmt(m.g)}</small></button><span class="qr">${esc(m.txt)}</span><span class="qr">${m.g?`${GEMI} ${fmt(m.g)}`:''}${m.w?` · ${FSI} ${fmt(wx(m.w))}`:''}</span></div>`;
   h+=`</div>`;}
  h+=`<details class="card fold"><summary>All ways to earn Starglass</summary><ul class="srcs"><li>Daily login calendar (up to 400 on day 7)</li><li>Free chest in the Shop every ${CHEST_H} hours</li><li>Daily quests, weekly quests and their finish bonuses</li><li>Wick Ledger: Deeds for stages, bosses, taps and more</li><li>A bonus for each island cleared (every 10 stages)</li><li>Golden moths sometimes leave Starglass</li><li>First time you find a gear item (Rare and up pay more)</li><li>Rekindling: 2 per base Ember earned (up to 500)</li><li>Mail: daily gift and shrine level rewards</li></ul></details>`;
  P.innerHTML=h;
  if(qView==='q')for(const q of qL()){reg('qp-'+q.id,el=>el.style.width=pct(qProg(q)/q.g));reg('qn-'+q.id,el=>setText(el,`${fmt(qProg(q))} / ${fmt(q.g)}`))}
  if(qView==='q')reg('qT',el=>{const d=new Date(),m=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1)-d,hh=Math.floor(m/36e5),mm=Math.floor(m/6e4)%60;setText(el,`New in ${hh} h ${mm} min`)});
 
return h}
