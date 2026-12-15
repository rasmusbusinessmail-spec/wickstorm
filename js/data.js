// Wickstorm: Static game data: companions (COMPS), skills (SKILLS), Warden skill trees (TREES, NODE).
/* ---------- data ---------- */
const EL=['flame','frost','storm','shade'];
const ELC={flame:'#ff7a3d',frost:'#5fd4ff',storm:'#ffe04a',shade:'#c08bff'};
const ELN={flame:'Flame',frost:'Frost',storm:'Storm',shade:'Shade'};
const COMPS=[
 {id:'pip',n:'Pip',t:'Ember sprite',el:'flame',u:1,b:3,c:20},
 {id:'marrow',n:'Marrow',t:'Frost golem',el:'frost',u:3,b:16,c:90},
 {id:'sable',n:'Sable',t:'Shade archer',el:'shade',u:6,b:90,c:800},
 {id:'volta',n:'Captain Volta',t:'Storm sky-pirate',el:'storm',u:10,b:600,c:9000},
 {id:'cinder',n:'Cinder',t:'Lava hound',el:'flame',u:16,b:5000,c:1.2e5},
 {id:'rime',n:'Rime',t:'Ice witch',el:'frost',u:24,b:45000,c:2.5e6},
 {id:'zephra',n:'Zephra',t:'Thunder kite',el:'storm',u:34,b:5e5,c:8e7},
 {id:'nox',n:'Nox',t:'Moon owl',el:'shade',u:48,b:7e6,c:6e9},
 {id:'thistle',n:'Thistle',t:'Storm hedgehog',el:'storm',b:4,c:25},
 {id:'bub',n:'Bubbles',t:'River otter',el:'frost',b:3.5,c:22},
 {id:'quill',n:'Quill',t:'Shade raven',el:'shade',b:22,c:130},
 {id:'flick',n:'Flick',t:'Spark eel',el:'storm',b:20,c:120},
 {id:'fen',n:'Fennick',t:'Frost fox',el:'frost',b:250,c:3000},
 {id:'bram',n:'Brambleback',t:'Ember boar',el:'flame',b:320,c:4200},
 {id:'murk',n:'Old Murk',t:'Shade catfish',el:'shade',b:2.2e4,c:1.1e6},
 {id:'koi',n:'Ember Koi',t:'Fire koi',el:'flame',b:1.8e4,c:9e5},
 {id:'glim',n:'Glimmer',t:'Firefly swarm',el:'storm',b:5.5e5,c:9e7},
 {id:'sol',n:'Solace',t:'Sun lion',el:'flame',b:5e5,c:8e7},
 {id:'tide',n:'Tidewyrm',t:'Sea serpent',el:'frost',b:8e6,c:7e9},
 {id:'ash',n:'Ashwing',t:'Phoenix',el:'flame',b:8e6,c:7e9},
 {id:'lumen',n:'Lumen',t:'Lantern spirit',el:'storm',b:7.5e6,c:6.5e9},
 {id:'aurum',n:'Aurum',t:'Gold cat',el:'shade',b:7e6,c:6e9},
];
const SRC={pip:'start',marrow:'crate',sable:'crate',volta:'crate',cinder:'crate',rime:'crate',zephra:'crate',nox:'crate',thistle:'crate',bub:'pond',quill:'crate',flick:'pond',fen:'crate',bram:'crate',murk:'pond',koi:'pond',glim:'crate',sol:'legend',tide:'pond',ash:'legend',lumen:'legend',aurum:'legend'};
const TREEC={};
const CAPS=[1000,2500,6000,15000,40000,Infinity];
const capOf=i=>CAPS[(S.cx&&S.cx[COMPS[i].id]?S.cx[COMPS[i].id].st:0)];
const eggsFor=id=>EGGS.filter(e=>e.w[CR[CI[id]]]>0).map(e=>e.n).join(' or ');
const srcTxt=id=>SRC[id]==='crate'?eggsFor(id):SRC[id]==='pond'?'Fishing at the Pond':SRC[id]==='start'?'Starter':`Legend: ${LEG[id].d}`;
const CI={};COMPS.forEach((c,i)=>CI[c.id]=i);
const SKILLS=[
 {id:'sun',o:10,n:'Sunburst',u:5,cd:30,d:p=>`Blast the enemy for ${fmtS(D(p).mul(15))} seconds of companion damage plus ${fmtS(D(p).mul(20))} taps.`},
 {id:'rain',o:20,n:'Ember Rain',u:12,cd:50,dur:10,d:p=>`10 free taps per second, each dealing ×${fmtS(p)} tap damage.`},
 {id:'gold',o:25,n:'Golden Hour',u:20,cd:90,dur:20,d:p=>`Gold ×${fmtS(D(p).sqrt().mul(2))}.`},
 {id:'storm',o:25,n:'Wick Storm',u:30,cd:60,dur:15,d:p=>`Companions deal ×${fmtS(D(p).add(1))} damage.`},
 {id:'frenzy',o:30,n:'Glint Frenzy',u:45,cd:75,dur:10,d:p=>`Glints pop up nonstop (up to 3) and deal ×${fmtS(D(p).mul(.5).add(1))} damage.`},
 {id:'still',o:40,n:'Stillness',u:65,cd:120,dur:10,d:p=>`The boss timer stops and taps deal ×${fmtS(D(p).add(1))}.`},
];
const SKT={sun:'Big burst of damage',rain:'Free taps rain down',gold:'Extra Gold',storm:'Companions hit harder',frenzy:'Glints pop up nonstop',still:'Stops the boss timer'};// one-line summary on the Hero tab
// the number players care about for each spell, shown next to its one-liner
const skVal=s=>{const p=spw(s);switch(s.id){
 case 'sun':return fmt(dps(null,false).mul(15).add(tapDmg(false).mul(20)).mul(p).mul(RX('lSun')*gm('sunD')))+' damage';
 case 'rain':return fmt(tapDmg(false).mul(p))+' per drop';
 case 'gold':return '×'+fmtS(D(p).sqrt().mul(2))+' Gold';
 case 'storm':return '×'+fmtS(D(p).add(1))+' damage';
 case 'frenzy':return '×'+fmtS(D(p).mul(.5).add(1))+' per glint';
 case 'still':return '×'+fmtS(D(p).add(1))+' taps'}};
