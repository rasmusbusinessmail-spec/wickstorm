// Wickstorm: Wick Ledger: Deeds, Ledger levels, titles, frames, collection book.
/* ---------- Wick Ledger: endless Deeds, Ledger levels, titles, frames and the collection book (v58) ---------- */
const BOOK='<svg viewBox="0 0 24 24"><path d="M4 4.5C4 3.7 4.7 3 5.5 3H11c.6 0 1 .4 1 1v16c0-.6-.4-1-1-1H5.5c-.8 0-1.5-.7-1.5-1.5z" fill="#e0503f" stroke="#3a2414" stroke-width="1.4" stroke-linejoin="round"/><path d="M20 4.5c0-.8-.7-1.5-1.5-1.5H13c-.6 0-1 .4-1 1v16c0-.6.4-1 1-1h5.5c.8 0 1.5-.7 1.5-1.5z" fill="#c23a2c" stroke="#3a2414" stroke-width="1.4" stroke-linejoin="round"/><path d="M6.5 7h3M6.5 10h3M14.5 7h3" stroke="#ffcf4a" stroke-width="1.4" stroke-linecap="round"/><circle cx="16" cy="12.5" r="2.2" fill="#ffcf4a" stroke="#3a2414" stroke-width="1.1"/></svg>';
const nice2=x=>{if(x<10)return Math.round(x);const p=Math.pow(10,Math.floor(Math.log10(x))-1);return Math.round(x/p)*p};
const hLvTot=()=>{let n=0;for(const id in S.h)n+=+S.h[id]||0;return n};
const ssTot=()=>{let n=0;for(const k in S.sbd||{})n+=+S.sbd[k]||0;return n+(S.ss?ssTierOf(S.ss.xp):0)};
const starTot=()=>Object.values(S.cx||{}).reduce((a,c)=>a+(c.st||0),0);
const GEAR_N=SETS.length*SL.length+UNIQ.length;
// a: first target, g: growth per tier (endless); l: fixed list (finite). ids that match the old Goals keep their paid tiers.
const DEEDS=[
 {id:'stage',n:t=>`Reach stage ${fmt(t)}`,ic:()=>FLAG,v:()=>S.best,a:10,g:2},
 {id:'kills',n:t=>`Defeat ${fmt(t)} enemies`,ic:()=>IC.sword,v:()=>S.st.kills||0,a:100,g:3},
 {id:'bosses',n:t=>`Beat ${fmt(t)} bosses`,ic:()=>IC.shield,v:()=>S.st.bosses||0,a:10,g:2.5},
 {id:'taps',n:t=>`Tap ${fmt(t)} times`,ic:()=>NIC.spark,v:()=>S.st.taps||0,a:500,g:3},
 {id:'combo',n:t=>`Reach a ${fmt(t)} tap combo`,ic:()=>NIC.flame,v:()=>S.st.bestCombo||0,l:[25,50,100,200,300,500,750,1000]},
 {id:'mast',n:t=>`Reach Tap Mastery rank ${t}`,ic:()=>IC.up,v:()=>mRank(),l:[5,10,25,50,75,100]},
 {id:'glints',n:t=>`Hit ${fmt(t)} glints`,ic:()=>IC.crit,v:()=>S.st.glints||0,a:50,g:3},
 {id:'flares',n:t=>`Fire ${fmt(t)} Flares`,ic:()=>NIC.flare,v:()=>S.st.flares||0,a:10,g:2.5},
 {id:'spells',n:t=>`Cast ${fmt(t)} spells`,ic:()=>SKI.sun,v:()=>S.st.skills||0,a:10,g:3},
 {id:'moths',n:t=>`Catch ${fmt(t)} golden moths`,ic:()=>NIC.moth,v:()=>S.st.moths||0,a:3,g:2.5},
 {id:'wl',n:t=>`Reach Warden level ${fmt(t)}`,ic:()=>ICO.warden,v:()=>S.st.wlMax||1,a:50,g:2.5},
 {id:'found',n:t=>`Find ${t} companions`,ic:()=>ICO.comp,v:()=>Object.keys(S.own||{}).length,l:[3,6,10,15,COMPS.length]},
 {id:'stars',n:t=>`Earn ${t} companion stars`,ic:()=>IC.up,v:starTot,l:[1,5,10,20,35,55,80,COMPS.length*5]},
 {id:'hatch',n:t=>`Hatch ${fmt(t)} egg${t>1?'s':''}`,ic:()=>eggSvg(EGI.wild),v:()=>S.st.hatch||0,a:1,g:2.5},
 {id:'exps',n:t=>`Finish ${fmt(t)} expedition${t>1?'s':''}`,ic:()=>FLAG,v:()=>S.st.exps||0,a:1,g:2.5},
 {id:'coll',n:t=>`Collect ${t} different gear items`,ic:()=>GEARI,v:gotCount,l:[5,10,20,30,40,50,60,GEAR_N].filter((x,i,a)=>x<=GEAR_N&&a.indexOf(x)===i)},
 {id:'pulls',n:t=>`Summon ${fmt(t)} gear pieces`,ic:()=>ICO.gear,v:()=>S.st.pulls||0,a:10,g:3},
 {id:'rek',n:t=>`Rekindle ${fmt(t)} time${t>1?'s':''}`,ic:()=>ICO.rek,v:()=>S.rek||0,a:1,g:2.2},
 {id:'heir',n:t=>`Discover ${t} heirlooms`,ic:()=>EMBI,v:hFound,l:[3,8,15,25,40,60,80,HEIR.length]},
 {id:'hlv',n:t=>`Own ${fmt(t)} heirloom levels`,ic:()=>EMBI,v:hLvTot,a:25,g:2.5},
 {id:'sp',n:t=>`Spend ${fmt(t)} skill points`,ic:()=>ICO.tree,v:()=>ptsTotal()-ptsFree(),a:4,g:2},
 {id:'fish',n:t=>`Catch ${fmt(t)} fish at the Pond`,ic:()=>NIC.drop,v:()=>S.st.fish||0,a:5,g:2.5},
 {id:'season',n:t=>`Reach ${fmt(t)} Season tiers in total`,ic:()=>IC.clock,v:ssTot,a:10,g:2},
 {id:'qdone',n:t=>`Finish ${fmt(t)} quests`,ic:()=>IC.hour,v:()=>S.st.qdone||0,a:5,g:2.5},
 {id:'time',n:t=>`Play for ${fmt(t)} hour${t>1?'s':''}`,ic:()=>IC.hour,v:()=>(S.st.time||0)/3600,a:1,g:2.5}
];
const DI={};DEEDS.forEach(d=>DI[d.id]=d);
const dTgt=(d,k)=>d.l?d.l[k]:nice2(d.a*Math.pow(d.g,k));
const dMax=d=>d.l?d.l.length:1e9;
const dTier=d=>(S.lg&&S.lg.c[d.id])||0;
const dReach=d=>{const v=d.v();let k=0;while(k<dMax(d)&&k<80&&v>=dTgt(d,k))k++;return k};
// later tiers take far longer (targets grow ×2-3 each), so they pay more
const dXP=k=>Math.round(2*Math.pow(k+1,1.6))*5;
const SGT=[10,20,30,50,75,100];
const dGems=k=>SGT[Math.min(k,SGT.length-1)];
const dReady=d=>dTier(d)<dMax(d)&&d.v()>=dTgt(d,dTier(d));
const lgReady=()=>S&&S.lg&&UL('ledger')?DEEDS.filter(dReady).length:0;
// collection book: pages fill as you find things; each entry gives Ledger XP, a full page gives a title and ×2 all damage
const LGP=[
 {id:'comp',n:'Companions',ic:()=>ICO.comp,have:()=>COMPS.filter(c=>S.own[c.id]).length,all:()=>COMPS.length,xp:()=>COMPS.filter(c=>S.own[c.id]).length*20+starTot()*8},
 {id:'heir',n:'Heirlooms',ic:()=>EMBI,have:hFound,all:()=>HEIR.length,xp:()=>hFound()*10},
 {id:'gear',n:'Gear',ic:()=>ICO.gear,have:gotCount,all:()=>GEAR_N,xp:()=>gotCount()*4+SETS.filter(x=>setDone(x.id)).length*20},
 {id:'fish',n:'Fish log',ic:()=>fishSvg(FI.trout),have:()=>FISH.filter(f=>(S.fl||{})[f.id]).length,all:()=>FISH.length,xp:()=>FISH.filter(f=>(S.fl||{})[f.id]).length*15},
 {id:'scarf',n:'Season scarves',ic:()=>scarfSvg('frost'),have:()=>(S.looks||[]).filter(x=>SSI[x]).length,all:()=>SSTH.length,xp:()=>(S.looks||[]).length*40}
];
const pgDone=p=>p.have()>=p.all();
// total XP of the first c tiers, so the Ledger pays exactly what each Deed shows
const DXC=[0];for(let k=0;k<200;k++)DXC.push(DXC[k]+dXP(k));
const lgXP=()=>{let x=0;for(const d of DEEDS)x+=DXC[Math.min(dTier(d),200)];for(const p of LGP)x+=p.xp();return x};
const lgNeed=L=>50+15*L;
const lgLvOf=x=>{let L=0;while(x>=lgNeed(L)){x-=lgNeed(L);L++}return{L,into:x}};
const lgDmg=()=>S&&S.lg?Math.pow(1.04,S.lg.lv||0)*Math.pow(2,S.lg.pg||0):1;
const lgGold=()=>S&&S.lg?1+.02*(S.lg.lv||0):1;
const LGF=[{lv:0,n:'Oak'},{lv:5,n:'Bronze'},{lv:12,n:'Silver'},{lv:20,n:'Gold'},{lv:30,n:'Starlit'},{lv:45,n:'Ember'},{lv:60,n:'Aurora'}];
const lgFi=L=>{let i=0;LGF.forEach((f,k)=>{if(L>=f.lv)i=k});return i};
const TITLES=[
 {id:'wick',n:'Wickling',lv:0},{id:'lamp',n:'Lamplighter',lv:3},{id:'cand',n:'Candlewright',lv:6},{id:'scout',n:'Ember Scout',lv:10},{id:'keep',n:'Flamekeeper',lv:15},
 {id:'storm',n:'Stormwalker',lv:20},{id:'lord',n:'Lanternlord',lv:27},{id:'star',n:'Starwarden',lv:35},{id:'dusk',n:'Duskbinder',lv:45},{id:'sage',n:'Hearthsage',lv:55},{id:'eter',n:'Eternal Flame',lv:70},
 {id:'beast',n:'Beastfriend',pg:'comp',r:'Fill the Companions page'},{id:'heirk',n:'Heirloom Keeper',pg:'heir',r:'Fill the Heirlooms page'},{id:'smith',n:'Master Smith',pg:'gear',r:'Fill the Gear page'},{id:'seas',n:'Seasoned',pg:'scarf',r:'Collect all 4 season scarves'},{id:'pondm',n:'Pond Master',pg:'fish',r:'Fill the Fish log'},
 {id:'hands',n:'Thousand Hands',ok:()=>(S.st.taps||0)>=1e6,r:'Tap 1M times'},{id:'bossb',n:'Bossbreaker',ok:()=>(S.st.bosses||0)>=1e4,r:'Beat 10K bosses'},{id:'phx',n:'Phoenix',ok:()=>(S.rek||0)>=100,r:'Rekindle 100 times'},{id:'angl',n:'Angler',ok:()=>(S.st.fish||0)>=100,r:'Catch 100 fish'}
];
const TI={};TITLES.forEach(t=>TI[t.id]=t);
const tOk=t=>t.pg?pgDone(LGP.find(p=>p.id===t.pg)):t.ok?t.ok():(S.lg.lv||0)>=t.lv;
const tReq=t=>t.r||`Ledger level ${t.lv}`;
const lgTitle=()=>{const t=TI[S.lg&&S.lg.t];return t&&tOk(t)?t:[...TITLES].reverse().find(x=>x.lv!=null&&tOk(x))};
// old Goals: tiers they already paid count as claimed here (XP yes, no second Starglass)
const ACH0={stage:[10,25,50,100,150,200,300,500],kills:[100,1000,5000,20000,100000,500000],taps:[1000,10000,50000,200000,1000000],bosses:[10,50,200,1000,5000],glints:[100,1000,5000,25000],flares:[10,100,500,2000],moths:[3,20,100,400],rek:[1,5,20,50,100],hatch:[1,10,50,200,500],coll:[5,10,20,30,40,50],wl:[50,200,500,1000,2500],found:[3,6,10,15,22],combo:[25,50,100,200,300],mast:[5,10,25,50,100],stars:[1,5,10,20,40],exps:[1,10,50,200,500],sp:[4,10,20,40,80]};
function lgInit(){if(S.lg&&S.lg.c)return;S.lg={c:{},t:'',lv:0,pg:0};const A=S.ach||{};
 for(const id in ACH0){const n=A[id]|0;if(!n||!DI[id])continue;const T0=ACH0[id][Math.min(n,ACH0[id].length)-1],d=DI[id];let k=0;while(k<dMax(d)&&k<80&&dTgt(d,k)<=T0)k++;S.lg.c[id]=k}
 const {L}=lgLvOf(lgXP());S.lg.lv=L;S.lg.pg=LGP.filter(pgDone).length}
