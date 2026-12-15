// Wickstorm: Summons, daily/weekly quests, Goals, mail(), login calendar, free chest, other Starglass sources.
/* summons */
const SUMW=[[70,25,4.5,.45,.05,0],[20,30,28,15,6,1]];
const sumNeed=l=>55*l;
const sumOdds=l=>{const t=(l-1)/9,w=SUMW[0].map((x,k)=>x+(SUMW[1][k]-x)*t),tot=w.reduce((a,b)=>a+b);return w.map(x=>x/tot)};
const SHN={w:'Arms Shrine',c:'Garb Shrine'},SHS={w:['staff','lantern','charm'],c:['hood','cloak','charm']};
function rollItem(l){const w=sumOdds(l);let r=Math.random(),k=0;while(k<5&&r>w[k]){r-=w[k];k++}const q=Math.random();return k*4+(q<.5?0:q<.8?1:q<.95?2:3)}
function summon(sl,count){const cost=count===11?500:1500;if(S.gems<cost){toast('Not enough Starglass. Daily quests, mail and new best stages give more.');return}
 S.gems-=cost;const P=S.sum[sl],out=[];
 for(let j=0;j<count;j++){const p=genPiece(rollR(P.lv),SHS[sl]);out.push([p,addPiece(p)]);P.n++;S.st.pulls++;
  if(P.lv<10&&P.n>=P.next){P.lv++;P.next+=sumNeed(P.lv);mail(`${SHN[sl]} level ${P.lv}`,`Your ${SHN[sl]} reached level ${P.lv}. The odds just got better.`,50*P.lv,20*P.lv)}}
 dirty=true;save();
 showSummon(sl,count,out);
}
/* starglass income */
const QUESTS0=[{id:'taps',n:'Tap 500 times',g:500,r:40},{id:'kills',n:'Defeat 150 enemies',g:150,r:50},{id:'bosses',n:'Beat 5 bosses',g:5,r:60},{id:'glints',n:'Hit 40 glints',g:40,r:40},{id:'flares',n:'Fire 3 Flares',g:3,r:50},{id:'skills',n:'Cast 10 skills',g:10,r:40},{id:'fish',n:'Reel in 2 catches at the Pond',g:2,r:40}];
const QBONUS=200;
const today=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
function mail(t,txt,g,w){S.mail.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t,txt,g:g||0,w:w||0});if(S.mail.length>40)S.mail.shift()}
function qCheck(){wCheck();if(S.q.day!==today()){S.q={day:today(),base:Object.assign({},S.st),done:{},bonus:false};mail('Daily gift','Thanks for lighting the lantern today.',100,20)}}
const qProg=q=>Math.max(0,Math.min(q.g,(S.st[q.id]||0)-(S.q.base[q.id]||0)));
const qReady=()=>qL().filter(q=>!S.q.done[q.id]&&qProg(q)>=q.g).length+(!S.q.bonus&&qL().every(q=>S.q.done[q.id])?1:0);
function qClaim(id){const q=qL().find(x=>x.id===id);if(!q||S.q.done[id]||qProg(q)<q.g)return;S.q.done[id]=1;S.st.qdone++;S.gems+=q.r;ssXP(15);S.fs+=wx(10);sfx('buy');toast(`+${q.r} Starglass, +2 Forge Shards`);dirty=true}
function qBonus(){if(S.q.bonus||!qL().every(q=>S.q.done[q.id]))return;S.q.bonus=true;ssXP(40);S.gems+=QBONUS;S.fs+=wx(50);S.fs+=10;sfx('flare');toast(`All quests done! +${QBONUS} Starglass, +20 Forge Shards`);dirty=true}
function mailClaim(id){const i=S.mail.findIndex(m=>m.id===id);if(i<0)return;const m=S.mail[i];S.gems+=m.g;S.fs+=wx(m.w);S.mail.splice(i,1);sfx('buy');dirty=true}
function mailAll(){let g=0,w=0;for(const m of S.mail){g+=m.g;w+=m.w}S.mail=[];S.gems+=g;S.fs+=wx(w);if(g||w){toast(`+${fmt(g)} Starglass${w?`, +${fmt(wx(w))} Forge Shards`:''}`);sfx('buy')}dirty=true}

