// Wickstorm full-game pacing model. Runs inside the game page (render loop off) and uses the game's own formulas.
// Player profile is in P below. Everything not listed there comes straight from the game code.
(()=>{
const W=WT,S0=()=>WS.S,Dc=x=>new Decimal(x);
W.SPAVG=1;if(window.PACE_OPTS&&PACE_OPTS.frx)W.setFRX(PACE_OPTS.frx);// v64: spells count at their average uptime (casting limited by Oil)
const P=window.PACE_P=Object.assign({
 tps:4,            // taps per second while active
 hoursPerDay:2,    // active play per day; the rest is offline
 farmMax:300,      // seconds a player farms at a boss wall before Rekindling
 shardsPerHour:6,  // expedition + egg-dupe shards per active hour, shared by the 5 in the team
 nfLevelsPerWeek:3,// Order Nightfall levels gained per week (game caps at 5)
 own:[[0,0],[20,1],[60,2],[150,3],[400,4],[1200,5]], // best stage at which each rarity is owned
},window.PACE_OPTS||{});
const st={t:0,day:0,run:0,log:[],mile:{},lastDay:0,share:null};
window.PACE_ST=st;
const S=()=>WS.S;
// ---------- player choices ----------
function ownUpdate(){const s=S();let ch=false;W.COMPS.forEach((c,i)=>{const r=W.CR[i];const need=(P.own.find(x=>x[1]===r)||[1e9])[0];if(s.best>=need&&!s.own[c.id]){s.own[c.id]=1;if(!(s.cl[i]>0))s.cl[i]=1;ch=true}});
 if(ch)pickForm()}
// team = the 6 companions with the most damage on their own right now (bond pairs ignored)
function pickForm(){const s=S(),f0=s.form;const sc=W.COMPS.filter(c=>s.own[c.id]).map(c=>{s.form=[c.id];return[c.id,W.dps(null,false).toNumber()]});s.form=sc.sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0])}
function starsUpdate(dtH){const s=S();const f=s.form.slice(0,5);for(const id of f){const c=s.cx[id]||(s.cx[id]={st:0,sh:0,bx:0});c.sh+=P.shardsPerHour*dtH/5;while(c.st<5&&c.sh>=W.STAR_NEED[c.st]){c.sh-=W.STAR_NEED[c.st];c.st++}}}
const power=boss=>W.tapDmg(boss).mul(P.tps).add(W.dps(null,boss)).add(W.spellDps(boss));
const objective=()=>{const d=power(true).add(power(false));return d.max(1e-300).log10()+0.45*W.goldMul().max(1e-300).log10()};
// Gold buys: bulk-raise everything to a shared price cap (log-space binary search), then finish cheapest-first
function goldItems(){const s=S(),it=[{c:L=>W.wCost(L),L:s.wl,set:L=>s.wl=L,max:1e12}];W.COMPS.forEach((c,i)=>{if(s.own[c.id])it.push({c:L=>W.compCost(i,L),L:s.cl[i],set:L=>s.cl[i]=L,max:W.capOf(i)})});
 if(P.spells!==0)for(const sk of W.SKILLS)if(s.best>=sk.u)it.push({c:L=>W.skCost(sk,L),L:W.skL(sk),set:L=>s.sl[sk.id]=L,max:9999});return it.filter(x=>x.L<x.max)}
function buyGold(){const s=S();{let m=0;for(const k in s.sl)if(s.sl[k]>m)m=s.sl[k];if(m>(s.st.slMax||0))s.st.slMax=m}
 for(let pass=0;pass<3;pass++){const it=goldItems();if(!it.length||s.gold.lte(0))break;const lb=s.gold.ln();
  const info=it.map(x=>{const c0=x.c(x.L);return{x,l0:c0.ln(),g:Math.max(.02,x.c(x.L+1).ln()-c0.ln())}});const minL=Math.min(...info.map(i=>i.l0));
  if(lb-minL<Math.log(2000))break;
  const plan=X=>{let tot=0;const out=info.map(i=>{if(i.l0>X)return 0;let n=Math.min(Math.floor((X-i.l0)/i.g)+1,i.x.max-i.x.L);const last=i.l0+(n-1)*i.g;tot+=Math.exp(last-lb)/(1-Math.exp(-i.g));return n});return{tot,out}};
  let lo=minL,hi=lb;for(let k=0;k<50;k++){const m=(lo+hi)/2;if(plan(m).tot<=.85)lo=m;else hi=m}
  plan(lo).out.forEach((n,k)=>{if(n<2)return;const i=info[k],n2=n-1,r=Math.exp(i.g);const c=i.x.c(i.x.L+n2-1).mul(r).sub(i.x.c(i.x.L)).div(r-1).max(0);if(s.gold.gte(c)){s.gold=s.gold.sub(c);i.x.set(i.x.L+n2)}})}
 for(let n=0;n<400;n++){let bc=null,bx=null;for(const x of goldItems()){const k=x.c(x.L);if(!bc||k.lt(bc)){bc=k;bx=x}}if(!bx||s.gold.lt(bc))break;s.gold=s.gold.sub(bc);bx.set(bx.L+1)}}
