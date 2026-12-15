// Wickstorm: Canvas scene and update(): enemies, taps, kills, bosses, overkill, spells in battle.
/* ---------- canvas & scene ---------- */
let W=0,H=0,DPR=1,K=1;
function resize(){const r=cv.getBoundingClientRect();DPR=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);K=W<560?clamp(Math.min(W/430,H/420),.6,1.3)*.72*Math.min(1,H/380):clamp(Math.min(W/720,H/520),.55,1.5);}
const LOW=()=>W<560;
const ro=new ResizeObserver(resize);ro.observe(cv);
const gY=()=>H*(LOW()?.83:.74);
const wardX=()=>W*(W<560?.3:.22);
const lantern=()=>({x:wardX()+44*K,y:gY()-150*K});

let en=null,respawn=0,T=0;
const parts=[],floats=[],rings=[];let glints=[],glintT=1,moth=null,mothT=rnd(40,70),scorchN=0,stormN=0,lanternPulse=0,shake=0;
function spawn(){
 const boss=S.wave>=10&&!S.farm;
 const el=boss?nextBossEl():EL[Math.floor(Math.random()*4)];
 const ki=Math.floor(Math.random()*KIND.length);
 const hp=HP(S.stage).mul((boss?BOSS_HP:1)*(1+.27*Math.min(1,(S.wk||0)/KN(S.stage))));
 const chest=!boss&&Math.random()<.01*R('gChest')+gs('chestC')/100;
 en={boss,el,k:KIND[ki],hp,max:hp,chest,seed:Math.random()*10,lobes:3+Math.floor(Math.random()*3),flash:0,sq:0,born:T,
  name:boss?`${BOSSN[S.stage%BOSSN.length]} ${BOSST[S.stage%BOSST.length]}`:KIND[ki].n};
 glints=[];glintT=.6;
 if(boss){bossLeft=bossTime();sfx('boss')}
}
let bossLeft=0;
function enPos(){const r=Math.min((en&&en.boss?92:62)*K*(en&&en.k.wide?1.12:1),H*(en&&en.boss?.21:.16));return{x:W*(W<560?.73:.66),y:gY()-r*.95,r}}

// Overkill 2.0 (v60): leftover damage from a kill flows into the next enemies of the stage, 1:1
const OVK=1,RCAP=4,RSTEP=2*Math.log10(1.45);
let rampR=null;
// a boss killed mostly by one hit r times its HP skips ahead: +1 stage per ×2.1 (two stages of HP growth), at most RCAP
const rampK=r=>r==null?0:Math.max(0,Math.min(RCAP+(R('hStamp')?1:0),Math.floor(r/RSTEP+1e-9)));
function overkill(rem,q){const kn=KN(S.stage);let n=0;
 while(S.wk+n<kn&&n<200){const h=HP(S.stage).mul(1+.27*Math.min(1,(S.wk+n)/kn));if(rem.lt(h.mul(OVK)))break;rem=rem.sub(h);n++}
 if(!n)return;const g=GOLD(S.stage).mul(goldMul()).mul(n);S.gold=S.gold.add(g);S.st.kills+=n;bondGain(n);S.st.ovk=(S.st.ovk||0)+n;
 S.wk+=n;if(S.wk>=kn){S.wk=kn;S.wave=10}
 addFloat(q.x,q.y-q.r-40,`Overkill ×${n+1}`,'#ffb547',n>=10?24:20);addFloat(q.x+q.r*.9,q.y-q.r*.2-26,'+'+fmt(g),'#ffd36b',17);
 if(!RM)for(let i=0;i<Math.min(16,4+n);i++)puffs.push({x:q.x+rnd(-q.r,q.r)*.8,y:q.y+rnd(-q.r,q.r)*.6,r:rnd(.2,.4)*q.r,life:rnd(.4,.7),c:'#ffb547'})}
