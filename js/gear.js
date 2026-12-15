// Wickstorm: Gear: slots, stats, sets, crafting, boss drops, loot on the floor.
/* ---------- gear ---------- */
const RAR=[{n:'Common',c:'#9aa0a6'},{n:'Uncommon',c:'#4fae44'},{n:'Rare',c:'#3d8fe0'},{n:'Epic',c:'#a35be0'},{n:'Heroic',c:'#ef8a1f'},{n:'Mythic',c:'#dd3b34'},{n:'Eternal',c:'#2fcfc0'}];
const GSLOT={w:{n:'Staffs',one:'Staff',names:['Wick Twig','Ash Rod','Silverbirch Staff','Duskwood Staff','Sunforged Staff','Starfall Staff','Dawnbringer'],eq:'tap damage',ex:[['glint damage',1],['Gold',1]]},
 c:{n:'Charms',one:'Charm',names:['Tin Charm','Copper Locket','Moonglass Charm','Owl Amulet','Phoenix Feather','Comet Heart','Heart of the Hearth'],eq:'companion damage',ex:[['Flare gain',.25],['skill power',.5]]}};
const FSI='<svg class="ico" viewBox="0 0 16 16"><path d="M3 10l5-8 5 8-5 4z" fill="#ff9b5e" stroke="#5a2410" stroke-width="1.1" stroke-linejoin="round"/><path d="M8 2v12M3 10h10" stroke="#5a2410" stroke-width=".7" opacity=".6"/></svg>';
const GN=25,GEMI='<svg class="ico" viewBox="0 0 16 16"><path d="M8 1l5.5 4.5L8 15 2.5 5.5z" fill="#a9e4ff" stroke="#24406e" stroke-width="1.1" stroke-linejoin="round"/><path d="M2.5 5.5h11M8 1L6 5.5 8 15l2-9.5z" fill="none" stroke="#24406e" stroke-width=".8" stroke-opacity=".55"/><path d="M5 3.5l1 2" stroke="#fff" stroke-width="1.2"/></svg>',WAXI='<svg class="ico" viewBox="0 0 16 16"><path d="M8 1.5C10 5 12.5 7 12.5 10a4.5 4.5 0 0 1-9 0c0-3 2.5-5 4.5-8.5z" fill="#f6ead0" stroke="#7a5a2a" stroke-width="1.1"/><path d="M6.3 9.3a2.2 2.2 0 0 0 1.4 3.2" stroke="#fff" stroke-width="1.1" fill="none"/></svg>';
const GICO={w:'<svg viewBox="0 0 32 32"><path d="M7 29L22 9" stroke="#3a2414" stroke-width="5" stroke-linecap="round"/><path d="M7 29L22 9" stroke="#b07a48" stroke-width="2.6" stroke-linecap="round"/><path d="M19 7c2-4 7-4 8 0s-2 7-5 6" fill="none" stroke="#3a2414" stroke-width="1.6"/><circle cx="23.5" cy="8" r="5" fill="var(--r)" stroke="#3a2414" stroke-width="1.6"/><circle cx="22" cy="6.5" r="1.7" fill="#fff" opacity=".85"/></svg>',
 c:'<svg viewBox="0 0 32 32"><path d="M9 3c0 7 14 7 14 0" fill="none" stroke="#3a2414" stroke-width="3"/><path d="M9 3c0 7 14 7 14 0" fill="none" stroke="#e8c46a" stroke-width="1.6"/><path d="M16 9l8.5 8.5L16 29l-8.5-11.5z" fill="var(--r)" stroke="#3a2414" stroke-width="1.7" stroke-linejoin="round"/><path d="M16 9l3 8.5L16 29M7.5 17.5h17" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.2"/><circle cx="13" cy="15" r="1.5" fill="#fff" opacity=".85"/></svg>'};
const gR=i=>Math.min(6,Math.floor(i/4)),gS=i=>i>=24?0:i%4+1;
const wx=v=>v>0?Math.max(1,Math.round(v/5)):0;const waxCost=(i,L)=>Math.ceil((3+L)*(1+.12*i));
const EXR=[0,0,4,8,16,32,64];
/* ---------- gear v2: 5 slots, stats, sets, crafting ---------- */
const SL=['staff','hood','cloak','charm','lantern'];
const SLN={staff:'Staff',hood:'Hood',cloak:'Cloak',charm:'Charm',lantern:'Lantern'};
const SLD={staff:'Damage',hood:'Companions',cloak:'Gold',charm:'Boosts a slot',lantern:'Build source'};
const GI2={staff:GICO.w,charm:GICO.c,
 hood:'<svg viewBox="0 0 32 32"><path d="M16 3C8 3 5 11 5 19c0 5 2 9 4 10h14c2-1 4-5 4-10 0-8-3-16-11-16z" fill="var(--r)" stroke="#3a2414" stroke-width="1.7"/><path d="M10 27c0-7 2-12 6-12s6 5 6 12z" fill="#2a1a10" stroke="#3a2414" stroke-width="1.4"/><circle cx="13.5" cy="21" r="1.2" fill="#ffd36b"/><circle cx="18.5" cy="21" r="1.2" fill="#ffd36b"/><path d="M11 9c2-3 5-4 8-3" stroke="#fff" stroke-opacity=".5" stroke-width="1.4" fill="none"/></svg>',
 cloak:'<svg viewBox="0 0 32 32"><path d="M11 4h10l2 4 5 20H4L9 8z" fill="var(--r)" stroke="#3a2414" stroke-width="1.7" stroke-linejoin="round"/><path d="M11 4c1 3 9 3 10 0" fill="none" stroke="#3a2414" stroke-width="1.4"/><circle cx="16" cy="9" r="2" fill="#ffd36b" stroke="#3a2414" stroke-width="1"/><path d="M12 12l-3 14M20 12l3 14" stroke="#fff" stroke-opacity=".35" stroke-width="1.3"/></svg>',
 lantern:'<svg viewBox="0 0 32 32"><path d="M12 6h8M16 2v4" stroke="#3a2414" stroke-width="2" fill="none"/><path d="M9 8h14l-2 4v12l2 3H9l2-3V12z" fill="var(--r)" stroke="#3a2414" stroke-width="1.7" stroke-linejoin="round"/><path d="M16 13c2 3 3 4 3 6a3 3 0 0 1-6 0c0-2 1-3 3-6z" fill="#ffe08a" stroke="#3a2414" stroke-width="1.1"/></svg>'};
