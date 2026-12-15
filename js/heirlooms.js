// Wickstorm: Heirlooms (Rekindle relics): HEIR list, levels, costs, effects (hm/hx/hs).
/* ---------- heirlooms ---------- */
const POOLS=['Hearth','Wilds','Lore','Kin','Stars','Tides','Ashes','Void','Rime','Gilded','Thorns','Moon','Forge','Abyss','Dawn','Eternal'];
const PCOL=['#c98a4b','#4fae44','#3d8fe0','#a35be0','#e8b31f','#2fcfc0','#8a8f98','#dd3b34','#7fc8f0','#e2b93b','#4f8f3a','#9a9cf0','#d9622f','#2d5c9a','#f09a5a','#c7b8ff'];
const HEIR=[
 {id:'crown',p:0,g:'crown',c:'#ffb547',n:'Cinder Crown',v:.2,d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'bell',p:0,g:'bell',c:'#ffd36b',n:'Kindred Bell',v:.2,d:x=>`Companion damage ${xm(D(x).add(1))}`},
 {id:'lamp',p:0,g:'lamp',c:'#ffcf4a',n:"Miser's Lamp",v:.2,d:x=>`Gold ${xm(D(x).add(1))}`},
 {id:'glass',p:0,g:'glass',c:'#f0d9a8',n:'Ember Hourglass',v:.5,max:20,d:x=>`Boss timer +${x.toFixed(1)} s`},
 {id:'boots',p:0,g:'boot',c:'#b5793e',n:'Wayfarer Boots',v:.01,max:20,d:x=>`Runs start at ${Math.round(70+100*x)}% of the stage you reached`},
 {id:'mothl',p:0,g:'moth',c:'#ffe08a',n:'Moth Lantern',v:.25,max:20,d:x=>`Golden moth rewards +${pc(x)}`},
 {id:'whet',p:1,g:'gem',c:'#9fb7c9',n:'Spark Whetstone',v:.005,max:30,d:x=>`Crit chance +${(100*x).toFixed(1)}%`},
 {id:'fang',p:1,g:'fang',c:'#f3ead8',n:'Wolf Fang',v:.25,d:x=>`Crit damage ${xm(D(x).add(1))}`},
 {id:'prism',p:1,g:'prism',c:'#a9e4ff',n:'Glint Prism',v:.2,d:x=>`Glint damage ${xm(D(x).add(1))}`},
 {id:'bellow',p:1,g:'bellows',c:'#d08a52',n:'Dawn Bellows',v:.04,max:50,d:x=>`Flare charges +${pc(x)} faster`},
 {id:'gaunt',p:1,g:'fist',c:'#9aa0a6',n:'Iron Gauntlet',v:.15,d:x=>`Boss damage ${xm(D(x).add(1))}, other enemies ${xm(D(x).add(1).sqrt())}`},
 {id:'quilt',p:1,g:'quilt',c:'#e07a8a',n:'Patchwork Quilt',v:1,max:8,d:x=>`Offline time +${Math.round(x)} h, offline Gold +${pc(x*.25)}`},
 {id:'ledger',p:2,g:'book',c:'#6b4fa0',n:'The Ashen Ledger',v:.15,d:x=>`+${pc(x)} Embers from every Rekindle`},
 {id:'sunst',p:2,g:'sun',c:'#ffcf4a',n:'Sunstone',v:.05,d:x=>`Skill power ${xm(D(x).add(1))}`},
 {id:'taper',p:2,g:'candle',c:'#f6ead0',n:'Quick Taper',v:.01,max:30,d:x=>`Skill cooldowns −${pc(x)}`},
 {id:'lwick',p:2,g:'candle',c:'#ffb547',n:'Long Wick',v:.02,max:50,d:x=>`Skills last +${pc(x)} longer`},
 {id:'flint',p:2,g:'gem',c:'#ff7a3d',n:'Flint and Steel',v:.25,d:x=>`Flare damage ${xm(D(x).add(1))}`},
 {id:'seal',p:2,g:'coin',c:'#dd3b34',n:'Wax Seal',v:.1,max:30,d:x=>`Forge Shards from selling gear +${pc(x)}`},
 {id:'collar',p:3,g:'knot',c:'#5fd4ff',n:'Star Collar',v:.03,max:30,d:x=>`Companion specials charge +${pc(x)} faster`},
 {id:'map',p:3,g:'map',c:'#e8d3a0',n:"Wanderer's Map",v:.1,d:x=>`Expedition rewards +${pc(x)}`},
 {id:'knot',p:3,g:'knot',c:'#ef8a1f',n:'Friendship Knot',v:.1,d:x=>`Bond grows +${pc(x)} faster`},
 {id:'bracer',p:3,g:'fist',c:'#c08bff',n:'Combo Bracer',v:5,max:40,d:x=>`Combo cap +${Math.round(x)} taps`},
 {id:'lcoin',p:3,g:'coin',c:'#ffd36b',n:'Lucky Coin',v:.02,max:25,d:x=>`Golden moths come +${pc(x)} more often`},
 {id:'purse',p:3,g:'lamp',c:'#7a5a2a',n:'Thrifty Purse',v:.02,max:25,d:x=>`Warden and companion levels cost −${pc(x)}`},
 {id:'cloak',p:4,g:'cloak',c:'#3d5fa8',n:'Starwoven Cloak',v:.3,d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'compass',p:4,g:'compass',c:'#e8b31f',n:'Moon Compass',v:.03,max:20,d:x=>`Free chest comes −${pc(x)} sooner`},
 {id:'twin',p:4,g:'candle',c:'#fff3c4',n:'Twin Candle',v:.01,max:25,d:x=>`${pc(x)} chance for double Gold per kill`},
 {id:'scale',p:4,g:'gem',c:'#4fae44',n:'Dragon Scale',v:.05,d:x=>`Leader skill +${pc(x)}`},
 {id:'eye',p:4,g:'eye',c:'#a9e4ff',n:'Glass Eye',v:.03,max:30,d:x=>`Glints appear +${pc(x)} more often`},
 {id:'heart',p:4,g:'heart',c:'#ff5a4a',n:'Ember Heart',v:.1,d:x=>`All damage ${xm(D(x).add(1))}`},
 {id:'sala',p:5,g:'gem',c:'#ff7a3d',n:'Salamander Scale',v:.25,d:x=>`Kindler companions ${xm(D(x).add(1))} damage`},
 {id:'pearl',p:5,g:'pearl',c:'#bfe6ff',n:'Frost Pearl',v:.25,d:x=>`Guardian companions ${xm(D(x).add(1))} damage`},
 {id:'horn',p:5,g:'horn',c:'#ffe04a',n:'Thunder Horn',v:.25,d:x=>`Mystic companions ${xm(D(x).add(1))} damage`},
 {id:'veil',p:5,g:'cloak',c:'#c08bff',n:'Night Veil',v:.25,d:x=>`Scout companions ${xm(D(x).add(1))} damage`},
 {id:'chal',p:5,g:'bell',c:'#ff9b3d',n:'Rain Chalice',v:.2,d:x=>`Ember Rain ${xm(D(x).add(1))} taps`},
 {id:'dial',p:5,g:'sun',c:'#ffcf4a',n:'Golden Sundial',v:.15,d:x=>`Golden Hour Gold ${xm(D(x).add(1))}`},
 {id:'jar',p:6,g:'lamp',c:'#c9d6ff',n:'Storm Jar',v:.15,d:x=>`Wick Storm power ${xm(D(x).add(1))}`},
 {id:'bowl',p:6,g:'pearl',c:'#d9ecff',n:'Stillwater Bowl',v:.15,d:x=>`Stillness power ${xm(D(x).add(1))}`},
 {id:'well',p:6,g:'coin',c:'#a9e4ff',n:'Wishing Well',v:.05,max:20,d:x=>`Free chest Starglass +${pc(x)}`},
 {id:'hunt',p:6,g:'horn',c:'#b5793e',n:"Hunter's Horn",v:.2,d:x=>`Damage to normal enemies ${xm(D(x).add(1))}`},
 {id:'plume',p:6,g:'feather',c:'#ff7a3d',n:'Phoenix Plume',v:.01,max:30,d:x=>`A Flare keeps ${pc(x)} more of its meter`},
 {id:'tome',p:6,g:'book',c:'#4fae44',n:'Tome of Masters',v:.005,max:20,d:x=>`Tap Mastery gives +${pc(x)} more tap damage per rank`},
 {id:'comet',p:7,g:'comet',c:'#fff3c4',n:'Comet Tail',v:.15,d:x=>`All damage ${xm(D(x).add(1))}`},
 {id:'root',p:7,g:'root',c:'#8a5a2a',n:'Ancient Root',v:.4,d:x=>`Gold ${xm(D(x).add(1))}`},
 {id:'knuck',p:7,g:'fist',c:'#ff5a4a',n:'Titan Knuckle',v:.4,d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'banner',p:7,g:'banner',c:'#4fc48a',n:'Pack Banner',v:.4,d:x=>`Companion damage ${xm(D(x).add(1))}`},
 {id:'skull',p:7,g:'skull',c:'#f3ead8',n:'Boss Skull',v:.3,d:x=>`Boss damage ${xm(D(x).add(1))}, other enemies ${xm(D(x).add(1).sqrt())}`},
 {id:'echo',p:7,g:'shell',c:'#ffb0c8',n:'Echo Shell',v:.0005,max:10,d:x=>`Each combo tap adds +${(100*x).toFixed(2)}% more`},
 {id:'rimeb',p:8,g:'fist',c:'#bfe6ff',n:'Rime Brand',v:.3,fx:'tap',d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'snowo',p:8,g:'feather',c:'#f3f6ff',n:'Snow Owl Feather',v:.3,fx:'comp',d:x=>`Companion damage ${xm(D(x).add(1))}`},
 {id:'icic',p:8,g:'crown',c:'#a9e4ff',n:'Icicle Crown',v:.3,fx:'crit',d:x=>`Crit damage ${xm(D(x).add(1))}`},
 {id:'glach',p:8,g:'heart',c:'#7fc8f0',n:'Glacier Heart',v:.12,fx:'all',d:x=>`All damage ${xm(D(x).add(1))}`},
 {id:'frostp',p:8,g:'lamp',c:'#d9ecff',n:'Frost Purse',v:.35,fx:'gold',d:x=>`Gold ${xm(D(x).add(1))}`},
 {id:'mitt',p:8,g:'quilt',c:'#e07a8a',n:'Warm Mittens',v:.25,fx:'offl',max:20,d:x=>`Offline Gold +${pc(x)}`},
 {id:'gscep',p:9,g:'crown',c:'#ffd36b',n:'Gilded Scepter',v:.25,fx:'boss',d:x=>`Boss damage ${xm(D(x).add(1))}, other enemies ${xm(D(x).add(1).sqrt())}`},
 {id:'gcoin',p:9,g:'coin',c:'#ffcf4a',n:'Midas Coin',v:.4,fx:'gold',d:x=>`Gold ${xm(D(x).add(1))}`},
 {id:'gmirr',p:9,g:'prism',c:'#fff3c4',n:'Gold Mirror',v:.3,fx:'glint',d:x=>`Glint damage ${xm(D(x).add(1))}`},
 {id:'gfeat',p:9,g:'feather',c:'#ffb547',n:'Gilded Feather',v:.3,fx:'flare',d:x=>`Flare damage ${xm(D(x).add(1))}`},
 {id:'gnest',p:9,g:'shell',c:'#e8d3a0',n:'Golden Nest',v:.04,fx:'hatch',max:15,d:x=>`Eggs hatch ${pc(x)} faster`},
 {id:'gscale',p:9,g:'coin',c:'#c9a052',n:'Merchant Scale',v:.02,fx:'costS',max:20,d:x=>`Skill levels cost −${pc(x)}`},
 {id:'thw',p:10,g:'root',c:'#5a9e3a',n:'Thornwhip',v:.4,fx:'tap',d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'brier',p:10,g:'crown',c:'#7fbf5a',n:'Brier Crown',v:.4,fx:'comp',d:x=>`Companion damage ${xm(D(x).add(1))}`},
 {id:'rose',p:10,g:'heart',c:'#dd3b34',n:'Blood Rose',v:.35,fx:'crit',d:x=>`Crit damage ${xm(D(x).add(1))}`},
 {id:'bramb',p:10,g:'cloak',c:'#4f8f3a',n:'Bramble Shield',v:.3,fx:'boss',d:x=>`Boss damage ${xm(D(x).add(1))}, other enemies ${xm(D(x).add(1).sqrt())}`},
 {id:'sap',p:10,g:'gem',c:'#ffb547',n:'Amber Sap',v:.3,fx:'spec',d:x=>`Companion special attacks ${xm(D(x).add(1))}`},
 {id:'seedp',p:10,g:'quilt',c:'#b5793e',n:'Seed Pouch',v:.01,fx:'gearC',max:15,d:x=>`Boss gear drop chance +${pc(x)}`},
 {id:'mbow',p:11,g:'horn',c:'#c9cbff',n:'Moonbow',v:.35,fx:'glint',d:x=>`Glint damage ${xm(D(x).add(1))}`},
 {id:'mtide',p:11,g:'pearl',c:'#9a9cf0',n:'Moontide Pearl',v:.15,fx:'all',d:x=>`All damage ${xm(D(x).add(1))}`},
 {id:'mlamp',p:11,g:'lamp',c:'#e6e6ff',n:'Moon Lamp',v:.1,fx:'skill',d:x=>`Skill power ${xm(D(x).add(1))}`},
 {id:'mwolf',p:11,g:'fang',c:'#d9dcf0',n:'Moon Wolf Pelt',v:.3,fx:'norm',d:x=>`Damage to normal enemies ${xm(D(x).add(1))}`},
 {id:'mveil',p:11,g:'cloak',c:'#b7b9ff',n:'Silver Veil',v:.45,fx:'gold',d:x=>`Gold ${xm(D(x).add(1))}`},
 {id:'mshard',p:11,g:'gem',c:'#a9e4ff',n:'Moon Shard',v:.05,fx:'gems',max:20,d:x=>`Starglass from the free chest and golden moths +${pc(x)}`},
 {id:'anvil',p:12,g:'fist',c:'#8a8f98',n:'Ember Anvil',v:.5,fx:'tap',d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'tongs',p:12,g:'knot',c:'#d9622f',n:'Smith Tongs',v:.5,fx:'comp',d:x=>`Companion damage ${xm(D(x).add(1))}`},
 {id:'fbell',p:12,g:'bellows',c:'#d08a52',n:'Forge Bellows',v:.4,fx:'flare',d:x=>`Flare damage ${xm(D(x).add(1))}`},
 {id:'hammer',p:12,g:'fist',c:'#c0c6cc',n:'Titan Hammer',v:.4,fx:'boss',d:x=>`Boss damage ${xm(D(x).add(1))}, other enemies ${xm(D(x).add(1).sqrt())}`},
 {id:'cruc',p:12,g:'candle',c:'#ff7a3d',n:'Crucible',v:.1,fx:'fs',max:30,d:x=>`Forge Shards from selling gear +${pc(x)}`},
 {id:'forgem',p:12,g:'map',c:'#e8d3a0',n:'Forgemaster Map',v:.1,fx:'exp',d:x=>`Expedition rewards +${pc(x)}`},
 {id:'abeye',p:13,g:'eye',c:'#5fd4ff',n:'Abyss Eye',v:.45,fx:'crit',d:x=>`Crit damage ${xm(D(x).add(1))}`},
 {id:'abfang',p:13,g:'fang',c:'#2d5c9a',n:'Deep Fang',v:.4,fx:'norm',d:x=>`Damage to normal enemies ${xm(D(x).add(1))}`},
 {id:'abcrown',p:13,g:'crown',c:'#3d8fe0',n:'Drowned Crown',v:.18,fx:'all',d:x=>`All damage ${xm(D(x).add(1))}`},
 {id:'abcoin',p:13,g:'coin',c:'#2fcfc0',n:'Sunken Coin',v:.5,fx:'gold',d:x=>`Gold ${xm(D(x).add(1))}`},
 {id:'abpearl',p:13,g:'pearl',c:'#1d2b4d',n:'Black Pearl',v:.4,fx:'spec',d:x=>`Companion special attacks ${xm(D(x).add(1))}`},
 {id:'abhook',p:13,g:'horn',c:'#8a8f98',n:'Abyss Hook',v:.03,fx:'pond',max:20,d:x=>`Pond bites come ${pc(x)} sooner`},
 {id:'dspear',p:14,g:'comet',c:'#ffcf4a',n:'Dawn Spear',v:.6,fx:'tap',d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'dharp',p:14,g:'bell',c:'#ffd36b',n:'Dawn Harp',v:.6,fx:'comp',d:x=>`Companion damage ${xm(D(x).add(1))}`},
 {id:'dprism',p:14,g:'prism',c:'#ffb07a',n:'Daybreak Prism',v:.5,fx:'glint',d:x=>`Glint damage ${xm(D(x).add(1))}`},
 {id:'dsun',p:14,g:'sun',c:'#ffcf4a',n:'Rising Sun',v:.15,fx:'skill',d:x=>`Skill power ${xm(D(x).add(1))}`},
 {id:'dlark',p:14,g:'feather',c:'#f09a5a',n:'Morning Lark',v:.5,fx:'flare',d:x=>`Flare damage ${xm(D(x).add(1))}`},
 {id:'dbell',p:14,g:'bell',c:'#fff3c4',n:'Dawn Bell',v:.002,fx:'eggC',max:20,d:x=>`Boss egg drop chance +${(10*x).toFixed(2)}%`},
 {id:'eflame',p:15,g:'heart',c:'#ff7a3d',n:'Eternal Flame',v:.25,fx:'all',d:x=>`All damage ${xm(D(x).add(1))}`},
 {id:'ecrown',p:15,g:'crown',c:'#ffd36b',n:'Crown of Ages',v:.6,fx:'gold',d:x=>`Gold ${xm(D(x).add(1))}`},
 {id:'eblade',p:15,g:'fist',c:'#f3ead8',n:'Ageless Blade',v:.75,fx:'tap',d:x=>`Tap damage ${xm(D(x).add(1))}`},
 {id:'epack',p:15,g:'banner',c:'#4fc48a',n:'Heart of the Pack',v:.75,fx:'comp',d:x=>`Companion damage ${xm(D(x).add(1))}`},
 {id:'eskull',p:15,g:'skull',c:'#c7b8ff',n:'Endless Skull',v:.5,fx:'boss',d:x=>`Boss damage ${xm(D(x).add(1))}, other enemies ${xm(D(x).add(1).sqrt())}`},
 {id:'eledg',p:15,g:'book',c:'#6b4fa0',n:'The Second Ledger',v:.1,fx:'emb',d:x=>`+${pc(x)} Embers from every Rekindle`},
];
const pc=x=>(x*100>=1e7?fmt(x*100):x*100>=1000?Math.round(x*100).toLocaleString('en-US'):Math.round(x*100*10)/10)+'%';
const HI={};HEIR.forEach(h=>HI[h.id]=h);
const hL=id=>(S.h&&S.h[id])||0;
const EXPH=new Set(["rimeb","snowo","icic","glach","frostp","gscep","gcoin","gmirr","gfeat","thw","brier","rose","bramb","sap","mbow","mtide","mlamp","mwolf","mveil","anvil","tongs","fbell","hammer","abeye","abfang","abcrown","abcoin","abpearl","dspear","dharp","dprism","dsun","dlark","eflame","ecrown","eblade","epack","eskull","crown", "bell", "lamp", "fang", "prism", "gaunt", "sunst", "flint", "cloak", "heart", "sala", "pearl", "horn", "veil", "chal", "dial", "jar", "bowl", "hunt", "comet", "root", "knuck", "banner", "skull"]);const xm=v=>{if(v instanceof Decimal){if(v.gte(100))return'×'+fmt(v);v=v.toNumber()}return'×'+(v<100?v.toFixed(2):fmt(v))};
const HEXK=.5;const hvL=(h,L,at)=>{const n=L*(at?2:1);return EXPH.has(h.id)?Decimal.pow(1+h.v*HEXK,n).sub(1):n*h.v};
const hv=id=>hvL(HI[id],hL(id),S.att&&S.att[id]);
const hm=id=>{if(EXPH.has(id)){const n=hL(id)*(S.att&&S.att[id]?2:1);return Decimal.pow(1+HI[id].v*HEXK,n)}return 1+hv(id)};
const HFX={};HEIR.forEach(h=>{if(h.fx)(HFX[h.fx]=HFX[h.fx]||[]).push(h.id)});
const hx=c=>{let m=D1;if(S.h)for(const id of HFX[c]||[])if(S.h[id])m=m.mul(hm(id));return m};
const hs=c=>{let a=0;if(S.h)for(const id of HFX[c]||[])if(S.h[id])a+=hv(id);return a};
const hW=h=>h.p<=7?.1*(1+.5*h.p):.45+.025*(h.p-7);
const hDmg=()=>{let d=D1;for(const id in S.h)d=d.mul(Decimal.pow(1+hW(HI[id]),S.h[id]));return d};
// level cost also scales with what the heirloom cost to discover (S.hd; old saves estimate it from the pool), so late finds can't be maxed at once
const hBase=h=>D((S.hd&&S.hd[h.id])||10*Math.pow(2,6*h.p));
// price growth per level = (the heirloom's own per-level power)^c, c rising with heirlooms owned, so total heirloom damage ~ Embers^(6+.06·owned) and one Rekindle can't snowball (v52)
// v53 Rekindle push target: heirlooms may carry you to hTgt(), a little past your best stage. Below it level prices stay cheap (no stall);
// past it each extra power of ten of damage costs x1e8 Embers (no snowball). See /sim/pace.js for the tuning runs.
const nExp=st=>{const L=embBase(st).max(1).log10()*3.3219-3.3219;if(L<=15)return Math.max(1,L);return Math.min(96,15+(Math.sqrt(1+5.08*(L-15))-1)/2.54)};
const hPush=b=>b<1000?.25:.25*Math.pow(1000/b,1.4);
const hTgt=()=>{const b=Math.max(50,S.best||1);return Math.floor(b*(1+hPush(b)))+10};
const hSlope=h=>{let m=Math.log(1+hW(h));if(EXPH.has(h.id))m+=Math.log(1+h.v*HEXK)*(S.att&&S.att[h.id]?2:1);return m};
const hG=h=>Math.max(Math.log(1.1),nExp(S.best||1)/12*hSlope(h));
// Warden + companion levels a Gold budget buys, cheapest first (bulk to a shared price cap, then one by one). Changes S.wl/S.cl/S.gold: callers save and restore them.
// players who level spells get them counted by the heirloom brake; a player who never does is not braked for power they don't have
const spBuyer=()=>(S.st.slMax||0)>=25;
function simBuy(){const it=()=>{const a=[{c:L=>wCost(L),g:()=>S.wl,s:L=>S.wl=L,mx:1e15}];COMPS.forEach((c,i)=>{if(S.own[c.id])a.push({c:L=>compCost(i,L),g:()=>S.cl[i],s:L=>S.cl[i]=L,mx:capOf(i)})});if(SPAVG&&spBuyer())for(const sk of SKILLS)if(S.best>=sk.u)a.push({c:L=>skCost(sk,L),g:()=>skL(sk),s:L=>S.sl[sk.id]=L,mx:SKMAX});return a.filter(x=>x.g()<x.mx)};
 for(let ps=0;ps<3;ps++){const xs=it();if(!xs.length||S.gold.lte(0))break;const lb=S.gold.ln();
  const info=xs.map(x=>{const L=x.g(),c0=x.c(L);return{x,L,l0:c0.ln(),g:Math.max(.02,x.c(L+1).ln()-c0.ln())}});const mn=Math.min(...info.map(i=>i.l0));if(lb-mn<Math.log(2000))break;
  const plan=X=>{let t=0;const o=info.map(i=>{if(i.l0>X)return 0;const n=Math.min(Math.floor((X-i.l0)/i.g)+1,i.x.mx-i.L);t+=Math.exp(i.l0+(n-1)*i.g-lb)/(1-Math.exp(-i.g));return n});return{t,o}};
  let lo=mn,hi=lb;for(let k=0;k<50;k++){const m=(lo+hi)/2;if(plan(m).t<=.85)lo=m;else hi=m}
  plan(lo).o.forEach((n,k)=>{if(n<2)return;const i=info[k],n2=n-1,r=Math.exp(i.g);const c=i.x.c(i.L+n2-1).mul(r).sub(i.x.c(i.L)).div(r-1).max(0);if(S.gold.gte(c)){S.gold=S.gold.sub(c);i.x.s(i.L+n2)}})}
 for(let n=0;n<300;n++){let bc=null,bx=null;for(const x of it()){const k=x.c(x.g());if(!bc||k.lt(bc)){bc=k;bx=x}}if(!bx||S.gold.lt(bc))break;S.gold=S.gold.sub(bc);bx.s(bx.g()+1)}}