let lgT=0,lgCur={L:0,into:0};
function lgTick(){if(!S.lg)lgInit();if(Date.now()-lgT<1000)return;lgT=Date.now();
 const {L,into}=lgLvOf(lgXP());lgCur={L,into};const pg=LGP.filter(pgDone).length,L0=S.lg.lv||0,pg0=S.lg.pg||0;
 if(L!==L0||pg!==pg0){S.lg.lv=L;S.lg.pg=pg;dirty=true;
  // full celebration only while the Ledger is open (after a claim); mid-fight it is a toast so play is not interrupted
  if(UL('ledger')&&(L>L0||pg>pg0)){if(open&&tab==='ledger')lgCelebrate(L0,L,pg>pg0?LGP.filter(pgDone).slice(pg0):[]);else{sfx('flare');toast(pg>pg0?'Ledger page complete! ×2 all damage':`Ledger level ${L}! ×1.04 all damage`)}}}
 legScan();
 {const tt=lgTitle();if(tt&&S.lg.s!==tt.id)S.lg.s=tt.id}
 const dt=$('#lgDot');if(dt){const n=lgReady();dt.hidden=!n;setText(dt,String(n))}
 const me=$('#meBtn');if(me){const f='f'+lgFi(S.lg.lv||0);if(me.dataset.f!==f){if(me.dataset.f)me.classList.remove(me.dataset.f);me.dataset.f=f;me.classList.add('lgf',f)}}}
