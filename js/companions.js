// Wickstorm: Companion depth: stars, traits, specials, bond, expeditions.
/* ---------- companion depth ---------- */
const CRATE='<svg viewBox="0 0 48 48"><g stroke="#3a2414" stroke-width="2.2" stroke-linejoin="round"><path d="M6 18h36v24H6z" fill="#b5793e"/><path d="M4 10h40v10H4z" fill="#d08a52"/><path d="M6 26h36M6 34h36" fill="none" stroke-width="1.4"/><path d="M20 10h8v32h-8z" fill="#ffcf4a"/><circle cx="24" cy="22" r="4" fill="#a35be0"/></g><path d="M14 14h4M30 14h4" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></svg>';
const SHI='<svg class="ico" viewBox="0 0 16 16"><path d="M8 1l4 5-4 9-4-9z" fill="#c9a0ff" stroke="#3b1f6e" stroke-width="1.1" stroke-linejoin="round"/><path d="M8 1v14M4 6h8" stroke="#3b1f6e" stroke-width=".7" opacity=".6"/><path d="M6.4 4.2L7.3 3" stroke="#fff" stroke-width="1.1"/></svg>';
const CR=[0,1,2,2,3,3,4,5,0,0,1,1,2,2,3,3,4,4,5,5,5,5];
const RB=[[3,20],[18,110],[250,3500],[2e4,1e6],[5e5,8e7],[7e6,6e9]],RK=[.55,.57,.6,.62,.65,.68];
COMPS.forEach((c,i)=>{c.b=RB[CR[i]][0];c.c=RB[CR[i]][1]});
const LORE={thistle:'Rolls around in thunderclouds until every spine crackles.',bub:'Collects shiny stones and only shares the ugly ones.',quill:'Steals secrets the way other ravens steal spoons.',flick:'Lights up the river at night. Bites if bored.',fen:'Was raised by snowstorms and still talks like one.',bram:'Smells like toast. Hits like a falling tree.',murk:'Has lived at the bottom of the pond longer than the pond.',koi:'Swims in boiling water and complains it is chilly.',glim:'Not one firefly. Thousands, and they all agree.',sol:'A lion made of a summer afternoon.',tide:'Sleeps under the sea and dreams of lanterns.',ash:'Has burned to ash and come back nine times so far.',lumen:'The light inside the first lantern, given a shape.',aurum:'A cat who sleeps on coins. They multiply when it purrs.',pip:'A spark that hopped out of the first lantern and never went back.',marrow:'Built from a glacier that wanted to see the world. Slow, steady, unbreakable.',sable:'Shoots arrows made of moonless night. Never misses twice.',volta:'Traded a sky-ship for a storm and never looked back.',cinder:'A loyal hound of living lava. Warm to hug, briefly.',rime:'Knits snowflakes into spells. Cannot stand summer.',zephra:'A kite that cut its string and learned to call thunder.',nox:'An old owl who has watched every night since the first one.'};
const TK={pip:['tap','Kindling'],thistle:['flare','Static Spines'],bub:['cd','Cool Splash'],
 marrow:['timer','Glacier Wall'],quill:['glint','Sharp Eyes'],flick:['comp','Spark Link'],
 sable:['comp','Keen Shot'],volta:['gold','Plunder'],fen:['skill','Fox Cunning'],bram:['boss','Tusk Charge'],
 cinder:['tap','Molten Bite'],rime:['cd','Frostcall'],murk:['gold','Sunken Hoard'],koi:['comp','Warm Current'],
 zephra:['timer','Tailwind'],glim:['glint','Swarm Light'],sol:['comp','Pride'],
 nox:['comp','Night Watch'],tide:['boss','Undertow'],ash:['tap','Rebirth Flame'],lumen:['skill','Guiding Light'],aurum:['gold','Midas Paw']};