function rampage(k,p){let g=D0,kl=0;for(let j=0;j<k;j++){const st=S.stage+j,kn=KN(st);g=g.add(GOLD(st).mul(kn+BOSS_GOLD*RX('gBounty')*gm('goldB')));kl+=kn}
 g=g.mul(goldMul());S.gold=S.gold.add(g);S.stage+=k;S.st.kills+=kl;if(R('hMom'))B.mom=10;S.st.bosses+=k;S.st.ramp=(S.st.ramp||0)+k;bondGain(kl);
 addFloat(p.x,p.y-p.r-70,`RAMPAGE! +${k} stage${k>1?'s':''}`,'#ff7a3d',26);addFloat(p.x+p.r*.9,p.y-p.r*.2-40,'+'+fmt(g),'#ffd36b',18);shake=.45;buzz(40);
 if(!RM)for(let i=0;i<10;i++)rings.push({x:p.x,y:p.y,r:10+i*6,life:.5+i*.05,c:i%2?'#ff7a3d':'#ffd36b'});
 if(!S.rampT){S.rampT=1;setTimeout(()=>toast(`Rampage! Crushing a boss in one hit skips you ahead, up to ${RCAP+(R('hStamp')?1:0)} stages`),400)}}
// burst: for companion damage (tiny per-frame ticks) the team's damage over a quarter second, about one tap's spacing.
// It counts as the hit size for Rampage and also carries over the respawn gap, so idle teams overkill too.
function hit(d,kind,burst){
 if(!en||respawn>0)return;
 if(en.boss)rampR=en.hp.gte(en.max.mul(.5))?D(burst||d).div(en.max).log10():null;
 en.hp=en.hp.sub(d);if(kind!=='dps'){en.flash=.1;en.sq=.12;en.kb=1}
 // Executioner: during Stillness a boss (any enemy with Apex Hunter) below the line dies at once
 if(B.still>0&&R('hExec')&&(en.boss||R('hApex'))&&en.hp.gt(0)&&en.hp.lt(en.max.mul((2+R('hExec'))/100))){const q=enPos();addFloat(q.x,q.y-q.r-50,'Executed!','#ff8a8f',22);rings.push({x:q.x,y:q.y,r:12,life:.7,c:'#e0525a'});en.hp=D0}
 if(en.hp.lte(0)){setText($('#eHp'),'0 HP');$('#eBar').style.width='0%';const ov=en.hp.neg(),nb=!en.boss&&!S.farm,q=enPos();kill();if(nb&&S.wave<10)overkill(burst?ov.add(burst):ov,q)}
}
function addFloat(x,y,t,c,s){if(ATT&&(y<H*.5||floats.length>6))return;if(floats.length>40)floats.shift();floats.push({x,y,t,c,s:s||16,life:1})}
function kill(){
 const p=enPos();
 let g=GOLD(S.stage).mul(goldMul()).mul((en.boss?BOSS_GOLD*RX('gBounty')*gm('goldB'):1)*(en.chest?10:1));
 if(Math.random()<hv('twin')+gs('dblG')/100){g=g.mul(2)}
 S.gold=S.gold.add(g);S.st.kills++;bondGain(en.boss?5:1);if(en.boss)ssXP(4,1);
 if(R('lFlow')&&SKILLS.some(x=>B[SPB[x.id]]>0&&x.id!=='sun'))S.oil=Math.min(oilMax(),(S.oil||0)+.005*oilMax());
 if(B.gh>0&&R('gShower')){const cg=GOLD(S.stage).mul(goldMul()).mul(2+R('gShower'));S.gold=S.gold.add(cg);addFloat(p.x-p.r*.6,p.y-p.r*.5,'Coins +'+fmt(cg),'#ffe38a',15)}
 if(en.boss&&!S.fails&&R('hTrophy'))S.troph=(S.troph||0)+1;
 addFloat(p.x+p.r*.9,p.y-p.r*.2,'+'+fmt(g),'#ffd36b',en.boss||en.chest?22:15);
 const L=lantern();
 if(!RM){for(let i=0;i<(en.boss?10:5);i++)puffs.push({x:p.x+rnd(-p.r,p.r)*.6,y:p.y+rnd(-p.r,p.r)*.5,r:rnd(.25,.45)*p.r,life:rnd(.5,.8),c:i%2?'#221838':mix('#221838',ELC[en.el],.4)});const gt=goldTarget();for(let i=0;i<(en.boss?10:4);i++)parts.push({coin:1,x:p.x+rnd(-10,10),y:p.y,vx:rnd(-140,140),vy:rnd(-300,-160),life:1.35,tx:gt.x,ty:gt.y})}
 if(!RM)for(let i=0;i<(en.boss?20:8);i++)parts.push({x:p.x+rnd(-p.r,p.r)*.6,y:p.y+rnd(-p.r,p.r)*.6,vx:rnd(-160,160),vy:rnd(-220,40),life:rnd(1,1.6),tx:L.x,ty:L.y,c:ELC[en.el]});
 sfx(en.boss?'bosskill':'kill');
 if(en.boss){
  S.st.bosses++;buzz(30);if(!S.fc){if(S.stage>=UU.eggs-1){S.fc=1;dropLoot({k:'egg',t:'wild'},p.x,p.y)}}else{const r=Math.random();const em=kinFx().egg;if(r<.0001*em)dropLoot({k:'egg',t:'star'},p.x,p.y);else if(r<.0009*em)dropLoot({k:'egg',t:'glow'},p.x,p.y);else if(r<.0009*em+(.004+gs('crateC')/100+hs('eggC')/10)*em)dropLoot({k:'egg',t:'wild'},p.x,p.y)}if(res('g',1)&&Math.random()<.1){S.gems+=5;addFloat(p.x,p.y-p.r-80,'+5 Starglass','#a9e4ff',18)}
  if(UL('gear')&&(!S.fg||Math.random()<GDROP+hs('gearC'))){S.fg=1;farmDrop()}
{const lp=!S.fails&&R('wLeap')>0&&Math.random()<R('wLeap')/100;S.stage+=lp?2:1;if(lp)setTimeout(()=>toast('Leap! You skipped a stage'),250)}
  {const rk=rampK(rampR);rampR=null;if(rk)rampage(rk,p)}
  if(frN(S.stage)>0&&!S.frT){S.frT=1;setTimeout(()=>toast('New ground! Past your record, enemies get tougher with every stage'),900)}S.wave=1;S.wk=0;S.farm=false;S.fails=0;S.farmKills=0;
  if(S.stage>S.maxStage)S.maxStage=S.stage;
  if(S.stage>S.best){const ob=S.best;S.best=S.stage;onBest(ob)}
  shake=.35;
 }else if(S.farm){
  S.farmKills++;if(S.set.autoBoss&&S.farmKills>=(R('wRally')?3:10)){S.farm=false;S.farmKills=0;S.wave=10}
 }else{
  S.wk=(S.wk||0)+((Math.random()<.01*R('gSkip')+gs('skipC')/100)?2:1)+((Math.random()<(R('wSkip')+(res('w',1)?5:0)+(res('h',2)?5:0))/100)?2:0);if(S.wk>=KN(S.stage)){S.wk=KN(S.stage);S.wave=10}
 }
 en=null;respawn=.22;
}
function goldTarget(){const g=document.getElementById('cGold'),c=cv.getBoundingClientRect();if(!g)return{x:W,y:0};const r=g.getBoundingClientRect();return{x:r.left-c.left+8,y:r.top-c.top+10}}
let bumpT=0;function bumpGold(){const now=performance.now();if(now-bumpT<120)return;bumpT=now;const el=document.getElementById('cGold').parentNode;el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}
function onBest(ob){
 if(Math.floor((S.best-1)/10)>Math.floor((ob-1)/10)){const isl=Math.floor((S.best-1)/10),g=20+Math.min(180,4*isl);S.gems+=g;const et=isl%50===0?'star':isl%10===0?'glow':isl<=10?'wild':'';if(et)eggs()[et]++;toast(`Island cleared! +${g} Starglass${et?` and a ${EGI[et].n}`:''}`)}
 SKILLS.forEach(s=>{if(ob<s.u&&S.best>=s.u)buildSkills()});
 if(ob>=UU.tree&&Math.floor(ob/PTS_EVERY)<Math.floor(S.best/PTS_EVERY)){toast('+1 skill point! Spend it in Skills');sfx('flare')}
 unlScan();
 dirty=true;
}
function bossFail(){S.farm=true;S.fails++;S.farmKills=0;S.wave=10;toast('The boss escaped. Level up, then try again.');en=null;respawn=.3}

