// Wickstorm: Save/load (save, load, offline), start-up, main loop (frame), test hooks. Loads LAST..
/* ---------- save / load ---------- */
function save(){if(ATT)return;CLD.d=1;S.last=Date.now();try{localStorage.setItem(SAVE_KEY,JSON.stringify(S))}catch(e){}}
function exportCode(){save();return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function load(o){setTimeout(restoreLoot,0);const f=fresh();S=Object.assign(f,o);if(!o.unl){S.unl={};for(const x of UNL)if(S.best>=x.u&&x.id!=='season')S.unl[x.id]=2;if(S.best>1)S.fc=1;if(S.best>=UU.gear)S.fg=1}gearKin();skFix();pondFix();if(S.rb==null&&S.rek>0)S.rb=S.best;gateK=-1;unlQ=[];unlCur=null;unlCard=null;{const u=document.getElementById('unl');if(u)u.hidden=true}setTimeout(unlScan,900);S.gold=D(S.gold);S.emb=D(S.emb);S.embTot=D(S.embTot);S.peak=D(S.peak);if(S.cl)COMPS.forEach((c,i)=>{if(S.own&&S.own[c.id]&&!(S.cl[i]>0))S.cl[i]=1});if(!o.kv){if(S.wave>1&&S.wave<10)S.wk=(S.wave-1)*mpw(S.stage);if(S.wave<10)S.wave=1;S.kv=1}S.st=Object.assign(f.st,o.st||{});S.set=Object.assign(f.set,o.set||{});if(!S.tree||!S.tree.l||!S.tree.v9){if(S.tree&&S.tree.l){S.spNew=1;setTimeout(()=>toast('Skill trees are now Spell Paths! All your points are back to spend.'),1500)};S.tree=fresh().tree}while(S.cl.length<COMPS.length)S.cl.push(0);if(!o.gv2)gearMigrate(o);if(!o.gv3){let w=S.wax||0;for(const p of S.inv){for(let l=0;l<(p.lv||0);l++)w+=waxCost(p.r*4+2,l);p.lv=0}S.fs=(S.fs||0)+Math.floor(w/5);S.wax=0;S.gv3=1;gDirty=1;if(w>0)setTimeout(()=>toast(`Gear upgrades are gone: your Wax became ${fmt(Math.floor(w/5))} Forge Shards`),2200)}if(!S.fd)S.fd={d:'',n:0};gDirty=1;if(!S.sum||!S.sum.w)S.sum=fresh().sum;if(!S.q||!S.q.base)S.q=fresh().q;if(!Array.isArray(S.mail))S.mail=fresh().mail;clMail(o);if(!S.q2||!S.q2.base)S.q2=fresh().q2;if(!S.ach)S.ach={};if(!S.cx)S.cx={};if(!S.sl)S.sl={};if(!S.style||S.best<STY_U)S.style='none';if(S.styF==null)S.styF=1;if(!S.exp)S.exp={};expMigrate();if(S.crates>0){eggs().wild+=S.crates;S.crates=0}if(!S.login)S.login=fresh().login;if(!o.ownv){S.own={};COMPS.forEach(c=>{if(c.u&&S.best>=c.u)S.own[c.id]=1});S.own.pip=1;S.ownv=1;S.crates=S.crates||0;if(S.best>1)S.fc=1}if(!S.h)S.h={};if(!S.hb)S.hb={};if(!S.att)S.att={};if(!S.hfav)S.hfav={};if(!o.hv2){let back=0;for(const e of ETREE)for(let l=0;l<((o.et||{})[e.id]||0);l++)back+=etCost(e,l);S.emb=D(S.emb).add(back);S.et={};S.hv2=1;if(D(S.embTot).gt(0))setTimeout(()=>toast(`Rekindle was rebuilt: ${fmt(S.emb)} Embers ready to spend on Heirlooms`),1800)}if(!o.hv3){let back=D0,n=0;for(const id in S.h){const h=HI[id],L=S.h[id];if(!h||!(L>1))continue;const b=Decimal.max((1+h.p)*8,hBase(h).mul(.005));
  // shortcut: past 3000 levels the tail is summed as last price ×11 (1/(1-1/1.1)), well under 1% off; only hit by runaway saves
  const top=Math.min(L,3000);for(let l=1;l<top;l++)back=back.add(Decimal.pow(1.1,l).mul(Math.pow(l+1,1.5)).mul(b).ceil());if(L>3000)back=back.add(Decimal.pow(1.1,L-1).mul(Math.pow(L,1.5)).mul(b).mul(11));n+=L-1;S.h[id]=1}
  S.emb=D(S.emb).add(back.floor());S.hsp={};S.hv3=1;if(n)setTimeout(()=>toast(`Heirloom prices changed: ${fmt(n)} levels refunded as ${fmt(back)} Embers. Spend them on Heirlooms in Rekindle.`),2000)}
 en=null;respawn=.2}
function offline(sec){
 sec=Math.min(sec,(8+hv('quilt')+R('gHours'))*3600);if(sec<60)return;
 const d=dpsN();if(!d.gt(0))return;
 const kps=Math.min(d.div(HP(S.stage)).toNumber(),4);const gm=hm('lamp').mul(hm('root')).mul(hx('gold')).mul(RX('gRoot')*RX('gMidas')*(res('w',3)?1.5:1)*RX('kGold'));
 const g=GOLD(S.stage).mul(gm).mul(kps*sec*.5*offMul());if(g.lt(1))return;S.gold=S.gold.add(g);
 const h=Math.floor(sec/3600),m=Math.floor(sec%3600/60);
 modal(`<h2>Welcome back</h2><p>Your companions kept the light burning for ${h?h+' h ':''}${m} min.</p><div class="big">+${fmt(g)} Gold</div>`,[['Collect','',null]]);
}
if(ATT)attractStart();else try{const raw=localStorage.getItem(SAVE_KEY);if(raw){load(JSON.parse(raw));offline((Date.now()-S.last)/1000)}}catch(e){}
let hiddenAt=0;
document.addEventListener('visibilitychange',()=>{if(ATT)return;if(document.hidden){hiddenAt=Date.now();save()}else if(hiddenAt){offline((Date.now()-hiddenAt)/1000);hiddenAt=0}});
addEventListener('pagehide',save);

/* ---------- loop ---------- */
setTimeout(()=>{if(!ATT&&UL('quest')&&loginReady()&&$('#modal').hidden&&$('#sumx').hidden)loginModal()},1600);setTimeout(unlScan,900);
$('#mePor').innerHTML=WPOR.replace('class="por"','class="por" style="width:100%;height:100%;border:0;border-radius:7px"');$('#siTap').innerHTML=IC.sword;$('#siDps').innerHTML=IC.paw;
buildTabs();buildSkills();resize();
let last=performance.now(),uiT=0;
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;update(dt);if(W>0)draw();uiT-=dt;if(dirty)renderPanel();else if(uiT<=0){uiT=.2;tick()}requestAnimationFrame(frame)}
requestAnimationFrame(frame);
if(!ATT&&!S.st.taps)setTimeout(()=>toast('Tip: tap the sparkles on enemies for big crits!'),8000);