// slack = powers of ten your damage (Gold budget of 600 kills at hTgt(), 4 taps/s) is above what hTgt() needs: the boss inside its timer, a normal enemy in about 2 s. >0 = heirlooms already carry you past the target.
let hSlk={k:'',v:-99};
function hSlack(){let n=0;for(const id in S.h)n+=S.h[id];let sk=0;for(const id in S.cx||{})sk+=S.cx[id].st||0;
 const k=[n,S.best,sk,Object.keys(S.own).length,ptsTotal()-ptsFree(),S.style,S.tree.a,Object.keys(S.att).length,activeForm().join(','),S.lg?S.lg.lv+'/'+S.lg.pg:0,JSON.stringify(S.tree.l[S.tree.a]),spBuyer()].join('|');if(k===hSlk.k)return hSlk.v;
 const T=hTgt(),keep={stage:S.stage,wl:S.wl,cl:S.cl.slice(),gold:S.gold,rb:S.rb,sl:S.sl};let v=-99;
 // v64: spells count too, at their average uptime (SPAVG), with spell levels bought from the same Gold budget
 const sa=SPAVG;try{SPAVG=1;S.rb=0;/* heirlooms are priced against base HP; New ground slows only the in-run push */S.stage=T;S.wl=1;S.cl=S.cl.map(x=>x>0?1:0);S.sl={};S.gold=GOLD(T).mul(goldMul()).mul(600);simBuy();
  const hp=HP(T),pB=tapDmg(true).mul(4).add(dps(EL[(T*7+3)%4],true)).add(spellDps(true)),needB=hp.mul(7*1.27/bossTime());
  let sN=0;const sp=spellDps(false);for(const e of EL)sN+=tapDmg(false).mul(4).add(dps(e,false)).add(sp).max(1e-300).log10();
  v=Math.min(pB.max(1e-300).log10()-needB.log10(),sN/EL.length-hp.mul(1.135/2).log10())}
 finally{SPAVG=sa;Object.assign(S,keep)}
 hSlk={k,v};return v}
