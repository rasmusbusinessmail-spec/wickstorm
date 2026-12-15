// Wickstorm: Core helpers ($, rnd, clamp), big-number formatting (fmt, D), balance curves (HP, GOLD).
const $=s=>document.querySelector(s);
const cv=$('#cv'),ctx=cv.getContext('2d');
const SAVE_KEY='wickstorm-save-v1';
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=(a,b)=>a+Math.random()*(b-a);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

/* ---------- numbers ---------- */
const SUF=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc'];
// Gold, damage, HP, Embers and their costs are Decimals (break_infinity) so the game keeps working past 1e308 (stage ~1,900)
const D=x=>x instanceof Decimal?x:new Decimal(x==null||x===''?0:x);
const D0=new Decimal(0),D1=new Decimal(1);
// safety net: a Decimal used in plain math acts as a number (the library default is a string, which breaks < and +)
Decimal.prototype.valueOf=function(){return this.toNumber()};
function fmt(n){if(typeof n==='string')n=D(n);
 if(n instanceof Decimal){if(n.mantissa===0)return'0';if(n.exponent<300)n=n.toNumber();else{const e3=Math.floor(n.exponent/3),v=n.mantissa*Math.pow(10,n.exponent-e3*3);const k=e3-SUF.length;if(k>=676)return n.mantissa.toFixed(2)+'e'+n.exponent;return(v<10?v.toFixed(2):v<100?v.toFixed(1):Math.floor(v))+String.fromCharCode(97+Math.floor(k/26)%26)+String.fromCharCode(97+k%26)}}
 if(!isFinite(n))return'∞';
 if(n<1000)return n<10&&n%1?n.toFixed(1):String(Math.floor(n));
 const e=Math.floor(Math.log10(n)/3);let s;
 if(e<SUF.length)s=SUF[e];else{const k=e-SUF.length;s=String.fromCharCode(97+Math.floor(k/26)%26)+String.fromCharCode(97+k%26)}
 const v=n/Math.pow(10,e*3);return(v<10?v.toFixed(2):v<100?v.toFixed(1):Math.floor(v))+s;
}
const pct=x=>Math.round(x*100)+'%';

/* ---------- balance ---------- */
const L132=Math.log10(1.32),L145=Math.log10(1.45),L15=Math.log10(15);
const HP0=s=>Decimal.pow10(L15+(s<=60?(s-1)*L132:59*L132+(s-60)*L145));
// v60 frontier: past the record you had when this run began (S.rb, set at Rekindle), enemies grow FRX times faster per stage.
// Climbing back up is fast with overkill; the time goes into pushing new ground. Gold is unchanged (base HP).
// sim knob (setFRX); with spells counted the pace barely moves with it, within-run climbing time dominates
let FRX=1.25,FRL=Math.log10(1.45)*FRX;const setFRX=v=>{FRX=v;FRL=Math.log10(1.45)*v};// setter: pacing sim knob
const frN=s=>{const rb=typeof S!=='undefined'&&S&&S.rb;return rb&&s>rb?s-rb:0};
const HP=s=>{const f=frN(s);return f?HP0(s).mul(Decimal.pow10(f*FRL)):HP0(s)};
const GOLD=s=>HP0(s).mul(0.022).add(0.4);
const MPW=[[500,5],[300,4],[150,3],[50,2]];const mpw=st=>{for(const m of MPW)if(st>=m[0])return m[1];return 1};const KN=st=>{const b=Math.min(50,10+Math.floor(Math.max(0,st-50)/25));if(!S||!S.tree||!S.tree.l)return b;return Math.max(3,Math.round(b*(1-R('wRoot')/100)*(R('wPath')?.5:1)))};
const BOSS_HP=7,BOSS_GOLD=6;
const wTap=L=>Decimal.pow(2.5,Math.floor(L/25)).mul(2*L);
const wCost=L=>Decimal.pow(1.075,L-1).mul(8*(1-hv('purse')));
const MS=[10,25,50,75,100,150,200,250,300,400,500,600,800,1000,1250,1500,2000,2500,3000,3500,4000,5000,6000,8000];
// ×3 at level 10, then every 25 levels forever (sparser milestones made companions fall behind taps past stage ~120)
const ms=L=>L<10?D1:Decimal.pow(3,1+Math.floor(L/25));
const embBase=st=>st<25?D0:Decimal.pow(1.06,st-25).mul(0.2*Math.pow(st-20,1.5)).add(1).floor();
const embersFor=st=>{const b=embBase(st);return b.gt(0)?b.mul(1+((S&&S.h)?hv('ledger')+hs('emb'):0)).floor():D0};