const RF=[1,1.5,2.2,3.2,4.5,6];
const BUILDK={tap:'Tap build',glint:'Glint build',gold:'Gold build',flare:'Flare build',boss:'Boss build',timer:'Boss build',cd:'Skill build',skill:'Skill build',comp:'Companion build'};
const SPX={tap:'Also adds 5 to your combo.',glint:'Also opens a glint.',gold:'Also drops Gold worth one kill.',flare:'Also fills 6% of the Flare meter.',boss:'Deals ×1.5 against bosses.',timer:'Against a boss, also adds 1.5 s to the timer.',cd:'Also takes 2 s off every skill cooldown.',skill:'Also takes 1 s off every skill cooldown.',comp:'Also brings every other special 2 s closer.'};
const TKD={timer:v=>`+${(2*v).toFixed(1)} s boss timer`,cd:v=>`−${fmt(3*v)}% skill cooldowns`,tap:v=>`+${fmt(8*v)}% tap damage`,gold:v=>`+${fmt(15*v)}% Gold`,glint:v=>`+${fmt(15*v)}% glint damage`,flare:v=>`+${fmt(10*v)}% Flare gain`,crit:v=>`+${(1*v).toFixed(1)}% crit chance`,boss:v=>`+${fmt(12*v)}% damage to bosses`,skill:v=>`+${fmt(10*v)}% skill power`,comp:v=>`+${fmt(10*v)}% companion damage`};
const trk=k=>{let a=0;for(const id in TK)if(TK[id][0]===k)a+=trv(id);return a};
const TRAIT={};
for(const id in TK)TRAIT[id]={n:TK[id][1],d:TKD[TK[id][0]]};
const SPEC={thistle:{n:'Needle Roll',cd:14,k:8,d:'Rolls into the enemy.'},bub:{n:'Splash',cd:15,k:8,d:'A big wet splash.'},quill:{n:'Feather Storm',cd:16,k:9,d:'A flurry of black feathers.'},flick:{n:'Zap',cd:12,k:7,d:'A quick electric jolt.'},fen:{n:'Frost Pounce',cd:18,k:10,d:'Leaps from the snow.'},bram:{n:'Charge',cd:20,k:12,d:'Tramples straight through.'},murk:{n:'Deep Gulp',cd:24,k:14,d:'Swallows a chunk of the enemy.'},koi:{n:'Boiling Leap',cd:18,k:11,d:'Jumps out of a boiling pond.'},glim:{n:'Blinding Swarm',cd:20,k:12,d:'A thousand tiny lights at once.'},sol:{n:'Sunroar',cd:22,k:14,d:'A roar that burns like noon.'},tide:{n:'Tidal Wave',cd:26,k:18,d:'Crashes a wave down on the enemy.'},ash:{n:'Rebirth',cd:26,k:18,d:'Explodes into flame and comes back.'},lumen:{n:'Guiding Beam',cd:24,k:17,d:'A beam of lantern light.'},aurum:{n:'Golden Swipe',cd:24,k:17,d:'A swipe that rains coins.'},pip:{n:'Ember Burst',cd:14,k:8,d:'A burst of sparks.'},marrow:{n:'Frost Slam',cd:20,k:10,d:'Shakes the ground.'},sable:{n:'Shadow Volley',cd:16,k:9,d:'A rain of black arrows.'},volta:{n:'Cannon Barrage',cd:18,k:4,d:'Three cannon shots in a row.'},cinder:{n:'Lava Pounce',cd:22,k:12,d:'Leaps out of the lava.'},rime:{n:'Blizzard',cd:24,k:10,d:'A whirl of ice and snow.'},zephra:{n:'Thunderclap',cd:20,k:10,d:'A crack of thunder.'},nox:{n:'Moonbeam',cd:26,k:18,d:'A huge beam of moonlight.'}};
for(const id in SPEC)SPEC[id].k=Math.round(SPEC[id].cd*RK[CR[CI[id]]]*10)/10;
const STAR_NEED=[20,50,120,250,500],BOND_T=[30,100,250,600,1300,2800,5500,10000,18000,30000];
const cx=id=>S.cx[id]||(S.cx[id]={st:0,sh:0,bx:0});
const starMul=i=>Math.pow(1.6,cx(COMPS[i].id).st);
const bondLv=id=>{const x=cx(id).bx;let l=0;while(l<BOND_T.length&&x>=BOND_T[l])l++;return l};
const bondMul=i=>1+.05*bondLv(COMPS[i].id);
const isAway=id=>{for(const k in S.exp){const e=S.exp[k];if(e&&e.ids.includes(id))return true}return false};
const trv=id=>{if(!activeForm().includes(id))return 0;return (1+.5*cx(id).st)*RF[CR[CI[id]]]};
const SPT={};
function cStars(st){return`<span class="cstars">${'★'.repeat(st)}<i>${'★'.repeat(5-st)}</i></span>`}
function ascend(id){const c=cx(id);if(c.st>=5)return;const need=STAR_NEED[c.st];if(c.sh<need){toast(`Needs ${need} shards`);return}c.sh-=need;c.st++;sfx('flare');buzz(30);toast(`${COMPS[CI[id]].n} ascended to ★${c.st}!`);dirty=true}
function bondGain(n){n*=hm('knot');for(const id of activeForm()){const c=cx(id),b0=bondLv(id);c.bx+=n;const b1=bondLv(id);if(b1>b0){c.sh+=5*b1;S.gems+=20*b1;toast(`${COMPS[CI[id]].n} bond level ${b1}! +${5*b1} shards, +${20*b1} Starglass`)}}}
function cOne(i,ee,boss){return cDps(i).mul(rlh(i)).mul(ssMul(i)*awM(i)).mul(compMul()).mul(glob()).mul(tgtMul(boss))}
function specials(dt){if(!en||respawn>0)return;const f=activeForm().filter(id=>S.cl[CI[id]]>0);
 f.forEach((id,j)=>{const i=CI[id];if(S.cl[i]<10)return;const sp=SPEC[id];if(SPT[id]==null)SPT[id]=sp.cd*(.4+.6*Math.random());SPT[id]-=dt;if(SPT[id]>0)return;SPT[id]=sp.cd;
  if(!en||respawn>0)return;const st=cx(id).st,m=1+.5*st;let d=cOne(i,en.el,en.boss).mul(hx('spec')).mul(sp.k*m*gm('specD'));const q=compPos(j),P=enPos(),col=ELC[COMPS[i].el];
  const kd=TK[id][0];if(kd==='boss'&&en.boss)d=d.mul(1.5);if(kd==='timer'&&en.boss)bossLeft+=1.5;if(kd==='glint'&&glints.length<3)addGlint();if(kd==='cd'||kd==='skill')for(const k in SK)SK[k]=Math.max(0,SK[k]-(kd==='cd'?2:1));if(kd==='flare')S.flare=Math.min(1,S.flare+.06);if(kd==='tap')combo+=5;if(kd==='gold'){const g=GOLD(S.stage).mul(goldMul());S.gold=S.gold.add(g);addFloat(P.x,P.y-P.r-60,'+'+fmt(g),'#ffd36b',15)}if(kd==='comp')for(const o of f)if(o!==id&&SPT[o]!=null)SPT[o]-=2;
  rings.push({x:q.x,y:q.y,r:8*K,life:.6,c:col});rings.push({x:P.x,y:P.y,r:14*K,life:.8,c:col});
  if(!RM)for(let k=0;k<14;k++)parts.push({x:P.x+rnd(-P.r,P.r)*.5,y:P.y+rnd(-P.r,P.r)*.5,vx:rnd(-260,260),vy:rnd(-300,60),life:rnd(.5,.9),c:col});
  if(id==='marrow'||id==='nox')shake=Math.max(shake,.2);
  if(B.storm>0&&R('kStatic'))S.flare=Math.min(1,S.flare+.03);
  addFloat(P.x,P.y-P.r-34,sp.n+' '+fmt(d),col,20);tone(300,900,.18,'triangle',.04);
  if(id==='volta'){const d3=d.div(3);hit(d3,'skill');setTimeout(()=>hit(d3,'skill'),180);setTimeout(()=>hit(d3,'skill'),360)}else hit(d,'skill')})}
