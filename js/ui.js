// Wickstorm: Feature unlocks (UNL), tabs, sheet, renderPanel (calls the js/screens/* functions), panel clicks (doBuy), rekindle, feedback, tick.
/* ---------- unlocks: features open one at a time, each with a short introduction ---------- */
const hbI=id=>{const e=document.querySelector('#'+id+' svg');return e?e.outerHTML:''};
const FLAG='<svg viewBox="0 0 16 16"><path d="M3.5 1.5v13" stroke="#3a2414" stroke-width="1.6"/><path d="M4 2h9l-2 3 2 3H4z" fill="#d4472f" stroke="#3a2414" stroke-width="1.1" stroke-linejoin="round"/></svg>';
const UNL=[
 {id:'team',u:2,n:'Companions',tab:'comp',cv:'team',ic:()=>ICO.comp,d:'Pip has been fighting beside you. Companions attack on their own, even when you stop tapping.',h:['Spend Gold in Team to level companions up.','Up to 5 fight at once. More join you from eggs.']},
 {id:'eggs',u:4,n:'Eggs',tab:'comp',cv:'eggs',ic:()=>eggSvg(EGI.wild),d:'A boss dropped an egg! Eggs hatch into new companions.',h:['Tap an egg on the ground to pick it up.','Put it in a nest. When the timer ends, it hatches.']},
 {id:'spell',u:5,n:'Spells and Oil',ic:()=>SKI.sun,d:'Sunburst is your first spell. Tap it to blast the enemy. Spells cost Oil, which refills by itself.'},
 {id:'flare',u:7,n:'Flare',ic:()=>hbI('flareBtn'),d:'Every tap charges your Flare. When it is full, tap the Flare button to burn through several enemies. This one is ready now!'},
 {id:'quest',u:10,n:'Quests and mail',tab:'quest',ic:()=>hbI('qBtn'),d:'Quests and a daily gift pay Starglass, the rare currency. Your mailbox has a welcome present. Find both in the menu at the top right.',h:['Daily quests reset every day. Finish them all for a bonus.','Weekly quests pay even more.','Come back each day: day 7 of the login gift is the big one.']},
 {id:'ledger',u:13,n:'Wick Ledger',tab:'ledger',ic:()=>BOOK,d:'Your Ledger records everything you do, forever. Finish Deeds for Ledger XP and Starglass. Every Ledger level makes you stronger for good.',h:['Tap your portrait at the top left to open it.','Deeds never reset, not even when you Rekindle.','Levels give titles and portrait frames that other players see on the ranks.']},
 {id:'exp',u:11,n:'Expeditions',tab:'comp',cv:'exp',ic:()=>FLAG,d:'Send companions to fight bosses you already beat. They bring back Gold and Starglass, even while you are away.',h:['Pick a camp, a boss stage and up to 3 companions.','Companions on an expedition leave your team until they return.']},
 {id:'chest',u:14,n:'Free chest',ic:()=>hbI('cBtn'),d:'A free chest fills up every 4 hours in the Shop. Open it for Starglass, an egg and Forge Shards for crafting gear.'},
 {id:'gear',u:16,n:'Gear',tab:'gear',ic:()=>ICO.gear,d:'Bosses now drop gear. Your first piece drops from the next boss!',h:['Wear one piece in each of the 5 slots.','A green arrow shows a piece that beats what you wear.','Collect a full set for a permanent bonus.']},
 {id:'shop',u:18,n:'Shop',tab:'shop',ic:()=>ICO.shop,d:'Spend Starglass on chests full of Gold, eggs, gear and Embers.',h:['Chests grow with your best stage.','Deals change every 8 hours.']},
 {id:'ranks',u:22,n:'Ranks',tab:'lb',ic:()=>hbI('lbBtn'),d:'See how far other Wardens have climbed (menu at the top right). Sign in to get your own place on the board.',h:['All time and weekly boards.','Sign in from the Menu to appear here.']},
 {id:'season',u:20,n:'Seasons',tab:'season',ic:()=>hbI('sBtn'),d:()=>`Season ${ssNum()}, ${ssTh(ssNum()).n}, is on! Earn Season XP from bosses and quests to unlock 50 tiers of rewards.`,h:['Every season lasts 4 weeks and has its own theme and rule.','Bosses, Rekindles, hatching and expeditions give up to 600 Season XP a day. Quests give more on top.','New season quests every week. Tier 50 gives an exclusive scarf.']},
 {id:'rek',u:25,n:'Rekindle',tab:'rek',ic:()=>ICO.rek,d:'Rekindle restarts your run a little further back and pays Embers. Embers buy Heirlooms: permanent boosts that make every run go further.',h:['Push as far as you can, then Rekindle when progress slows.','Discover Heirlooms with Embers, then level them up.','Heirlooms, companions, gear and skill points are kept.']},
 {id:'order',u:35,ok:()=>!!S.nf,n:'Orders',tab:'ord',ic:()=>hbI('ordBtn'),d:'Join an Order of Wardens: chat, climb together and fight the weekly Nightfall boss. Open it from the menu at the top right.',h:['Sign in to create or join an Order.','No Order yet? Nightfall also has a solo version.']},
 {id:'tree',u:50,ok:()=>ptsTotal()>0,n:'Skill trees',tab:'tree',ic:()=>ICO.tree,d:'You earned your first skill point! You get one every 50 stages, and they stay through Rekindle.',h:['5 trees: taps, spells, companions, Gold and Wayfinder.','Wayfinder can automate upgrades and the AUTO spell button.','Resetting your points is free.']},
 {id:'pond',u:POND_U,n:'The Pond',tab:'comp',cv:'find',ic:()=>ICO.comp,d:'Go fishing at the Pond! Worms are free. Every fish pays Gold, rare ones pay Forge Shards and Starglass, and sometimes a water companion bites.',h:['Cast, go play, and come back: bites wait for you.','Tap Reel! and stop the needle in the gold for a Perfect catch with double rewards.','Reel all catches everything at once and casts again. More rods unlock at stage 400 and 800.']},
 {id:'style',u:STY_U,n:'Warden styles',tab:'warden',ic:()=>ICO.warden,d:'Pick one big specialty for your Warden: taps, spells, companions or Gold.',h:['One free change every Rekindle.']},
 ...SKILLS.slice(1).map(k=>({id:'sk-'+k.id,u:k.u,n:'New spell: '+k.n,ic:()=>SKI[k.id],d:()=>k.d(skPow())+' Tap it in the spell row.'}))
].sort((a,b)=>a.u-b.u);
const UU={};UNL.forEach(x=>UU[x.id]=x.u);
const UX={};UNL.forEach(x=>UX[x.id]=x);
const UL=id=>!S||S.best>=UU[id]||!!(UX[id].ok&&UX[id].ok());
const TABU={comp:'team',gear:'gear',tree:'tree',rek:'rek',shop:'shop'};
const tabOk=id=>!TABU[id]||UL(TABU[id]);
let unlQ=[],unlCur=null,unlCard=null,gateK=-1,wlMs=1e9;
function unlScan(){if(ATT)return;for(const x of UNL)if(UL(x.id)&&!S.unl[x.id]&&!unlQ.includes(x)&&unlCur!==x)unlQ.push(x);unlNext()}
function unlNext(){const el=$('#unl');if(unlCur||!unlQ.length){if(!unlCur)el.hidden=true;return}const x=unlCur=unlQ.shift();
 if(x.id==='flare')S.flare=1;
 el.innerHTML=`<div class="uh"><span class="uic">${x.ic()}</span><div><small>New unlock</small><b>${x.n}</b></div></div><p>${typeof x.d==='function'?x.d():x.d}</p><div class="ub">${x.tab?`<button class="btn ghost" data-uok>Later</button><button class="btn" data-ugo>Show me</button>`:`<button class="btn" data-uok>Got it</button>`}</div>`;
 el.hidden=false;el.style.animation='none';void el.offsetWidth;el.style.animation='';sfx('flare');gateK=-1}
