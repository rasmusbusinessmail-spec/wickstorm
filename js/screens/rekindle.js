// Wickstorm screen: the "rekindle" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='rek'. Add to the panel html h and return it.
function pnRek(P,h){
  h+=`<div class="card adv rk-hero" id="advc"><div class="rk-glow"></div><h3>Rekindle reward</h3>${hw('Rekindle',`Burn your lantern down and restart from stage ${rekStart()}. You earn Embers to spend on Heirlooms. Warden, companion and skill levels reset, but you start with Gold worth 3% of what you spent on Warden and companion levels this run, so you can buy back most of your strength right away. You start at 70% of the stage you reached. Heirlooms, skill trees, gear and companions stay. Climbing back is quick: leftover damage carries into the next enemies, and a boss crushed in one hit skips you ahead up to 4 stages (5 with Stampede). Past the record you had when the run began (New ground), enemies get tougher a little faster with every stage.`)}
   <div class="rk-big" id="advE"></div><p class="rk-t" id="advT"></p><span class="rk-tip" id="advR"></span><button class="btn rk-go" id="rekBtn">Rekindle</button></div>`;
  const all=hFound()>=HEIR.length;
  h+=`<div class="seg gseg">${[['h','Heirlooms'],['a','Attune'],['b','Barrow']].map(([k,n])=>`<button data-rv="${k}" class="${rView===k?'on':''}">${n}${k==='b'&&Object.keys(S.hb).length?` (${Object.keys(S.hb).length})`:''}${k==='a'&&!all?' 🔒':''}</button>`).join('')}</div>`;
  if(rView==='h'){
   const cp=curPool();
   h+=`<div class="card dk hsum"><div class="row"><div><h3>Heirlooms <span class="sub">${hFound()}/${HEIR.length}</span></h3>${hw('Heirlooms',`Every heirloom level adds all damage, plus the heirloom's own effect. They are kept forever. Stronger heirlooms cost more per level. Heirlooms can carry you a little past your best stage (the heirloom reach); levels that would take you further cost far more.`)}<p class="sub" style="margin-top:4px">Reach: stage ${fmt(hTgt())}</p></div><div class="hdm"><b id="hdmV"></b><small>damage</small></div></div></div>`;
   if(cp>=0){const left=HEIR.filter(x=>x.p===cp&&!S.h[x.id]&&!S.hb[x.id]);
    h+=`<div class="card hdisc" style="--pc:${PCOL[cp]}"><div class="row"><div><h3>${POOLS[cp]} pool <span class="sub">${left.length} left</span></h3>${hw('Discover',`Finds one random heirloom from this pool. Finish it to open the next pool.`)}<div class="hcan">${left.map(x=>hIco(x,'sm')).join('')}</div></div><button class="buy emb" id="hDisc"><span>Discover</span><small id="hDiscC"></small></button></div></div>`}
   else h+=`<div class="card dk"><h3>Every heirloom found</h3><p>Attune them to double their effects.</p></div>`;
   h+=`<div class="row hbar"><div class="seg" role="group" aria-label="Spend amount">${[['1','+1'],['p1','1%'],['p5','5%'],['p25','25%'],['max','Max']].map(([k,n])=>`<button data-hm="${k}" class="${(S.set.hb||'1')===k?'on':''}">${n}</button>`).join('')}</div><button class="btn ghost" id="hFavAll" title="Level all starred heirlooms">★ Starred</button></div>`;
   const own=HEIR.filter(x=>S.h[x.id]);
   if(!own.length)h+=`<div class="card dk"><p>No heirlooms yet. Rekindle at stage 25 or later to earn Embers, then Discover your first one.</p></div>`;
   if(own.length)h+=`<div class="card dk hlist">`;
   for(const x of own){h+=`<div class="hrow ${S.att[x.id]?'att':''}" style="--pc:${PCOL[x.p]}"><div class="row"><button class="hib" data-hd="${x.id}" aria-label="${x.n} details">${hIco(x)}</button><div class="hmid"><h3>${x.n} <span class="lvt" id="hl-${x.id}"></span>${S.att[x.id]?' <span class="atg">Attuned</span>':''}</h3><p id="he-${x.id}"></p><p class="nx" id="hn-${x.id}"></p></div><div class="hright"><button class="fav ${S.hfav[x.id]?'on':''}" data-hf="${x.id}" aria-label="Star">★</button><button class="buy emb" data-hu="${x.id}" id="hb-${x.id}"><span id="hbl-${x.id}">Level</span><small id="hc-${x.id}"></small></button></div></div></div>`}
   if(own.length)h+=`</div>`;
   h+=`<details class="card dk fold" id="hColD" ${hColOpen?'open':''}><summary>Collection <span class="sub">${hFound()}/${HEIR.length}</span></summary><div class="hcol">${POOLS.map((pn,p)=>`<div class="hpl" style="--pc:${PCOL[p]}"><b>${pn}</b><div>${HEIR.filter(x=>x.p===p).map(x=>S.h[x.id]?`<button class="hib" data-hd="${x.id}">${hIco(x,'sm')}</button>`:S.hb[x.id]?`<span title="Buried">${hIco(x,'sm bur')}</span>`:`<span class="hic sm unk">?</span>`).join('')}</div></div>`).join('')}</div></details>`;
  }
  if(rView==='a'){
   if(!all)h+=`<div class="card dk"><h3>Attunements</h3><p class="sub">Find all ${HEIR.length} heirlooms to unlock (${hFound()}/${HEIR.length})</p></div>`;
   else{const el=HEIR.filter(x=>attOK(x)&&!S.att[x.id]);
    h+=`<div class="card dk"><div class="row"><div><h3>Attune <span class="sub">${el.length} left</span></h3>${hw('Attune',`Doubles the effect of one heirloom without a level cap, at random. The Ashen Ledger is always first.`)}</div>${el.length?`<button class="buy emb" id="hAtt"><span>Attune</span><small id="hAttC"></small></button>`:''}</div></div>`}
   const at=HEIR.filter(x=>S.att[x.id]);
   if(at.length)h+=`<div class="ttl">Attuned</div>`+`<div class="card dk hlist">`+at.map(x=>`<div class="hrow att" style="--pc:${PCOL[x.p]}"><div class="row"><span class="hib">${hIco(x)}</span><div class="hmid"><h3>${x.n}</h3><p>${x.d(hv(x.id))}</p></div></div></div>`).join('')+`</div>`;
  }
  if(rView==='b'){
   const bl=HEIR.filter(x=>S.hb[x.id]);if(!bl.length)h+=`<div class="card dk"><p>Nothing buried.</p></div>`;
   if(bl.length)h+=`<div class="card dk hlist">`+bl.map(x=>`<div class="hrow" style="--pc:${PCOL[x.p]}"><div class="row"><span class="hib">${hIco(x)}</span><div class="hmid"><h3>${x.n}</h3><p>${x.d(hvL(x,1,0))} per level</p></div><button class="buy emb" data-hr="${x.id}" id="hr-${x.id}"><span>Restore</span><small>${fmt(discCost())}</small></button></div></div>`).join('')+`</div>`;
   h+=`<div class="sz-foot">${hw('The Barrow',`Buried heirlooms rest here. Restore one for the current Discover price. It comes back at level 1. To bury an heirloom, tap its icon in the Heirlooms list.`)}</div>`;
  }
  P.innerHTML=h;
  {const d=document.getElementById('hColD');if(d)d.ontoggle=()=>{hColOpen=d.open}}
  reg('advE',el=>setText(el,'+'+fmt(runEmb())+' Embers'));
  reg('advT',el=>{const e=runEmb();if(!e.gt(0)){setText(el,S.maxStage<25?`Reach stage 25 in this run to Rekindle. Best this run: ${S.maxStage}.`:`Get past stage ${S.rs} (where this run started) to Rekindle again.`);return}setText(el,`From stage ${S.maxStage} · you have ${fmt(S.emb)}`)});
  reg('advR',el=>{const a=advice();setText(el,a.ok?a.msg:'');el.hidden=!a.ok;$('#advc').classList.toggle('go',a.ok)});
  reg('rekBtn',el=>{el.disabled=!runEmb().gt(0)});
  if(rView==='h'){
   reg('hdmV',el=>setText(el,'×'+fmt(hDmg())));
   if($('#hDisc'))reg('hDisc',el=>{const c=discCost();setText($('#hDiscC'),fmt(c)+' Embers');el.disabled=S.emb.lt(c);el.classList.toggle('can',S.emb.gte(c))});
   for(const x of HEIR){if(!S.h[x.id])continue;
    reg('hl-'+x.id,el=>setText(el,'Lv '+hL(x.id)+(x.max?'/'+x.max:'')));
    reg('he-'+x.id,el=>setText(el,x.d(hv(x.id))));
    reg('hb-'+x.id,el=>{const q=hBuy(x,true),mx=x.max&&hL(x.id)>=x.max;setText($('#hc-'+x.id),mx?'Maxed':q.n?fmt(q.c):fmt(hCost(x,hL(x.id))));setText($('#hbl-'+x.id),mx?'Max':q.n>1?`+${q.n} Lv`:'Level');const can=!mx&&q.n>0;el.disabled=!can;el.classList.toggle('can',can);
     const nx=$('#hn-'+x.id);if(nx)setText(nx,mx?'':`Next: ${x.d(hvL(x,hL(x.id)+Math.max(1,q.n),S.att[x.id]))}`)})}
  }
  if(rView==='a'&&$('#hAtt'))reg('hAtt',el=>{const c=attCost();setText($('#hAttC'),fmt(c)+' Embers');el.disabled=S.emb.lt(c);el.classList.toggle('can',S.emb.gte(c))});
  if(rView==='b')for(const x of HEIR)if(S.hb[x.id])reg('hr-'+x.id,el=>{el.disabled=S.emb.lt(discCost());el.classList.toggle('can',S.emb.gte(discCost()))});
 
return h}