// tap numbers take the colour of the path whose spell bonus is running, so the build shows in battle
const pathTint=()=>B.still>0&&R('hCold')?'#ffb0b4':B.rain>0&&R('fDance')?'#ffc49a':B.spot>0&&R('lSpot')?'#fff0a8':B.gh>0&&R('gGild')?'#ffe38a':B.mom>0&&R('hMom')?'#ffb0b4':'';
// a spell glows in its path colour while path nodes are adding to it
const spPow=id=>TREES.find(t=>t.id===SPP[id]).nodes.some(n=>n.sp===id&&(n.act||n.pw)&&R(n.id));
function tapAt(x,y,auto,mul){
 if(!en||respawn>0)return;
 const p=enPos();let glint=-1;
 if(!auto){for(let i=0;i<glints.length;i++){const g=glints[i];if(Math.hypot(x-(p.x+g.x*p.r),y-(p.y+g.y*p.r))<Math.max(30,40*K)){glint=i;break}}}
 if(!auto){S.st.taps++;combo=comboT>0?combo+1:1;comboT=.9;if(combo>(S.st.bestCombo||0))S.st.bestCombo=combo;comboUI()}
 // Scorching Drops: rain drops fill the Flare like taps and every 5th one pops a glint
 if(auto==='rain'&&R('fScorch')){addFlare(.008);if(glints.length&&++scorchN%5===0)glint=0}
 // Firestorm: during Ember Rain every 10th tap or drop calls a meteor
 if(B.rain>0&&R('fStorm')&&(!auto||auto==='rain')&&++stormN%10===0){const md=tapDmg(en.boss).mul(spw(SKD('rain'))).mul(30+10*R('fStorm'));rings.push({x:p.x,y:p.y,r:12,life:.9,c:'#ff7a3d'});if(!RM)for(let i=0;i<10;i++)parts.push({x:p.x+rnd(-p.r,p.r)*.4,y:p.y-p.r*1.6,vx:rnd(-60,60),vy:rnd(200,420),life:.6,c:i%2?'#ff7a3d':'#ffd36b'});addFloat(p.x,p.y-p.r-40,'Meteor '+fmt(md),'#ff9b5e',22);hit(md,'tap');if(!en)return}
 let d=tapDmg(en.boss).mul(auto?1:comboMul()).mul(mul||1),txt,col='#fff',sz=15;
 if(!auto&&glint<0&&res('f',1)&&S.st.taps%20===0){d=d.mul(glintMul());col='#ffe08a';sz=21}
 if(glint>=0){
  const g=glints.splice(glint,1)[0];d=d.mul(glintMul());S.st.glints++;col='#ffe08a';sz=22;
  addFlare(.05);sfx('crit');buzz(8);
  for(let i=0;i<8&&!RM;i++)parts.push({x:p.x+g.x*p.r,y:p.y+g.y*p.r,vx:rnd(-200,200),vy:rnd(-200,200),life:.5,c:'#fff3c4'});
  if(B.frenzy>0&&R('fSpark')){d=d.mul(2);col='#fff3c4'}
 }else if(Math.random()<critCh()){d=d.mul(hm('fang')).mul(hx('crit')).mul((3+.5*R('fMolten'))*gm('critD'));col='#ffb547';sz=18}
 if(!auto)addFlare(.008);
 if(!auto&&S.best<150&&d.gte(en.max)){sz+=7;col=col==='#fff'?'#ffe9a3':col;rings.push({x:p.x,y:p.y,r:p.r*.6,life:.45,c:col})}
 if(col==='#fff'){const pc=pathTint();if(pc)col=pc}
 if(!auto||Math.random()<.3)addFloat(p.x+rnd(-p.r*.9,p.r*.9),p.y-rnd(-p.r*.3,p.r*.8),fmt(d),col,sz);
 if(!auto){lanternPulse=1;sfx('hit')}
 hit(d,'tap');
}
function addGlint(){const a=rnd(0,Math.PI*2),rr=rnd(.15,.65),l=1.15*(1+.1*R('fGlint'));glints.push({x:Math.cos(a)*rr,y:Math.sin(a)*rr,life:l,max:l})}