function portalSVG(){let runes='';for(let k=0;k<12;k++){const a=k/12*Math.PI*2,x=100+Math.cos(a)*77,y=100+Math.sin(a)*77,d=(a*180/Math.PI+90).toFixed(0);
  runes+=`<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${d})" d="${['M-4 4L0-4 4 4','M-4-3H4M0-4V4','M-3-4L3 4M3-4L-3 4','M-4 0A4 4 0 0 1 4 0M0 0V4'][k%4]}"/>`}
 return`<svg class="p1" viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-linecap="round"><circle cx="100" cy="100" r="95" stroke-width="2" stroke-dasharray="1.5 7"/><circle cx="100" cy="100" r="88" stroke-width="3"/><circle cx="100" cy="100" r="66" stroke-width="1.6"/><g stroke-width="2">${runes}</g></g></svg>
 <svg class="p2" viewBox="0 0 200 200"><g fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><polygon points="100,44 148.5,128 51.5,128"/><polygon points="100,156 51.5,72 148.5,72"/><circle cx="100" cy="100" r="34" stroke-dasharray="10 6"/></g></svg>`}
const PORTAL=portalSVG();

/* more starglass sources */
const LOGIN=[50,75,100,125,150,200,400];
function loginReady(){return S.login.day!==today()}
function loginClaim(){if(!loginReady())return;const k=S.login.n%7,g=LOGIN[k];S.login.n++;S.login.day=today();S.gems+=g;S.fs+=wx(k===6?60:15);sfx('flare');toast(`Day ${k+1} reward: +${g} Starglass`);dirty=true}
function loginModal(){const k=S.login.n%7,rd=loginReady();
 modal(`<h2>Daily login</h2><p>Come back each day for a bigger reward. Day 7 is the big one.</p><div class="lg">${LOGIN.map((g,i)=>`<div class="${i===6?'d7':''} ${i<k||(!rd&&i===k-1)?'got':''} ${rd&&i===k?'now':''}">Day ${i+1}${GEMI}<b>${g}</b></div>`).join('')}</div>`,
  rd?[['Later','ghost',null],['Claim','',loginClaim]]:[['Close','ghost',null]])}
const CHEST_H=4;
const chestLeft=()=>Math.max(0,S.chestAt-Date.now());
function chestOpen(){if(chestLeft()>0){const m=chestLeft(),h=Math.floor(m/36e5),mm=Math.ceil(m/6e4)%60;toast(`Free chest is refilling: ${h} h ${mm} min`);return}
 const g=Math.round((30+Math.min(70,Math.floor(S.best/10)))*hm('well')*(1+hs('gems'))),w=10+Math.floor(S.best/20);S.gems+=g;S.fs+=wx(w);S.chestAt=Date.now()+CHEST_H*36e5*(1-hv('compass'));sfx('moth');eggs().wild++;S.fs+=5;toast(`Free chest: +${g} Starglass, +${wx(w)+5} Forge Shards, 1 Wild Egg`);save()}
