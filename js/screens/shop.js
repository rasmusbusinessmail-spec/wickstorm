// Wickstorm screen: the "shop" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='shop'. Add to the panel html h and return it.
function pnShop(P,h){const D=deals(),ff=UL('chest');
  h+=`<div class="bz"><div class="bz-hero">${BZHERO}<div class="bz-ht"><small>Wickstorm</small><h2>Lantern Bazaar</h2><p>Treasures for Starglass</p></div><div class="bz-wal">${GEMI}<b id="shG">${fmt(S.gems)}</b></div></div>`;
  if(ff)h+=`<div class="bz-free"><div class="bz-fa">${BZART.hoard}</div><div class="bz-fm"><b>Free chest</b><small id="bzFcT"></small></div><button class="btn grn" id="bzFc">Open</button></div>`;
  h+=`<div class="bz-tabs"><button data-shv="c" class="${shView==='c'?'on':''}"><i>${BZART.hoard}</i>Chests</button><button data-shv="d" class="${shView==='d'?'on':''}"><i>${GEMI}</i>Deals<em id="bzDt"></em></button></div>`;
  if(shView==='d'){
   h+=`<div class="bz-dh"><div><small>New deals in</small><b id="dlT"></b></div><button class="buy gem" data-noh data-drf="1" id="dlRf"><span>Refresh</span><small id="dlRfC"></small></button></div>`;
   h+=`<div class="bz-dg">${D.list.map((d,i)=>{const r=d.k==='gear'?d.p.r:d.k==='egg'?(d.t==='star'?4:3):d.k==='sp'?3:2;return`<div class="bz-tk ${d.sold?'sold':''}" style="--r:${RAR[r].c}"><span class="bz-rr">${d.k==='gear'?RAR[d.p.r].n:d.k==='sh'?'Shards':d.k==='sp'?'Rare':d.k==='egg'?'Egg':'Bundle'}</span><div class="bz-md">${dealIco(d)}</div><h4>${esc(dealName(d))}</h4><p>${dealSub(d)}</p>${d.sold?'<span class="bz-sold">SOLD</span>':`<button class="buy gem" data-noh data-deal="${i}" id="dlb-${i}"><span>Buy</span><small>${fmt(d.cost)}</small></button>`}</div>`}).join('')}</div>`;
  }else{
   const F=SHOPC.find(c=>c.big),R=SHOPC.filter(c=>!c.big);
   h+=`<div class="bz-feat" style="--cc:${F.col}"><span class="bz-rib">Best value</span><div class="bz-stage"><div class="bz-rays"></div><div class="bz-art">${bzArt(F.id)}</div></div><h3>${F.n}</h3><p class="bz-tg">${typeof BZT[F.id]==='function'?BZT[F.id]():BZT[F.id]}</p><div class="bz-chips">${F.it().map(bzChip).join('')}</div><button class="buy gem bz-bb" data-noh data-shop="${F.id}" id="shb-${F.id}"><span>Buy</span><small>${fmt(F.cost)}</small></button></div>`;
   h+=`<div class="bz-grid">${R.map(C=>`<div class="bz-c" style="--cc:${C.col}"><div class="bz-stage sm"><div class="bz-art">${bzArt(C.id)}</div></div><h4>${C.n}</h4><p class="bz-tg">${typeof BZT[C.id]==='function'?BZT[C.id]():BZT[C.id]}</p><div class="bz-chips">${C.it().map(bzChip).join('')}</div><button class="buy gem" data-noh data-shop="${C.id}" id="shb-${C.id}"><span>Buy</span><small>${fmt(C.cost)}</small></button></div>`).join('')}</div>`}
  h+=`<div class="bz-hw">${hw('Shop',`Spend Starglass on chests and deals. What's inside grows with your progress: Gold and Embers match what you'd earn at your stage, and gear comes at your current item level. Deals are six offers that change every ${DEAL_H} hours. Each can be bought once. You get one free refresh a day, and after that each refresh costs more Starglass (150, 300, 600 and so on). Shards are only offered for companions you have. Starglass comes from quests, the free chest, golden moths, new best stages, the Season track and more (see Quests → All ways to earn Starglass).`)}</div></div>`;P.innerHTML=h;
  reg('shG',el=>setText(el,fmt(S.gems)));
  const hms=m=>{const hh=Math.floor(m/36e5),mm=Math.floor(m/6e4)%60,ss=Math.floor(m/1e3)%60;return`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}`};
  if(ff){reg('bzFcT',el=>{const l=chestLeft();setText(el,l<=0?'Ready to open!':`Refills in ${hms(l)}`)});reg('bzFc',el=>{const ok=chestLeft()<=0;el.disabled=!ok;el.classList.toggle('go',ok)})}
  reg('bzDt',el=>setText(el,hms(Math.max(0,deals().end-Date.now())).slice(0,5)));
  if(shView==='d'){reg('dlT',el=>setText(el,hms(Math.max(0,deals().end-Date.now()))));
   reg('dlRf',el=>{const c=rfCost();setText($('#dlRfC'),c?fmt(c):'Free');el.disabled=S.gems<c;el.classList.toggle('can',S.gems>=c)});
   D.list.forEach((d,i)=>{if(!d.sold)reg('dlb-'+i,el=>{const ok=S.gems>=d.cost;el.disabled=!ok;el.classList.toggle('can',ok)})})}
  else for(const C of SHOPC)reg('shb-'+C.id,el=>{const ok=S.gems>=C.cost;el.disabled=!ok;el.classList.toggle('can',ok)});
 
return h}
