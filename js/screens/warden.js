// Wickstorm screen: the "warden" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='warden'. Add to the panel html h and return it.
function pnWarden(P,h){
  h+=`<div class="row" style="margin-bottom:10px"><span class="sub">Buy amount</span>${buyMode()}</div>`;
  h+=`<div class="card hero"><div class="row"><div class="who"><div class="pw">${WPOR}<i class="lv g" id="wl"></i></div><div><h3>Lantern Warden</h3><div class="stats"><span class="st" title="Tap damage">${IC.sword}<b id="wtap"></b></span><span class="st" title="Crit chance">${IC.crit}<b id="wcrit"></b></span></div><p class="nx" id="wnext"></p></div></div>${buyBtn('bw','')}</div><div class="xp"><i id="wxp"></i><span id="wxpt"></span></div></div>`;
  h+=`<div class="ttl">Skills</div>${hw('Skills',`Level skills with Gold. Every level multiplies the skill's power by ×1.4, so it grows fast: Lv 10 is ×21, Lv 20 is ×600, Lv 50 is ×14 million. Each level costs about 9× more than the last, so you earn roughly one level per 6 stages of progress. Every 4 levels: −5% cooldown (up to −50% at Lv 41). Levels reset on Rekindle. Keys 1–6 cast them.<br><br>Casting a skill costs Oil. Each skill level adds 10% to its Oil cost. Oil refills over time. Max Oil and refill speed grow with your best stage, and with Deep Well in the Lantern path. Each spell is powered by one Spell Path in Skills (Ember Rain and Glint Frenzy by Flame, Wick Storm by Kindred, Sunburst by Lantern, Golden Hour by Fortune, Stillness by Hunter).`)}`;
  for(const s of SKILLS){const on=S.best>=s.u,op=skOpen.has(s.id);h+=`<div class="sk2 ${on?'':'locked'}" style="--sc:${SPC[s.id]}"><div class="sk2-r"><button class="sk2-ic ${op?'op':''}" data-skx="${s.id}" aria-expanded="${op}" aria-label="${s.n}: details">${SKI[s.id]}</button><div class="sk2-m"><div class="sk2-t"><b>${s.n}</b>${on?`<span class="sk2-lv" id="skl-${s.id}"></span>`:''}</div><p class="sk2-d">${SKT[s.id]}</p>${on?`<p class="sk2-v" id="skv-${s.id}">${skVal(s)}</p><div class="sk2-s"><span>${NIC.drop}<b id="sko2-${s.id}">${oilCost(s)}</b></span><span>${IC.clock}<b>${Math.round(cdOf(s))}s</b></span>${s.dur?`<span>${IC.hour}<b>${Math.round(durOf(s))}s</b></span>`:''}</div>`:`<p class="sk2-v">${IC.lock} Stage ${s.u}</p>`}</div>${on?`<button class="buy" data-skl="${s.id}" id="skb-${s.id}"><span id="skbn-${s.id}">+1 Lv</span><small id="skc2-${s.id}"></small></button>`:''}</div>${op?`<div class="sk2-x"><p id="skd-${s.id}">${esc(s.d(spw(s)))}</p>${on?spPowered(s):''}${on?`<p class="nx" id="skn-${s.id}"></p>`:''}</div>`:''}</div>`}
  h+=`<div class="ttl">Mastery &amp; style</div>`;
  {const r=mRank();h+=`<div class="card mast"><div class="row"><div><h3>Tap Mastery · rank ${r}</h3>${hw('Tap Mastery',`Every rank: +4% tap damage and +5 combo cap. Every 10 ranks: +1% crit chance. Earned by tapping, and never lost.`)}</div></div><div class="xp"><i id="mxp"></i><span id="mxpt"></span></div>
   <p class="sub2 mcb">Combo up to <b>×${(1+comboCap()*(.005+hv('echo'))).toFixed(2)}</b> · best <b id="mbc"></b></p></div>`}
  h+=S.best<STY_U?`<div class="card"><h3>Warden style</h3><p class="sub">Unlocks at stage ${STY_U}</p></div>`
   :`<div class="card"><h3>Warden style <span class="sub">${S.styF?'next change free':`${STY_COST} Starglass to change`}</span></h3><p id="styD" style="font-size:13px">${STYLES.find(x=>x.id===S.style).d}</p><div class="styl">${STYLES.map(x=>`<button data-sty="${x.id}" class="${S.style===x.id?'on':''}" title="${x.d}">${x.n}</button>`).join('')}</div></div>`;
  P.innerHTML=h;
  reg('mxp',el=>{const r=mRank();el.style.width=pct(r>=100?1:((S.st.taps||0)-mNeed(r))/(mNeed(r+1)-mNeed(r)))});
  reg('mxpt',el=>{const r=mRank();setText(el,r>=100?'Max rank':`${fmt(S.st.taps||0)} / ${fmt(mNeed(r+1))} taps to rank ${r+1}`)});
  reg('mbc',el=>setText(el,String(S.st.bestCombo||0)));
  for(const s of SKILLS){if(S.best<s.u)continue;
   reg('skl-'+s.id,el=>setText(el,`Lv ${skL(s)}`));
   reg('sko2-'+s.id,el=>setText(el,String(oilCost(s))));
   reg('skd-'+s.id,el=>setText(el,s.d(spw(s))));reg('skv-'+s.id,el=>setText(el,skVal(s)));
   reg('skn-'+s.id,el=>{const L=skL(s);setText(el,`Next: power ×${SKG}${L%4===0&&L<=40?' and −5% cooldown':''}`)});
   reg('skb-'+s.id,el=>{const b=skB(s),mx=skL(s)>=SKMAX;setText(document.getElementById('skbn-'+s.id),mx?'Max':`+${Math.max(1,b.n)} Lv`);setText(document.getElementById('skc2-'+s.id),mx?'Max':fmt(b.cost));const can=!mx&&!b.short&&b.n>0;el.disabled=!can;el.classList.toggle('can',can)})}
  reg('wl',el=>setText(el,'Lv '+S.wl));
  reg('wtap',el=>setText(el,fmt(tapDmg(false))));
  reg('wcrit',el=>setText(el,pct(critCh())));
  reg('wnext',el=>{const b=wB(),ms2=Math.floor((S.wl+b.n)/25)>Math.floor(S.wl/25);setText(el,`Base tap ${fmt(wTap(S.wl))} → ${fmt(wTap(S.wl+b.n))}${ms2?'  ×2.5 milestone!':''}`)});
  reg('wxp',el=>{el.style.width=pct((S.wl%25)/25)});
  reg('wxpt',el=>setText(el,`${25-S.wl%25} levels to ×2 damage`));
  regBuy('bw',wB);
 
return h}