$('#unl').onclick=e=>{const x=unlCur;if(!x)return;const go=e.target.closest('[data-ugo]'),ok=e.target.closest('[data-uok]');if(!go&&!ok)return;
 S.unl[x.id]=x.tab?1:2;unlCur=null;
 if(go){if(x.tab==='quest')qView='q';if(x.cv)cView=x.cv,cDet=null;open=true;tab=x.tab;dirty=true;buildTabs();if(tab==='lb')lbLoad();if(tab==='ord')ordLoad()}
 gateK=-1;unlNext()};
function unlCardHtml(){if(!unlCard)return'';const x=UNL.find(y=>y.id===unlCard);if(!x||x.tab!==tab||(x.cv&&tab==='comp'&&x.cv!==cView))return'';
 return`<div class="card unlcard"><h3>New: ${x.n}</h3><ul>${(x.h||[]).map(l=>`<li>${l}</li>`).join('')}</ul><button class="btn" data-unlok>Got it</button></div>`}
function unlOpen(){for(const x of UNL)if(S.unl[x.id]===1&&x.tab===tab&&(!x.cv||tab!=='comp'||x.cv===cView)){S.unl[x.id]=2;unlCard=x.id;gateK=-1;break}}
const nextUnl=()=>UNL.find(x=>!UL(x.id)&&!x.id.startsWith('sk-'))||null;
function gateUI(){if(ATT)return;
 for(const x of UNL)if(!S.unl[x.id]&&unlCur!==x&&!unlQ.includes(x)&&UL(x.id)){unlScan();break}
 const g=$('#goal'),x=nextUnl();
 if(S.st.taps<3&&S.best<2){g.hidden=false;g.classList.add('tap');if(g._k!=='tap'){g._k='tap';g.innerHTML=`<span class="gi">${FLAG}</span><span>Tap the enemy to attack!</span>`}}
 else if(x&&S.best<UU.tree){g.hidden=false;g.classList.remove('tap');const pv=[...UNL].reverse().find(y=>y.u<=S.best&&!y.id.startsWith('sk-')),a=pv?pv.u:1,f=Math.max(0,Math.min(1,(S.best-a)/(x.u-a)));const k=x.id+'|'+S.best;
  if(g._k!==k){g._k=k;g.innerHTML=`<span class="gi">${FLAG}</span><span>Stage ${x.u}: ${x.n}</span><span class="gb"><i style="width:${Math.round(f*100)}%"></i></span>`}}
 else g.hidden=true;
 {const c=$('#combo');if(c)c.style.top=g.hidden?'':'222px'}
 const nw=(sel,id)=>{const e=$(sel);if(e)e.classList.toggle('nw',S.unl[id]===1)};nw('#qBtn','quest');nw('#lbBtn','ranks');nw('#ordBtn','order');nw('#sBtn','season');nw('#meBtn','ledger');
 const k=S.best+'|'+JSON.stringify(S.unl)+UL('tree')+(S.gems>0);if(gateK===k)return;gateK=k;
 const sh=(sel,on)=>document.querySelectorAll(sel).forEach(e=>e.classList.toggle('ulk',!on));
 sh('#qBtn,#mBtn',UL('quest'));sh('#curG',UL('quest')||S.gems>0);sh('#cBtn',UL('chest'));sh('#lbBtn',UL('ranks'));sh('#sBtn',UL('season'));sh('#ordBtn',UL('order'));sh('#nfBtn',UL('order'));
 sh('.mana.oil',UL('spell'));sh('.mana:not(.oil),#flareBtn',UL('flare'));sh('#autoBtn',UL('tree'));sh('#curE,#srGlow',UL('rek'));
 let y=8;for(const id of['qBtn','lbBtn','ordBtn','cBtn']){const b=$('#'+id);if(!b.classList.contains('ulk')){b.style.top=y+'px';y+=56}}
 buildTabs();resize()}
function roadmap(){const nx=nextUnl();
 modal(`<h2>Unlocks</h2><p class="sub">New things open as you reach new stages.</p><ul class="road">${UNL.map(x=>{const ok=UL(x.id);return`<li class="${ok?'ok':x===nx?'nx':''}"><span>${ok?'✓ ':''}${x.n}</span><span>Stage ${fmt(x.u)}</span></li>`}).join('')}</ul>`,[['Close','',null]])}