function comboUI(){const el=$('#combo');if(!el)return;if(combo<5){el.hidden=true;return}el.hidden=false;setText($('#cbN'),combo+' combo');setText($('#cbM'),'×'+comboMul().toFixed(2)+' taps');
 const cap=combo>=comboCap();el.classList.toggle('max',cap);if(combo%50===0||combo===comboCap()){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')}}
function addFlare(a){S.flare=Math.min(1,S.flare+a*(1+.1*R('lCharge'))*gX('c',0)*(sty('fist')?1.5:1)*hm('bellow')*(res('l',0)?1.25:1)*(1+.1*trk('flare'))*kinFx().flare)}
function fireFlare(){if(!UL('flare'))return;
 if(S.flare<1)return;
 S.flare=Math.min(.9,hv('plume')+gs('keepF')/100);S.st.flares++;
 let d=tapDmg(false).mul(25).add(dpsN().mul(6)).mul(hm('flint')).mul(hx('flare')).mul(RX('lBlind')*(1+.6*R('lMulti'))*gm('flareD'));
 for(let i=0;i<R('lMulti');i++)rings.push({x:lantern().x,y:lantern().y,r:20,life:1.3+.3*i,c:'#ffb547'});
 rings.push({x:lantern().x,y:lantern().y,r:20,life:1,c:'#ffe08a'});shake=.3;sfx('flare');
 if(R('lAfter'))B.after=2*R('lAfter');
 if(res('l',3))SK.sun=0;
 let n=0;
 while(d.gt(0)&&n<12){
  if(!en){if(S.wave>=10&&!S.farm&&n>0)break;spawn();respawn=0}
  const bm=en.boss?bossMul():D1,need=en.hp.div(bm);const take=Decimal.min(d,need);
  const p=enPos();addFloat(p.x,p.y-30,fmt(take.mul(bm)),'#ffe08a',24);
  if(en.boss)rampR=en.hp.gte(en.max.mul(.5))?d.mul(bm).div(en.max).log10():null;
  en.hp=en.hp.sub(take.mul(bm));d=d.sub(take);n++;
  if(en.hp.lte(en.max.mul(1e-9))){en.hp=D0;kill();respawn=.22}else break;
 }
}
function sunburst(k){if(!en||respawn>0)return;const p=spw(SKD('sun'));let d=dps(en.el,en.boss).mul(15).add(tapDmg(en.boss).mul(20)).mul(p).mul(RX('lSun')*gm('sunD')*k);
 // Solar Pierce: a floor of the boss's max HP, so Sunburst still bites on a wall
 if(en.boss&&R('lPierce'))d=Decimal.max(d,en.max.mul((1+.5*R('lPierce'))/100));
 const q=enPos();rings.push({x:q.x,y:q.y,r:10,life:.8,c:'#fff1b0'});addFloat(q.x,q.y-q.r-30,(k<1?'Twin Sun ':'Sunburst ')+fmt(d),'#fff1b0',22);hit(d,'skill')}
function castSkill(id){
 const s=SKILLS.find(x=>x.id===id);if(S.best<s.u||SK[id]>0)return;
 if(!ATT){const oc=oilCost(s);if(S.oil<oc){if(!castSkill.q)toast(`Not enough Oil for ${s.n} (${oc})`);return}if(id==='sun'&&!en)return;if(Math.random()<.02*R('lSecond')){const q=lantern();addFloat(q.x,q.y-40,'Second Wick: free!','#ffe08a',16)}else S.oil-=oc}
 const p=spw(s);if(res('l',1))S.flare=Math.min(1,S.flare+.08);
 if(id==='sun'){if(!en)return;sunburst(1);if(R('lSpot'))B.spot=5;if(R('lTwin'))B.twin=2}
 if(id==='rain')B.rain=durOf(s);
 if(id==='gold')B.gh=durOf(s);
 if(id==='storm')B.storm=durOf(s);
 if(id==='frenzy'){B.frenzy=durOf(s);glintT=0}
 if(id==='still')B.still=durOf(s);
 SK[id]=cdOf(s);S.st.skills++;sfx('skill');
}

/* ---------- update ---------- */
let dirty=true,saveT=0,advT=0;
function update(dt){
 T+=dt;S.run+=dt;S.st.time+=dt;
 for(const k of['fury','after','gh','rain','storm','frenzy','still','spot','mom'])if(B[k]>0)B[k]=Math.max(0,B[k]-dt);
 if(B.twin>0){B.twin-=dt;if(B.twin<=0){B.twin=0;sunburst(.5)}}
 for(const k in SK)if(SK[k]>0)SK[k]=Math.max(0,SK[k]-dt);
 {const m=oilMax();if(S.oil==null||!isFinite(S.oil))S.oil=m;S.oil=Math.min(m,S.oil+oilRegen()*dt)}
 if(comboT>0){comboT-=dt;if(comboT<=0){combo=0;comboUI()}}
 if(R('hApex')&&en&&en.boss&&respawn<=0&&B.still<=0&&SK.still<=0&&S.best>=SKD('still').u){castSkill.q=1;castSkill('still');castSkill.q=0}
 if(R('lAuto')&&S.set.autoSk&&en){castSkill.q=1;for(const s of SKILLS)if(S.best>=s.u&&SK[s.id]<=0)castSkill(s.id);castSkill.q=0}
 specials(dt*(sty('kin')?1.5:1)*hm('collar')*(res('k',1)?1.25:1)*gm('specC')*(B.storm>0&&R('kEye')?2:1));
 if(respawn>0){respawn-=dt;if(respawn<=0){respawn=0;spawn()}}
 if(!en&&respawn<=0)spawn();
 if(en&&respawn<=0&&S.flare>=1&&R('wFlare')&&S.set.autoF!==false)fireFlare();
 if(en){
  const d=dps(en.el,en.boss);if(d.gt(0))hit(d.mul(dt),'dps',d.mul(.25));
  if(B.rain>0){B.rainAcc+=dt*Math.min(40,hm('chal').mul(10*gm('rainD')).toNumber());const rm=spw(SKD('rain'));while(B.rainAcc>=1&&en){B.rainAcc--;tapAt(0,0,'rain',rm)}}
  if(R('fHot')){B.hotAcc+=dt*R('fHot');while(B.hotAcc>=1){B.hotAcc--;tapAt(0,0,true)}}
  if(en&&en.boss&&respawn<=0){if(B.still<=0)bossLeft-=dt;if(bossLeft<=0)bossFail()}
  if(en){
   glintT-=dt;
   if(glintT<=0&&glints.length<(B.frenzy>0?3:R('fTwin')?2:1)){addGlint();glintT=B.frenzy>0?.25:rnd(.9,1.6)/(1+.05*R('fGlint'))/hm('eye')/gm('glintF')}
  }
 }
 for(const g of glints)g.life-=dt;glints=glints.filter(g=>g.life>0);
 for(const f of lootFx)f.age+=dt;
 for(const f of lootFx.slice())if(f.it.k==='egg'&&f.age>1.3)collectLoot(f,true);
 autoT-=dt;if(autoT<=0){autoT=.5;autoTick()}
 // moth
 mothT-=dt;
 if(!moth&&mothT<=0){moth={t:0,dur:12,dir:Math.random()<.5?1:-1,y0:rnd(.18,.4)}}
 if(moth){moth.t+=dt;if(moth.t>moth.dur){moth=null;mothT=rnd(70,140)/(1+.1*R('gMoth'))/(sty('gild')?2:1)/hm('lcoin')/gm('mothF')}}
 // fx
 for(const p of parts){p.life-=dt;if(p.tx!==undefined&&p.life<.9){p.x+=(p.tx-p.x)*Math.min(1,dt*4);p.y+=(p.ty-p.y)*Math.min(1,dt*4)}else{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt}}
 for(let i=parts.length-1;i>=0;i--){const q=parts[i];if(q.life<=0||(q.coin&&q.life<.8&&Math.hypot(q.x-q.tx,q.y-q.ty)<14)){if(q.coin)bumpGold();parts.splice(i,1)}}
 for(const f of floats){f.life-=dt*.9;f.y-=40*dt;f.age=(f.age||0)+dt}
 for(const o of orbs)o.t+=dt*2.4;for(let i=orbs.length-1;i>=0;i--)if(orbs[i].t>=1){if(en&&respawn<=0&&!RM){const q=enPos();for(let j=0;j<3;j++)parts.push({x:q.x+rnd(-8,8),y:q.y+rnd(-8,8),vx:rnd(-120,120),vy:rnd(-160,0),life:.35,c:orbs[i].c})}orbs.splice(i,1)}
 for(const p of puffs){p.life-=dt*1.6;p.r+=60*K*dt;p.y-=20*dt}for(let i=puffs.length-1;i>=0;i--)if(puffs[i].life<=0)puffs.splice(i,1)
 for(let i=floats.length-1;i>=0;i--)if(floats[i].life<=0)floats.splice(i,1);
 for(const r of rings){r.life-=dt*1.4;r.r+=900*dt*K}
 for(let i=rings.length-1;i>=0;i--)if(rings[i].life<=0)rings.splice(i,1);
 if(en){en.flash=Math.max(0,en.flash-dt);en.sq=Math.max(0,en.sq-dt);en.kb=Math.max(0,(en.kb||0)-dt*6)}
 lanternPulse=Math.max(0,lanternPulse-dt*3);shake=Math.max(0,shake-dt);
 advT-=dt;if(advT<=0){advT=1;const e=runEmb();if(e.gt(0)){const r=e.div(Math.max(1,S.run/60));if(r.gt(S.peak))S.peak=r}}
 saveT+=dt;if(saveT>10){saveT=0;save()}
}