function spendEmbers(){const s=S();s.hd=s.hd||{};s.hsp=s.hsp||{};for(let g=0;g<300000;g++){const dc=W.discCost(),cp=W.curPool();
  if(cp>=0&&s.emb.gte(dc)){const left=W.HEIR.filter(x=>x.p===cp&&!s.h[x.id]&&!s.hb[x.id]);const x=left[Math.floor(Math.random()*left.length)];s.hd[x.id]=dc.toString();s.emb=s.emb.sub(dc);s.h[x.id]=1;continue}
  if(bulkHeir())continue;
  let best=null,bc=null;const ok=heirOK();for(const id in s.h){const x=W.HI[id];if(!ok(id)||(x.max&&s.h[id]>=x.max))continue;const k=W.hCost(x,s.h[id]);if(!bc||k.lt(bc)){bc=k;best=id}}
  if(!best||s.emb.lt(bc))break;s.emb=s.emb.sub(bc);s.h[best]++;s.hsp[best]=Dc(s.hsp[best]||0).add(bc).toString()}}
// big budgets: raise every heirloom up to one shared price cap X (binary search in log space), then finish greedily
const BOSSH=new Set(['gaunt','skull',...(W.HFX.boss||[])]),NORMH=new Set(['hunt',...(W.HFX.norm||[])]);
function heirOK(){const q=W.bossMul().div(W.normMul()).log10();return id=>!(q>1&&BOSSH.has(id))&&!(q<-1&&NORMH.has(id))}
function bulkHeir(){const s=S(),ok=heirOK();const ids=Object.keys(s.h).filter(id=>ok(id)&&!(W.HI[id].max&&s.h[id]>=W.HI[id].max));if(!ids.length)return false;
 const lb=s.emb.ln();const info=ids.map(id=>{const x=W.HI[id],c0=W.hCost(x,s.h[id]),c1=W.hCost(x,s.h[id]+1);return{id,x,L:s.h[id],l0:c0.ln(),g:Math.max(.05,c1.ln()-c0.ln())}});
 const minL=Math.min(...info.map(i=>i.l0));if(lb-minL<Math.log(1e4))return false;
 const plan=X=>{let tot=0;const out=[];for(const i of info){if(i.l0>X){out.push(0);continue}let n=Math.floor((X-i.l0)/i.g)+1;if(i.x.max)n=Math.min(n,i.x.max-i.L);out.push(n);const last=i.l0+(n-1)*i.g;tot+=Math.exp(last-lb)/(1-Math.exp(-i.g))}return{tot,out}};
 let lo=minL,hi=lb;for(let k=0;k<60;k++){const m=(lo+hi)/2;if(plan(m).tot<=.9)lo=m;else hi=m}
 const {out}=plan(lo);let any=false;info.forEach((i,k)=>{const n=out[k];if(n>1){const n2=n-1;let c=new Decimal(0);// exact-ish: sum by geometric approx of real prices
   const cl=W.hCost(i.x,i.L+n2-1),cf=W.hCost(i.x,i.L);const r=Math.exp(i.g);c=cl.mul(r).sub(cf).div(r-1);if(s.emb.gte(c)){s.emb=s.emb.sub(c);s.h[i.id]+=n2;s.hsp[i.id]=new Decimal(s.hsp[i.id]||0).add(c).toString();any=true}}});
 return any}
function spendTree(){const s=S();for(let g=0;g<400;g++){if(W.ptsFree()<=0)break;const L=s.tree.l[s.tree.a];const base=objective();let best=null,bv=-1e9,cheap=null,cc=1e9;
  for(const id in W.NODE){const n=W.NODE[id];if(P.only&&!P.only.includes(n.tree))continue;const ns=W.nodeState(n);if(ns.lock||ns.full||!ns.can)continue;const c=W.lvCost(n,L[id]||0);
   L[id]=(L[id]||0)+1;W.gDirty();const v=(objective()-base)/c;L[id]--;if(!L[id])delete L[id];if(v>bv){bv=v;best=id}if(c<cc){cc=c;cheap=id}}
  const pick=bv>1e-6?best:cheap;if(!pick)break;L[pick]=(L[pick]||0)+1}W.gDirty()}
