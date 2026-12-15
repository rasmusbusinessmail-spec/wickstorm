// Wickstorm: Game state S (fresh, migrations), spell power, derived stats (dps, tapDmg, multipliers), Nightfall relic bonus.
/* ---------- state ---------- */
function fresh(){return{v:1,clv:CLV,rel:{shade:{l:0,s:0},flame:{l:0,s:0},frost:{l:0,s:0},storm:{l:0,s:0}},gold:D0,stage:1,wave:1,maxStage:1,best:1,wl:1,cl:COMPS.map(c=>c.id==='pip'?1:0),form:['pip'],own:{pip:1},ownv:1,crates:0,fc:0,pond:null,rods:[null,null,null],fl:{},
 tree:{a:0,l:[{},{},{}],v2:1,v3:1,v4:1,v5:1,v6:1,v7:1,v8:1,v9:1},emb:D0,embTot:D0,et:{},h:{},hb:{},att:{},hfav:{},hv2:1,hv3:1,hsp:{},rek:0,farm:false,flare:0,run:0,peak:D0,fails:0,farmKills:0,
 st:{taps:0,glints:0,kills:0,bosses:0,flares:0,moths:0,time:0,skills:0,pulls:0,fish:0,hatch:0,qdone:0,reks:0,wlMax:1},gems:0,wax:0,gv3:1,inv:[],eqc:{},gl:{a:0,l:[{},{},{}]},fs:0,fsSpent:0,fd:{d:'',n:0},gv2:1,uidN:0,sum:{w:{lv:1,n:0,next:55},c:{lv:1,n:0,next:55}},q:{day:'',base:{},done:{},bonus:false},q2:{wk:'',base:{},done:{},bonus:false},ach:{},lg:null,kv2:1,pity:{},tp:null,tpi:0,tpb:-1,login:{n:0,day:''},chestAt:0,cx:{},exp:{},sl:{},style:'none',styF:1,
 mail:[{id:'welcome',t:'Welcome, Warden',txt:'Starglass to get you started. Spend it in the Shop, or to crack eggs early.',g:500,w:30}],set:{snd:true,vib:true,buy:1,autoBoss:true,autoSk:true,autoW:true,autoC:true,autoS:true,autoF:true,autoL:true,autoE:true},last:Date.now(),seen:{},unl:{},ss:null,looks:[],look:''}}