if(!ATT){try{history.replaceState(null,'',location.href.split('#')[0])}catch(e){}const w=()=>{if(sbGet())sbBoot();else if(document.getElementById('sbjs'))setTimeout(w,500)};w()}
window.WEV=x=>eval(x);// test hook: read game internals (state is already open through WS.S)
window.WLG={ORD,CLD,DEEDS,dReach,dTier,dReady,lgXP,lgLvOf,lgClaim,lgTick,lgInit,lgDmg,lgGold,LGP,lgReady};
window.WSS={ssXP,ssTierOf,ssClaimable,ssClaim,ssQs,ssQp,ssTh,ssNum,LB,go:t=>{tab=t;open=true;dirty=true;buildTabs()},dirty:()=>{dirty=true},save};
window.WT={rampK,kinFx,ROLE,ROLES,SYN,ldPow,pityLeft,pityPick,eggPool,eggPick,get CLD(){return CLD},dps,discCost,hFound,curPool,HEIR,hDmg,embersFor,rekStart,bossTime,hCost,HI:typeof HI!=="undefined"?HI:null,NODE,lvCost,NFB,nfImg,compCost,wCost,tapDmg,dpsN,HP,GOLD,goldMul,capOf,CR,rollG,mainVal,MV,MAINW,COMPS,CR,TK,RF,SPEC,CI,genPiece,eggPick,hatch,nestPut,EGGS,eggs,nests,set dirty(v){dirty=v},set cView(v){cView=v},dropLoot,collectLoot,get lootFx(){return lootFx},lootPos,genPiece,STAR_NEED,ptsFree,ptsTotal,nodeState,STYLES,addPiece,geq,pScore,offline,KN,RX,gm,bondGain,runEmb,rekindle,gDirty:()=>{gDirty=1},HFX,setFRX,skCost,SKILLS,skL,spellDps,upt,oilF,set SPAVG(v){SPAVG=v},get SPAVG(){return SPAVG},TREES,bossMul,normMul,nextBossEl,EL,hm,hx,hv,hs,compMul,glob,tapBase,hSlack,hTgt};window.WS={get S(){return S},load,offline,update,tapAt,fireFlare,castSkill,rekindle,enPos,get en(){return en},get glints(){return glints},dpsN,tapDmg,wB,cB,embersFor,advice,treeClick,ptsFree,buildSkills,
 buyW(){const b=bulk(wCost,S.wl,S.gold,'max');if(!b.short&&b.n){S.gold=S.gold.sub(b.cost);S.wl+=b.n}},buyC(i){const b=bulk(L=>compCost(i,L),S.cl[i],S.gold,'max',capOf(i)-S.cl[i]);if(!b.short&&b.n){S.gold=S.gold.sub(b.cost);S.cl[i]+=b.n}}};
