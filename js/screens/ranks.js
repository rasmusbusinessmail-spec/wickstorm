// Wickstorm screen: the "ranks" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='lb'. Add to the panel html h and return it.
function pnLb(P,h){
  h+=`<div class="seg gseg"><button data-lbk="all" class="${LB.k==='all'?'on':''}">All time</button><button data-lbk="week" class="${LB.k==='week'?'on':''}">This week</button><button data-lbk="season" class="${LB.k==='season'?'on':''}">Season</button></div>`;
  const L=LB[LB.k];
  if(!CLD.u)h+=`<div class="card"><h3>Join the leaderboard</h3><p class="sub">Sign in to get a rank.</p><button class="btn grn" id="acB">Sign in</button></div>`;
  if(LB.err)h+=`<div class="card"><p>${esc(LB.err)}</p><button class="btn ghost" id="lbR">Try again</button></div>`;
  else if(!L)h+=`<div class="card"><p class="sub">Loading ranks…</p></div>`;
  else{const me=L.find(r=>r.me);
   if(CLD.u)h+=`<div class="card lbme"><div><p class="sub" style="margin:0">Your rank</p><div class="lbbig">${me?'#'+me.rank:'–'}</div></div><div style="margin-left:auto;text-align:right"><p class="sub" style="margin:0">${LB.k==='week'?'Best this week':LB.k==='season'?'Season XP':'Best stage'}</p><div class="lbbig">${me?fmt(me.stage):'–'}</div></div></div>`;
   if(!L.length)h+=`<div class="card"><p>No Wardens ranked yet. Be the first!</p></div>`;
   else h+=`<div class="card"><ol class="lbl">${L.filter(r=>r.rank<=100).map(r=>`<li class="${r.me?'lbm':''}"><span class="rk">${r.rank<=3?`<i style="background:${['#ffcf4a','#c9d3dc','#d9915a'][r.rank-1]}">${r.rank}</i>`:r.rank}</span><span class="lbn">${r.lv?`<i class="lglv f${lgFi(r.lv)}">${r.lv}</i>`:''}${r.tag?`<i class="otag">[${esc(r.tag)}]</i>`:''}${esc(r.name)}${TI[r.title]?`<small class="lbt">${TI[r.title].n}</small>`:''}</span><span class="sg">${LB.k==='season'?fmt(r.stage)+' XP':'Stage '+r.stage}</span></li>`).join('')}${me&&me.rank>100?`<li class="lbm"><span class="rk">${me.rank}</span><span class="lbn">${me.lv?`<i class="lglv f${lgFi(me.lv)}">${me.lv}</i>`:''}${esc(me.name)}${TI[me.title]?`<small class="lbt">${TI[me.title].n}</small>`:''}</span><span class="sg">${LB.k==='season'?fmt(me.stage)+' XP':'Stage '+me.stage}</span></li>`:''}</ol></div>`}
  h+=`<div class="sz-foot">${hw('Leaderboard',`All time ranks Wardens by their best stage ever. This week ranks the highest stage reached since Monday (UTC), so a fresh Rekindle run can still climb. Season ranks Wardens by Season XP this season. Ranks update about every 30 seconds while you play signed in.`)}</div>`;
  P.innerHTML=h;
 
return h}