$('#goal').onclick=()=>{if(S.st.taps<3&&S.best<2)return;roadmap()};
const TABS=[['warden','Warden','Hero'],['comp','Companions','Team'],['gear','Gear','Gear'],['tree','Skill trees','Skills'],['rek','Rekindle','Rekindle'],['shop','Shop','Shop']];
const phone=()=>true;let open=false;
function applySheet(){$('#side').classList.toggle('open',open);setText($('#sheetT'),tab==='ledger'?'Wick Ledger':tab==='season'?'Season':tab==='quest'?'Quests and mail':tab==='shop'?'Shop':tab==='more'?'Menu':tab==='lb'?'Leaderboard':tab==='ord'?'Order':TABS.find(t=>t[0]===tab)[1]);document.documentElement.style.setProperty('--navh',$('#tabs').offsetHeight+'px')}
const TABC={warden:'#d98e1f',comp:'#2f9e8f',gear:'#3a7fc4',tree:'#7457c9',rek:'#d4472f',shop:'#2f8fd0',more:'#56698f'};
function toast(t){const el=document.createElement('div');el.className='toast';el.textContent=t;$('#toasts').appendChild(el);setTimeout(()=>el.remove(),2600);while($('#toasts').children.length>2)$('#toasts').firstChild.remove()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function buildTabs(){if(open&&TABU[tab]&&!tabOk(tab))open=false;$('#tabs').innerHTML=TABS.map(([id,n,sn])=>tabOk(id)?`<button role="tab" data-tab="${id}" class="${S.unl[TABU[id]]===1?'nw':''}" style="--tc:${TABC[id]}" aria-selected="${open&&tab===id}">${ICO[id]}<span class="lf">${n}</span><span class="ls">${sn}</span><i class="badge" id="dot-${id}" hidden></i></button>`:`<button role="tab" data-tab="${id}" class="lockt" aria-disabled="true" aria-label="${n}, unlocks at stage ${UU[TABU[id]]}">${ICO[id]}<span class="lf">${n} · stage ${UU[TABU[id]]}</span><span class="ls">Stage ${UU[TABU[id]]}</span></button>`).join('');applySheet()}
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;const id=b.dataset.tab;if(!tabOk(id)){toast(`${TABS.find(t=>t[0]===id)[1]} unlocks at stage ${UU[TABU[id]]}`);return}if(phone()&&open&&tab===id)open=false;else{open=true;tab=id;dirty=true}buildTabs()};
$('#sheetX').onclick=()=>{open=false;buildTabs()};
$('#meBtn').onclick=()=>{const t=UL('ledger')?'ledger':'warden';open=!(open&&tab===t);tab=t;dirty=true;buildTabs()};
$('#qBtn').onclick=()=>{open=!(open&&tab==='quest'&&qView==='q');tab='quest';qView='q';dirty=true;buildTabs()};
$('#cBtn').onclick=()=>{audioInit();chestOpen()};
$('#ordBtn').onclick=()=>{open=!(open&&tab==='ord');tab='ord';dirty=true;buildTabs();if(open)ordLoad()};
$('#nfBtn').onclick=()=>{ORD.cv='nf';ORD.v='nf';open=true;tab='ord';dirty=true;buildTabs();ordLoad();nfSync()};
$('#lbBtn').onclick=()=>{open=!(open&&tab==='lb');tab='lb';dirty=true;buildTabs();if(open)lbLoad()};
$('#sBtn').onclick=()=>{szJump=true;open=!(open&&tab==='season');tab='season';dirty=true;buildTabs()};
$('#mBtn').onclick=()=>{open=!(open&&tab==='quest'&&qView==='m');tab='quest';qView='m';dirty=true;buildTabs()};
// v67 quick menu: one tidy popover instead of side buttons over the battle
const qmShow=on=>{const m=$('#qm');m.hidden=!on;$('#menuBtn').setAttribute('aria-expanded',on);if(on){const r=$('#menuBtn').getBoundingClientRect();m.style.top=(r.bottom+6)+'px'}};
$('#menuBtn').onclick=e=>{e.stopPropagation();qmShow($('#qm').hidden)};
$('#qm').addEventListener('click',()=>setTimeout(()=>qmShow(false),0));
document.addEventListener('click',e=>{if(!$('#qm').hidden&&!e.target.closest('#qm,#menuBtn'))qmShow(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')qmShow(false)});
$('#qmSet').onclick=()=>{open=!(open&&tab==='more');tab='more';dirty=true;buildTabs()};
$('#autoBtn').onclick=()=>{if(!R('lAuto')){toast('AUTO needs Clockwork Wick in the Lantern skill tree');treeTab='l';open=true;tab='tree';dirty=true;buildTabs();return}S.set.autoSk=!S.set.autoSk};
addEventListener('resize',()=>document.documentElement.style.setProperty('--navh',$('#tabs').offsetHeight+'px'));
function buildSkills(){
 $('#skills').innerHTML=SKILLS.filter(s=>S.best>=s.u).map((s,i)=>`<button class="sk" style="--pc:${TREES.find(t=>t.id===SPP[s.id]).col}" data-sk="${s.id}" title="${s.n}: ${esc(s.d(skPow()))} Key ${i+1}" aria-label="${s.n}">${SKI[s.id]}<i class="t" id="skt-${s.id}"></i><i class="oc" id="sko-${s.id}"></i><b id="skc-${s.id}">${SKSH[s.id]}</b></button>`).join('');$('#skills').classList.toggle('many',SKILLS.filter(s=>S.best>=s.u).length>4);
}
$('#skills').onclick=e=>{const b=e.target.closest('[data-sk]');if(b)castSkill(b.dataset.sk)};
const buyMode=()=>`<div class="seg" role="group" aria-label="Buy amount">${[1,10,25,'max'].map(m=>`<button data-mode="${m}" class="${S.set.buy==m?'on':''}">${m==='max'?'Max':'×'+m}</button>`).join('')}</div>`;
function reg(id,fn){const el=document.getElementById(id);if(el)UP.push(()=>fn(el))}
function setText(el,v){if(el._v!==v){el._v=v;el.textContent=v}}
const HWT={};function hw(t,x){HWT[t]=x;return`<button class="hwb" data-hw="${t}" aria-label="How it works: ${t}"><i>i</i>How it works</button>`}
// help inside a card or after a section title becomes a small (i) next to its heading
function hwIcons(P){P.querySelectorAll('.card .hwb,.ttl+.hwb').forEach(b=>{b.classList.add('ic');const c=b.closest('.card'),h=c?c.querySelector('h3:not([id])'):b.previousElementSibling;if(h&&!h.contains(b)&&!(c&&c.classList.contains('tpts')))h.insertBefore(b,h.querySelector('.sub,.lvt')||null)})}
function pDetail(p){const E=geq(),cu=E[p.s]!=null&&E[p.s]!==p.u?pieceBy(E[p.s]):null,eqd=E[p.s]===p.u,st=p.set?SETI[p.set]:null;
    const cmp=cu?(cu.m===p.m?(()=>{const d=mainVal(p)-mainVal(cu);return`<span class="${d>=0?'up':'dn'}">${d>=0?'▲':'▼'} ${fmtS(Math.abs(d))}% vs equipped</span>`})():`<span class="sub">Equipped: ${stTxt(cu.m,mainVal(cu))}</span>`):'';
    return`<div class="card gdet2" style="--r:${RAR[p.r].c}"><div class="who">${pIco(p)}<div style="flex:1;min-width:0"><span class="rn">${RAR[p.r].n}${st?' · '+st.n+' set':''}${p.q?' · Unique':''}</span><h3>${pName(p)}</h3><p class="sub">${SLN[p.s]} · item level ${p.il}</p></div></div>
     <div class="pst"><p class="mn">${stTxt(p.m,mainVal(p))}</p>${cmp?`<p class="cmpl">${cmp}</p>`:''}${p.x.map((x,i)=>`<p class="${x[2]?'sig':''}">${x[2]?'★ ':''}${stTxt(x[0],subVal(p,i))}</p>`).join('')}</div>
     ${st?`<p class="sub">Set bonus (${setCnt(st.id)}/5): ${st.b.map(([k,v])=>stTxt(k,v)).join(', ')}</p>`:''}
     <div class="gbtns2">${eqd?'<span class="eqtag">✓ Equipped</span>':`<button class="btn" data-geq2="${p.u}">Equip</button>`}
     <button class="btn ghost" data-glk="${p.u}">${p.lk?'Unlock':'Lock'}</button><button class="btn danger" data-gsell="${p.u}">Sell for ${sellVal(p).g} ${GEMI}</button></div></div>`}
function buyBtn(id,label){return`<button class="buy" id="${id}" data-a="${id}"><span id="${id}-l">${label}</span><small id="${id}-c"></small></button>`}
function regBuy(id,getB){reg(id,el=>{const b=getB();if(b.cap){setText(document.getElementById(id+'-l'),'Max level');setText(document.getElementById(id+'-c'),'Ascend ★');el.disabled=true;el.classList.remove('can');el.classList.add('cap');return}el.classList.remove('cap');const l=document.getElementById(id+'-l'),c=document.getElementById(id+'-c');setText(l,'+'+b.n+(b.n>1?' levels':' level'));setText(c,fmt(b.cost)+' Gold');const can=S.gold.gte(b.cost);el.disabled=!can;el.classList.toggle('can',can)})}
const wB=()=>bulk(wCost,S.wl,S.gold,S.set.buy);
// spell levels follow the Buy amount row at the top of the Hero tab
const skB=s=>bulk(c=>skCost(s,c),skL(s),S.gold,S.set.buy,SKMAX-skL(s));
const cB=i=>{const cap=capOf(i);if(S.cl[i]>=cap)return{n:0,cost:Infinity,short:true,cap:1};const b=bulk(L=>compCost(i,L),S.cl[i],S.gold,S.set.buy,cap-S.cl[i]);if(S.cl[i]+b.n>cap){let c=D0;for(let L=S.cl[i];L<cap;L++)c=c.add(compCost(i,L));return{n:cap-S.cl[i],cost:c,short:S.gold.lt(c)}}return b};

// a rebuild of the same view keeps the scroll position exactly (the browser's scroll anchoring nudged it down on every new best)
function renderPanel(){const P=$('#panel'),k0=P._t,y=P.scrollTop;if(open)unlOpen();renderPanel0();hwIcons(P);if(open){const c=unlCardHtml();if(c)P.insertAdjacentHTML('afterbegin',c)}if(P._t===k0&&P.scrollTop!==y)P.scrollTop=y}
function renderPanel0(){
 UP=[];const P=$('#panel');let h='';{const k=tab+gView+qView+treeTab+cView+(tab==='comp'&&cDet?'|det:'+cDet:'');if(P._t!==k){P._s=P._s||{};const was=P._t||'';P._s[was]=P.scrollTop;const back=was.includes('|det:')&&!k.includes('|det:');P._t=k;P._back=back?(P._s[k]||0):0;P.scrollTop=0;if(P._back)requestAnimationFrame(()=>{P.scrollTop=P._back})}}
 if(tab==='warden'){h=pnWarden(P,h)}
 if(tab==='comp'){h=pnCompHead(P,h)}
 if(tab==='comp'&&cDet){h=pnCompDetail(P,h)}else if(tab==='comp'&&cView==='exp'){h=pnCompExp(P,h)}else if(tab==='comp'&&cView==='find'){h=pnCompFind(P,h)}else if(tab==='comp'&&cView==='eggs'){h=pnCompEggs(P,h)}else if(tab==='comp'){h=pnCompTeam(P,h)}
 if(tab==='tree'){h=pnTree(P,h)}
 if(tab==='gear'){h=pnGear(P,h)}
 if(tab==='shop'){h=pnShop(P,h)}
 if(tab==='quest'){h=pnQuest(P,h)}
 if(tab==='rek'){h=pnRek(P,h)}
 if(tab==='ord'){h=pnOrd(P,h)}
 if(tab==='season'){h=pnSeason(P,h)}
 if(tab==='ledger'){h=pnLedger(P,h)}
 if(tab==='lb'){h=pnLb(P,h)}
 if(tab==='more'){h=pnMore(P,h)}
 dirty=false;tick();
}

let rView='h';
function hBudget(){const m=S.set.hb||'1';return m==='1'?null:m==='max'?S.emb:S.emb.mul({p1:.01,p5:.05,p25:.25}[m])}
function hBuy(x,dry){let L=hL(x.id),n=0,c=D0;const B=hBudget();const lim=B==null?1:1e5;
 while(n<lim&&!(x.max&&L+n>=x.max)){const k=hCost(x,L+n),c2=c.add(k);if(c2.gt(B==null?S.emb:B)||c2.gt(S.emb))break;c=c2;n++}
 if(!dry&&n){S.emb=S.emb.sub(c);S.h[x.id]=L+n;hSpent(x.id,c)}return{n,c}}
function hFav(){const fs=HEIR.filter(x=>S.h[x.id]&&S.hfav[x.id]);if(!fs.length){toast('Tap ★ on heirlooms to star them first');return}
 let bud=hBudget();if(bud==null)bud=S.emb.mul(.05);let spent=D0,n=0;
 for(let g=0;g<20000;g++){let best=null,bc=null;for(const x of fs){if(x.max&&hL(x.id)>=x.max)continue;const k=hCost(x,hL(x.id));if(!bc||k.lt(bc)){bc=k;best=x}}if(!best||spent.add(bc).gt(bud)||bc.gt(S.emb))break;S.emb=S.emb.sub(bc);spent=spent.add(bc);S.h[best.id]++;hSpent(best.id,bc);n++}
 if(n){sfx('buy');toast(`+${n} heirloom levels for ${fmt(spent)} Embers`)}else toast('Not enough Embers');dirty=true}
function hDiscover(){const cp=curPool(),c=discCost();if(cp<0||S.emb.lt(c))return;const left=HEIR.filter(x=>x.p===cp&&!S.h[x.id]&&!S.hb[x.id]);const x=left[Math.floor(Math.random()*left.length)];(S.hd=S.hd||{})[x.id]=c.toString();
 S.emb=S.emb.sub(c);S.h[x.id]=1;sfx('flare');dirty=true;
 modal(`<div class="hnew" style="--pc:${PCOL[x.p]}">${hIco(x,'big')}<h2>${x.n}</h2><p class="sub">${POOLS[x.p]} heirloom</p><p>${x.d(hv(x.id))}${x.max?` (max level ${x.max})`:''}</p><p class="sub">Each level also multiplies all damage by ${xm(1+hW(x))}.</p>${curPool()!==cp&&curPool()>=0?`<p><b>${POOLS[cp]} pool complete! The ${POOLS[curPool()]} pool is open.</b></p>`:''}</div>`,[['Nice','',null]])}
const hSpent=(id,c)=>{S.hsp=S.hsp||{};S.hsp[id]=D(S.hsp[id]||0).add(c).toString()};
function hDetail(id){const x=HI[id],L=hL(id),spent=D((S.hsp||{})[id]||0);const bc=buryCost();
 modal(`<div class="hnew" style="--pc:${PCOL[x.p]}">${hIco(x,'big')}<h2>${x.n}</h2><p class="sub">${POOLS[x.p]} heirloom · Lv ${L}${x.max?'/'+x.max:''}${S.att[id]?' · Attuned':''}</p><p>${x.d(hv(id))}</p><p class="sub">All damage ${xm(Decimal.pow(1+hW(x),L))} from its levels.</p>
 <p style="margin-top:10px;font-size:13px"><b>Bury:</b> costs ${fmt(bc)} Starglass. Refunds the ${fmt(spent)} Embers spent on its levels, moves it to the Barrow and Rekindles right away.</p></div>`,
 [['Close','ghost',null],[`Bury (${fmt(bc)} Starglass)`,'',()=>{if(S.gems<bc){toast('Not enough Starglass');return}S.gems-=bc;S.emb=S.emb.add(spent);delete S.h[id];delete S.hfav[id];if(S.hsp)delete S.hsp[id];S.hb[id]=1;toast(`${x.n} buried. +${fmt(spent)} Embers`);rekindle(true)}]])}
function hAttune(){const c=attCost();if(S.emb.lt(c))return;let el=HEIR.filter(x=>attOK(x)&&!S.att[x.id]);if(!el.length)return;const x=!S.att.ledger&&el.some(y=>y.id==='ledger')?HI.ledger:el[Math.floor(Math.random()*el.length)];
 S.emb=S.emb.sub(c);S.att[x.id]=1;sfx('flare');dirty=true;modal(`<div class="hnew" style="--pc:${PCOL[x.p]}">${hIco(x,'big')}<h2>${x.n} attuned!</h2><p>Its effect is doubled: ${x.d(hv(x.id))}.</p></div>`,[['Nice','',null]])}
function hRestore(id){const c=discCost();if(S.emb.lt(c)||!S.hb[id])return;S.emb=S.emb.sub(c);delete S.hb[id];S.h[id]=1;(S.hd=S.hd||{})[id]=c.toString();sfx('buy');toast(`${HI[id].n} restored`);dirty=true}
function advice(){
 const e=runEmb();if(!e.gt(0))return{ok:false,msg:'Not yet available'};
 const rate=e.div(Math.max(1,S.run/60));
 if(S.fails>=2)return{ok:true,msg:'Good time: you are stuck at a boss'};
 if(S.peak.gt(0)&&rate.lt(S.peak.mul(.7)))return{ok:true,msg:'Good time: your Ember gain is slowing down'};
 return{ok:false,msg:'Keep pushing for more Embers'};
}
$('#panel').addEventListener('click',e=>{
 const t=e.target.closest('button');if(!t)return;audioInit();
 if(t.dataset.unlok!==undefined){unlCard=null;dirty=true;return}
 if(t.dataset.mode){S.set.buy=t.dataset.mode==='max'?'max':+t.dataset.mode;dirty=true;return}
 if(t.classList.contains('buy')){if(held){held=false;return}doBuy(t);return}
 if(t.dataset.hw){modal(`<h2>${t.dataset.hw}</h2><p>${HWT[t.dataset.hw]||''}</p>`,[['Got it','',null]]);return}
 const a=t.dataset.a;
 if(a==='bw'){const b=wB();if(S.gold.gte(b.cost)){S.gold=S.gold.sub(b.cost);S.wl+=b.n;sfx('buy')}return}
 if(a&&a.startsWith('bc')){const i=+a.slice(2),b=cB(i);if(!b.cap&&S.gold.gte(b.cost)){S.gold=S.gold.sub(b.cost);S.cl[i]+=b.n;sfx('buy')}return}
 if(t.dataset.tog&&isAway(t.dataset.tog)){toast(`${COMPS[CI[t.dataset.tog]].n} is on an expedition`);return}
 if(t.dataset.tog){const id=t.dataset.tog,f=S.form.slice(0,slots()).filter(x=>unlockedC(CI[x]));
  if(f.includes(id))S.form=S.form.filter(x=>x!==id);
  else{if(f.length>=slots()){if(teamEd){toast('Team is full. Remove someone first.');return}teamSwap(id,f);return}S.form=[...f,id,...S.form.filter(x=>!f.includes(x)&&x!==id)];if(!teamEd)toast(`${COMPS[CI[id]].n} joined the team`)}
  dirty=true;return}
 if(t.dataset.tmb!==undefined){tmBon=!tmBon;dirty=true;return}
 if(t.dataset.src){toast(`Not found yet. ${srcTxt(t.dataset.src)}`);return}
 if(t.dataset.rm){if(!teamEd)return;S.form=S.form.filter(x=>x!==t.dataset.rm);dirty=true;return}
 if(t.id==='tmEd'){teamEd=true;teamSnap=S.form.slice();dirty=true;return}
 if(t.id==='tmCx'){if(teamSnap)S.form=teamSnap;teamEd=false;teamSnap=null;dirty=true;toast('Changes cancelled');return}
 if(t.id==='tmOk'){const done=()=>{teamEd=false;teamSnap=null;dirty=true;save();toast('Team saved')};
  if(!activeForm().length){modal('<h2>Leave your team empty?</h2><p>Companions only fight while they are in your team. With an empty team you deal tap damage only.</p>',[['Keep editing','ghost',null],['Save anyway','danger',done]]);return}done();return}
 if(t.dataset.load){S.tree.a=+t.dataset.load;dirty=true;buildSkills();return}
 if(t.dataset.spnew!=null){delete S.spNew;dirty=true;return}
 if(t.dataset.tt){treeTab=t.dataset.tt;tdOpen=false;dirty=true;return}
 if(t.dataset.reset){const L=S.tree.l[S.tree.a];TREES.find(x=>x.id===t.dataset.reset).nodes.forEach(n=>delete L[n.id]);dirty=true;return}
 if(t.dataset.login!==undefined){loginModal();return}
 if(t.dataset.sty){const x=STYLES.find(y=>y.id===t.dataset.sty);if(x.id===S.style||S.best<STY_U)return;
  const go=()=>{if(!S.styF){if(S.gems<STY_COST){toast('Not enough Starglass');return}S.gems-=STY_COST}S.styF=0;S.style=x.id;sfx('skill');toast(`Style: ${x.n}`);save();dirty=true};
  modal(`<h2>${x.n}</h2><p>${x.d}</p><p>${S.styF?'This uses your free change. The next free one comes with your next Rekindle.':`This costs <b>${STY_COST} Starglass</b>. Your next free change comes with your next Rekindle.`}</p>`,[['Cancel','ghost',null],[S.styF?'Switch':`Switch · ${STY_COST}`,'grn',go]]);return}
 if(t.dataset.shv){shView=t.dataset.shv;dirty=true;return}
 if(t.dataset.egg){nestPut(t.dataset.egg);return}
 if(t.dataset.hatch){hatch(+t.dataset.hatch,false);return}
 if(t.dataset.csrc){const c=COMPS[CI[t.dataset.csrc]];modal(`<h2>??? · ${RAR[CR[CI[c.id]]].n}</h2><p>Where to find it: <b>${srcTxt(c.id)}</b>.</p>`,[['OK','',null]]);return}
 
 if(t.dataset.pdc){const [k,b]=t.dataset.pdc.split(':');if(castRod(+k,b))save();return}
 if(t.dataset.pdca){castAll(t.dataset.pdca);return}
 if(t.dataset.pdr){reelRod(+t.dataset.pdr);return}
 if(t.id==='pdAll'){reelAll();return}
 if(t.id==='bzFc'){chestOpen();dirty=true;return}
 if(t.dataset.rv){rView=t.dataset.rv;dirty=true;return}
 if(t.dataset.hm){S.set.hb=t.dataset.hm;dirty=true;return}
 if(t.dataset.hf){S.hfav[t.dataset.hf]?delete S.hfav[t.dataset.hf]:S.hfav[t.dataset.hf]=1;t.classList.toggle('on');return}
 if(t.dataset.hd){hDetail(t.dataset.hd);return}
 if(t.id==='hFavAll'){hFav();return}
 if(t.dataset.cv){cView=t.dataset.cv;cDet=null;dirty=true;return}
 if(t.dataset.cd!==undefined){cDet=t.dataset.cd||null;dirty=true;return}
 if(t.dataset.asc){ascend(t.dataset.asc);return}
 if(t.dataset.xp){const[d,id]=t.dataset.xp.split(':');const a=expSel[d]||(expSel[d]=[]);const k=a.indexOf(id);if(k>=0)a.splice(k,1);else if(a.length<3)a.push(id);else toast('Up to 3 companions per expedition');dirty=true;return}
 if(t.dataset.xs){expStart(t.dataset.xs);return}
 if(t.dataset.xst){const[c,v]=t.dataset.xst.split(':');const u=xui(c);u.s=v==='auto'?null:clamp((u.s||xAuto((expSel[c]||[]).filter(id=>!isAway(id)),u.h))+(+v),10,xTopStage());dirty=true;return}
 if(t.dataset.xh){const[c,v]=t.dataset.xh.split(':');xui(c).h=+v;dirty=true;return}
 if(t.dataset.xc){expCollect(t.dataset.xc);return}
 if(t.dataset.crack){hatch(+t.dataset.crack,true);return}
 if(t.dataset.xr){expRecall(t.dataset.xr);return}
 if(t.dataset.qv){qView=t.dataset.qv;dirty=true;return}
 if(t.dataset.gv){gView=t.dataset.gv;dirty=true;return}
 if(t.dataset.gp){gPick=+t.dataset.gp;const p=pieceBy(gPick);if(p)p.nw=0;dirty=true;return}
 if(t.dataset.gf){gF=t.dataset.gf;dirty=true;return}
 if(t.dataset.ges){gSlot=t.dataset.ges;gPick=null;dirty=true;return}
 if(t.dataset.gpe){const u=+t.dataset.gpe;gPick=gPick===u?null:u;const p=pieceBy(u);if(p)p.nw=0;dirty=true;return}
 if(t.dataset.gsls){gSellSlot(t.dataset.gsls);return}
 if(t.dataset.geq2){gEquip(+t.dataset.geq2);return}
 if(t.dataset.glk){const p=pieceBy(+t.dataset.glk);if(p){p.lk=p.lk?0:1;dirty=true}return}
 if(t.dataset.gsell){gSell(+t.dataset.gsell);return}
 if(t.id==='gSellLow'){gSellLow();return}
 if(t.id==='gSellAll'){gSellMenu();return}
 if(t.dataset.gcb){gCombineR(+t.dataset.gcb);return}
 if(t.dataset.gaw){gAwaken(+t.dataset.gaw);return}
 if(t.dataset.gld){S.gl.a=+t.dataset.gld;gDirty=1;dirty=true;return}
 if(t.dataset.gcr){const [id,sl]=t.dataset.gcr.split(':');gCraft(id,sl||null);return}
 if(t.dataset.sel){treeSel[NODE[t.dataset.sel].tree]=t.dataset.sel;tdOpen=true;dirty=true;return}
 if(t.dataset.tdx!==undefined){tdOpen=false;dirty=true;return}
 if(t.dataset.et){const e=ETREE.find(x=>x.id===t.dataset.et),l=E(e.id),c=etCost(e,l);if(l<e.max&&S.emb.gte(c)){S.emb=S.emb.sub(c);S.et[e.id]=l+1;sfx('buy');dirty=true}return}
 if(t.id==='etReset'){let back=0;ETREE.forEach(e=>{for(let l=0;l<E(e.id);l++)back+=etCost(e,l)});S.emb=S.emb.add(back);S.et={};dirty=true;toast(`Refunded ${back} Embers`);return}
 if(t.id==='rekBtn'){const e=runEmb();if(!e.gt(0))return;modal(`<h2>Rekindle?</h2><p>You will get <b>${fmt(e)} Embers</b> and restart from stage ${rekStart()}. Warden, companion and skill levels reset, but you start with Gold worth 3% of what you spent on Warden and companion levels this run, so you can buy back most of your strength right away. You start at 70% of the stage you reached. Heirlooms, skill trees, gear and companions stay.</p>`,[['Not yet','ghost',null],['Rekindle','',()=>rekindle()]]);return}
 if(t.id==='appIns'&&instEv){instEv.prompt();instEv.userChoice.finally(()=>{instEv=null;dirty=true});return}
 if(t.id==='pushT'){pushSt().on?pushOff():pushOn();return}
 if(t.dataset.pushk){const st=pushSt();st.k=st.k||{};st.k[t.dataset.pushk]=st.k[t.dataset.pushk]===false;pushSave(st);t.setAttribute('aria-checked',st.k[t.dataset.pushk]!==false);return}
 if(t.dataset.skx){const k=t.dataset.skx;skOpen.has(k)?skOpen.delete(k):skOpen.add(k);dirty=true;return}
 if(t.dataset.golk){treeTab=t.dataset.golk;open=true;tab='tree';dirty=true;buildTabs();return}
 if(t.dataset.set){const k=t.dataset.set;S.set[k]=!S.set[k];t.setAttribute('aria-checked',S.set[k]);if(k==='snd'&&S.set.snd)audioInit();return}
 if(t.id==='exp'){$('#sbox').innerHTML=`<textarea id="code" readonly></textarea><button class="btn ghost" id="copy" style="margin-top:6px">Copy</button>`;$('#code').value=exportCode();return}
 if(t.id==='copy'){navigator.clipboard.writeText($('#code').value).then(()=>toast('Copied'),()=>{$('#code').select();toast('Select and copy the code')});return}
 if(t.id==='imp'){$('#sbox').innerHTML=`<textarea id="icode" placeholder="Paste a save code"></textarea><button class="btn" id="iload" style="margin-top:6px">Load</button>`;return}
 if(t.id==='iload'){try{const o=JSON.parse(decodeURIComponent(escape(atob($('#icode').value.trim()))));load(o);toast('Save loaded');dirty=true;buildSkills()}catch(err){toast('That code did not work')}return}
 if(t.id==='acB'){acctBtn();return}
 if(t.dataset.fb){fbOpen(t.dataset.fb);return}
 if(t.dataset.lbk){LB.k=t.dataset.lbk;dirty=true;lbLoad();return}
 if(t.id==='lbR'){lbLoad();return}
 if(tab==='ord'&&ordClick(t))return;
 if(t.dataset.lgv){lgView=t.dataset.lgv;dirty=true;return}
 if(t.dataset.lgc){lgClaim([t.dataset.lgc]);return}
 if(t.dataset.lgall!==undefined){lgClaim(DEEDS.filter(dReady).map(d=>d.id));return}
 if(t.dataset.lgt){if(tOk(TI[t.dataset.lgt])){S.lg.t=t.dataset.lgt;sfx('buy');save();dirty=true}return}
 if(t.dataset.tpi!==undefined){tpSet(+t.dataset.tpi);return}
 if(t.dataset.tpb!==undefined){tpBoss();return}
 if(t.dataset.lead){makeLeader(t.dataset.lead);return}
 if(t.dataset.awk){awaken(t.dataset.awk);return}
 if(t.dataset.sztier){szDetail(+t.dataset.sztier);return}
 if(t.dataset.sst){ssClaim([+t.dataset.sst]);return}
 if(t.dataset.ssall!==undefined){ssClaim(ssClaimable());return}
 if(t.dataset.look!==undefined){S.look=t.dataset.look;dirty=true;save();return}
 if(t.dataset.ssrk!==undefined){LB.k='season';tab='lb';dirty=true;buildTabs();lbLoad();return}
 if(t.id==='wipe'){modal('<h2>Start over?</h2><p>This deletes all progress, including Embers and skill trees.</p>',[['Cancel','ghost',null],['Delete everything','',()=>{load(fresh());gDirty=1;GC={};gPick=null;save();en=null;respawn=.2;dirty=true;buildSkills()}]]);return}
});
function doBuy(t){
 if(t.dataset.shop){shopBuy(t.dataset.shop);return}
 if(t.dataset.deal){dealBuy(+t.dataset.deal);return}
 if(t.dataset.drf){dealRefresh();return}
 const a=t.dataset.a;
 if(a==='bw'){const b=wB();if(S.gold.gte(b.cost)){S.gold=S.gold.sub(b.cost);S.wl+=b.n;sfx('buy');lanternPulse=1;rings.push({x:wardX(),y:gY()-60*K,r:20*K,life:.6,c:'#ffcf4a'})}tick();return}
 if(a&&a.startsWith('bc')){const i=+a.slice(2),b=cB(i);if(!b.cap&&S.gold.gte(b.cost)){S.gold=S.gold.sub(b.cost);S.cl[i]+=b.n;sfx('buy');const j=activeForm().filter(id=>S.cl[CI[id]]>0).indexOf(COMPS[i].id);if(j>=0){const q=compPos(j);rings.push({x:q.x,y:q.y,r:10*K,life:.6,c:ELC[COMPS[i].el]})}}tick();return}
 if(t.dataset.et){const e=ETREE.find(x=>x.id===t.dataset.et),l=E(e.id),c=etCost(e,l);if(l<e.max&&S.emb.gte(c)){S.emb=S.emb.sub(c);S.et[e.id]=l+1;sfx('buy')}}
 if(t.dataset.tn)treeClick(t.dataset.tn,true);
 if(t.dataset.hu){const x=HI[t.dataset.hu];if(hBuy(x).n){sfx('buy')}}
 if(t.id==='hDisc')hDiscover();
 if(t.id==='crB1')buyCrates(1);
 if(t.id==='crB10')buyCrates(10);
 if(t.id==='hAtt')hAttune();
 if(t.dataset.hr)hRestore(t.dataset.hr);
 if(t.dataset.sklm){const sk=SKD(t.dataset.sklm),b=bulk(c=>skCost(sk,c),skL(sk),S.gold,'max');if(!b.short){S.gold=S.gold.sub(b.cost);S.sl[sk.id]=skL(sk)+b.n;sfx('buy');toast(`${sk.n} +${b.n} levels`);dirty=true}return}
 if(t.dataset.skl){const sk=SKD(t.dataset.skl),b=skB(sk);if(b.n>0&&!b.short&&S.gold.gte(b.cost)){S.gold=S.gold.sub(b.cost);S.sl[sk.id]=skL(sk)+b.n;sfx('buy')}}
 if(t.dataset.genh)gEnh(+t.dataset.genh);
 if(t.dataset.sum){summon(t.dataset.sum[0],+t.dataset.sum.slice(1));return}
 if(t.dataset.asc){ascend(t.dataset.asc);return}
 if(t.dataset.awk){awaken(t.dataset.awk);return}
 if(t.dataset.xc){expCollect(t.dataset.xc);return}
 if(t.dataset.crack){hatch(+t.dataset.crack,true);return}
 if(t.dataset.qc){qClaim(t.dataset.qc);return}
 if(t.dataset.ssq){ssQClaim(t.dataset.ssq);return}
 if(t.dataset.wc){wClaim(t.dataset.wc);return}
 if(t.dataset.wb!==undefined){wBonus();return}
 if(t.dataset.lc!==undefined){loginClaim();return}
 if(t.dataset.qb!==undefined){qBonus();return}
 if(t.dataset.mc){mailClaim(t.dataset.mc);return}
 if(t.dataset.mall!==undefined){mailAll();return}
 tick();
}
let holdT=0,holdI=0,held=false;
const stopHold=()=>{clearTimeout(holdT);clearInterval(holdI)};
$('#panel').addEventListener('pointerdown',e=>{let b=e.target.closest('.buy');if(!b||b.dataset.noh!==undefined)return;held=false;stopHold();const sig=b.id||JSON.stringify(b.dataset);holdT=setTimeout(()=>{held=true;holdI=setInterval(()=>{if(!b.isConnected){const n=[...$('#panel').querySelectorAll('.buy')].find(x=>(x.id||JSON.stringify(x.dataset))===sig);if(!n){stopHold();return}b=n}if(!b.disabled)doBuy(b)},110)},420)});
['pointerup','pointercancel','pointerleave'].forEach(ev=>$('#panel').addEventListener(ev,stopHold));
$('#panel').addEventListener('contextmenu',e=>{if(e.target.closest('.buy'))e.preventDefault()});
function treeClick(id,ui){
 const n=NODE[id],L=S.tree.l[S.tree.a],st=nodeState(n);
 if(st.lock){toast(st.lock);return}
 if(st.full)return;
 if(!st.can){toast('Not enough skill points. Reach new best stages to earn more.');return}
 L[id]=st.r+1;sfx('buy');if(TREEC[id]&&findComp(TREEC[id]))setTimeout(()=>newCompModal(TREEC[id],`Found by learning ${NODE[id].n} in the skill tree.`),200);
 if(id==='lAuto'||id==='kSix')dirty=true;
 if(!ui)dirty=true;
}
// Rekindle restarts at 70% of this run's best stage (+1%/Wayfarer Boots level) with a slice of this run's Warden and companion spending back as Gold.
const runEmb=()=>S.maxStage>(S.rs||1)?embersFor(S.maxStage):D0;
const REKG=.03,rekStart=()=>Math.max(1,Math.floor(S.maxStage*(.7+hv('boots'))));
// geometric sums instead of looping every level (levels can reach the hundred-thousands)
const runSpent=()=>{let g=Decimal.pow(1.075,Math.max(0,S.wl-1)).sub(1).mul(8*(1-hv('purse'))/.075);S.cl.forEach((L,i)=>{for(let k=1;k<Math.min(L,101);k++)g=g.add(compCost(i,k));if(L>101)g=g.add(compCost(i,101).mul(Decimal.pow(1.095,L-101).sub(1)).div(.095))});return g};
function rekindle(force){
 const e=runEmb();if(!e.gt(0)&&!force)return;
 S.emb=S.emb.add(e);S.embTot=S.embTot.add(e);S.rek++;S.st.reks++;ssXP(40,1);{const g=Math.round(Math.min(500,embBase(S.maxStage).mul(2).toNumber()));S.gems+=g;setTimeout(()=>toast(`Rekindle bonus: +${g} Starglass`),600)}
 const st=rekStart(),g0=st>1?Decimal.max(GOLD(st).mul(60),runSpent().mul(REKG)):D0;
 Object.assign(S,{rb:S.best,styF:1,rs:st,sl:{},gold:g0,stage:st,wave:1,wk:0,maxStage:st,wl:1,cl:COMPS.map(c=>S.own[c.id]?1:0),farm:false,flare:0,run:0,peak:D0,fails:0,farmKills:0});
 for(const k in SK)SK[k]=0;for(const k of['fury','after','gh','rain','storm','frenzy','still','spot','mom','twin'])B[k]=0;S.troph=0;
 en=null;respawn=.3;rings.push({x:lantern().x,y:lantern().y,r:10,life:1.2,c:'#ff7a3d'});toast(e.gt(0)?`Rekindled! +${fmt(e)} Embers`:'Rekindled!');save();dirty=true;
}
const GAME_V='v77 2026-12-15';
const FBK=[['bug','Report a bug'],['feature','Feature idea'],['optimize','Improvement']];
const FBH={bug:'What happened, and what did you expect? The more detail, the easier it is to fix.',feature:'What would you like to see in the game?',optimize:'What feels slow, confusing or annoying, and how could it be better?'};
let fbBusy=false;
function fbOpen(kind,text){kind=FBK.some(x=>x[0]===kind)?kind:'bug';
 modal(`<h2>Feedback</h2><div class="seg fbk">${FBK.map(([k,n])=>`<button data-fbk="${k}" class="${k===kind?'on':''}">${n.replace('Report a bug','Bug')}</button>`).join('')}</div><textarea id="fbT" maxlength="2000" placeholder="${FBH[kind]}"></textarea><p class="sub" style="font-size:12px">Your stage, game version and device type are sent with it, so we can reproduce bugs.</p>`,[['Cancel','ghost',null],['Send','grn',()=>fbSend()]]);
 const c=$('#mcard'),ta=$('#fbT');ta.value=text||'';c.dataset.fbk=kind;
 c.querySelectorAll('[data-fbk]').forEach(b=>b.onclick=e=>{e.stopPropagation();c.dataset.fbk=b.dataset.fbk;c.querySelectorAll('[data-fbk]').forEach(x=>x.classList.toggle('on',x===b));ta.placeholder=FBH[b.dataset.fbk]});
 setTimeout(()=>ta.focus(),50)}
async function fbSend(){const kind=$('#mcard').dataset.fbk||'bug',msg=($('#fbT').value||'').trim();
 if(msg.length<5){toast('Please write a bit more');fbOpen(kind,msg);return}
 if(fbBusy)return;const c=sbGet();if(!c){toast('Feedback needs an internet connection. Play on the website to send it.');fbOpen(kind,msg);return}
 fbBusy=true;toast('Sending…');
 try{const {error}=await c.from('feedback').insert({kind,message:msg.slice(0,2000),player:(CLD.name||'').slice(0,40)||null,stage:S.best|0,version:GAME_V,device:(`${innerWidth}x${innerHeight} · `+navigator.userAgent).slice(0,300)});
  if(error)throw error;toast('Thanks! Your feedback was sent.')}
 catch(e){toast((e&&e.message&&/Too many/.test(e.message))?e.message:'Could not send. Check your connection and try again.');fbOpen(kind,msg)}
 finally{fbBusy=false}}
function modal(html,btns){const m=$('#modal'),c=$('#mcard');c.innerHTML=html+`<div class="mbtn">${btns.map((b,i)=>`<button class="btn ${b[1]}" data-mb="${i}">${b[0]}</button>`).join('')}</div>`;m.hidden=false;
 c.onclick=e=>{const b=e.target.closest('[data-mb]');if(!b)return;m.hidden=true;const f=btns[+b.dataset.mb][2];if(f)f()};c.querySelector('[data-mb]:last-child').focus()}

function tick(){
 appAsk();qCheck();setText($('#cGems'),fmt(S.gems));setText($('#cGold'),fmt(S.gold));setText($('#cEmb'),fmt(S.emb));setText($('#cPts'),String(ptsFree()));
 const isl=Math.floor((S.stage-1)/10),boss=en&&en.boss&&respawn<=0;
 setText($('#stg'),String(S.stage));setText($('#isl'),S.farm?'FARM':boss?'BOSS':`${Math.min(S.wk||0,KN(S.stage))}/${KN(S.stage)}`);setText($('#bPrev'),S.stage>1?String(S.stage-1):'');setText($('#bNext'),String(S.stage+1));$('#bCur').classList.toggle('boss',!!boss);
 const eb=$('#eban');if(en){const col=ELC[en.el];eb.style.setProperty('--e',col);eb.classList.toggle('boss',en.boss);{const f=frN(S.stage),v=f?`New ground +${f}`:'';if(eb.dataset.fr!==v)eb.dataset.fr=v}setText($('#eName'),(en.boss?'Boss · ':'')+en.name);setText($('#eHp'),fmt(Decimal.max(0,en.hp))+' HP');$('#eBar').style.width=pct(clamp(en.hp.div(en.max).toNumber(),0,1));const ei=$('#eIco'),ek=en.boss?'b':'n';if(ei._v!==ek){ei._v=ek;ei.innerHTML=en.boss?IC.shield:IC.sword}}else{setText($('#eHp'),'0 HP');$('#eBar').style.width='0%'}
 $('#bossRow').hidden=!boss;if(boss){setText($('#btime'),Math.max(0,bossLeft).toFixed(1)+' s');$('#bbar').style.width=pct(clamp(bossLeft/bossTime(),0,1))}
 const kn=KN(S.stage),kw=Math.min(S.wk||0,kn);$('#wbar').style.width=pct(S.farm||S.wave>=10?1:kw/kn);setText($('#wtxt'),S.farm?'Farming · boss escaped':S.wave>=10?'Boss fight!':`Kills ${kw} / ${kn}`);
 {const fb=$('#fightBoss');fb.hidden=!S.farm;fb.style.top=UL('season')?'64px':'8px'}
 setText($('#hNm'),CLD.name||'Lantern Warden');
 {/* the profile shows the player's Ledger level and XP once the Ledger exists; before that, the Warden's ×2.5 milestone */
  const lg=UL('ledger')&&S.lg,need=lgNeed(lgCur.L);setText($('#hLv'),'Lv '+(lg?lgCur.L:S.wl));
  $('#hXp').style.width=pct(lg?lgCur.into/need:(S.wl%25)/25);setText($('#hXpT'),lg?`${fmt(lgCur.into)} / ${fmt(need)} XP`:`${25-S.wl%25} lv → ×2.5`);
  const xb=$('#hXb'),tt=lg?'Ledger XP to your next level':'Levels until your tap damage doubles';if(xb.title!==tt)xb.title=tt}
 setText($('#sTap'),fmt(tapDmg(false)));setText($('#sDps'),fmt(dpsN()));setText($('#sGold'),fmt(GOLD(S.stage).mul(goldMul())));setText($('#sGlow'),'×'+fmt(hDmg().mul(hm('heart')).mul(hm('comet'))));
 {const m=oilMax(),o=Math.min(S.oil||0,m);$('#obar').style.width=pct(o/m);setText($('#opct'),`${Math.floor(o)} / ${Math.floor(m)}`)}
 $('#fbar').style.width=pct(S.flare);setText($('#fpct'),Math.floor(S.flare*100)+'%');
 const ab=$('#autoBtn');ab.classList.toggle('lock',!R('lAuto'));ab.classList.toggle('on',!!(R('lAuto')&&S.set.autoSk));
 $('#flareBtn').style.setProperty('--f',pct(S.flare));const fb=$('#flareBtn');fb.disabled=S.flare<1;fb.classList.toggle('ready',S.flare>=1);
 for(const s of SKILLS){const c=document.getElementById('skc-'+s.id);if(!c)continue;const cd=SK[s.id],act=s.id!=='sun'&&B[s.id==='gold'?'gh':s.id]>0;
  setText(c,SKSH[s.id]);setText(document.getElementById('skt-'+s.id),act?Math.ceil(B[s.id==='gold'?'gh':s.id])+'s':cd>0?Math.ceil(cd)+'s':'');c.parentNode.style.setProperty('--c',(cd>0?cd/cdOf(s)*360:0)+'deg');c.parentNode.classList.toggle('on',act);c.parentNode.classList.toggle('pw',(s.id==='sun'?B.spot>0||B.twin>0:act)&&spPow(s.id));const oc=oilCost(s);c.parentNode.classList.toggle('dry',!act&&cd<=0&&(S.oil||0)<oc);setText(document.getElementById('sko-'+s.id),String(oc))}
 // tab dots
 const dots={warden:S.gold.gte(wCost(S.wl))||SKILLS.some(sk=>S.best>=sk.u&&skL(sk)<SKMAX&&S.gold.gte(skCost(sk,skL(sk)))),comp:nestReady()>0||!!pondReady(),tree:ptsFree()>0,rek:advice().ok||(curPool()>=0&&S.emb.gte(discCost()))};
 const gearDot=S.inv.some(p=>p.nw&&!p.sn);dots.gear=gearDot;dots.shop=UL('chest')&&chestLeft()<=0;
 gateUI();lgTick();if(ssOn())ssCheck();{const d=$('#sDot'),n=ssOn()?ssClaimable().length+ssQReady():0;d.hidden=!n||(open&&tab==='season');setText(d,String(n))}{const m=Math.floor(S.wl/25);if(m<wlMs)wlMs=m;else if(m>wlMs){wlMs=m;if(S.wl<=250&&!ATT){const y=gY()-90*K;addFloat(wardX(),y,'Tap damage ×2.5!','#ffcf4a',26);rings.push({x:wardX(),y:y+30*K,r:20*K,life:.8,c:'#ffcf4a'});shake=Math.max(shake,.18);sfx('flare')}}}S.st.wlMax=Math.max(S.st.wlMax||1,S.wl);{let m=0;for(const k in S.sl)if(S.sl[k]>m)m=S.sl[k];if(m>(S.st.slMax||0))S.st.slMax=m}{const r=mRank();if(S.st.mr==null)S.st.mr=r;if(r>S.st.mr){S.st.mr=r;toast(`Tap Mastery rank ${r}! +4% tap damage`)}}
 {const cb=$('#cBtn'),cl=chestLeft();cb.classList.toggle('ready',cl<=0);setText($('#cT'),cl<=0?'Open!':`${Math.floor(cl/36e5)}:${String(Math.floor(cl/6e4)%60).padStart(2,'0')}`)}
 {const qd=$('#qDot'),md=$('#mDot'),qr=UL('quest')?qReady()+wReady()+(loginReady()?1:0):0,ml=UL('quest')?S.mail.length:0;qd.hidden=!qr;setText(qd,String(qr));md.hidden=!ml;setText(md,String(ml));const wk=CLD.u&&UL('order')?nfWk():0,nd=$('#nfDot');const rr=CLD.u&&relReady();nd.hidden=!wk&&!rr;setText(nd,wk?String(wk):'!');const n=qr+ml+(NF.s&&wk>=NF.s.cap?1:0),dd=$('#menuDot');dd.hidden=!n;setText(dd,String(n));$('#menuBtn').classList.toggle('nw',!!$('#qm .hb.nw'))}
 const cnt={shop:'!',gear:'!',warden:'!',comp:String(nestReady()+pondReady()),tree:String(ptsFree()),rek:'!'};
 for(const k in dots){const d=document.getElementById('dot-'+k);if(d){d.hidden=!dots[k]||(open&&tab===k);setText(d,cnt[k])}}
 for(const f of UP)f();
}