let S=fresh();let ATT=true;try{if(sessionStorage.getItem('ws-go'))ATT=false}catch(e){}if(location.hash==='#play')ATT=false;const CLD={d:0,u:null,name:''};const LB={k:'all',all:null,week:null,err:'',at:0};let sb=null,ttMode='in',ttBusy=0,ATTI=[];
const B={fury:0,after:0,gh:0,rain:0,storm:0,frenzy:0,still:0,spot:0,mom:0,twin:0,rainAcc:0,hotAcc:0};
const SK={sun:0,rain:0,gold:0,storm:0,frenzy:0,still:0};
// v61: fewer, bigger spell levels (person: spell upgrades way too cheap). Power per stage of progress is unchanged:
// ×1.4 per level at ~9× the price per level (6 stages of Gold growth), base 300 kills of Gold (was ×1.15, 2.5 stages, 30 kills).
const SKMAX=9999,SKG=1.4,SKK=6,SKB=300;
const skL=s=>S.sl[s.id]||1;
const oilCost=s=>Math.round(s.o*(1+.1*(skL(s)-1)));
// v64: max Oil 1.2 per best stage (was 0.6): spell levels come at about 1 per 6 stages, so Stillness at +10% Oil per level outgrew the whole bar late
const oilMax=()=>(50+1.2*S.best)*(1+.1*R('lWell'));
const oilRegen=()=>(.1+.0024*S.best)*(1+.1*R('lWell'))*(sty('ward')?2:1)*kinFx().oil;
const SKD=id=>SKILLS.find(x=>x.id===id);
const spw=s=>skPow().mul(Decimal.pow(SKG,skL(s)-1)).mul(relM('shade'));
// v64 Spell Paths: spell-active bonuses. Normally they apply while their timer runs. In SPAVG mode (heirloom brake, pacing sim)
// they count at their average (1-u)+u·M, where u is the share of time the spell runs with steady casting, limited by Oil.
let SPAVG=0;
const SPB={sun:'spot',rain:'rain',gold:'gh',storm:'storm',frenzy:'frenzy',still:'still',mom:'mom'};
const AUTOREQ={autoW:'wUpg',autoC:'wComp',autoS:'wSpell',autoF:'wFlare',autoL:'wLoot',autoE:'wEgg',autoSk:'lAuto'};// setting → skill-tree node that makes it work
const castF=()=>R('lAuto')?1:.5;// without AUTO, assume about half the casts by hand
function oilF(){let need=0;for(const s of SKILLS)if(S.best>=s.u)need+=oilCost(s)/cdOf(s);need*=1-.02*R('lSecond');return need>0?Math.min(1,oilRegen()*(R('lFlow')?1.5:1)/need):1}
function upt(id){if(id==='mom')return 0;const s=SKD(id);if(!s||S.best<s.u)return 0;return Math.min(1,(id==='sun'?5:durOf(s))/cdOf(s))*oilF()*castF()}
const spA=(id,f)=>{if(!SPAVG)return B[SPB[id]]>0?f():1;const u=upt(id);if(u<=0)return 1;const M=f();return typeof M==='number'?1-u+u*M:D(M).mul(u).add(1-u)};
// average extra damage per second from Ember Rain drops (in taps) and Sunburst casts, for SPAVG measurements
function spTaps(){const u=upt('rain');if(u<=0)return D0;const r=Math.min(40,hm('chal').mul(10*gm('rainD')).toNumber());return spw(SKD('rain')).mul(u*(r+(R('fStorm')?(r+4)/10*(30+10*R('fStorm')):0)))}
function sunAvg(boss){const s=SKD('sun');if(S.best<s.u)return D0;return dps(null,boss).mul(15).add(tapDmg(boss).mul(20)).mul(spw(s)).mul(RX('lSun')*gm('sunD')*(R('lTwin')?1.5:1)*oilF()*castF()/cdOf(s))}
const spellDps=boss=>tapDmg(boss).mul(spTaps()).add(sunAvg(boss));
const skCost=(s,L)=>GOLD(s.u+SKK*(L-1)).mul(SKB*Math.max(.6,1-hs('costS')));
// old-scale levels (v60 and before, or a save from an older open tab) are far above what the new prices allow: convert them, same power
function skFix(){for(const s of SKILLS){const L=S.sl[s.id];if(L>1&&L>(S.maxStage-s.u+120)/SKK+3)S.sl[s.id]=1+Math.round((L-1)*2.5/6)}}
const STY_U=500,STY_COST=1000;
// t taps, c companions, g Gold; other effects read with sty() where they apply
const STYLES=[{id:'none',n:'Balanced',u:0,t:1,c:1,g:1,d:'No changes. A steady lantern.'},
 {id:'fist',n:'Ember Fist',u:STY_U,t:25,c:.2,g:1,d:'Taps ×25 and Flare charges 50% faster. Companions ×0.2.'},
 {id:'ward',n:'Lantern Ward',u:STY_U,t:.5,c:.5,g:1,d:'Skill power ×10, skills last 50% longer, cool down 30% faster and Oil refills twice as fast. Taps and companions ×0.5.'},
 {id:'kin',n:'Wild Kin',u:STY_U,t:.2,c:25,g:1,d:'Companions ×25 and their specials charge 50% faster. Taps ×0.2.'},
 {id:'gild',n:'Gilded Hand',u:STY_U,t:.5,c:.5,g:20,d:'Gold ×20 and golden moths come twice as often. Taps and companions ×0.5.'}];
const styM=k=>(STYLES.find(x=>x.id===S.style)||STYLES[0])[k];
const sty=id=>S.style===id;
let combo=0,comboT=0;
const mRank=()=>Math.min(100,Math.floor(Math.sqrt((S.st.taps||0)/200)));
const mNeed=r=>200*r*r;
const comboCap=()=>Math.min(500,100+5*mRank()+hv('bracer')+gs('comboC'));
const comboMul=()=>1+Math.min(combo,comboCap())*(.005+hv('echo'));

