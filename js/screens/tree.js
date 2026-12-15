// Wickstorm screen: the "tree" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='tree'. Add to the panel html h and return it.
function pnTree(P,h){
  const tr=TREES.find(t=>t.id===treeTab),L=S.tree.l[S.tree.a];
  h+=`<div class="card tpts"><div class="row"><div><h3 id="spH"></h3><p class="sub" id="bldN"></p></div><div class="row" style="flex:none;gap:8px">${hw('Skill points',`1 point per ${PTS_EVERY} stages of your best (${S.best}). Kept on Rekindle, and resetting is free.<br><br>Tier 1 skills cost 1 point per level. In higher tiers, the cost doubles every 5 levels. Damage and Gold skills multiply: every level multiplies the bonus again, so it grows faster the higher you go.`)}<div class="seg" title="Loadout" style="flex:none">${[0,1,2].map(i=>`<button data-load="${i}" class="${S.tree.a===i?'on':''}">${'ABC'[i]}</button>`).join('')}</div></div></div><div class="bbar" id="bbar"></div><p class="tnext">Next point at stage ${(Math.floor(S.best/PTS_EVERY)+1)*PTS_EVERY}</p></div>`;
  if(S.spNew)h+=`<div class="card spnew"><div class="who"><span class="ski">${SKI.rain}</span><div><h3>New: Spell Paths</h3><p>Each path now powers one spell: Flame with Ember Rain, Kindred with Wick Storm, Lantern with Sunburst and Oil, Fortune with Golden Hour, and the new <b>Hunter</b> path with Stillness and skipping. Nodes with a ${NIC.flame} only work while their spell is active. Every point was refunded, so build your path.</p></div></div><button class="btn" data-spnew>Got it</button></div>`;
  h+=`<div class="tbr">${TREES.map(t=>`<button data-tt="${t.id}" class="${treeTab===t.id?'on':''}" style="--tc:${t.col}">${NIC[t.ic]}${t.sp?`<i class="tsk">${SKI[t.sp]}</i>`:''}${t.n}<small id="tsp-${t.id}"></small></button>`).join('')}</div>`;
  h+=`<div class="card resc" style="--tc:${tr.col}"><h3>${tr.n} Resonance</h3><div class="resg">${RES[tr.id].map((r,i)=>`<div class="rs" id="rs-${i}"><b>${RES_T[i]}</b><div><span>${r.n}</span><small>${r.d}</small></div></div>`).join('')}</div></div>`;
  const rows=5,HH=RH*rows+6;
  const nc=tr.cols||3,NX=c=>(2*c+1)/(2*nc);
  let ln='';for(const n of tr.nodes)if(n.req){const q=NODE[n.req];ln+=`<line id="tln-${n.id}" x1="${600*NX(q.c)}" y1="${(q.t-1)*RH+53}" x2="${600*NX(n.c)}" y2="${(n.t-1)*RH+53}"/>`}
  h+=`<div class="tmap${nc===4?' c4':''}" style="--tc:${tr.col}"><div class="thead"><div><b>${tr.n}</b> <span>${tr.sub}</span></div><button class="btn ghost" data-reset="${tr.id}">Reset</button></div><div class="tbody" style="height:${HH}px">
   <svg class="tlines" viewBox="0 0 600 ${HH}" preserveAspectRatio="none" style="height:${HH}px">${ln}</svg>`;
  // the spell column is drawn in the spell's colour
  if(tr.sp){const sc=tr.nodes.find(n=>n.sp===tr.sp&&n.t===2);if(sc)h+=`<span class="tspc" style="--sc:${SPC[tr.sp]};left:${NX(sc.c)*100}%;width:${Math.round(84/nc)}%;bottom:${RH+6}px" title="${SKD(tr.sp).n} column"></span>`}
  for(let t=2;t<=5;t++)h+=`<span class="tgate" id="tg-${t}" style="top:${(t-1)*RH+2}px"></span>`;
  const tt=topTier(tr.id);for(const n of tr.nodes){const hid=n.t>tt+1;h+=`<button class="tn${n.t===5?' cap':''}${hid?' myst':''}${TREEC[n.id]&&!hid?' hasc':''}" data-sel="${n.id}" id="tn-${n.id}" style="left:${NX(n.c)*100}%;top:${(n.t-1)*RH+(n.t===5?20:24)}px"><span class="tc" ${n.sp?`style="--sc:${SPC[n.sp]}"`:''}>${hid?'<i class="qm">?</i>':nIco(n.ic)}${n.sp&&!hid&&!n.ic.startsWith('sk:')?`<i class="tbd">${SKI[n.sp]}</i>`:''}${n.act&&!hid?`<i class="tact" title="Works while the spell is active">${NIC.flame}</i>`:''}</span><b class="tl" id="tnl-${n.id}"></b><span class="tnm">${hid?'???':n.n}</span></button>`}
  h+=`</div></div>`;
  const sn=NODE[treeSel[tr.id]]||tr.nodes[0],shid=sn.t>tt+1;
  if(tdOpen)h+=`<div class="card tdet" style="--tc:${tr.col}"><div class="who"><span class="tc">${shid?'<i class="qm">?</i>':nIco(sn.ic)}</span><div style="flex:1;min-width:0"><h3>${shid?'Hidden skill':sn.n} <span class="sub" id="tdL"></span></h3><p id="tdNow"></p><p class="nx" id="tdNext"></p>${(sn.sp||sn.act)&&!shid?`<p class="tact2">${sn.act?NIC.flame:SKI[sn.sp]}${sn.act?`Works while ${actTxt(sn)}`:`Upgrades ${SKD(sn.sp).n}`}</p>`:''}${TREEC[sn.id]&&!shid?`<p class="tfc">${IC.paw} ${S.own[TREEC[sn.id]]?`Found ${COMPS[CI[TREEC[sn.id]]].n}`:'Learning this finds a new companion'}</p>`:''}</div><button class="buy sp" data-tn="${sn.id}" id="tdBuy"><span>Learn</span><small id="tdCost"></small></button></div><button class="tdx" data-tdx aria-label="Close">×</button></div>`;
  P.innerHTML=h;
  reg('spH',el=>setText(el,`${ptsFree()} of ${ptsTotal()} points free`));
  reg('bldN',el=>setText(el,buildName()+(buildStyle()?' · '+buildStyle():'')));
  reg('bbar',el=>{const tot=TREES.reduce((a,t)=>a+spentIn(t.id),0),v=TREES.map(t=>spentIn(t.id)).join();if(el._v===v)return;el._v=v;el.innerHTML=tot?TREES.map(t=>`<i style="width:${spentIn(t.id)/tot*100}%;background:${t.col}" title="${t.n} ${spentIn(t.id)}"></i>`).join(''):''});
  for(let i=0;i<4;i++)reg('rs-'+i,el=>{const on=res(tr.id,i);if(el._o!==on){el._o=on;el.classList.toggle('on',on);if(on&&el._seen)toast(`Resonance: ${RES[tr.id][i].n}!`);el._seen=true}});
  {const t0=tt;reg('spH',()=>{if(topTier(tr.id)!==t0)dirty=true})}
  TREES.forEach(t=>reg('tsp-'+t.id,el=>setText(el,spentIn(t.id)+' spent')));
  for(let t=2;t<=5;t++)reg('tg-'+t,el=>{const sp=spentIn(tr.id),op=sp>=TP(tr.id)[t]&&S.best>=TST[t];el.classList.toggle('open',op);
   const v=op?`Tier ${t}`:`${IC.lock}${sp<TP(tr.id)[t]?`${TP(tr.id)[t]} points here`:''}${sp<TP(tr.id)[t]&&S.best<TST[t]?' · ':''}${S.best<TST[t]?`stage ${TST[t]}`:''}`;if(el._v!==v){el._v=v;el.innerHTML=v}});
  for(const n of tr.nodes){
   reg('tn-'+n.id,el=>{const st=nodeState(n);el.classList.toggle('lock',!!st.lock);el.classList.toggle('can',!!st.can);el.classList.toggle('full',!!st.full);el.classList.toggle('zero',!st.r);el.classList.toggle('sel',n.id===sn.id)});
   reg('tnl-'+n.id,el=>setText(el,`${L[n.id]||0}/${n.max}`));
   if(n.req)reg('tln-'+n.id,el=>el.classList.toggle('on',(L[n.req]||0)>0))}
  reg('tdL',el=>setText(el,`Lv ${L[sn.id]||0}/${sn.max}`));
  reg('tdNow',el=>{const r=L[sn.id]||0;if(shid){setText(el,`Spend ${TP(tr.id)[sn.t-1]} points in ${tr.n} to reveal this tier.`);return}setText(el,r?`Now: ${sn.d(r*sn.x)}`:`Level 1: ${sn.d(sn.x)}`)});
  reg('tdNext',el=>{const st=nodeState(sn),r=st.r;el.className=st.lock?'rq':'nx';setText(el,st.lock?st.lock:r&&r<sn.max?`Next: ${sn.d((r+1)*sn.x)}`:r>=sn.max?'Fully learned':'')});
  reg('tdBuy',el=>{const st=nodeState(sn);setText(el.firstChild,st.r?'Level up':'Learn');setText(document.getElementById('tdCost'),st.full?'Maxed':st.lock?'Locked':`${st.c} point${st.c>1?'s':''}`);el.disabled=!st.can;el.classList.toggle('can',!!st.can)});
 
return h}
