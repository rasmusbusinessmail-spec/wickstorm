// Wickstorm: Kindred 2.0: roles, Leader, synergies, team presets, awakening, egg pity.
/* ---------- Kindred 2.0 (v59): roles, Leader, role pairs, named synergies, team presets, awakening. Elements no longer affect anything. ---------- */
const ROLES={
 str:{n:'Striker',c:'#e0503f',ic:()=>IC.sword,k:'comp',pv:.4,lead:'companion damage',pair:'companion damage'},
 grd:{n:'Guardian',c:'#3d8fe0',ic:()=>IC.shield,k:'boss',pv:.4,lead:'boss damage, +2 s boss timer',pair:'boss damage'},
 mys:{n:'Mystic',c:'#a35be0',ic:()=>SKI.sun,k:'skill',pv:.3,lead:'spell power, Oil refills 50% faster',pair:'spell power'},
 sct:{n:'Scout',c:'#d99a17',ic:()=>NIC.coin,k:'gold',pv:.4,lead:'Gold, eggs drop twice as often',pair:'Gold'},
 kin:{n:'Kindler',c:'#ef7a1f',ic:()=>NIC.flame,k:'tap',pv:.4,lead:'tap damage, Flare charges 50% faster',pair:'tap damage'}};
const RL=['str','grd','mys','sct','kin'];
const CROWN='<svg viewBox="0 0 24 16"><path d="M2 14l1.5-10 5 5L12 1l3.5 8 5-5L22 14z" fill="#ffcf4a" stroke="#6b3d12" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10" r="1.6" fill="#dd3b34"/></svg>';
const ROLE={sable:'str',flick:'str',koi:'str',sol:'str',nox:'str',marrow:'grd',bram:'grd',zephra:'grd',tide:'grd',bub:'mys',fen:'mys',rime:'mys',lumen:'mys',quill:'sct',volta:'sct',murk:'sct',glim:'sct',aurum:'sct',pip:'kin',thistle:'kin',cinder:'kin',ash:'kin'};
const SYN=[
 {id:'hearth',n:'Hearthfire',ids:['pip','cinder','ash'],k:'tap',v:1.6},
 {id:'pond',n:'Pond Friends',ids:['bub','flick','murk'],k:'comp',v:1.5},
 {id:'night',n:'Night Watch',ids:['sable','quill','nox'],k:'boss',v:1.6},
 {id:'sky',n:'Sky Pirates',ids:['volta','zephra'],k:'gold',v:1.8},
 {id:'frost',n:'Frostbound',ids:['marrow','rime','fen'],k:'timer',v:3},
 {id:'wild',n:'Wildwood',ids:['thistle','bram'],k:'comp',v:1.4},
 {id:'sun',n:'Sunfire Court',ids:['sol','lumen','koi'],k:'skill',v:1.6},
 {id:'hoard',n:'Golden Hoard',ids:['aurum','glim'],k:'egg',v:1.5},
 {id:'deep',n:'Deep Tide',ids:['tide','murk','koi'],k:'all',v:1.4}];
const KN_TXT={comp:'companion damage',boss:'boss damage',skill:'spell power',gold:'Gold',tap:'tap damage',all:'all damage',egg:'egg drops'};
const synSm=()=>(1+.1*R('kBond'))*(res('k',2)?1.5:1),synV=s=>s.k==='timer'?s.v*synSm():1+(s.v-1)*synSm(),pairV=r=>ROLES[r].pv*(1+.1*R('kBond'))*(res('k',2)?1.5:1);
const synTxt=s=>s.k==='timer'?`+${+synV(s).toFixed(1)} s boss timer`:`×${+synV(s).toFixed(2)} ${KN_TXT[s.k]}`;
const LEG={sol:{d:'Reach stage 1,000',ok:()=>S.best>=1000},ash:{d:'Rekindle 25 times',ok:()=>(S.rek||0)>=25},lumen:{d:'Reach Ledger level 25',ok:()=>!!S.lg&&(S.lg.lv||0)>=25},aurum:{d:'Find 15 other companions',ok:()=>Object.keys(S.own).length>=15}};
const RSEQ=['grd','kin','mys','sct','str'];
const ssRole=n=>RSEQ[(n-1)%RSEQ.length];
const AWK=600;
const awM=i=>cx(COMPS[i].id).aw?3:1;
const RLH={kin:'sala',grd:'pearl',mys:'horn',sct:'veil'};
const rlh=i=>{const k=RLH[ROLE[COMPS[i].id]];return k?hm(k):D(1)};
const ldPow=id=>{const X=cx(id),i=CI[id];return 1+(1+.25*CR[i])*(1+.2*X.st)*(X.aw?1.5:1)*(1+.1*R('kLore'))*(B.storm>0&&R('kEye')?2:1)*(1+hv('scale'))};
let kinC={k:'',v:null};
function kinFx(AF=activeForm()){const k=AF.join(',')+'|'+(AF[0]?cx(AF[0]).st+'/'+(cx(AF[0]).aw|0):'')+'|'+R('kLore')+'/'+R('kBond')+(B.storm>0&&R('kEye')?'E':'')+'|'+hv('scale')+(res('k',2)?'h':'');if(kinC.k===k)return kinC.v;
 const f={comp:1,boss:1,skill:1,gold:1,tap:1,all:1,timer:0,egg:1,oil:1,flare:1,cnt:{},pairs:[],syns:[],lead:null,full:false};
 for(const id of AF){const r=ROLE[id];f.cnt[r]=(f.cnt[r]||0)+1}
 if(AF[0]){const r=ROLE[AF[0]],L=ldPow(AF[0]);f.lead={id:AF[0],r,L};f[ROLES[r].k]*=L;if(r==='grd')f.timer+=2;if(r==='mys')f.oil*=1.5;if(r==='sct')f.egg*=2;if(r==='kin')f.flare*=1.5}
 for(const r of RL)if((f.cnt[r]||0)>=2){const m=1+pairV(r);f[ROLES[r].k]*=m;f.pairs.push(r)}
 if(Object.keys(f.cnt).length>=4){f.all*=1.3;f.full=true}
 for(const s of SYN)if(s.ids.every(id=>AF.includes(id))){f.syns.push(s.id);if(s.k==='timer')f.timer+=synV(s);else f[s.k]*=synV(s)}
 kinC={k,v:f};return f}