function pickStyle(){const s=S();if(s.best<500)return;let best='none',bv=-1e9;for(const y of W.STYLES){s.style=y.id;const v=objective();if(v>bv){bv=v;best=y.id}}s.style=best}
function gearDrop(){const s=S();const p=W.genPiece(W.rollG(),null,Math.max(1,Math.floor(s.stage/10)));W.addPiece(p);const E=W.geq();const cu=E[p.s]!=null&&s.inv.find(q=>q.u===E[p.s]);
 if(!cu||W.pScore(p)>W.pScore(cu))E[p.s]=p.u;s.inv=s.inv.filter(q=>Object.values(E).includes(q.u));W.gDirty()}
// ---------- clock ----------
function pass(sec){st.t+=sec;const s=S();starsUpdate(sec/3600);
 while(st.t/3600>=(st.day+1)*P.hoursPerDay){st.day++;// one day: offline gold, weekly Nightfall
  W.offline((24-P.hoursPerDay)*3600);document.getElementById('modal').hidden=true;
  if(st.day%7===0){s.nf=s.nf||{};s.nf.ol=(s.nf.ol||0)+P.nfLevelsPerWeek;s.nf.ward=Math.min(10,(s.nf.ward||0)+1)}}}
// ---------- one stage ----------
// one stage with the real numbers: normal enemies have random elements (+27% HP by the end of the stage), the boss has the stage's element, 7x HP and the +27%
function stageTry(){const s=S(),t=s.stage,hp=W.HP(t),kn=W.KN(t);
 const tapN=W.tapDmg(false),tapB=W.tapDmg(true),hpN=hp.mul(1.135),dN=W.dps(null,false),spN=W.spellDps(false);
 // Overkill 2.0: leftover damage flows into the next enemies 1:1, so a hit worth T enemies kills T of them (one respawn gap per hit)
 const T=tapN.div(hpN).toNumber(),Dd=dN.mul(.25).div(hpN).toNumber();
 let kps=1/(hpN.div(tapN.mul(P.tps).add(dN).add(spN)).toNumber()+.22);
 if(T>=1)kps=Math.max(kps,Math.min(kn,Math.floor(T))/(.22+1/P.tps));
 if(Dd>=1)kps=Math.max(kps,Math.min(kn,Math.floor(Dd))/(.22+1/60));
 const gk=W.GOLD(t).mul(W.goldMul());const tN=kn/kps;
 const hb=hp.mul(7*1.27),dpB=W.dps(null,true),dB=tapB.mul(P.tps).add(dpB).add(W.spellDps(true));let tB=hb.div(dB).toNumber();
 const hit=Decimal.max(tapB,dpB.mul(.25)),rk=W.rampK?W.rampK(hit.div(hb).log10()):0;if(hit.gte(hb))tB=Math.min(tB,1/P.tps);
 return{kn,kps,gk,tN,tB,rk,ok:tB<=W.bossTime(),gb:gk.mul(6*W.RX('gBounty')*W.gm('goldB'))}}
function newBest(){const s=S();if(s.stage>s.maxStage)s.maxStage=s.stage;if(s.stage>s.best){s.best=s.stage;spendTree();pickStyle();for(const m of[100,200,300,500,750,1000,1500,2000,2500,3000,4000,5000,7500,10000,15000,20000,30000,50000,75000,100000])if(s.best>=m&&st.mile[m]==null)st.mile[m]=+(st.t/3600).toFixed(1)}}
function playRun(){const s=S();let farm=0,stuck=0,peak=-Infinity;const t0=st.t,s0=s.stage;
 buyGold();
 for(let i=0;i<2e6;i++){ownUpdate();const r=stageTry();
  if(P.dbg&&farm===0&&r.tN>120)console.log('slow',s.stage,Math.round(r.tN),r.kn,r.kps.toFixed(3),Math.round(r.tB),r.ok);
  // a stage that would take over 20 min counts as a wall: no player waits that long (the Embers-rate rule alone never fires there)
  if(r.tN>(P.slowMax||1200)){r.ok=false;r.tN=P.slowMax||1200;r.kn=Math.min(r.kn,Math.floor(r.kps*r.tN))}
  if(farm===0){pass(r.tN);s.gold=s.gold.add(r.gk.mul(r.kn));W.bondGain(r.kn);buyGold()}
  if(r.ok){if(s.stage%10===0)pickForm();pass(r.tB+.22);s.gold=s.gold.add(r.gb);W.bondGain(5);if(Math.random()<.25)gearDrop();buyGold();
   s.stage++;farm=0;newBest();
   if(r.rk){s.gold=s.gold.add(r.gk.mul(r.kn).add(r.gb).mul(r.rk));s.stage+=r.rk;st.ramp=(st.ramp||0)+r.rk;newBest()}
   if(P.stopAt&&s.best>=P.stopAt)return'stop';if(P.tStop&&st.t>=P.tStop)return'stop';
   {const e=W.runEmb();if(e.gt(0)){const rate=e.ln()-Math.log(Math.max(60,st.t-t0));if(rate>peak)peak=rate;else if(st.t-t0>300&&rate<peak+Math.log(P.rekAt||.8))return{t0,s0,top:s.maxStage}}}
   continue}
  // boss wall: farm in 30 s chunks
  const chunk=30;pass(chunk+W.bossTime());// the failed boss attempt costs its full timer
 s.gold=s.gold.add(r.gk.mul(r.kps*chunk));W.bondGain(Math.round(r.kps*chunk));buyGold();farm+=chunk;
  if(P.dbg&&farm%300===0)console.log("farm",s.stage,farm,st.t/3600,fmt(s.gold),r.tB,W.bossTime());if(farm>=P.farmMax){if(W.runEmb().gt(0))return{t0,s0,top:s.maxStage};if(farm>=P.farmMax*12)return{t0,s0,top:s.maxStage,stuck:1}}}}