const SKSH={sun:'Sun',rain:'Rain',gold:'Gold',storm:'Storm',frenzy:'Frenzy',still:'Still'};
const ISL=[
 {n:'Ashen Shore',g:['#120c2a','#2a1f4d'],d:['#4a3a8a','#ff9e6b'],grass:'#5fae5a'},
 {n:'Frostmere',g:['#0b1030','#1d2752'],d:['#3d6fb0','#bfe6ff'],grass:'#8fd1c4'},
 {n:'Stormreach',g:['#140e26','#2b2340'],d:['#5c4f9e','#ffd36b'],grass:'#a3c45a'},
 {n:'Duskwood',g:['#0d0a1f','#241838'],d:['#6a3c8c','#ff8fb0'],grass:'#4f9a6a'},
 {n:'Ember Peaks',g:['#170a1a','#331631'],d:['#8a3d5c','#ffb15e'],grass:'#c2a04f'},
];
const ROMAN=['','I','II','III','IV','V','VI','VII','VIII','IX','X'];
const KIND=[
 {n:'Inkling'},{n:'Gloom Wolf',ears:1},{n:'Wick Moth',wings:1},{n:'Hollow Knight',horns:1},{n:'Murk Toad',wide:1},{n:'Shadow Wyrm',spikes:1}];
const BOSSN=['Grimwick','Murkmaw','Old Sootjaw','Vesper','Hollowcrown','Nightmother','Cindereater','The Blot','Duskfang','Lord Umber'];
const BOSST=['the Hungry','the Smothering','the Long Night','the Wick-Eater','the Unlit','of the Deep Murk'];