// pity: a new companion is guaranteed after this many hatches (or crates) in a row without one
const PITY={wild:8,glow:5,star:3,crate:10,pond:4};
function pityPick(t,pool,pick){const P=S.pity||(S.pity={}),un=pool.filter(id=>!S.own[id]);
 if(un.length&&(P[t]||0)>=PITY[t]-1){P[t]=0;return un[Math.floor(Math.random()*un.length)]}
 const id=pick();P[t]=S.own[id]?(P[t]||0)+1:0;return id}
const eggPool=t=>COMPS.filter((c,i)=>SRC[c.id]==='crate'&&EGI[t].w[CR[i]]>0).map(c=>c.id);
const pityLeft=t=>{const un=(t==='crate'?COMPS.filter(c=>SRC[c.id]==='crate').map(c=>c.id):eggPool(t)).filter(id=>!S.own[id]);return un.length?PITY[t]-((S.pity||{})[t]||0):0};
function legScan(){if(!UL('team'))return;for(const id in LEG)if(!S.own[id]&&LEG[id].ok()){findComp(id);newCompModal(id,`A Legend joins you: ${LEG[id].d}.`);save();return}}
function tpInit(){if(!S.tp)S.tp=[S.form.slice(),[],[]];if(S.tpi==null)S.tpi=0;if(S.tpb==null)S.tpb=-1}
function tpSet(k){tpInit();if(k===S.tpi)return;S.tp[S.tpi]=S.form.slice();S.tpi=k;if(!S.tp[k].filter(id=>S.own[id]).length)S.tp[k]=S.form.slice();S.form=S.tp[k].slice();kinC.k='';sfx('buy');dirty=true;save()}
function tpBoss(){tpInit();S.tp[S.tpi]=S.form.slice();S.tpb=S.tpb>=2?-1:S.tpb+1;kinC.k='';dirty=true;save()}
function makeLeader(id){if(!S.own[id]||isAway(id))return;let f=S.form.filter(x=>x!==id);f.unshift(id);S.form=f.slice(0,slots());kinC.k='';sfx('buy');toast(`${COMPS[CI[id]].n} now leads your team`);dirty=true;save()}
function awaken(id){const X=cx(id);if(X.aw||X.st<5)return;if(X.sh<AWK){toast(`Needs ${AWK} shards`);return}X.sh-=AWK;X.aw=1;kinC.k='';sfx('flare');buzz(60);dirty=true;save();
 modal(`<div class="hnew"><div class="por big awk" style="--e:${RAR[CR[CI[id]]].c}">${portrait(id).replace(/^<div class="por[^"]*"[^>]*>|<\/div>$/g,'')}</div><h2>${esc(COMPS[CI[id]].n)} awakens!</h2><p>×3 damage, and ×1.5 stronger as Leader. Their aura shows in battle.</p></div>`,[['Amazing','',null]])}
function gearKin(){const first=!S.kv2;S.kv2=1;
 // runs on every load: a save written by an older open tab can still carry element stats (el_*), which no longer exist
 const fix=p=>{if(!p)return;if(!ST[p.m])p.m=String(p.m).startsWith('el_')?'compD':(MAINP[p.s]||['allD'])[0];if(p.x){p.x=p.x.filter(x=>ST[x[0]]);if(first)for(const x of p.x)if(x[0]==='crateC')x[1]=+(x[1]*.1).toFixed(3)}};
 (S.inv||[]).forEach(fix);(S.loot||[]).forEach(it=>it.k==='gear'&&fix(it.p));if(S.deals&&S.deals.list)S.deals.list.forEach(d=>fix(d.p))}