const hCost=(h,L)=>{const ex=Math.max(0,hSlack()+(L-hL(h.id))*hSlope(h)*.4343);return Decimal.pow(Math.E,hG(h)*L).mul(Math.pow(L+1,1.5)).mul(Decimal.max((1+h.p)*8,hBase(h).mul(.005))).mul(Decimal.pow(10,8*ex)).ceil()};
const hFound=()=>Object.keys(S.h).length+Object.keys(S.hb).length;
// first 15 finds double in price; after that the exponent grows quadratically, so all 96 take until about stage 100,000
const discCost=()=>{const f=hFound();return Decimal.pow(2,f+1.27*Math.pow(Math.max(0,f-15),2)).mul(10).ceil()};
const curPool=()=>{for(let p=0;p<POOLS.length;p++)if(HEIR.some(h=>h.p===p&&!S.h[h.id]&&!S.hb[h.id]))return p;return -1};
const buryCost=()=>100+25*hFound();
const attCost=()=>5000*Math.pow(2,Object.keys(S.att).length);
const attOK=h=>!h.max;
const EGLY={
 crown:'<path d="M4 17l-1-9 5 4 4-7 4 7 5-4-1 9z"/><path d="M4 17h16v3H4z"/>',
 bell:'<path d="M12 3a6 6 0 0 1 6 6v5l2 3H4l2-3V9a6 6 0 0 1 6-6z"/><circle cx="12" cy="19.5" r="2"/>',
 lamp:'<path d="M8 6h8l2 4v8a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-8z"/><path d="M10 6V3.5h4V6" fill="none"/><path d="M12 11c1.2 1.6 1.6 2.4 1.6 3.4a1.6 1.6 0 0 1-3.2 0c0-1 .4-1.8 1.6-3.4z" fill="#ff7a3d"/>',
 glass:'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/><path d="M9 19l3-3 3 3z" fill="#ff7a3d"/>',
 boot:'<path d="M7 3h6v10l6 3v4H5V3z"/><path d="M5 17h14" fill="none"/>',
 moth:'<path d="M12 7c-2-4-9-4-9 1 0 4 5 5 9 4 4 1 9 0 9-4 0-5-7-5-9-1z"/><path d="M12 12c-2 2-6 6-4 8 2 1 3-2 4-5 1 3 2 6 4 5 2-2-2-6-4-8z"/>',
 gem:'<path d="M12 2l7 6-7 14-7-14z"/><path d="M5 8h14M12 2l-3 6 3 14 3-14z" fill="none"/>',
 fang:'<path d="M6 3h12c0 7-3 14-6 19C9 17 6 10 6 3z"/><path d="M9 6c1 4 2 7 3 9" fill="none"/>',
 prism:'<path d="M12 3l8 15H4z"/><path d="M12 3l-2 15M3 10h4" fill="none"/>',
 bellows:'<path d="M3 10l12-5v14L3 14z"/><path d="M15 9h4l2 3-2 3h-4z"/>',
 fist:'<path d="M6 9a2 2 0 0 1 4 0V7a2 2 0 0 1 4 0v1a2 2 0 0 1 4 0v8a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-4a2 2 0 0 1 1-2z"/>',
 quilt:'<path d="M4 4h16v16H4z"/><path d="M12 4v16M4 12h16" fill="none"/>',
 book:'<path d="M4 4h7a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-5a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h5z"/><path d="M16.5 9c1 1.3 1.3 2 1.3 2.8a1.3 1.3 0 0 1-2.6 0c0-.8.3-1.5 1.3-2.8z" fill="#ff7a3d"/>',
 sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4M4 4l3 3M17 17l3 3M20 4l-3 3M7 17l-3 3" fill="none"/>',
 candle:'<path d="M8 10h8v12H8z"/><path d="M12 2c2 3 2.6 4.4 2.6 5.6a2.6 2.6 0 0 1-5.2 0C9.4 6.4 10 5 12 2z" fill="#ff9b3d"/>',
 coin:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5.5" fill="none"/><path d="M12 9l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" fill="#fff8d8"/>',
 knot:'<path d="M8 4a4 4 0 0 1 4 4 4 4 0 1 1 4-4c0 4-8 8-8 12a4 4 0 0 0 8 0c0-4-8-8-8-12z"/>',
 map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z"/><path d="M9 3v16M15 5v16" fill="none"/><path d="M5 14l3-2 3 1 4-4" fill="none" stroke="#dd3b34"/>',
 cloak:'<path d="M9 3h6l1 3 4 15H4L8 6z"/><path d="M10 10l.6 1.5L12 12l-1.4.5L10 14l-.6-1.5L8 12l1.4-.5zM14.5 15l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill="#fff3c4" stroke="none"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="M12 5l2.5 7L12 19l-2.5-7z" fill="#dd3b34"/>',
 eye:'<path d="M2 12c3-5 7-7 10-7s7 2 10 7c-3 5-7 7-10 7s-7-2-10-7z"/><circle cx="12" cy="12" r="3.5" fill="#24406e"/>',
 pearl:'<circle cx="12" cy="13" r="7"/><path d="M3 8c3 2 15 2 18 0" fill="none"/><circle cx="9.5" cy="10.5" r="1.6" fill="#fff" stroke="none"/>',
 horn:'<path d="M3 15c6 0 12-4 16-11l2 2c-2 8-8 14-17 13z"/><path d="M3 15v4" fill="none"/>',
 feather:'<path d="M19 3C10 4 5 11 5 19l2 2c7-1 12-7 12-18z"/><path d="M5 19L15 8" fill="none"/>',
 comet:'<circle cx="16" cy="8" r="4.5"/><path d="M13 11L3 21M11 8L4 13M16 13l-5 7" fill="none"/>',
 root:'<path d="M12 3v9M12 12c-3 2-6 3-8 7M12 12c3 2 6 3 8 7M12 12v9" fill="none" stroke-width="2.4"/><circle cx="12" cy="5" r="3"/>',
 banner:'<path d="M6 2v20" fill="none"/><path d="M6 3h13l-3 5 3 5H6z"/>',
 skull:'<path d="M12 3a8 8 0 0 0-8 8c0 3 1.5 4.5 3 5.5V20h10v-3.5c1.5-1 3-2.5 3-5.5a8 8 0 0 0-8-8z"/><circle cx="9" cy="11" r="2" fill="#3a2414"/><circle cx="15" cy="11" r="2" fill="#3a2414"/>',
 shell:'<path d="M12 3c5 0 9 5 9 11H3C3 8 7 3 12 3z"/><path d="M12 3v11M8 4.5L10 14M16 4.5L14 14M4.5 8l3.5 6M19.5 8L16 14" fill="none"/><path d="M9 14h6v3H9z"/>',
 heart:'<path d="M12 21C5 16 2 12 2 8a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 4-3 8-10 13z"/><path d="M12 9c1.8 2.3 2.4 3.3 2.4 4.6a2.4 2.4 0 0 1-4.8 0c0-1.3.6-2.3 2.4-4.6z" fill="#ffd36b"/>'};
const hIco=(h,cls='')=>`<span class="hic ${cls}" style="--hc:${h.c};--pc:${PCOL[h.p]}"><svg viewBox="0 0 24 24"><g fill="var(--hc)" stroke="#3a2414" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">${EGLY[h.g]}</g></svg></span>`;