// v64 Spell Paths: each damage path owns one damage source and the spell that powers it.
// Columns: raw power, the spell (sp: badge, act: only while the spell is active), a twist; the t5 capstone transforms the spell.
const TREES=[
 {id:'f',n:'Flame',sub:'Taps, glints and Ember Rain',col:'#ff7a3d',ic:'flame',sp:'rain',nodes:[
  {id:'fRoot',t:1,c:1,max:25,k:1,ic:'sword',n:'Kindled Strike',d:r=>`+${20*r}% tap damage`},
  {id:'fCrit',t:2,c:0,req:'fRoot',max:10,k:1,ic:'crit',n:'Keen Eye',d:r=>`${3+2*r}% chance for a normal tap to crit`},
  {id:'fRain',t:2,c:1,req:'fRoot',max:10,k:1,ic:'sk:rain',sp:'rain',n:'Downpour',d:r=>`Ember Rain lasts +${r} s`},
  {id:'fGlint',t:2,c:2,req:'fRoot',max:10,k:1,ic:'spark',n:'Long Glint',d:r=>`Glints last ${10*r}% longer and come ${5*r}% more often`},
  {id:'fMolten',t:3,c:0,req:'fCrit',max:10,k:2,ic:'sword',n:'Molten Edge',d:r=>`Normal crits deal ×${(3+.5*r).toFixed(1)}`},
  {id:'fDance',t:3,c:1,req:'fRain',max:15,k:2,ic:'sk:rain',sp:'rain',act:1,n:'Rain Dance',d:r=>r},
  {id:'fTwin',t:3,c:2,req:'fGlint',max:1,k:4,ic:'spark2',n:'Twin Glint',d:()=>'Up to 2 glints at a time'},
  {id:'fHot',t:4,c:0,req:'fMolten',max:5,k:3,ic:'flame',n:'Hot Hands',d:r=>`${r} free tap${r>1?'s':''} per second, always`},
  {id:'fScorch',t:4,c:1,req:'fDance',max:1,k:3,ic:'sk:rain',sp:'rain',n:'Scorching Drops',d:()=>'Ember Rain drops fill the Flare like taps, and every 5th drop pops a glint'},
  {id:'fSpark',t:4,c:2,req:'fTwin',max:15,k:3,ic:'sk:frenzy',sp:'frenzy',pw:1,n:'Spark Chain',d:r=>r},
  {id:'fStorm',t:5,c:1,req:'fScorch',max:5,k:6,ic:'sk:rain',sp:'rain',act:1,n:'Firestorm',d:r=>`During Ember Rain, every 10th tap or drop calls a meteor worth ${30+10*r} drops`}]},
 {id:'k',n:'Kindred',sub:'Companions and Wick Storm',col:'#4fc48a',ic:'paw',sp:'storm',nodes:[
  {id:'kRoot',t:1,c:1,max:25,k:1,ic:'paw',n:'Fellowship',d:r=>`+${20*r}% companion damage`},
  {id:'kStr',t:2,c:0,req:'kRoot',max:20,k:1,ic:'paw',n:'Kin Strength',d:r=>`+${30*r}% companion damage`},
  {id:'kCloud',t:2,c:1,req:'kRoot',max:10,k:1,ic:'sk:storm',sp:'storm',n:'Gathering Clouds',d:r=>`Wick Storm lasts +${r} s`},
  {id:'kBond',t:2,c:2,req:'kRoot',max:10,k:1,ic:'link',n:'Pack Bonds',d:r=>`Role pairs and named synergies +${10*r}% stronger`},
  {id:'kPack',t:3,c:0,req:'kStr',max:10,k:2,ic:'paw',n:'Pack Tactics',d:r=>`+${4*r}% team damage per companion in formation`},
  {id:'kCall',t:3,c:1,req:'kCloud',max:15,k:2,ic:'sk:storm',sp:'storm',act:1,n:'Storm Call',d:r=>r},
  {id:'kLore',t:3,c:2,req:'kBond',max:15,k:2,ic:'shield',n:'Leader Lore',d:r=>`Leader skill +${10*r}%`},
  {id:'kHunt',t:4,c:0,req:'kPack',max:10,k:3,ic:'crit',n:'Boss Hunt',d:r=>`+${15*r}% damage to bosses`},
  {id:'kStatic',t:4,c:1,req:'kCall',max:1,k:3,ic:'sk:storm',sp:'storm',act:1,n:'Static Charge',d:()=>'Each companion special during Wick Storm fills 3% of the Flare'},
  {id:'kSix',t:4,c:2,req:'kLore',max:1,k:3,ic:'star6',n:'Sixth Light',d:()=>'A sixth formation slot'},
  {id:'kEye',t:5,c:1,req:'kStatic',max:1,k:8,ic:'sk:storm',sp:'storm',act:1,n:'Eye of the Storm',d:()=>'During Wick Storm, companion specials recharge twice as fast and the Leader skill is twice as strong'}]},
 {id:'l',n:'Lantern',sub:'Spells, Sunburst, Oil and Flare',col:'#e8b93a',ic:'flare',sp:'sun',cols:4,nodes:[
  {id:'lRoot',t:1,c:1.5,max:20,k:1,ic:'clock',n:'Quick Wick',d:r=>`−${2*r}% spell cooldowns`},
  {id:'lAuto',t:2,c:0,req:'lRoot',max:1,k:3,ic:'gear',n:'Clockwork Wick',d:()=>'Unlocks AUTO: spells cast themselves'},
  {id:'lSun',t:2,c:1,req:'lRoot',max:10,k:1,ic:'sk:sun',sp:'sun',n:'Sun Lance',d:r=>r},
  {id:'lWell',t:2,c:2,req:'lRoot',max:20,k:1,ic:'drop',n:'Deep Well',d:r=>`+${10*r}% max Oil and Oil refill speed`},
  {id:'lCharge',t:2,c:3,req:'lRoot',max:15,k:1,ic:'flare',n:'Flare Charge',d:r=>`+${10*r}% Flare meter gain`},
  {id:'lPow',t:3,c:0,req:'lAuto',max:15,k:2,ic:'sun',n:'Deep Reserve',d:r=>r},
  {id:'lPierce',t:3,c:1,req:'lSun',max:10,k:2,ic:'sk:sun',sp:'sun',n:'Solar Pierce',d:r=>`Sunburst always takes at least ${(1+.5*r).toFixed(1)}% of a boss's max HP`},
  {id:'lSecond',t:3,c:2,req:'lWell',max:10,k:2,ic:'drop',n:'Second Wick',d:r=>`${2*r}% chance a spell costs no Oil`},
  {id:'lBlind',t:3,c:3,req:'lCharge',max:15,k:2,ic:'flare',n:'Blinding Flare',d:r=>r},
  {id:'lBurn',t:4,c:0,req:'lPow',max:10,k:3,ic:'hour',n:'Long Burn',d:r=>`Spells last ${10*r}% longer`},
  {id:'lSpot',t:4,c:1,req:'lPierce',max:15,k:3,ic:'sk:sun',sp:'sun',act:1,n:'Sunspot',d:r=>r},
  {id:'lFlow',t:4,c:2,req:'lSecond',max:1,k:3,ic:'drop',n:'Overflow',d:()=>'Kills while any spell is active refund 0.5% of your max Oil'},
  {id:'lAfter',t:4,c:3,req:'lBlind',max:5,k:3,ic:'sun',n:'Afterglow',d:r=>`After a Flare, all damage ×2 for ${2*r} s`},
  {id:'lTwin',t:5,c:1,req:'lSpot',max:1,k:8,ic:'sk:sun',sp:'sun',n:'Twin Suns',d:()=>'Sunburst fires a second time 2 s later at 50% power'},
  {id:'lMulti',t:5,c:3,req:'lAfter',max:3,k:8,ic:'flare',n:'Flare Volley',d:r=>`Flare fires ${r} extra bolt${r>1?'s':''} at 60% power`}]},
 {id:'g',n:'Fortune',sub:'Gold and Golden Hour',col:'#d9a520',ic:'coin',sp:'gold',cols:4,nodes:[
  {id:'gRoot',t:1,c:1.5,max:25,k:1,ic:'coin',n:'Gilded Lantern',d:r=>`+${20*r}% Gold`},
  {id:'gMidas',t:2,c:0,req:'gRoot',max:20,k:1,ic:'coin',n:'Midas Touch',d:r=>`+${25*r}% Gold`},
  {id:'gLong',t:2,c:1,req:'gRoot',max:10,k:1,ic:'sk:gold',sp:'gold',n:'Long Hour',d:r=>`Golden Hour lasts +${2*r} s`},
  {id:'gMoth',t:2,c:2,req:'gRoot',max:10,k:1,ic:'moth',n:'Moth Lure',d:r=>`Golden moths come ${10*r}% more often`},
  {id:'gIdle',t:2,c:3,req:'gRoot',max:10,k:1,ic:'hour',n:'Patient Flame',d:r=>`+${20*r}% offline Gold`},
  {id:'kGold',t:3,c:0,req:'gMidas',max:10,k:2,ic:'coin',n:'Kin of Gold',d:r=>`+${10*r}% Gold`},
  {id:'gShower',t:3,c:1,req:'gLong',max:10,k:2,ic:'sk:gold',sp:'gold',act:1,n:'Coin Shower',d:r=>`During Golden Hour, every kill drops a coin pile worth ${(2+r).toFixed(1)} kills of Gold`},
  {id:'gMothR',t:3,c:2,req:'gMoth',max:10,k:2,ic:'moth',n:'Gilded Moth',d:r=>`+${30*r}% golden moth rewards`},
  {id:'gHours',t:3,c:3,req:'gIdle',max:8,k:2,ic:'hour',n:'Night Watch',d:r=>`Offline time limit +${r} h`},
  {id:'gBounty',t:4,c:0,req:'kGold',max:10,k:3,ic:'chest',n:'Boss Bounty',d:r=>`Bosses drop +${50*r}% Gold`},
  {id:'gGild',t:4,c:1,req:'gShower',max:10,k:3,ic:'sk:gold',sp:'gold',act:1,n:'Gilded Strike',d:r=>`During Golden Hour, all damage ×(1 + ${(r/10).toFixed(2)} × the digits of your Gold multiplier)`},
  {id:'gChest',t:4,c:2,req:'gMothR',max:10,k:3,ic:'chest',n:'Treasure Gloom',d:r=>`${r}% of enemies carry a chest worth ×10 Gold`},
  {id:'gAgeM',t:5,c:1.5,req:'gGild',max:1,k:8,ic:'sk:gold',sp:'gold',n:'Midas Age',d:()=>'Golden Hour cools down twice as fast and its Gold bonus is doubled'}]},
 {id:'h',n:'Hunter',sub:'Bosses, Stillness and skipping',col:'#e0525a',ic:'crit',sp:'still',cols:4,nodes:[
  {id:'hRoot',t:1,c:1.5,max:25,k:1,ic:'crit',n:"Hunter's Mark",d:r=>r},
  {id:'gFuse',t:2,c:0,req:'hRoot',max:5,k:1,ic:'clock',n:'Long Fuse',d:r=>`+${2*r} s boss timer`},
  {id:'hHeld',t:2,c:1,req:'hRoot',max:10,k:1,ic:'sk:still',sp:'still',n:'Held Breath',d:r=>`Stillness lasts +${r} s`},
  {id:'wSkip',t:2,c:2,req:'hRoot',max:25,k:1,ic:'up',n:'Monster Skip',d:r=>`${r}% chance a kill counts as 3 kills`},
  {id:'hMom',t:2,c:3,req:'hRoot',max:15,k:1,ic:'flame',act:1,n:'Momentum',d:r=>r},
  {id:'hWeak',t:3,c:0,req:'gFuse',max:15,k:2,ic:'crit',n:'Weak Spot',d:r=>r},
  {id:'hExec',t:3,c:1,req:'hHeld',max:10,k:2,ic:'sk:still',sp:'still',act:1,n:'Executioner',d:r=>`During Stillness, a boss below ${(2+r).toFixed(0)}% HP dies at once`},
  {id:'gSkip',t:3,c:2,req:'wSkip',max:10,k:2,ic:'up',n:'Swift Hunt',d:r=>`${r}% chance a kill counts twice`},
  {id:'hStamp',t:3,c:3,req:'hMom',max:1,k:4,ic:'up',n:'Stampede',d:()=>'Rampage can skip 1 more stage (up to 5)'},
  {id:'hTrophy',t:4,c:0,req:'hWeak',max:10,k:3,ic:'shield',n:'Trophy',d:r=>`Each boss beaten on the first try: all damage ×1.02 for this run, up to ${Math.round(10*r)} times`},
  {id:'hCold',t:4,c:1,req:'hExec',max:15,k:3,ic:'sk:still',sp:'still',act:1,n:'Cold Focus',d:r=>r},
  {id:'wLeap',t:4,c:2,req:'gSkip',max:10,k:3,ic:'up',n:'Leap',d:r=>`Beat a boss on the first try: ${r}% chance to skip the next stage`},
  {id:'hApex',t:5,c:1.5,req:'hCold',max:1,k:8,ic:'sk:still',sp:'still',act:1,n:'Apex Hunter',d:()=>'Stillness casts itself when a boss appears, and Executioner also works on normal enemies'}]},
 {id:'w',n:'Wayfinder',sub:'Automation',col:'#4f9fd9',ic:'up',tsp:{1:0,2:1,3:3,4:6,5:10},nodes:[
  {id:'wRoot',t:1,c:1,max:25,k:.5,ic:'up',n:'Quick Steps',d:r=>`Stages need ${r}% fewer kills`},
  {id:'wUpg',t:2,c:0,req:'wRoot',max:1,k:.5,ic:'sword',n:'Apprentice',d:()=>'Auto-upgrade: Warden levels buy themselves'},
  {id:'wFlare',t:2,c:1,req:'wRoot',max:1,k:.5,ic:'flare',n:'Steady Flame',d:()=>'Auto-Flare: fires the Flare as soon as the meter is full'},
  {id:'wLoot',t:2,c:2,req:'wRoot',max:1,k:.5,ic:'chest',n:'Magpie',d:()=>'Loot on the ground picks itself up after 8 s'},
  {id:'wComp',t:3,c:0,req:'wUpg',max:1,k:1,ic:'paw',n:'Quartermaster',d:()=>'Auto-upgrade: companion levels buy themselves'},
  {id:'wRally',t:3,c:1,req:'wFlare',max:1,k:1.5,ic:'shield',n:'Rally',d:()=>'A failed boss is retried after 3 kills instead of 10'},
  {id:'wEgg',t:3,c:2,req:'wLoot',max:1,k:1,ic:'star6',n:'Hatchkeeper',d:()=>'Eggs go into free nests and hatch by themselves'},
  {id:'wSpell',t:4,c:0,req:'wComp',max:1,k:1.5,ic:'sun',n:'Spellwright',d:()=>'Auto-upgrade: spell levels buy themselves'},
  {id:'wPath',t:5,c:1,req:'wRally',max:1,k:3,ic:'star6',n:'Pathfinder',d:()=>'Stages need half as many kills'}]},
];
const MECH=['lWell','wRoot','wUpg','wFlare','wLoot','wComp','wSkip','wEgg','wSpell','wLeap','wRally','wPath','fTwin','lAuto','kSix','lMulti','fHot','gSkip','gChest','lRoot','gHours','gFuse','fRain','kCloud','gLong','hHeld','lPierce','lSecond','fStorm','gShower','gGild','hExec','hTrophy'];
// "act" EXN nodes only work while their spell (or effect) runs, so they get a bigger step than the always-on ones
const EXN={fRoot:[.2,'Tap damage'],fDance:[.3,'Tap damage during Ember Rain'],fSpark:[.4,'Glint damage (glints strike twice during Glint Frenzy)'],
 lPow:[.15,'Spell power'],lBlind:[.4,'Flare damage'],lSun:[.5,'Sunburst damage'],lSpot:[.3,'All damage for 5 s after a Sunburst'],
 kRoot:[.2,'Companion damage'],kStr:[.3,'Companion damage'],kCall:[.3,'Companion damage during Wick Storm'],kGold:[.1,'Gold'],kHunt:[.15,'Damage to bosses'],
 gRoot:[.2,'Gold'],gIdle:[.2,'Offline Gold'],gMothR:[.3,'Golden moth rewards'],gMidas:[.25,'Gold'],gBounty:[.5,'Boss Gold'],
 hRoot:[.15,'Damage to bosses'],hWeak:[.3,'Damage to bosses below half HP'],hCold:[.4,'All damage during Stillness'],hMom:[.3,'All damage for 10 s after a Rampage']};