/* expeditions: companions farm a boss stage you have beaten */
const CAMPS=['c0','c1','c2'],CAMPU=[10,60,150],XH=[1,4,8],XFIGHT=6,XGEAR=.10;
const XPERK={gold:['Gold','+25% Gold'],tap:['gear','+5% gear chance'],glint:['gear','+5% gear chance'],boss:['pow','+25% power'],timer:['pow','+25% power'],comp:['pow','+25% power'],flare:['fs','+50% Forge Shards'],skill:['fs','+50% Forge Shards'],cd:['fs','+50% Forge Shards']};
const expSel={},expUI={};
const xEl=st=>EL[(st*7+3)%4];
const xTopStage=()=>Math.max(10,Math.floor(S.best/10)*10);
const xui=c=>expUI[c]||(expUI[c]={s:null,h:4});
function xAuto(ids,h){if(!ids.length)return xTopStage();for(let st=xTopStage();st>10;st-=10)if(expPreview(st,h,ids).ch>=1)return st;return 10}
function expPreview(st,h,ids){const el=xEl(st),need=HP(st).mul(BOSS_HP);let dps=D0,pw=1,gm2=1,gc=UL('gear')?XGEAR:0,fm=1;
 for(const id of ids){const i=CI[id];dps=dps.add(cOne(i,el,true));const pk=XPERK[TK[id][0]][0];if(pk==='pow')pw+=.25;if(pk==='Gold')gm2+=.25;if(pk==='gear'&&gc)gc+=.05;if(pk==='fs')fm+=.5}
 dps=dps.mul(pw);const ch=ids.length?clamp(dps.mul(30).div(need).toNumber(),0,1):0,fights=XFIGHT*h,won=Math.round(fights*ch),M=hm('map')*(1+hs('exp'));
 return{st,h,el,need,dps,ch,fights,won,gc,il:Math.max(1,Math.floor(st/10)),gold:GOLD(st).mul(goldMul()).mul(won*BOSS_GOLD*gm2*M),g:Math.round(won*M),f:Math.round(won/2*fm*M),sh:Math.max(1,Math.round(2*h*M)),tsec:dps.gt(0)?need.div(dps).toNumber():Infinity}}