const ST={tapD:['Tap damage'],allD:['All damage'],critD:['Crit damage'],compD:['Companion damage'],
 
 bossD:['Boss damage'],huntD:['Normal enemy damage'],goldA:['Gold'],goldB:['Boss Gold'],goldM:['Golden moth rewards'],goldO:['Offline Gold'],
 amp_staff:['to Staff main stat'],amp_hood:['to Hood main stat'],amp_cloak:['to Cloak main stat'],amp_lantern:['to Lantern main stat'],
 specD:['Companion special damage'],flareD:['Flare damage'],glintD:['Glint damage'],sunD:['Sunburst damage'],rainD:['Ember Rain taps'],
 skillP:['Skill power'],flareG:['Flare gain'],critC:['Crit chance','pt',25],cdR:['Skill cooldowns','neg',40],durS:['Skill duration'],specC:['Special charge speed'],comboC:['Combo cap','n'],
 chestC:['Treasure enemy chance','pt',20],mothF:['Golden moths appear more'],crateC:['Egg drop chance','pt',1],skipC:['Double kill chance','pt',15],glintF:['Glints appear more'],dblG:['Double Gold chance','pt',25],keepF:['Flare kept after firing','pt',30]};
const stTxt=(k,v)=>{const d=ST[k];if(!d[1]&&v>=1000)return`×${fmtS(1+v/100)} ${d[0]}`;if(d[1]==='neg')return`−${fmtS(v)}% ${d[0]}`;if(d[1]==='n')return`+${Math.round(v)} ${d[0]}`;return`+${fmtS(v)}% ${d[0]}`};
const fmtS=v=>{if(v instanceof Decimal){if(v.gte(1000))return fmt(v);v=v.toNumber()}return v>=1000?fmt(v):v>=100?Math.round(v):v>=10?v.toFixed(1).replace(/\.0$/,''):v.toFixed(2).replace(/0$/,'').replace(/\.0$/,'')};
const MAINP={staff:['tapD','allD','critD','compD'],hood:['compD','bossD'],cloak:['goldA','goldB','goldM','goldO'],charm:['amp_staff','amp_hood','amp_cloak','amp_lantern'],lantern:['specD','flareD','glintD','sunD','rainD']};
const MAINW={allD:.5,goldB:1.5,goldM:2,goldO:2,critD:1.5,specD:1.5,flareD:2,glintD:1.2,sunD:2,rainD:1.5,bossD:1.2,amp_staff:.12,amp_hood:.12,amp_cloak:.12,amp_lantern:.12};
const MV=[30,50,90,150,250,420,700];
const SUBP={staff:['skillP','flareG','glintD','critC','sunD'],hood:['allD','bossD','huntD','specC'],cloak:['chestC','mothF','crateC','goldO','dblG'],charm:['glintF','crateC','mothF','skipC','keepF'],lantern:['cdR','durS','specC','comboC','critC','rainD']};
const SUBB={skillP:10,flareG:8,glintD:20,critC:1,sunD:25,allD:8,bossD:15,huntD:15,specC:6,chestC:1,mothF:6,crateC:.05,goldO:20,dblG:1,glintF:5,skipC:1,keepF:2,cdR:2,durS:5,comboC:5,rainD:15};
const NSUB=[0,1,1,2,2,3,3];
const SETS=[
 {id:'tinker',r:2,n:"Tinker's",b:[['allD',40]]},{id:'wander',r:2,n:"Wanderer's",b:[['goldA',60]]},{id:'novice',r:2,n:'Novice',b:[['skillP',30]]},
 {id:'emberf',r:3,n:'Emberforged',b:[['tapD',150]]},{id:'kinb',r:3,n:'Kinbound',b:[['compD',150]]},{id:'moonth',r:3,n:'Moonthief',b:[['goldA',150],['goldM',100]]},
 {id:'stormc',r:4,n:'Stormcaller',b:[['flareD',300],['flareG',30]]},{id:'grave',r:4,n:'Grave Warden',b:[['bossD',200]]},{id:'dream',r:4,n:'Dreamweaver',b:[['goldO',300]]},
 {id:'sunf',r:5,n:'Sunforged',b:[['allD',300]]},{id:'wildh',r:5,n:'Wildheart',b:[['compD',300],['specD',300]]},{id:'midas',r:5,n:'Midas',b:[['goldA',400],['dblG',5]]}];