// v6 trees: many cheap levels, each level costs 2x the last; multiplier nodes compound per level.
const TBASE={1:1,2:1,3:2,4:3,5:4};
// [max levels, effect per level] for mechanic nodes; capped effects keep a sane total
const NMX={lWell:[30,1],lRoot:[20,1],wRoot:[25,1],wSkip:[25,1],wLeap:[20,.5],fHot:[5,1],lMulti:[3,1],gSkip:[20,.5],gChest:[20,.5],gHours:[16,.5],gFuse:[20,.25],
 fRain:[10,1],kCloud:[10,1],gLong:[10,1],hHeld:[10,1],lPierce:[10,1],lSecond:[15,1],fStorm:[10,1],gShower:[10,1],gGild:[10,1],hExec:[10,1],hTrophy:[10,1]};
const NODE={};TREES.forEach(t=>t.nodes.forEach(n=>{n.tree=t.id;NODE[n.id]=n;n.om=n.max;if(n.om<=1){n.max=1;n.x=1}else if(n.id in EXN)n.max=30;else if(MECH.includes(n.id))[n.max,n.x]=NMX[n.id];else{n.max=30;n.x=n.om/10}}));
for(const id in EXN)if(NODE[id]){const N=NODE[id],[k,lab]=EXN[id];N.x=42.5;N.d=r=>`${lab} ${xm(Math.pow(1+k*N.x,Math.round(r/N.x)))}`}
const RES_T=[6,16,30,50];
const RES={f:[{n:'Spark',d:'Taps ×1.5'},{n:'Rhythm',d:'Every 20th tap hits as hard as a glint'},{n:'Blaze',d:'Glint damage ×2'},{n:'Inferno',d:'Taps ×3'}],
 l:[{n:'Glimmer',d:'Flare charges 25% faster'},{n:'Spellspark',d:'Casting a skill adds 8% Flare'},{n:'Radiance',d:'Skill power ×1.5'},{n:'Sunfall',d:'Firing a Flare resets Sunburst'}],
 k:[{n:'Kinship',d:'Companions ×1.5'},{n:'Quickening',d:'Companion specials charge 25% faster'},{n:'Harmony',d:'Role pairs and synergies give 50% more'},{n:'Stampede',d:'Companions ×3'}],
 g:[{n:'Glitter',d:'Gold ×1.5'},{n:'Lucky Find',d:'Bosses have a 10% chance to drop 5 Starglass'},{n:'Dreamer',d:'Offline Gold +50%'},{n:'Golden Era',d:'Gold ×3'}],
 h:[{n:'Scent',d:'Damage to bosses ×1.5'},{n:'Stalker',d:'Boss timer +3 s'},{n:'Bloodlust',d:'Monster Skip chance +5%'},{n:'Apex',d:'Damage to bosses ×3'}],
 w:[{n:'Wayfarer',d:'Offline Gold ×1.5'},{n:'Shortcut',d:'Monster Skip chance +5%'},{n:'Nestwarmer',d:'Eggs hatch 20% faster'},{n:'Far Sight',d:'Gold ×1.5'}]};