const wkKey=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const WEEKLY=[{id:'bosses',n:'Beat 50 bosses',g:50,r:250},{id:'kills',n:'Defeat 2,000 enemies',g:2000,r:250},{id:'qdone',n:'Claim 20 daily quests',g:20,r:300},{id:'hatch',n:'Hatch 3 eggs',g:3,r:200},{id:'reks',n:'Rekindle once',g:1,r:300},{id:'moths',n:'Catch 5 golden moths',g:5,r:200}];
const WBONUS=600;
function wCheck(){if(S.q2.wk!==wkKey())S.q2={wk:wkKey(),base:Object.assign({},S.st),done:{},bonus:false}}
const wProg=q=>Math.max(0,Math.min(q.g,(S.st[q.id]||0)-(S.q2.base[q.id]||0)));
function wClaim(id){const q=WEEKLY.find(x=>x.id===id);if(!q||S.q2.done[id]||wProg(q)<q.g)return;S.q2.done[id]=1;S.gems+=q.r;ssXP(50);S.fs+=wx(30);sfx('buy');toast(`+${q.r} Starglass, +6 Forge Shards`);dirty=true}
function wBonus(){if(S.q2.bonus||!WEEKLY.every(q=>S.q2.done[q.id]))return;S.q2.bonus=true;ssXP(150);S.gems+=WBONUS;S.fs+=wx(150);S.fs+=40;sfx('flare');toast(`Weekly done! +${WBONUS} Starglass, +70 Forge Shards`);dirty=true}
const wReady=()=>WEEKLY.filter(q=>!S.q2.done[q.id]&&wProg(q)>=q.g).length+(!S.q2.bonus&&WEEKLY.every(q=>S.q2.done[q.id])?1:0);
const gotCount=()=>Object.keys(S.eqc||{}).reduce((a,k)=>a+(k.startsWith('u_')?1:Object.keys(S.eqc[k]).length),0);
const COLLG=[0,5,15,40,100,250,1000];
let sumTimers=[];
function showSummon(sl,count,out){const cost=count===11?500:1500;
 showPulls({title:`${SHN[sl]} ×${count}`,sub:()=>`${SHN[sl]} level ${S.sum[sl].lv} · ${fmt(S.gems)} Starglass left`,cost,count,again:()=>summon(sl,count)},out.map(([p,nw])=>({r:p.r,front:GI2[p.s],nw,label:SLN[p.s],name:pName(p)})))}
const COINI='<svg class="ico" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="#ffcf4a" stroke="#7a4a0a" stroke-width="1.3"/><circle cx="8" cy="8" r="3.5" fill="none" stroke="#c98a14" stroke-width="1.2"/></svg>';
const EMBI='<svg class="ico" viewBox="0 0 16 16"><path d="M8 1c2 3.5 5 4.5 5 8.5a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3C6.5 6 7 3.5 8 1z" fill="#ff8a3d" stroke="#5a2410" stroke-width="1.2"/></svg>';
const SPI='<svg class="ico" viewBox="0 0 16 16"><path d="M8 1.5l5.5 6.5L8 14.5 2.5 8z" fill="#9b7bff" stroke="#2f1d6b" stroke-width="1.3"/></svg>';
const GEARI='<svg class="ico" viewBox="0 0 16 16"><path d="M3 13l7-7" stroke="#8a5a2a" stroke-width="2.4" stroke-linecap="round"/><circle cx="11.5" cy="4.5" r="3" fill="#a98bff" stroke="#3a2414" stroke-width="1.2"/></svg>';
const shopSt=()=>Math.max(S.best,S.maxStage||1);
const shopEmb=k=>Decimal.max(5,embersFor(shopSt())).mul(k).floor();
const shopGold=()=>GOLD(shopSt()).mul(goldMul()).mul(400);
const shopIl=()=>Math.max(1,Math.floor(shopSt()/10));
const SHOPC=[
 {id:'pouch',n:'Gold Pouch',cost:100,col:'#e8b31f',it:()=>[['gold',shopGold(),'Gold (about 400 kills)']]},
 {id:'eggs',n:'Egg Basket',cost:500,col:'#6fae4a',it:()=>[['wild',3,'Wild Eggs'],['glow',1,'Glowing Egg']]},
 {id:'ember',n:'Ember Chest',cost:800,col:'#d9622f',it:()=>[['emb',shopEmb(1),'Embers (one Rekindle at your best stage)'],['fs',20,'Forge Shards']]},
 {id:'arms',n:'Armory Chest',cost:1000,col:'#3a7fc4',it:()=>[['gear',5,`Gear, Uncommon or better, item level ${shopIl()}`],['fs',30,'Forge Shards']]},
 {id:'hoard',n:'Hoard Chest',cost:4000,col:'#b8860b',big:1,it:()=>[['emb',shopEmb(4),'Embers (four Rekindles)'],['gear',10,`Gear, Rare or better, item level ${shopIl()}`],['sp',2,'Skill points (permanent)'],['glow',2,'Glowing Eggs'],['star',1,'Starlit Egg'],['fs',100,'Forge Shards']]},
];
const SHOPI={gold:COINI,emb:EMBI,fs:'',sp:SPI,gear:GEARI};
const shopIco=k=>k==='fs'?FSI:EGI[k]?`<span class="egi">${eggSvg(EGI[k])}</span>`:SHOPI[k];