const UNIQ=[{id:'dawn',s:'staff',n:'Dawnbringer',sig:['critD',800],b:[['allD',100]]},{id:'hearth',s:'hood',n:'Heart of the Hearth',sig:['compD',600],b:[['allD',100]]},
 {id:'night',s:'cloak',n:'Mantle of Night',sig:['goldA',600],b:[['allD',100]]},{id:'oath',s:'charm',n:'Starlit Oath',sig:['allD',150],b:[['allD',100]]},{id:'ever',s:'lantern',n:'Ever-Lantern',sig:['cdR',15],b:[['allD',100]]}];
const LOOSE={staff:['Wick Twig','Ash Rod'],hood:['Wool Hood','Felt Hood'],cloak:['Patched Cloak','Traveler Cloak'],charm:['Tin Charm','Copper Locket'],lantern:['Tin Lantern','Brass Lantern']};
const SETI={};SETS.forEach(x=>SETI[x.id]=x);const UQI={};UNIQ.forEach(x=>UQI[x.id]=x);
const INV=100,CRB=[0,0,30,120,300,600];
const geq=()=>S.gl.l[S.gl.a];
const pieceBy=u=>S.inv.find(p=>p.u===u);
const pName=p=>p.q?UQI[p.q].n:p.set?`${SETI[p.set].n} ${SLN[p.s]}`:LOOSE[p.s][Math.min(1,p.r)];
const pCap=p=>100+50*(p.aw||0);
const mainVal=p=>MV[p.r]*(MAINW[p.m]||1)*(1+.05*p.il);
const subVal=(p,i)=>{const x=p.x[i];return x[2]?x[1]:x[1]*(1+.4*p.r)*(1+.02*p.il)};
const pScore=p=>MV[p.r]*(1+.05*p.il);
const pUp=p=>{const E=geq();if(E[p.s]===p.u)return false;const cu=E[p.s]!=null&&pieceBy(E[p.s]);return !cu||pScore(p)>pScore(cu)};
const UPA='<svg class="upa" viewBox="0 0 12 12"><path d="M6 1l5 5H8v5H4V6H1z" fill="#4fd44a" stroke="#123d0f" stroke-width="1.3" stroke-linejoin="round"/></svg>';
const pIco=p=>`<div class="gt ${p.q?'et':''}" style="--r:${RAR[p.r].c}">${GI2[p.s]}<span class="gl">Lv ${p.il}</span>${pUp(p)?UPA:''}</div>`;
const isEq=u=>S.gl.l.some(L=>SL.some(k=>L[k]===u));
const setDone=id=>{const c=S.eqc[id];return!!c&&SL.every(k=>c[k])};
const setCnt=id=>{const c=S.eqc[id]||{};return SL.filter(k=>c[k]).length};
const cpLv=()=>S.best>=300?Math.floor((S.fsSpent||0)/3000):0;
let gDirty=1,GC={};
function gCalc(){GC={};const E=geq(),add=(k,v)=>GC[k]=(GC[k]||0)+v,eqp={};for(const k of SL){const p=E[k]!=null&&pieceBy(E[k]);if(p)eqp[k]=p}
 const amp={};if(eqp.charm&&eqp.charm.m.startsWith('amp_'))amp[eqp.charm.m.slice(4)]=mainVal(eqp.charm)/100;
 for(const k of SL){const p=eqp[k];if(!p)continue;if(!p.m.startsWith('amp_'))add(p.m,mainVal(p)*(1+(amp[k]||0)));p.x.forEach((x,i)=>add(x[0],subVal(p,i)))}
 const cp=1+.05*cpLv();for(const st of SETS)if(setDone(st.id))st.b.forEach(([k,v])=>add(k,v*cp));for(const U of UNIQ)if(S.eqc['u_'+U.id])U.b.forEach(([k,v])=>add(k,v*cp));
 for(const k in ST)if(ST[k][2]&&GC[k]>ST[k][2])GC[k]=ST[k][2];gDirty=0}
const gs=k=>{if(gDirty)gCalc();return GC[k]||0};
const gm=k=>1+gs(k)/100;
const gMul=sl=>sl==='w'?gm('tapD'):gm('compD');
const gX=(sl,k)=>gm(sl==='w'?(k?'goldA':'glintD'):(k?'skillP':'flareG'));
function mkPiece(r,slot,setId,uq,il){S.uidN=(S.uidN||0)+1;const p={u:S.uidN,s:slot,r,set:setId||null,q:uq||null,il:il||Math.max(1,Math.floor(S.best/10)),lv:0,aw:0,lk:0,x:[]};
 const mp=MAINP[slot];p.m=mp[Math.floor(Math.random()*mp.length)];
 if(uq){const U=UQI[uq];p.x.push([U.sig[0],U.sig[1],1])}
 const sp=SUBP[slot].slice();for(let i=0;i<NSUB[r]&&sp.length;i++){const k=sp.splice(Math.floor(Math.random()*sp.length),1)[0];p.x.push([k,+(SUBB[k]*(.6+.4*Math.random())).toFixed(3)])}
 return p}
function genPiece(r,slots,il){if(r>=6){const pool=UNIQ.filter(u=>!slots||slots.includes(u.s));const U=pool[Math.floor(Math.random()*pool.length)];return mkPiece(6,U.s,null,U.id,il)}
 const slot=slots?slots[Math.floor(Math.random()*slots.length)]:SL[Math.floor(Math.random()*5)];let set=null;if(r>=2){const ss=SETS.filter(x=>x.r===r);set=ss[Math.floor(Math.random()*ss.length)].id}return mkPiece(r,slot,set,null,il)}