const res=(t,i)=>spentIn(t)>=RES_T[i];
const BUILDS={w:'Pathfinder',l:'Lamplighter',k:'Beastcaller',g:'Goldwarden',h:'Huntmaster',fl:'Sunblade',fk:'Wildfire Warden',fg:'Ember Duelist',kl:'Shepherd of Lights',gl:'Gilded Sage',gk:'Treasure Tamer',fh:'Blade Stalker',hk:'Pack Hunter',gh:'Bounty Hunter',hl:'Spellstalker',hw:'Trailblazer',f:'Emberblade',fw:'Ash Ranger',kw:'Beast Ranger',gw:'Coin Ranger',lw:'Lamp Ranger'};
// playstyle label once one path holds more than half the points
const PSTY={f:'Tap build',k:'Companion build',l:'Spell build',g:'Gold build',h:'Hunter build',w:'Automation build'};
const SPP={rain:'f',frenzy:'f',storm:'k',sun:'l',gold:'g',still:'h'};
const SPC={sun:'#ffcf4a',rain:'#ff8a3d',gold:'#ffd84a',storm:'#9fb8ff',frenzy:'#fff3c4',still:'#bfe3ff'};
const nIco=ic=>ic.startsWith('sk:')?SKI[ic.slice(3)]:NIC[ic];
const actTxt=n=>n.id==='lSpot'?'Sunspot burns (5 s after a Sunburst)':n.id==='hMom'?'Momentum runs (10 s after a Rampage)':`${SKD(n.sp).n} is active`;
function buildStyle(){const a=TREES.map(t=>[t.id,spentIn(t.id)]),tot=a.reduce((x,y)=>x+y[1],0);const top=a.sort((x,y)=>y[1]-x[1])[0];return tot>=4&&top[1]>tot/2?PSTY[top[0]]:''}
// spell card: which path nodes feed this spell, with their current bonus
function spPowered(s){const tr=TREES.find(t=>t.id===SPP[s.id]),L=S.tree.l[S.tree.a],ns=tr.nodes.filter(n=>n.sp===s.id&&L[n.id]);
 return `<p class="spb" style="--pc:${tr.col}"><span class="pd"></span>${ns.length?`Powered by ${ns.map(n=>`<b>${n.n} Lv ${L[n.id]}</b> (${esc(n.d(L[n.id]*n.x))})`).join(', ')}`:`Powered by the <b>${tr.n}</b> path in Skills. No ${s.n} skills learned yet.`}</p>`}