const cDps=i=>ms(S.cl[i]).mul(COMPS[i].b*S.cl[i]*starMul(i)*bondMul(i));
function dps(ee,boss){let s=D0;for(const id of activeForm()){const i=CI[id];s=s.add(cDps(i).mul(rlh(i)).mul(ssMul(i)*awM(i)))}return s.mul(compMul()).mul(glob()).mul(tgtMul(boss))}
const dpsN=()=>dps(null,false);
const tapBase=()=>wTap(S.wl).mul(hm('crown')).mul(hm('cloak')).mul(hm('knuck')).mul(hx('tap')).mul(spA('still',()=>spw(SKD('still')).mul(hm('bowl')).add(1))).mul(glob()).mul((1+.08*trk('tap'))*(res('f',0)?1.5:1)*(res('f',3)?3:1)*(1+(.04+hv('tome'))*mRank())*styM('t')*kinFx().tap*RX('fRoot')*gMul('w')*relM('flame')*spA('rain',()=>RX('fDance')));
const tapDmg=boss=>tapBase().add(dpsN().mul(.05+.01*R('fHands'))).mul(tgtMul(boss));
const critCh=()=>.03+gs('critC')/100+.01*trk('crit')+hv('whet')+.02*R('fCrit')+.01*Math.floor(mRank()/10);
const glintMul=()=>hm('prism').mul(hx('glint')).mul(spA('frenzy',()=>spw(SKD('frenzy')).mul(.5).add(1))).mul(4*(1+.15*trk('glint'))*(res('f',2)?2:1)*RX('fSpark')*gX('w',0));
const skPow=()=>hm('sunst').mul(hx('skill')).mul((sty('ward')?10:1)*(1+.1*trk('skill'))*RX('lPow')*(res('l',2)?1.5:1)*gX('c',1)*kinFx().skill);
const goldMul=()=>hm('lamp').mul(hm('root')).mul(hx('gold')).mul(spA('gold',()=>spw(SKD('gold')).sqrt().mul(R('gAgeM')?4:2).mul(hm('dial')))).mul((1+.15*trk('gold'))*(res('g',0)?1.5:1)*(res('g',3)?3:1)*gX('w',1)*RX('gRoot')*RX('gMidas')*(res('w',3)?1.5:1)*RX('kGold')*styM('g')*lgGold()*kinFx().gold);
const bossTime=()=>30+kinFx().timer+2*trk('timer')+2*R('gFuse')+hv('glass')+(res('h',1)?3:0);
const cdOf=s=>s.cd*(1-gs('cdR')/100)*(1-hv('taper'))*(1-.05*Math.min(10,Math.floor((skL(s)-1)/4)))*(sty('ward')?.7:1)*(1-.02*R('lRoot'))*Math.max(.5,1-.03*trk('cd'))*(s.id==='gold'&&R('gAgeM')?.5:1);
const durOf=s=>(s.dur+({rain:R('fRain'),storm:R('kCloud'),gold:2*R('gLong'),still:R('hHeld')}[s.id]||0))*gm('durS')*hm('lwick')*(sty('ward')?1.5:1)*(1+.1*R('lBurn'));
const compCost=(i,L)=>Decimal.pow(1.095,Math.max(0,L-100)).mul(COMPS[i].c*(1+Math.min(1,Math.max(0,L-1)/100))*Math.pow(1.08,Math.min(L,100))*(1-hv('purse')));
const offMul=()=>gm('goldO')*RX('gIdle')*(res('g',2)?1.5:1)*(1+.25*hv('quilt'))*(1+hs('offl'))*(res('w',0)?1.5:1);
const nextBossEl=()=>EL[(S.stage*7+3)%4];

function bulk(costFn,L,gold,mode,lim=Infinity){
 if(mode==='max'){gold=D(gold);let n=0,c=D0;
  // exact for the first 200 levels, then geometric chunks (costs grow by a fixed ratio there) so Max has no level cap
  while(n<200&&n<lim){const c2=c.add(costFn(L+n));if(c2.gt(gold))break;c=c2;n++}
  if(n===200&&n<lim){let m=64;while(m>=1){if(n+m>lim){m=Math.floor(m/2);continue}const a=costFn(L+n),z=costFn(L+n+m),r=z.div(a).pow(1/m),sm=r.sub(1).abs().lt(1e-9)?a.mul(m):a.mul(r.pow(m).sub(1)).div(r.sub(1)),c2=c.add(sm);
   if(c2.lte(gold)&&sm.gte(a)){c=c2;n+=m;m*=2}else m=Math.floor(m/2)}}
  if(!n)return{n:1,cost:costFn(L),short:true};return{n,cost:c,short:false}}
 let c=D0;for(let j=0;j<mode;j++)c=c.add(costFn(L+j));return{n:mode,cost:c,short:D(gold).lt(c)};
}