const sellVal=p=>({g:[1,2,5,15,40,100,100][p.r],f:Math.round([0,0,1,3,8,20,20][p.r]*hm('seal')*(1+hs('fs')))});
function addPiece(p){let nw=false;if(p.set){const c=S.eqc[p.set]||(S.eqc[p.set]={});if(!c[p.s]){c[p.s]=1;nw=true;if(setDone(p.set))setTimeout(()=>toast(`Set complete: ${SETI[p.set].n}! Its bonus is now permanent`),500)}}
 if(p.q&&!S.eqc['u_'+p.q]){S.eqc['u_'+p.q]={};nw=true}
 if(nw&&COLLG[p.r])S.gems+=COLLG[p.r];
 if(S.inv.length>=INV){const v=sellVal(p);S.gems+=v.g;S.fs+=v.f;toast(`Bag full, sold ${pName(p)}`);gDirty=1;return nw}
 p.nw=1;S.inv.push(p);const E=geq();if(E[p.s]==null)E[p.s]=p.u;gDirty=1;dirty=true;return nw}
const rollR=l=>{const w=sumOdds(Math.max(1,Math.min(10,l)));let r=Math.random(),k=0;while(k<5&&r>w[k]){r-=w[k];k++}return k};
const GODDS=[.55,.27,.12,.045,.013,.002],GDROP=.25;
const rollG=()=>{let r=Math.random(),k=0;while(k<5&&r>GODDS[k]){r-=GODDS[k];k++}return k};
function gearDrop(src,il){const p=genPiece(rollG(),null,il);const nw=addPiece(p);toast(`${src}: ${nw?'new ':''}${RAR[p.r].n} ${pName(p)} · item level ${p.il}!`)}
function farmDrop(){dropLoot({k:'gear',p:genPiece(rollG(),null,Math.max(1,Math.floor(S.stage/10)))})}
/* loot on the floor */
let lootFx=[];const LOOTMAX=40,STK=5;const lootStk=()=>lootFx.filter(f=>f.it.k==='gear').length>STK;
const lootQ=()=>S.loot||(S.loot=[]);
const lootR=it=>it.k==='gear'?it.p.r:({wild:1,glow:3,star:5})[it.t];
function dropLoot(it,x,y){const Q=lootQ();Q.push(it);
 if(x==null){const p=en?enPos():{x:W*.7,y:gY()-60*K};x=p.x;y=p.y}
 spawnLootFx(it,x,y,false);
 while(Q.length>LOOTMAX){const old=lootFx.find(f=>f.it===Q[0]);if(old)collectLoot(old,true);else Q.shift()}
 if(!S.lootTip&&it.k==='gear'){S.lootTip=1;setTimeout(()=>toast('Loot dropped! Tap it on the ground to pick it up'),500)}
 sfx('skill');save()}
function spawnLootFx(it,x,y,landed){const used=lootFx.map(f=>f.tx);let tx=.5,best=-1;for(let i=0;i<12;i++){const c=rnd(.39,.61),d=used.length?Math.min(...used.map(u=>Math.abs(u-c))):1;if(d>best){best=d;tx=c}}
 lootFx.push({it,x0:x,y0:y,tx,age:landed?3:0,rot:0,ph:Math.random()*6})}
function lootPos(f){const gy=gY()-14*K,tx=(f.it.k==='gear'&&lootStk()?.5:f.tx)*W,D=.75;if(f.age<D){const t=f.age/D;return{x:f.x0+(tx-f.x0)*t,y:f.y0+(gy-f.y0)*t-Math.sin(t*Math.PI)*110*K,air:1,rot:t*Math.PI*3}}
 const b=f.age-D;return{x:tx,y:gy-Math.abs(Math.sin(b*9))*16*K*Math.exp(-b*5)-(b>1?Math.max(0,Math.sin(T*3+f.ph))*3*K:0),air:0,rot:0}}
let autoT=1;
function autoTick(){const A=S.set,on=k=>A[k]!==false;
 if(R('wLoot')&&on('autoL')){if(lootStk()&&lootFx.some(f=>f.it.k==='gear'&&f.age>8))collectStack(true);else for(const f of lootFx.slice())if(f.age>8)collectLoot(f,true)}
 if(R('wEgg')&&on('autoE')){nests().forEach((n,k)=>{if(n&&nestLeft(k)<=0)hatch(k,false,true)});for(const t of['star','glow','wild'])while(eggs()[t]>0&&freeNest()>=0)nestPut(t)}
 // cheapest first, but in bulk: raise the cheapest item until its next level costs as much as the next-cheapest item.
 // (One level at a time spent many minutes on cheap bench levels before the Warden got a single level.)
 for(let n=0;n<40;n++){const it=[];
  if(R('wUpg')&&on('autoW'))it.push({f:wCost,L:S.wl,lim:Infinity,set:v=>{S.wl=v}});
  if(R('wComp')&&on('autoC'))COMPS.forEach((c,i)=>{if(!unlockedC(i)||!(S.cl[i]>0)||S.cl[i]>=capOf(i))return;it.push({f:L=>compCost(i,L),L:S.cl[i],lim:capOf(i)-S.cl[i],set:v=>{S.cl[i]=v}})});
  if(R('wSpell')&&on('autoS'))SKILLS.forEach(sk=>{if(S.best<sk.u)return;it.push({f:L=>skCost(sk,L),L:skL(sk),lim:Infinity,set:v=>{S.sl[sk.id]=v}})});
  if(!it.length)break;for(const x of it)x.c=x.f(x.L);it.sort((a,b)=>a.c.cmp(b.c));
  const a=it[0];if(S.gold.lt(a.c))break;
  let k=a.lim;if(it[1]){const tg=Decimal.max(it[1].c,S.gold.div(30*it.length));/* levels far below the budget are bought in one go */let lo=1,hi=1;while(hi<a.lim&&a.f(a.L+hi).lte(tg)){lo=hi;hi*=2}hi=Math.min(hi,a.lim);while(hi-lo>1){const m=Math.floor((lo+hi)/2);if(a.f(a.L+m-1).lte(tg))lo=m;else hi=m}k=lo}
  const b=bulk(a.f,a.L,S.gold,'max',k);if(b.short||!b.n)break;S.gold=S.gold.sub(b.cost);a.set(a.L+b.n)}}