window.PACE_STEP=()=>{const s=S();const r=playRun();if(r==='stop')return{done:1};st.run++;
 const tap=W.tapDmg(true).mul(P.tps),cd=W.dps(null,true);const share=tap.div(tap.add(cd)).toNumber();
 const e=W.runEmb();if(P.dbg)console.log("rek",s.maxStage);W.rekindle(true);if(P.dbg)console.log("emb");spendEmbers();if(P.dbg)console.log("tree");ownUpdate();pickStyle();spendTree();if(P.dbg)console.log("done");
 const row={run:st.run,h:+(st.t/3600).toFixed(1),runMin:Math.round((st.t-r.t0)/60),from:r.s0,to:r.top,best:s.best,emb:fmt(e),heir:Object.keys(s.h).length,lv:Object.values(s.h).reduce((a,b)=>a+b,0),pts:W.ptsTotal(),style:s.style,tapShare:Math.round(share*100),stars:s.form.slice(0,5).map(id=>(s.cx[id]||{st:0}).st).join(''),nf:(s.nf&&s.nf.ol)||0,stuck:r.stuck||0,dps:W.dps(null,false).log10().toFixed(0),tap:W.tapDmg(false).log10().toFixed(0),bossX:W.dps(null,true).div(W.dps(null,false).max(1e-300)).log10().toFixed(1),cl:s.cl.filter(x=>x>0).join('/'),trees:W.TREES.map(t=>t.id+W.TREES.find(x=>x===t).nodes.reduce((a,n)=>a+(s.tree.l[s.tree.a][n.id]||0),0)).join(' '),form:s.form.slice(0,5).join(',')};
 st.log.push(row);return row};
// probe: how far could this account get with k× one Rekindle's Embers extra? (restores the state afterwards)
window.PACE_PROBE=(ks)=>{const s=S(),snap=JSON.stringify(s),W2=W;const out={};
 const reach=()=>{const keep=JSON.stringify(S());let lo=1,hi=Math.max(2,S().best);const ok=t=>{WS.load(JSON.parse(keep));const s=S();s.stage=t;s.wl=1;s.cl=s.cl.map(x=>x>0?1:0);s.gold=W.GOLD(t).mul(W.goldMul()).mul(600);buyGold();pickForm();const r=stageTry();return r.ok&&r.tN+r.tB<=120};
  while(ok(hi)&&hi<1e7)hi*=2;lo=Math.floor(hi/2);if(!ok(lo))lo=1;while(hi-lo>1){const m=Math.floor((lo+hi)/2);if(ok(m))lo=m;else hi=m}WS.load(JSON.parse(keep));return lo};
 for(const k of ks){WS.load(JSON.parse(snap));const s=S();s.emb=s.emb.add(W.embersFor(s.best).mul(k));spendEmbers();const hd=W.hDmg().log10(),lv=Object.values(S().h).reduce((a,b)=>a+b,0);const rr=reach();out[k]={reach:rr,heir:Object.keys(S().h).length,hDmg:+hd.toFixed(1),lv,emb:S().emb.log10().toFixed(1)}}
 WS.load(JSON.parse(snap));{const s=S(),t=s.best;s.stage=t;s.wl=1;s.cl=s.cl.map(x=>x>0?1:0);s.gold=W.GOLD(t).mul(W.goldMul()).mul(600);buyGold();pickForm();out.atBest={wl:s.wl,cl:s.form.map(id=>id+':'+s.cl[W.CI[id]]+'/'+W.capOf(W.CI[id])+'★'+((s.cx[id]||{}).st||0)).join(' '),tapShare:W.tapDmg(false).mul(P.tps).div(power(false)).toNumber().toFixed(2)}}
 WS.load(JSON.parse(snap));return out};
window.PACE_INT={starsUpdate,ownUpdate,buyGold,pickForm,spendTree,pickStyle,stageTry,power};
})();