function lgCelebrate(L0,L,pages){const nt=TITLES.filter(t=>t.lv!=null&&t.lv>L0&&t.lv<=L),nf=LGF.filter(f=>f.lv>L0&&f.lv<=L);sfx('flare');buzz(40);
 modal(`<div class="lg-up"><div class="lg-burst"></div><div class="lg-ring f${lgFi(L)}">${WPOR}</div><small>Wick Ledger</small><h2>${L>L0?`Level ${L}!`:'Page complete!'}</h2>
  <div class="lg-gain">${L>L0?`<span><b>×${(Math.pow(1.04,L-L0)).toFixed(2)}</b> all damage</span><span><b>+${2*(L-L0)}%</b> Gold</span>`:''}${pages.map(p=>`<span><b>×2</b> all damage · ${p.n} page</span>`).join('')}</div>
  ${nt.length||nf.length||pages.length?`<p class="lg-new">${[...nt.map(t=>`New title: <b>${t.n}</b>`),...pages.map(p=>{const t=TITLES.find(x=>x.pg===p.id);return`New title: <b>${t.n}</b>`}),...nf.map(f=>`New frame: <b>${f.n}</b>`)].join('<br>')}</p>`:''}</div>`,[['Nice!','',null]])}
function lgClaim(ids){let xp=0,g=0,n=0;for(const id of ids){const d=DI[id];while(d&&dReady(d)){const k=dTier(d);S.lg.c[id]=k+1;xp+=dXP(k);g+=dGems(k);n++;if(ids.length===1)break}}
 if(!n)return;S.gems+=g;sfx('buy');toast(`+${fmt(xp)} Ledger XP · +${fmt(g)} Starglass`);lgT=0;lgTick();dirty=true;save()}
let lgView='d';