function buildName(){const a=TREES.map(t=>[t.id,spentIn(t.id)]).sort((x,y)=>y[1]-x[1]);if(!a[0][1])return'No build yet';if(a[1][1]>=.6*a[0][1]&&a[1][1]>=3)return BUILDS[[a[0][0],a[1][0]].sort().join('')]||'Wanderer';return BUILDS[a[0][0]]||'Wanderer'}
const topTier=t=>{let o=1;for(let k=2;k<=5;k++)if(spentIn(t)>=TP(t)[k])o=k;return o};
const TSP={1:0,2:4,3:10,4:20,5:36},TST={1:0,2:0,3:0,4:0,5:0};
const TP=id=>{const t=TREES.find(x=>x.id===id);return t&&t.tsp||TSP};
const lvCost=(n,L)=>n.t===1?1:Math.ceil(TBASE[n.t]*(n.tree==='w'?.5:1))*Math.pow(2,Math.floor(L/5));
const nodeSpent=(n,L)=>{let a=0;for(let i=0;i<L;i++)a+=lvCost(n,i);return a};
const PTS_EVERY=50;

const ETREE=[
 {id:'bright',n:'Bright Flame',base:2,max:999,d:l=>`All damage ×${fmt(Math.pow(1.4,l))}`},
 {id:'glow',n:'Golden Glow',base:2,max:999,d:l=>`+${50*l}% Gold`},
 {id:'kin',n:'Ember Kin',base:3,max:999,d:l=>`Companion damage ×${fmt(Math.pow(1.3,l))}`},
 {id:'head',n:'Head Start',base:4,max:10,d:l=>l?`Each run starts at stage ${1+5*l}`:'Start later runs 5 stages further per level'},
 {id:'boss',n:'Boss Breaker',base:3,max:10,d:l=>`+${2*l} s boss timer, +${10*l}% boss damage`},
 {id:'hearth',n:'Hearthkeeper',base:3,max:8,d:l=>`Offline gains up to ${8+2*l} h, +${25*l}% offline Gold`},
 {id:'moth',n:'Moth Whisperer',base:2,max:10,d:l=>`+${50*l}% golden moth rewards`},
];
const etCost=(e,l)=>Math.ceil(e.base*Math.pow(1.45,l));