function expStart(c){const u=xui(c),ids=(expSel[c]||[]).filter(id=>!isAway(id));if(!ids.length){toast('Pick at least one companion');return}if(S.exp[c])return;
 const st=u.s||xAuto(ids,u.h),pv=expPreview(st,u.h,ids);if(!pv.won){toast('Too weak: they would lose every fight. Pick a lower stage or stronger companions.');return}
 S.exp[c]={ids,end:Date.now()+u.h*36e5,dur:u.h*36e5,rw:pv};expSel[c]=[];sfx('skill');toast(`${ids.map(id=>COMPS[CI[id]].n).join(', ')} set off to fight stage ${fmt(st)} bosses`);dirty=true;save()}
function expCollect(c){const e=S.exp[c];if(!e||Date.now()<e.end)return;const r=e.rw;S.gems+=r.g;S.fs+=r.f;S.gold=S.gold.add(r.gold||0);for(const id of e.ids){cx(id).sh+=r.sh;cx(id).bx+=r.won*5}
 let n=0,eg=0;for(let k=0;k<r.won;k++){if(Math.random()<r.gc){addPiece(genPiece(rollG(),null,r.il));n++}if(Math.random()<.005){eggs().wild++;eg++}}
 S.st.exps=(S.st.exps||0)+1;ssXP(10,1);S.exp[c]=null;sfx('flare');gDirty=1;
 toast(`Expedition back: won ${r.won}/${r.fights} fights. +${fmt(r.gold)} Gold, ${n} gear (item level ${r.il}), +${r.f} Forge Shards, +${r.g} Starglass${eg?`, ${eg} Wild Egg${eg>1?'s':''}`:''}`);dirty=true;save()}
function expRecall(c){S.exp[c]=null;toast('Recalled. No rewards this time.');dirty=true}
const expReady=()=>CAMPS.filter(c=>S.exp[c]&&Date.now()>=S.exp[c].end).length;
function expMigrate(){for(const k of['moss','cave','peak','ruin']){const e=S.exp[k];if(e&&e.rw){S.gems+=e.rw.g||0;S.fs+=wx(e.rw.w||0);S.gold=S.gold.add(e.rw.gold||0);for(const id of e.ids)cx(id).sh+=e.rw.sh||0}delete S.exp[k]}}
/* kindred shrine */