function restoreLoot(){lootFx=[];lootQ().forEach(it=>spawnLootFx(it,0,0,true))}
function drawLoot(){const stk=lootStk(),gl=stk?lootFx.filter(f=>f.it.k==='gear'&&f.age>=.75):[],lead=gl[0],nS=gl.length,rB=gl.reduce((a,f)=>Math.max(a,f.it.p.r),0);
 for(const f of lootFx){if(stk&&f.it.k==='gear'&&f.age>=.75&&f!==lead)continue;const isL=f===lead,p=lootPos(f),r=isL?rB:lootR(f.it),c=RAR[r].c,k=Math.max(.8,K)*(isL?1.35:1),gy=gY()-14*K;
  if(!p.air){if(r>=2){const h=(r>=4?170:120)*k,a=(.25+.12*Math.sin(T*4+f.ph))*(r>=3?1:.6),g=ctx.createLinearGradient(0,gy-h,0,gy);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,c);ctx.globalAlpha=a;ctx.fillStyle=g;ctx.fillRect(p.x-9*k,gy-h,18*k,h);ctx.globalAlpha=1}
   const gg=ctx.createRadialGradient(p.x,gy+10*k,0,p.x,gy+10*k,30*k);gg.addColorStop(0,c);gg.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=.55;ctx.fillStyle=gg;ctx.beginPath();ctx.ellipse(p.x,gy+10*k,30*k,9*k,0,0,7);ctx.fill();ctx.globalAlpha=1}
  ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.air?Math.sin(p.rot)*.6:Math.sin(T*2+f.ph)*.06);ctx.lineWidth=2.2*k;ctx.strokeStyle='#2a190f';ctx.lineJoin='round';
  if(f.it.k==='egg'){const e=EGI[f.it.t];ctx.fillStyle=e.c;ctx.beginPath();ctx.moveTo(0,-17*k);ctx.bezierCurveTo(10*k,-17*k,14*k,-2*k,14*k,5*k);ctx.bezierCurveTo(14*k,14*k,7*k,18*k,0,18*k);ctx.bezierCurveTo(-7*k,18*k,-14*k,14*k,-14*k,5*k);ctx.bezierCurveTo(-14*k,-2*k,-10*k,-17*k,0,-17*k);ctx.fill();ctx.stroke();
   ctx.fillStyle=e.sp;for(const d of[[-5,-4,3],[5,6,3.6],[-3,11,2.2],[6,-9,1.8]]){ctx.beginPath();ctx.arc(d[0]*k,d[1]*k,d[2]*k,0,7);ctx.fill()}}
  else{const dk=mix(c,'#000000',.35);ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(-8*k,-8*k);ctx.bezierCurveTo(-20*k,-2*k,-20*k,17*k,0,17*k);ctx.bezierCurveTo(20*k,17*k,20*k,-2*k,8*k,-8*k);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.fillStyle=dk;ctx.beginPath();ctx.moveTo(-8*k,-8*k);ctx.lineTo(-11*k,-17*k);ctx.lineTo(-3*k,-13*k);ctx.lineTo(0,-18*k);ctx.lineTo(3*k,-13*k);ctx.lineTo(11*k,-17*k);ctx.lineTo(8*k,-8*k);ctx.closePath();ctx.fill();ctx.stroke();
   ctx.strokeStyle='#ffe08a';ctx.lineWidth=2.6*k;ctx.beginPath();ctx.moveTo(-9*k,-8*k);ctx.lineTo(9*k,-8*k);ctx.stroke();
   ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(-7*k,2*k,3*k,5*k,-.4,0,7);ctx.fill()}
  ctx.restore();
  if(isL){const bx=p.x+16*k,by=p.y-12*k;ctx.fillStyle='#c8361f';ctx.strokeStyle='#2a190f';ctx.lineWidth=2;ctx.beginPath();ctx.arc(bx,by,10*k,0,7);ctx.fill();ctx.stroke();ctx.font=`600 ${Math.round(10*k)}px 'Fredoka',sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff';ctx.fillText('×'+nS,bx,by+.5);ctx.textBaseline='alphabetic'}
  if(!p.air){const s=(.5+.5*Math.sin(T*5+f.ph))*5*k;ctx.fillStyle='#fff';ctx.globalAlpha=.85;ctx.beginPath();const sx=p.x+12*k,sy=p.y-16*k;ctx.moveTo(sx,sy-s);ctx.lineTo(sx+s*.3,sy-s*.3);ctx.lineTo(sx+s,sy);ctx.lineTo(sx+s*.3,sy+s*.3);ctx.lineTo(sx,sy+s);ctx.lineTo(sx-s*.3,sy+s*.3);ctx.lineTo(sx-s,sy);ctx.lineTo(sx-s*.3,sy-s*.3);ctx.fill();ctx.globalAlpha=1;
   if(f.age<8||isL){ctx.font=`600 ${Math.round(13*k)}px 'Fredoka',sans-serif`;ctx.textAlign='center';ctx.lineWidth=3;ctx.strokeStyle='#1d120b';const ty=p.y-30*k-Math.abs(Math.sin(T*4))*4*k;const lb=isL?'Tap to open all!':'Tap!';ctx.strokeText(lb,p.x,ty);ctx.fillStyle='#fff';ctx.fillText(lb,p.x,ty)}}}}
function collectLoot(f,quiet){const Q=lootQ(),i=Q.indexOf(f.it);if(i>=0)Q.splice(i,1);lootFx=lootFx.filter(x=>x!==f);const it=f.it;
 if(it.k==='egg'){eggs()[it.t]++;if(quiet)toast(`Picked up a ${EGI[it.t].n}`);else showLoot(it,{});save();dirty=true;return}
 const p=it.p,nw=addPiece(p),kept=S.inv.includes(p);
 if(quiet)toast(`Picked up: ${RAR[p.r].n} ${pName(p)} · item level ${p.il}`);else showLoot(it,{nw,kept});save();dirty=true}
function collectStack(quiet){const fs=lootFx.filter(f=>f.it.k==='gear'&&f.age>=.5);if(!fs.length)return;const Q=lootQ(),cards=[];let sold=0;
 for(const f of fs){const i=Q.indexOf(f.it);if(i>=0)Q.splice(i,1);const p=f.it.p,nw=addPiece(p);if(!S.inv.includes(p))sold++;cards.push({r:p.r,front:pIco(p),nw,label:SLN[p.s],name:`${RAR[p.r].n} ${pName(p)}`})}
 lootFx=lootFx.filter(f=>!fs.includes(f));save();dirty=true;gDirty=1;
 if(quiet){toast(`Picked up ${fs.length} gear pieces`);return}
 sfx('flare');showPulls({title:`Loot pile ×${fs.length}`,sub:()=>sold?`Bag full: ${sold} sold`:'All added to your bag',cost:0,count:cards.length,noAgain:1,again:()=>{},msg:b=>b>=5?'A legendary glow!':b>=3?'The pile blazes!':'You open the pile...'},cards)}
function teamSwap(id,f){const nc=COMPS[CI[id]];
 modal(`<h2 class="swp">Team is full</h2><p>Choose who ${esc(nc.n)} replaces. The one you pick moves to the bench and keeps all levels.</p>`,
  f.map(x=>[`${portrait(x)}<span>${esc(COMPS[CI[x]].n)}<small>Lv ${S.cl[CI[x]]} · tap to swap out</small></span>`,'ghost swb',()=>{S.form=S.form.map(y=>y===x?id:y);dirty=true;save();toast(`${nc.n} joined, ${COMPS[CI[x]].n} is resting`)}]).concat([['Cancel','',null]]))}
let lxBusy=0,lxT=[];
function showLoot(it,o){const X=$('#lootx');lxT.forEach(clearTimeout);lxT=[];const r=lootR(it),c=RAR[r].c,egg=it.k==='egg';
 let info='',btns='';
 if(egg){const e=EGI[it.t];const ks=e.w.map((w,k)=>w?k:-1).filter(k=>k>=0);info=`<span class="lrb" style="--r:${c}">${RAR[ks[0]].n} to ${RAR[ks[ks.length-1]].n}</span><h3>${e.n}</h3><p class="sub">Hatches in ${e.min<60?e.min+' min':e.min/60+' h'} in a nest</p>`;
  btns=freeNest()>=0?`<button class="btn grn" id="lxNest">Put in nest</button><button class="btn ghost" id="lxOk">Later</button>`:`<button class="btn" id="lxOk">OK</button>`}
 else{const p=it.p,E=geq(),cu=E[p.s]!=null&&E[p.s]!==p.u?pieceBy(E[p.s]):null,st=p.set?SETI[p.set]:null;
  let cmp='';if(o.kept&&cu){const up=pScore(p)>pScore(cu);if(cu.m===p.m){const d=mainVal(p)-mainVal(cu);cmp=`<p class="${d>=0?'up':'dn'}">${d>=0?'▲':'▼'} ${fmtS(Math.abs(d))}% vs equipped</p>`}else cmp=`<p class="sub">Equipped: ${stTxt(cu.m,mainVal(cu))}</p><p class="${up?'up':'dn'}">${up?'▲ Stronger piece than equipped':'▼ Weaker piece than equipped'}</p>`}
  info=`<span class="lrb" style="--r:${c}">${RAR[p.r].n}${o.nw?' · NEW':''}</span><h3>${pName(p)}</h3><p class="sub">${SLN[p.s]} · item level ${p.il}${st?' · '+st.n+' set':''}</p><p class="mn">${stTxt(p.m,mainVal(p))}</p>${cmp}${o.kept?(E[p.s]===p.u?'<p class="up">✓ Equipped (the slot was empty)</p>':''):'<p class="dn">Bag full, so it was sold</p>'}`;
  const eqd=E[p.s]===p.u;const sv=sellVal(p);btns=o.kept&&!eqd?`<button class="btn grn" id="lxEq">Equip</button><button class="btn ghost" id="lxOk">Keep</button><button class="btn danger" id="lxSell">Sell<small>+${sv.g} Starglass${sv.f?` +${sv.f} Shards`:''}</small></button>`:`<button class="btn" id="lxOk">OK</button>`}
 const vis=egg?`<span class="lxegg">${eggSvg(EGI[it.t])}</span>`:`<div class="lxitem">${pIco(it.p)}</div>`;
 X.innerHTML=`<div class="lx" style="--r:${c}"><div class="lxstage"><div class="rays"></div><div class="lxglow"></div><div class="lxbag">${egg?eggSvg(EGI[it.t]):BAGSVG}</div><div class="lxvis">${vis}</div><div class="lxsp">${Array.from({length:12},(_,k)=>{const a=k/12*6.283,d=90+(k%3)*30;return`<i style="--x:${(Math.cos(a)*d).toFixed(0)}px;--y:${(Math.sin(a)*d).toFixed(0)}px"></i>`}).join('')}</div></div>
  <div class="card lxinfo">${info}<div class="mbtn">${btns}</div></div></div>`;
 X.className='';X.hidden=false;lxBusy=1;
 requestAnimationFrame(()=>requestAnimationFrame(()=>X.classList.add('on')));
 const T2=(f,ms)=>lxT.push(setTimeout(f,RM?Math.min(ms,80):ms));
 if(!egg){tone(300,420,.08,'triangle',.04);T2(()=>tone(340,470,.08,'triangle',.04),220);T2(()=>tone(380,520,.08,'triangle',.04),440)}
 T2(()=>{X.classList.add('burst');tone(egg?700:900,egg?1400:1800+r*200,.35,'sine',.07);if(r>=3)T2(()=>tone(1320,2640,.4,'sine',.05),120);if(r>=5)T2(()=>tone(660,1980,.6,'triangle',.05),260);buzz(r>=3?40:15)},egg?250:650);
 T2(()=>{X.classList.add('done');lxBusy=0},egg?650:1100);
 X.onclick=e=>{const b=e.target.closest('button');if(!X.classList.contains('done')){lxT.forEach(clearTimeout);X.classList.add('burst','done');lxBusy=0;return}
  if(!b)return;if(b.id==='lxEq')gEquip(it.p.u);if(b.id==='lxSell')gSell(it.p.u);if(b.id==='lxNest')nestPut(it.t);if(b.id){X.classList.remove('on');setTimeout(()=>{X.hidden=true;X.innerHTML=''},200)}}}
const BAGSVG=`<svg viewBox="0 0 60 64"><path d="M20 18C6 26 4 58 30 58s24-32 10-40z" fill="currentColor" stroke="#2a190f" stroke-width="3" stroke-linejoin="round"/><path d="M20 18l-5-12 10 5 5-7 5 7 10-5-5 12z" fill="#7a4a10" stroke="#2a190f" stroke-width="3" stroke-linejoin="round"/><path d="M18 19h24" stroke="#ffe08a" stroke-width="4" stroke-linecap="round"/><ellipse cx="21" cy="36" rx="4" ry="7" fill="#fff" opacity=".5"/></svg>`;
function gEquip(u){const p=pieceBy(u);if(!p)return;geq()[p.s]=u;p.nw=0;gDirty=1;sfx('buy');dirty=true}
function gEnh(u){const p=pieceBy(u);if(!p||p.lv>=pCap(p))return;const c=waxCost(p.r*4+2,p.lv);if(S.wax<c)return;S.wax-=c;p.lv++;gDirty=1;dirty=true;sfx('buy')}
function gSell(u){const p=pieceBy(u);if(!p)return;if(isEq(u)){toast('Unequip it from every loadout first');return}if(p.lk){toast('Unlock it first');return}
 const v=sellVal(p);S.gems+=v.g;S.fs+=v.f;S.inv=S.inv.filter(x=>x.u!==u);gPick=null;gDirty=1;sfx('buy');toast(`Sold for ${v.g} Starglass${v.f?` and ${v.f} Forge Shards`:''}. Set credit kept`);dirty=true}
function sellable(mx){return S.inv.filter(p=>p.r<=mx&&p.r<6&&!p.lk&&!isEq(p.u))}
function gSellUpTo(mx){let g=0,f=0,n=0;const L=new Set(sellable(mx).map(p=>p.u));S.inv=S.inv.filter(p=>{if(L.has(p.u)){const v=sellVal(p);g+=v.g;f+=v.f;n++;return false}return true});if(n){S.gems+=g;S.fs+=f;sfx('buy');toast(`Sold ${n} pieces for ${g} Starglass${f?` and ${f} Forge Shards`:''}`)}else toast('Nothing to sell');gPick=null;gDirty=1;dirty=true}
function slotSellable(k){return S.inv.filter(p=>p.s===k&&p.r<6&&!p.lk&&!isEq(p.u))}
function gSellSlot(k){const L=slotSellable(k);if(!L.length)return;let g=0,f=0;L.forEach(p=>{const v=sellVal(p);g+=v.g;f+=v.f});
 modal(`<h2>Sell ${L.length} ${SLN[k]} pieces?</h2><p>You get ${g} Starglass${f?` and ${f} Forge Shards`:''}. Equipped (in any loadout), locked and Eternal pieces are kept. Set credit is kept.</p>`,[['Cancel','ghost',null],[`Sell ${L.length}`,'danger',()=>{const U=new Set(slotSellable(k).map(p=>p.u));let g2=0,f2=0;S.inv=S.inv.filter(p=>{if(U.has(p.u)){const v=sellVal(p);g2+=v.g;f2+=v.f;return false}return true});S.gems+=g2;S.fs+=f2;gPick=null;gDirty=1;dirty=true;sfx('buy');toast(`Sold ${U.size} pieces for ${g2} Starglass`)}]])}
function gSellMenu(){const opt=[[2,'Up to Rare'],[3,'Up to Epic'],[5,'Up to Mythic']].map(([mx,l])=>{const L=sellable(mx);let g=0;L.forEach(p=>g+=sellVal(p).g);return[mx,l,L.length,g]});
 if(!opt[2][2]){toast('No unequipped, unlocked pieces to sell');return}
 modal(`<h2>Sell unequipped gear</h2><p>Sells every piece that is not equipped in loadout A, B or C and not locked. Eternal pieces are never sold. Lock a piece first to keep it. Set credit is kept.</p><div class="sellopt">${opt.map(([mx,l,n,g])=>`<div><b>${l}</b><span>${n} pieces · ${g} Starglass</span></div>`).join('')}</div>`,
  [['Cancel','ghost',null],...opt.filter(o=>o[2]).map(([mx,l,n])=>[`${l} (${n})`,'danger',()=>gSellUpTo(mx)])])}
function gSellLow(){let g=0,f=0,n=0;S.inv=S.inv.filter(p=>{if(p.r<=1&&!p.lk&&!isEq(p.u)){const v=sellVal(p);g+=v.g;f+=v.f;n++;return false}return true});if(n){S.gems+=g;S.fs+=f;sfx('buy');toast(`Sold ${n} pieces for ${g} Starglass`)}else toast('No unlocked Common or Uncommon pieces to sell');gPick=null;dirty=true}
function gCombineR(r){const c=S.inv.filter(p=>p.r===r&&!p.lk&&!isEq(p.u)).sort((a,b)=>a.lv-b.lv||a.il-b.il);if(c.length<5){toast(`Combine needs 5 unlocked, unequipped ${RAR[r].n} pieces`);return}
 const used=new Set(c.slice(0,5).map(p=>p.u));let wax=0;for(const p of c.slice(0,5))for(let l=0;l<p.lv;l++)wax+=waxCost(p.r*4+2,l);S.inv=S.inv.filter(p=>!used.has(p.u));S.fs+=wx(Math.floor(wax*.8));
 const np=genPiece(r+1);const nw=addPiece(np);gPick=np.u;sfx('skill');toast(`Combined into ${nw?'a new ':''}${RAR[np.r].n} ${pName(np)}${wax?' (80% of Wax refunded)':''}`);dirty=true}
function gAwaken(u){const p=pieceBy(u);if(!p||!p.q||(p.aw||0)>=5)return;const f=S.inv.find(x=>x.r===5&&!x.lk&&!isEq(x.u));if(!f){toast('Awakening needs a spare unlocked Mythic piece');return}S.inv=S.inv.filter(x=>x!==f);p.aw=(p.aw||0)+1;sfx('flare');toast(`${pName(p)} awakened! Level cap ${pCap(p)}`);dirty=true}
const craftCost=st=>setDone(st.id)?CRB[st.r]:Math.round(CRB[st.r]*(1+.5*setCnt(st.id)));
function gCraft(id,slot){const st=SETI[id],c=craftCost(st);if(S.fs<c){toast('Not enough Forge Shards');return}
 let sl=slot;if(!setDone(id)){const miss=SL.filter(k=>!(S.eqc[id]||{})[k]);sl=miss[Math.floor(Math.random()*miss.length)]}if(!sl)return;
 if(S.inv.length>=INV){toast('Your bag is full');return}
 S.fs-=c;S.fsSpent=(S.fsSpent||0)+c;const p=mkPiece(st.r,sl,id);addPiece(p);gPick=p.u;sfx('flare');toast(`Crafted ${RAR[p.r].n} ${pName(p)}`);dirty=true}
function gearMigrate(o){S.inv=[];S.eqc={};S.gl={a:0,l:[{},{},{}]};S.fs=S.fs||0;S.fsSpent=S.fsSpent||0;S.fd={d:'',n:0};
 const og=o.gear;if(og&&og.w){for(const [sl,slot] of[['w','staff'],['c','hood']]){const G=og[sl];if(!G||!G.got)continue;
  for(let i=0;i<G.got.length;i++){if(!G.got[i])continue;const r=gR(i);const p=r>=6?mkPiece(6,slot==='staff'?'staff':'hood',null,slot==='staff'?'dawn':'hearth'):mkPiece(r,slot,r>=2?SETS.filter(x=>x.r===r)[i%3].id:null);p.m=slot==='staff'?'tapD':'compD';p.lv=Math.min(100,G.lv[i]||0);addPiece(p);p.nw=0;S.fs+=Math.max(0,(G.n[i]||1)-1)*(1+2*r)}}
  for(const slot of['staff','hood']){const best=S.inv.filter(p=>p.s===slot).sort((a,b)=>mainVal(b)-mainVal(a))[0];if(best)S.gl.l[0][slot]=best.u}}
 S.gv2=1;gDirty=1}
