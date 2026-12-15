// Wickstorm screen: the "gear" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='gear'. Add to the panel html h and return it.
function pnGear(P,h){
  for(const p of S.inv)if(p.nw&&!p.sn){p.sn=1;dirty=true}
  if(gView==='craft')gView='sets';
  h+=`<div class="seg gseg">${[['eq','Equip'],['sets','Sets']].map(([k,n])=>`<button data-gv="${k}" class="${gView===k?'on':''}">${n}${k==='bag'&&S.inv.some(p=>p.nw)?' •':''}</button>`).join('')}</div>`;
  if(gView==='sum')gView='eq';if(false){
   for(const sl of['w','c']){const P=S.sum[sl],prev=P.next-sumNeed(P.lv),od=sumOdds(P.lv),top=od.reduce((m,x,k)=>x>0?k:m,0);
    h+=`<div class="shrine" style="--a:${sl==='w'?'#4a90e8':'#b066e8'}"><div class="sh-art"><div class="starsbg"></div><div class="sh-rays"></div><div class="prt">${PORTAL}</div><div class="sh-item" style="--r:${RAR[5].c}">${GI2[SHS[sl][0]].replace(/var\(--r\)/g,RAR[top].c)}</div><span class="sh-tag">Up to ${RAR[top].n}</span></div>
     <div class="sh-body"><div class="row"><div><h3>${SHN[sl]}</h3><span class="sub" style="color:#d9ceff">${SHS[sl].map(k=>SLN[k]).join(', ')}</span></div><span class="sh-lv">Lv ${P.lv}</span></div>
     <div class="sbar"><i style="width:${P.lv>=10?100:Math.round((P.n-prev)/sumNeed(P.lv)*100)}%"></i><span>${P.lv>=10?'Max level':`${P.n-prev} / ${sumNeed(P.lv)} summons to level ${P.lv+1}`}</span></div>
     <details><summary>See odds</summary><div class="odds">${RAR.slice(0,6).map((r,k)=>`<span class="${od[k]<=0?'z':''}" style="--r:${r.c}">${r.n} ${(od[k]*100).toFixed(od[k]<.01?2:1)}%</span>`).join('')}</div></details>
     <div class="gbtns"><button class="buy gem" data-noh data-sum="${sl}11" ${S.gems<500?'disabled':''}><span>Summon ×11</span><small>500</small></button><button class="buy gem" data-noh data-sum="${sl}33" ${S.gems<1500?'disabled':''}><span>Summon ×33</span><small>1,500</small></button></div></div></div>`}
   h+=`${hw('Shrines',`Arms Shrine: Staff, Lantern, Charm. Garb Shrine: Hood, Cloak, Charm. Eternal pieces only come from combining 5 Mythic pieces.`)}`;
  }else if(gView==='bag'||gView==='sum')gView='eq';
  if(gView==='eq'){
   const E=geq();
   h+=`<div class="card dk"><div class="row"><h3>Equipped</h3><div class="seg" title="Gear loadout">${[0,1,2].map(i=>`<button data-gld="${i}" class="${S.gl.a===i?'on':''}">${'ABC'[i]}</button>`).join('')}</div></div>
    <div class="doll">${SL.map(k=>{const p=E[k]!=null&&pieceBy(E[k]);return`<button class="dsl ${gSlot===k?'on':''}" data-ges="${k}">${p?pIco(p):`<div class="gt no" style="--r:#a8946f">${GI2[k]}</div>`}${S.inv.some(q=>q.s===k&&q.nw)?'<i class="nw"></i>':''}${S.inv.some(q=>q.s===k&&pUp(q))?UPA:''}<b>${SLN[k]}</b><small>${p?RAR[p.r].n:SLD[k]}</small></button>`}).join('')}</div>
    ${hw('Equipping',`Gear only drops from bosses: each boss has a 25% chance. Rarity odds never change (Common 55%, Uncommon 27%, Rare 12%, Epic 4.5%, Heroic 1.3%, Mythic 0.2%), but the item level is the stage you beat the boss on ÷ 10, so later bosses drop stronger gear. Tap a slot to see every piece you own for it, then tap Equip. Tap a piece for its full stats, Lock and Sell. There is no upgrading: to get stronger gear, beat bosses on later stages. Loadouts A, B and C let you keep a pushing set and a farming set.`)}<div class="row bagbar" style="margin:8px 0 0"><span class="sub">Bag ${S.inv.length}/${INV}</span><button class="btn danger" id="gSellAll">Sell unequipped…</button></div></div>`;
   {const L=S.inv.filter(q=>q.s===gSlot).sort((a,b)=>(E[gSlot]===b.u)-(E[gSlot]===a.u)||b.r-a.r||mainVal(b)-mainVal(a)),ns=slotSellable(gSlot);
    h+=`<div class="card dk slist"><h3>${SLN[gSlot]} <span class="sub">${L.length} owned</span></h3>${L.map(q=>{const eq=E[gSlot]===q.u;return`<div class="prow ${eq?'eq':''} ${gPick===q.u?'sel':''}" style="--r:${RAR[q.r].c}"><button class="prm" data-gpe="${q.u}">${pIco(q)}${q.nw?'<i class="nw"></i>':''}<span class="pi"><b>${q.lk?'🔒 ':''}${pName(q)}</b><span class="rn">${RAR[q.r].n} · item level ${q.il}</span><span class="ms">${stTxt(q.m,mainVal(q))}</span></span></button>${eq?'<span class="eqmini">✓ Equipped</span>':`<button class="btn grn" data-geq2="${q.u}">Equip</button>`}</div>${gPick===q.u?pDetail(q):''}`}).join('')||`<p class="sub">None yet. Bosses drop gear.</p>`}
     ${ns.length?`<div class="sellrow"><span>Spare pieces</span><button class="btn danger" data-gsls="${gSlot}">Sell ${ns.length}</button></div>`:''}</div>`}
   if(SL.some(k=>E[k]!=null))h+=`<details class="card dk fold" ${gStatOpen?'open':''} id="gStatD"><summary>Gear stats</summary><div class="gstat" id="gStat"></div></details>`;
  }else if(gView==='bag'){
   const list=S.inv.filter(p=>gF==='all'||p.s===gF).sort((a,b)=>b.r-a.r||mainVal(b)-mainVal(a));
   h+=`<div class="gchips">${['all',...SL].map(k=>`<button data-gf="${k}" class="${gF===k?'on':''}">${k==='all'?'All':SLN[k]}</button>`).join('')}</div><div class="row bagbar"><span class="sub">Bag ${S.inv.length}/${INV}</span><button class="btn danger" id="gSellAll">Sell unequipped…</button></div>`;
   const p=gPick!=null&&pieceBy(gPick);
   if(p)h+=pDetail(p);
   h+=`<div class="ggrid">${list.map(q=>`<button class="gtile ${gPick===q.u?'sel':''} ${isEq(q.u)?'eq':''}" data-gp="${q.u}">${pIco(q)}${q.nw?'<i class="nw"></i>':''}${q.lk?'<i class="lk">🔒</i>':''}</button>`).join('')||'<p class="sub">Nothing here yet. Bosses have a 25% chance to drop gear. Its item level comes from the stage you beat it on.</p>'}</div>`;
   h+=`<div class="card dk"><h3>Combine</h3>${hw('Combining',`5 unlocked, unequipped pieces of one rarity make 1 random piece of the next rarity. 5 Mythic make an Eternal unique.`)}<div class="gbtns3">${RAR.slice(0,6).map((r,k)=>{const n=S.inv.filter(p=>p.r===k&&!p.lk&&!isEq(p.u)).length;return`<button class="btn ghost" data-gcb="${k}" ${n<5?'disabled':''} style="--r:${r.c}"><i class="rd"></i>${r.n} ${n}/5</button>`}).join('')}</div></div>`;
  }else if(gView==='sets'){
   h+=`<div class="gcp"><div><b>Crafting Power ${cpLv()}</b><small>${S.best>=300?`Set bonuses +${cpLv()*5}%`:'Unlocks at stage 300'}</small></div><span class="gfs">${FSI}<b id="gwF"></b></span></div>`;
   for(const st of SETS){const c=S.eqc[st.id]||{},dn=setDone(st.id),cc=craftCost(st);
    h+=`<div class="card dk gset ${dn?'on':''}" style="--r:${RAR[st.r].c}"><div class="row"><div style="min-width:0"><span class="rn">${RAR[st.r].n}${dn?' · <b class="gact">Active</b>':''}</span><h3>${st.n} <span class="sub">${setCnt(st.id)}/5</span></h3><p class="sub">${st.b.map(([k,v])=>stTxt(k,v*(1+.05*cpLv()))).join(', ')}</p></div>${dn?'':`<button class="btn grn gcrb" data-gcr="${st.id}" ${S.fs<cc?'disabled':''}>Craft<small>${FSI}${cc}</small></button>`}</div>
     <div class="spcs">${SL.map(k=>dn?`<button class="sp got" data-gcr="${st.id}:${k}" ${S.fs<cc?'disabled':''} aria-label="Craft ${SLN[k]}"><div class="gt" style="--r:${RAR[st.r].c}">${GI2[k]}</div><small>${FSI}${cc}</small></button>`:`<span class="sp ${c[k]?'got':''}" title="${SLN[k]}"><div class="gt ${c[k]?'':'no'}" style="--r:${RAR[st.r].c}">${GI2[k]}</div></span>`).join('')}</div></div>`}
   h+=`<div class="ttl">Eternal uniques</div>`;
   for(const U of UNIQ){const got=!!S.eqc['u_'+U.id];h+=`<div class="card dk gset ${got?'on':''}" style="--r:${RAR[6].c}"><div class="row"><div class="who"><div class="gt et ${got?'':'no'}" style="--r:${RAR[6].c};width:48px">${GI2[U.s]}</div><div><h3>${got?U.n:'???'}</h3><p class="sub">${SLN[U.s]} · signature ${stTxt(U.sig[0],U.sig[1])} · found bonus ${U.b.map(([k,v])=>stTxt(k,v)).join(', ')}</p></div></div></div></div>`}
   h+=`<div class="sz-foot gfoot">${hw('Crafting',`Crafting an unfinished set gives a random piece you are missing, and the price rises with each piece you have. Once a set is complete, pick any piece at the base price. Forge Shards come from selling gear, the free chest, island clears and finishing all daily or weekly quests.`)}</div>`;
  }
  P.innerHTML=h;
  reg('gwG',el=>setText(el,fmt(S.gems)));reg('gwW',el=>setText(el,fmt(S.wax)));reg('gwF',el=>setText(el,fmt(S.fs)));
  {const d=document.getElementById('gStatD');if(d)d.ontoggle=()=>{gStatOpen=d.open}}
  reg('gStat',el=>{const ks=Object.keys(ST).filter(k=>gs(k)>0);const v=ks.map(k=>stTxt(k,gs(k))).join('|');if(el._v!==v){el._v=v;el.innerHTML=ks.length?ks.map(k=>`<span>${stTxt(k,gs(k))}</span>`).join(''):'<p class="sub">No gear yet.</p>'}});
  reg('gEnh',el=>{const p=pieceBy(gPick);if(!p)return;const mx=p.lv>=pCap(p),c=waxCost(p.r*4+2,p.lv);setText($('#gEnhC'),mx?'Max':c+' Wax');el.disabled=mx||S.wax<c;el.classList.toggle('can',!mx&&S.wax>=c)});
 
return h}