const R=id=>(S.tree.l[S.tree.a][id]||0)*(NODE[id]?NODE[id].x:1);
const RX=id=>Math.pow(1+EXN[id][0]*NODE[id].x,S.tree.l[S.tree.a][id]||0);
const E=id=>S.et[id]||0;
const slots=()=>R('kSix')?6:5;
const spentIn=(tid,L=S.tree.l[S.tree.a])=>TREES.find(t=>t.id===tid).nodes.reduce((a,n)=>a+nodeSpent(n,L[n.id]||0),0);
const ptsTotal=()=>Math.floor(S.best/PTS_EVERY)+(S.xpts||0);
const ptsFree=()=>ptsTotal()-TREES.reduce((a,t)=>a+spentIn(t.id),0);
const unlockedC=i=>!!(S.own&&S.own[COMPS[i].id]);
const bossTeam=()=>!!(en&&en.boss&&S.tp&&S.tpb>=0&&S.tpb!==S.tpi&&S.tp[S.tpb]&&S.tp[S.tpb].some(id=>S.own[id]));
const activeForm=()=>(bossTeam()?S.tp[S.tpb]:S.form).slice(0,slots()).filter(id=>unlockedC(CI[id])&&!isAway(id));

/* ---------- derived ---------- */
// Nightfall Relics (v75): one per weekly boss; shards come from Nightfall, levels are kept forever
const RELS=[{k:'shade',n:'Gloam Relic',w:'Spell damage',p:'Lantern'},{k:'flame',n:'Ashen Relic',w:'Tap damage',p:'Flame'},{k:'frost',n:'Rime Relic',w:'Companion damage',p:'Kindred'},{k:'storm',n:'Thunder Relic',w:'Boss damage',p:'Hunter'}];
const RELN={};RELS.forEach(r=>RELN[r.k]=r);
const relL=k=>(S.rel&&S.rel[k]&&S.rel[k].l)||0;
// ×1.25 per level and ×2 at every 10th level
const relX=L=>Math.pow(1.25,L)*Math.pow(2,Math.floor(L/10));
const relM=k=>relX(relL(k));
const relCost=L=>Math.ceil(10*Math.pow(1.15,L));
const relReady=()=>RELS.some(r=>S.rel&&S.rel[r.k]&&S.rel[r.k].s>=relCost(relL(r.k)));
const nfMul=()=>S.nf?Math.pow(1.1,S.nf.ol||0)*(1+.05*(S.nf.ward||0)):1;
const glob=()=>hDmg().mul(hm('heart')).mul(hm('comet')).mul(hx('all')).mul(nfMul()*lgDmg()*kinFx().all*gm('allD')*(B.fury>0?3:1)*(B.after>0?2:1)*spA('sun',()=>RX('lSpot'))*spA('still',()=>RX('hCold'))*spA('mom',()=>RX('hMom'))*trophyM()*spA('gold',()=>R('gGild')?1+R('gGild')/10*Math.max(0,goldMul().log10()):1));
const trophyM=()=>R('hTrophy')?Math.pow(1.02,Math.min(SPAVG?1e9:S.troph||0,Math.round(10*R('hTrophy')))):1;
const compMul=()=>hm('bell').mul(hm('banner')).mul(hx('comp')).mul(spA('storm',()=>spw(SKD('storm')).mul(hm('jar')).add(1).mul(RX('kCall')))).mul(gMul('c')*(1+.1*trk('comp'))*(res('k',0)?1.5:1)*(res('k',3)?3:1)*styM('c')*RX('kRoot')*RX('kStr')*relM('frost')*(1+.04*R('kPack')*activeForm().length)*kinFx().comp);
const bossMul=()=>hm('gaunt').mul(hm('skull')).mul(hx('boss')).mul(gm('bossD')*(1+.12*trk('boss'))*RX('kHunt')*RX('hRoot')*weakM()*relM('storm')*(res('h',0)?1.5:1)*(res('h',3)?3:1)*kinFx().boss);
// Weak Spot: bosses below half HP; measurements count it for half the fight
const weakM=()=>{if(!R('hWeak'))return 1;const M=RX('hWeak');return SPAVG?.5+.5*M:en&&en.boss&&en.hp.lt(en.max.mul(.5))?M:1};
// boss heirlooms give half their bonus (the square root) against other enemies too, so bosses and normal enemies can't drift far apart
const normMul=()=>hm('hunt').mul(hx('norm')).mul(gm('huntD')).mul(hm('gaunt').mul(hm('skull')).mul(hx('boss')).sqrt());
const tgtMul=boss=>boss?bossMul():normMul();
