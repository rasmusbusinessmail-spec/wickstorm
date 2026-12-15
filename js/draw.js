// Wickstorm: Drawing (background, Warden, companions, enemies, effects), input, sound.
/* ---------- drawing ---------- */
const mix=(a,b,t)=>{const p=h=>h.startsWith('rgb')?h.match(/\d+/g).map(Number):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),Bb=p(b);return'#'+A.map((v,i)=>Math.round(v+(Bb[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const hash=n=>{const x=Math.sin(n*127.1+.3)*43758.5453;return x-Math.floor(x)};
const stars=Array.from({length:70},()=>({x:Math.random(),y:Math.random()*.34,s:Math.random()*1.6+.5,p:Math.random()*6}));
const clouds=Array.from({length:6},()=>({x:Math.random()*1.4-.2,y:.06+Math.random()*.3,s:.6+Math.random()*.9,v:.004+Math.random()*.008}));
const motes=Array.from({length:22},()=>({x:Math.random(),y:Math.random(),v:.015+Math.random()*.035,p:Math.random()*6}));
const orbs=[],puffs=[];
let bgC=null,bgKey='',vig=null,vigKey='';
function ridge(g,y0,amp,seed,col){g.fillStyle=col;g.beginPath();g.moveTo(-5,H);for(let x=-5;x<=W+10;x+=6){const t=x/Math.max(W,1);const y=y0-amp*(.55*Math.abs(Math.sin(t*3.1+seed))+.3*Math.abs(Math.sin(t*7.3+seed*2))+.15*Math.sin(t*17+seed));g.lineTo(x,y)}g.lineTo(W+10,H);g.fill()}
function buildBg(isl,P,lt){
 const c=document.createElement('canvas');c.width=Math.max(1,Math.round(W*DPR));c.height=Math.max(1,Math.round(H*DPR));const g=c.getContext('2d');g.scale(DPR,DPR);
 const top=mix(P.g[0],P.d[0],lt*.85),bot=mix(P.g[1],P.d[1],lt*.8),gy=gY();
 const sky=g.createLinearGradient(0,0,0,gy);sky.addColorStop(0,top);sky.addColorStop(1,bot);g.fillStyle=sky;g.fillRect(0,0,W,H);
 // moon fades as light returns
 const mx=W*.8,my=H*.17,mr=Math.max(16,30*K);
 g.globalAlpha=1-lt*.9;const mg=g.createRadialGradient(mx,my,mr*.8,mx,my,mr*3.2);mg.addColorStop(0,'rgba(215,225,255,.3)');mg.addColorStop(1,'rgba(215,225,255,0)');g.fillStyle=mg;g.fillRect(mx-mr*4,my-mr*4,mr*8,mr*8);
 g.fillStyle='#eceeff';g.beginPath();g.arc(mx,my,mr,0,7);g.fill();g.fillStyle='rgba(150,160,205,.45)';for(const[a,b,s]of[[-.3,-.2,.24],[.28,.12,.17],[-.02,.4,.12],[.35,-.35,.09]]){g.beginPath();g.arc(mx+a*mr,my+b*mr,s*mr,0,7);g.fill()}
 g.globalAlpha=1;
 // dawn glow on the horizon
 const sg=g.createRadialGradient(W*.55,gy-H*.1,0,W*.55,gy-H*.1,Math.max(W,H)*.75);sg.addColorStop(0,`rgba(255,196,120,${.6*lt})`);sg.addColorStop(1,'rgba(255,196,120,0)');g.fillStyle=sg;g.fillRect(0,0,W,H);
 // mountains, two layers
 ridge(g,gy-H*.16,H*.2,isl*1.7+1,mix(mix(P.g[1],'#7a6aa8',.12),P.d[0],lt*.6));
 ridge(g,gy-H*.06,H*.13,isl*2.3+4,mix(mix(P.g[1],'#000000',.12),P.d[0],lt*.45));
 const hz=g.createLinearGradient(0,gy-H*.2,0,gy);hz.addColorStop(0,'rgba(0,0,0,0)');hz.addColorStop(1,lt>.45?'rgba(255,200,150,.22)':'rgba(130,120,200,.16)');g.fillStyle=hz;g.fillRect(0,gy-H*.2,W,H*.2);
 // distant floating isles
 for(let i=0;i<3;i++){const x=W*(.1+i*.4),y=H*(.3+(i%2)*.09),w=Math.max(34,W*.09);g.fillStyle=mix(mix(P.g[1],'#000000',.2),P.d[0],lt*.5);
  g.beginPath();g.moveTo(x-w,y);g.quadraticCurveTo(x,y-w*.15,x+w,y);g.lineTo(x+w*.45,y+w*.3);g.lineTo(x+w*.05,y+w*.7);g.lineTo(x-w*.5,y+w*.25);g.fill();
  for(let t=0;t<3;t++){const tx=x-w*.55+t*w*.5,th=w*(.3+hash(i*3+t)*.15);g.beginPath();g.moveTo(tx,y-th-w*.05);g.lineTo(tx+w*.1,y-w*.02);g.lineTo(tx-w*.1,y-w*.02);g.fill()}}
 // main island underside
 const rock=g.createLinearGradient(0,gy,0,H);rock.addColorStop(0,mix('#2a2140','#5b4436',lt));rock.addColorStop(1,mix('#120c20','#2a1c22',lt));
 g.fillStyle=rock;g.beginPath();g.moveTo(-10,gy);for(let i=0;i<=14;i++){const t=i/14,x=-10+t*(W+20),d=Math.pow(Math.sin(t*Math.PI),.7);g.lineTo(x,gy+10*K+d*(H-gy)*(.75+.35*hash(i+isl*13)))}g.lineTo(W+10,gy);g.fill();
 g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=2.5*K;for(let s=1;s<4;s++){g.beginPath();for(let x=0;x<=W;x+=8){const y=gy+(10+s*16)*K+Math.sin(x*.025+s*2)*3*K;x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<14;i++){g.beginPath();g.arc(W*hash(i*7.1),gy+(20+hash(i*3.3)*60)*K,(3+hash(i)*5)*K,0,7);g.fill()}
 g.strokeStyle=mix('#1a1428','#3a2618',lt);g.lineWidth=2*K;g.lineCap='round';for(let i=0;i<10;i++){const x=W*(.05+i*.1)+hash(i)*10;g.beginPath();g.moveTo(x,gy+12*K);g.quadraticCurveTo(x+7*K,gy+28*K,x-3*K,gy+(34+hash(i+4)*44)*K);g.stroke()}
 // dirt + grass
 g.fillStyle=mix('#2b2036','#5e3e28',lt);g.fillRect(-10,gy,W+20,13*K);
 g.fillStyle=mix('#2a2440',mix(P.grass,'#000000',.4),lt);g.fillRect(-10,gy-5*K,W+20,9*K);
 g.fillStyle=mix('#3b3552',P.grass,lt);g.beginPath();g.moveTo(-10,gy+3*K);for(let x=-10;x<=W+10;x+=5*K){g.lineTo(x,gy-5*K-hash(x*.37+isl)*7*K);g.lineTo(x+2.5*K,gy-3*K)}g.lineTo(W+10,gy+3*K);g.fill();
 g.fillStyle='rgba(255,255,255,.12)';g.fillRect(-10,gy-4*K,W+20,2*K);
 // trees and cottages behind the fight
 const treeC=mix('#1d1733',mix(P.grass,'#08160c',.5),lt*.9),treeL=mix('#2a2346',P.grass,lt*.7);
 for(const[fx,kind,sc]of[[.03,'t',1.15],[.13,'h',1],[.42,'t',.75],[.5,'t',1.05],[.58,'t',.7],[.87,'h',.9],[.97,'t',1.1]]){
  const x=W*fx,s=sc*K;
  if(kind==='t'){g.fillStyle='#24160e';g.fillRect(x-3*s,gy-14*s,6*s,12*s);for(let j=0;j<3;j++){const w=(25-j*6)*s,y0=gy-(10+j*17)*s;g.fillStyle=treeC;g.beginPath();g.moveTo(x,y0-28*s);g.lineTo(x+w,y0);g.lineTo(x-w,y0);g.closePath();g.fill();g.fillStyle=treeL;g.beginPath();g.moveTo(x,y0-28*s);g.lineTo(x-w,y0);g.lineTo(x-w*.4,y0);g.closePath();g.fill()}}
  else{const lit=lt>(fx>.5?.55:.2);g.lineWidth=2*s;g.strokeStyle='#120a06';
   g.fillStyle=mix('#2c2440','#7a5a44',lt);g.fillRect(x-22*s,gy-34*s,44*s,32*s);g.strokeRect(x-22*s,gy-34*s,44*s,32*s);
   g.fillStyle=mix('#1d1430','#8e3b2a',lt);g.beginPath();g.moveTo(x-29*s,gy-32*s);g.lineTo(x,gy-58*s);g.lineTo(x+29*s,gy-32*s);g.closePath();g.fill();g.stroke();
   g.fillStyle='#3a2a20';g.fillRect(x+10*s,gy-56*s,7*s,14*s);
   if(lit){const wg=g.createRadialGradient(x,gy-22*s,0,x,gy-22*s,46*s);wg.addColorStop(0,'rgba(255,200,110,.4)');wg.addColorStop(1,'rgba(255,200,110,0)');g.fillStyle=wg;g.fillRect(x-46*s,gy-68*s,92*s,92*s)}
   g.fillStyle=lit?'#ffd27a':'#141020';g.fillRect(x-15*s,gy-26*s,9*s,9*s);g.fillRect(x+6*s,gy-26*s,9*s,9*s);g.strokeRect(x-15*s,gy-26*s,9*s,9*s);g.strokeRect(x+6*s,gy-26*s,9*s,9*s);
   g.fillStyle='#2a1a12';g.fillRect(x-4*s,gy-16*s,8*s,14*s)}}
 return c;
}
// season weather: snow, embers, storm sparks or dusk motes, by the current season's theme
const SSP=Array.from({length:28},()=>({a:Math.random(),b:Math.random(),c:.6+Math.random()*.8,d:Math.random()*7}));
function seasonFx(){if(RM)return;const th=ssTh(ssNum()),e=th.el;ctx.save();
 for(const p of SSP){let x,y,r=(1.2+p.c*1.6)*K;
  if(e==='frost'){y=((p.b+T*.05*p.c)%1)*H;x=((p.a+.03*Math.sin(T*.8+p.d))%1)*W;ctx.globalAlpha=.75;ctx.fillStyle='#fff'}
  else if(e==='flame'){y=(1-((p.b+T*.06*p.c)%1))*H;x=((p.a+.02*Math.sin(T*1.3+p.d))%1)*W;ctx.globalAlpha=.5+.4*Math.sin(T*3+p.d);ctx.fillStyle=p.c>1?'#ffcf4a':'#ff7a3d';r*=.8}
  else if(e==='storm'){const f=(p.b+T*.35*p.c)%1;y=f*H;x=((p.a+.18*f)%1)*W;ctx.globalAlpha=.35;ctx.strokeStyle='#cfe8ff';ctx.lineWidth=1.2*K;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5*K,y-16*K);ctx.stroke();continue}
  else{y=((p.b+.04*Math.sin(T*.5+p.d))%1)*H*.85;x=((p.a+T*.01*p.c)%1)*W;ctx.globalAlpha=.25+.35*Math.sin(T*1.5+p.d);ctx.fillStyle='#c08bff';r*=1.4}
  ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
 ctx.restore()}
function draw(){
 ctx.setTransform(DPR,0,0,DPR,0,0);
 const isl=Math.floor((S.stage-1)/10),P=ISL[isl%ISL.length];
 const lt=clamp((((S.stage-1)%10)+(S.wave>=10?.9:.9*Math.min(1,(S.wk||0)/KN(S.stage))))/10,0,1);
 const key=`${W}|${H}|${DPR}|${isl}|${Math.round(lt*20)}`;if(key!==bgKey){bgKey=key;bgC=buildBg(isl,P,lt)}
 const sx=shake>0&&!RM?rnd(-6,6)*shake:0,sy=shake>0&&!RM?rnd(-6,6)*shake:0;
 ctx.save();ctx.translate(sx,sy);
 ctx.drawImage(bgC,-2,-2,W+4,H+4);
 for(const s of stars){ctx.globalAlpha=(1-lt)*(.45+.55*Math.sin(T*1.5+s.p));ctx.fillStyle='#fff';ctx.fillRect(s.x*W,s.y*H,s.s,s.s)}
 ctx.globalAlpha=1;
 const cc=lt>.5?'255,236,214':'170,160,220';
 for(const c of clouds){if(!RM)c.x+=c.v*.016;if(c.x>1.25)c.x=-.25;const x=c.x*W,y=c.y*H,s=c.s*Math.max(40,60*K);ctx.fillStyle=`rgba(${cc},${.1+.12*lt})`;
  ctx.beginPath();ctx.ellipse(x,y,s,s*.32,0,0,7);ctx.ellipse(x-s*.45,y+s*.06,s*.55,s*.26,0,0,7);ctx.ellipse(x+s*.4,y-s*.08,s*.5,s*.3,0,0,7);ctx.fill()}
 seasonFx();
 const gy=gY();
 // lamps
 for(let i=0;i<5;i++){const x=W*(.24+i*.16)+(i%2?6:0),on=lt*5>i,ly=gy-36*K;ctx.fillStyle='#1d120b';ctx.fillRect(x-1.5*K,ly,3*K,36*K);
  if(on){const fl=.85+.15*Math.sin(T*9+i*2);const lg=ctx.createRadialGradient(x,ly,0,x,ly,30*K*fl);lg.addColorStop(0,'rgba(255,200,110,.75)');lg.addColorStop(1,'rgba(255,200,110,0)');ctx.fillStyle=lg;ctx.fillRect(x-32*K,ly-32*K,64*K,64*K)}
  ctx.fillStyle=on?'#ffe39a':'#3a3358';ctx.strokeStyle='#1d120b';ctx.lineWidth=1.5*K;ctx.beginPath();ctx.arc(x,ly,4.5*K,0,7);ctx.fill();ctx.stroke()}
 // drifting motes
 for(const m of motes){if(!RM){m.y-=m.v*.016;if(m.y<0){m.y=1;m.x=Math.random()}}const x=m.x*W+Math.sin(T+m.p)*10,y=gy-m.y*gy*.7;ctx.globalAlpha=(.25+.5*lt)*(.5+.5*Math.sin(T*3+m.p));ctx.fillStyle=lt>.4?'#ffd98a':'#9fb4ff';ctx.beginPath();ctx.arc(x,y,1.8*K,0,7);ctx.fill()}
 ctx.globalAlpha=1;
 drawCompanions();drawWarden();
 if(en&&respawn<=0)drawEnemy();
 drawLoot();
 for(const p of puffs){ctx.globalAlpha=clamp(p.life*1.4,0,1)*.8;ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()}
 ctx.globalAlpha=1;
 for(const o of orbs){const t=o.t,x=o.x0+(o.x1-o.x0)*t,y=o.y0+(o.y1-o.y0)*t-Math.sin(t*Math.PI)*40*K;
  const og=ctx.createRadialGradient(x,y,0,x,y,10*K);og.addColorStop(0,'#fff');og.addColorStop(.35,o.c);og.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=og;ctx.beginPath();ctx.arc(x,y,10*K,0,7);ctx.fill()}
 for(const r of rings){ctx.strokeStyle=r.c;ctx.globalAlpha=Math.max(0,r.life);ctx.lineWidth=8*K*r.life;ctx.beginPath();ctx.arc(r.x,r.y,r.r,0,Math.PI*2);ctx.stroke()}
 if(!ATT&&en&&S.st.taps<3&&S.best<2){const p=enPos(),a=.5+.5*Math.sin(T*6);ctx.strokeStyle='#fff';ctx.globalAlpha=.3+.5*a;ctx.lineWidth=4*K;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1.2+.12*a),0,Math.PI*2);ctx.stroke()}
 ctx.globalAlpha=1;
 for(const p of parts){ctx.globalAlpha=clamp(p.life*1.5,0,1);if(p.coin){ctx.fillStyle='#ffcf4a';ctx.strokeStyle='#7a4a0a';ctx.lineWidth=1.5;ctx.beginPath();ctx.ellipse(p.x,p.y,5*K*Math.abs(Math.cos(T*8+p.x)),5*K,0,0,7);ctx.fill();ctx.stroke()}else{ctx.fillStyle=p.c;ctx.beginPath();ctx.arc(p.x,p.y,2.6*K,0,Math.PI*2);ctx.fill()}}
 ctx.globalAlpha=1;
 if(moth)drawMoth();
 ctx.textAlign='center';ctx.lineJoin='round';
 for(const f of floats){const pop=1+.7*Math.max(0,1-(f.age||0)*7);ctx.globalAlpha=clamp(f.life*1.5,0,1);ctx.save();ctx.translate(f.x,f.y);ctx.scale(pop,pop);ctx.font=`600 ${f.s*K+6}px 'Fredoka',sans-serif`;ctx.lineWidth=3;ctx.strokeStyle='#1d120b';ctx.strokeText(f.t,0,0);ctx.fillStyle=f.c;ctx.fillText(f.t,0,0);ctx.restore()}
 ctx.globalAlpha=1;
 if(B.after>0||B.fury>0){ctx.fillStyle=`rgba(255,200,120,${.07+.03*Math.sin(T*6)})`;ctx.fillRect(0,0,W,H)}
 const vk=W+'|'+H;if(vk!==vigKey){vigKey=vk;vig=ctx.createRadialGradient(W/2,H*.55,Math.min(W,H)*.35,W/2,H*.55,Math.max(W,H)*.85);vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(5,2,12,.55)')}
 ctx.fillStyle=vig;ctx.fillRect(-10,-10,W+20,H+20);
 ctx.restore();
}
function ol(w){ctx.lineWidth=w*K;ctx.strokeStyle='#120a06';ctx.lineJoin='round';ctx.lineCap='round'}
function drawWarden(){
 const k=K,x=wardX()+lanternPulse*7*k,y=gY(),br=Math.sin(T*2)*1.6*k;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(x,y+2*k,40*k,7*k,0,0,7);ctx.fill();
 // cape
 ctx.fillStyle='#1a2560';ctx.beginPath();ctx.moveTo(x-14*k,y-84*k+br);ctx.quadraticCurveTo(x-40*k,y-40*k,x-50*k+Math.sin(T*2.2)*3*k,y-2*k);ctx.lineTo(x+20*k,y-2*k);ctx.lineTo(x+14*k,y-84*k+br);ctx.closePath();ol(3);ctx.fill();ctx.stroke();
 // robe
 const rb=ctx.createLinearGradient(x-30*k,0,x+30*k,0);rb.addColorStop(0,'#2c3f96');rb.addColorStop(.6,'#4565c9');rb.addColorStop(1,'#2c3f96');
 ctx.fillStyle=rb;ctx.beginPath();ctx.moveTo(x-14*k,y-86*k+br);ctx.quadraticCurveTo(x-24*k,y-40*k,x-32*k,y-4*k);ctx.quadraticCurveTo(x,y+2*k,x+30*k,y-4*k);ctx.quadraticCurveTo(x+22*k,y-40*k,x+14*k,y-86*k+br);ctx.closePath();ol(3);ctx.fill();ctx.stroke();
 ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=2*k;ctx.beginPath();ctx.moveTo(x-6*k,y-60*k);ctx.quadraticCurveTo(x-10*k,y-30*k,x-14*k,y-6*k);ctx.moveTo(x+8*k,y-58*k);ctx.quadraticCurveTo(x+10*k,y-30*k,x+14*k,y-6*k);ctx.stroke();
 // boots
 ctx.fillStyle='#2a1a12';ol(2);for(const s of[-1,1]){ctx.beginPath();ctx.ellipse(x+s*11*k,y-3*k,9*k,5*k,0,0,7);ctx.fill();ctx.stroke()}
 // belt
 ctx.fillStyle='#e0a526';ol(2);ctx.beginPath();ctx.roundRect(x-21*k,y-52*k+br*.5,42*k,7*k,2*k);ctx.fill();ctx.stroke();ctx.fillStyle='#fff1b0';ctx.fillRect(x-3*k,y-51*k+br*.5,6*k,5*k);
 // scarf tail
 ctx.fillStyle=scarfC();ol(2.5);ctx.beginPath();ctx.moveTo(x-10*k,y-84*k+br);const sw=Math.sin(T*4)*5*k;ctx.quadraticCurveTo(x-30*k,y-82*k+sw,x-44*k,y-74*k+sw*1.4);ctx.lineTo(x-40*k,y-66*k+sw);ctx.quadraticCurveTo(x-26*k,y-74*k,x-8*k,y-76*k+br);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle=scarfC();ctx.beginPath();ctx.roundRect(x-16*k,y-88*k+br,32*k,9*k,4*k);ctx.fill();ctx.stroke();
 // hood
 const hx=x+2*k,hy=y-104*k+br;
 ctx.fillStyle='#2e44a0';ol(3);ctx.beginPath();ctx.moveTo(hx-22*k,hy+12*k);ctx.quadraticCurveTo(hx-30*k,hy-14*k,hx-12*k,hy-28*k);ctx.quadraticCurveTo(hx-22*k,hy-36*k,hx-30*k,hy-40*k);ctx.quadraticCurveTo(hx+6*k,hy-38*k,hx+20*k,hy-18*k);ctx.quadraticCurveTo(hx+28*k,hy,hx+22*k,hy+12*k);ctx.closePath();ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(255,255,255,.15)';ctx.beginPath();ctx.ellipse(hx-8*k,hy-20*k,6*k,10*k,-.5,0,7);ctx.fill();
 ctx.fillStyle='#0b0f22';ctx.beginPath();ctx.ellipse(hx+4*k,hy,13*k,14*k,0,0,7);ctx.fill();
 const blink=(T%4)>3.85?.2:1;ctx.fillStyle='#ffd27a';ctx.beginPath();ctx.ellipse(hx,hy-1*k,2.8*k,2.8*k*blink,0,0,7);ctx.ellipse(hx+10*k,hy-1*k,2.8*k,2.8*k*blink,0,0,7);ctx.fill();
 // staff, hand, lantern
 const L=lantern(),lx=L.x+lanternPulse*12*k,ly=L.y;
 ol(9);ctx.beginPath();ctx.moveTo(x+24*k,y-2*k);ctx.lineTo(lx,ly+6*k);ctx.stroke();
 ctx.strokeStyle='#8a5a32';ctx.lineWidth=5*k;ctx.beginPath();ctx.moveTo(x+24*k,y-2*k);ctx.lineTo(lx,ly+6*k);ctx.stroke();
 ctx.fillStyle='#2e44a0';ol(2.5);ctx.beginPath();ctx.arc(x+24*k+(lx-x-24*k)*.55,y-2*k+(ly-y+8*k)*.55,7*k,0,7);ctx.fill();ctx.stroke();
 const gl=(78+40*lanternPulse+8*Math.sin(T*3))*k*(1+.15*clamp(S.flare,0,1));
 const lg=ctx.createRadialGradient(lx,ly+22*k,0,lx,ly+22*k,gl);lg.addColorStop(0,'rgba(255,214,130,.7)');lg.addColorStop(.4,'rgba(255,170,70,.22)');lg.addColorStop(1,'rgba(255,170,70,0)');
 ctx.fillStyle=lg;ctx.beginPath();ctx.arc(lx,ly+22*k,gl,0,7);ctx.fill();
 ol(2);ctx.beginPath();ctx.moveTo(lx,ly+6*k);ctx.quadraticCurveTo(lx+10*k,ly+4*k,lx,ly+12*k);ctx.stroke();
 ctx.fillStyle='#c98a2a';ol(2.5);ctx.beginPath();ctx.roundRect(lx-11*k,ly+10*k,22*k,6*k,2*k);ctx.fill();ctx.stroke();ctx.beginPath();ctx.roundRect(lx-11*k,ly+34*k,22*k,6*k,2*k);ctx.fill();ctx.stroke();
 ctx.fillStyle='rgba(255,236,170,.95)';ctx.beginPath();ctx.rect(lx-8*k,ly+16*k,16*k,18*k);ctx.fill();ctx.stroke();
 ctx.fillStyle='#ff8a3d';ctx.beginPath();const fh=(10+3*Math.sin(T*12))*k;ctx.moveTo(lx-4.5*k,ly+31*k);ctx.quadraticCurveTo(lx,ly+31*k-fh*1.5,lx+4.5*k,ly+31*k);ctx.fill();
 ctx.fillStyle='#fff3c0';ctx.beginPath();ctx.ellipse(lx,ly+28*k,1.8*k,3*k,0,0,7);ctx.fill();
}
const CPOS=[[92,-46],[-62,-82],[-104,-34],[-30,-156],[-116,-124],[72,-134]];
const CF={};
function cfeat(id){if(!CF[id])CF[id]=[...(FEAT[id]||'').matchAll(/<path d="([^"]+)" fill="([^"]+)"/g)].map(m=>({p:new Path2D(m[1]),f:m[2]}));return CF[id]}
function compPos(j){const o=CPOS[j];return{x:wardX()+o[0]*K,y:gY()+(o[1]+Math.sin(T*2.4+j)*5)*K}}
function drawCompanions(){
 const f=activeForm().filter(id=>S.cl[CI[id]]>0),y0=gY(),en0=en&&respawn<=0?enPos():null;
 f.forEach((id,j)=>{
  const c=COMPS[CI[id]],col=ELC[c.el],{x:X,y:Y}=compPos(j),r=15*K;
  ctx.fillStyle='rgba(0,0,0,.25)';ctx.beginPath();ctx.ellipse(X,y0+2,r*.9,3*K,0,0,7);ctx.fill();
  const g=ctx.createRadialGradient(X,Y,r*.5,X,Y,r*2.2);g.addColorStop(0,col+'88');g.addColorStop(1,col+'00');ctx.fillStyle=g;ctx.beginPath();ctx.arc(X,Y,r*2.2,0,7);ctx.fill();
  if(cx(id).aw){ctx.save();ctx.translate(X,Y);ctx.rotate(T*1.4);ctx.strokeStyle=RAR[CR[CI[id]]].c;ctx.lineWidth=2.2*K;ctx.setLineDash([6*K,4*K]);ctx.beginPath();ctx.arc(0,0,r*1.75,0,7);ctx.stroke();ctx.restore()}
  if(j===0&&id===S.form[0]){ctx.save();ctx.translate(X,Y-r*1.25);ctx.scale(K*.75,K*.75);ctx.beginPath();ctx.moveTo(-10,5);ctx.lineTo(-8,-5);ctx.lineTo(-4,0);ctx.lineTo(0,-8);ctx.lineTo(4,0);ctx.lineTo(8,-5);ctx.lineTo(10,5);ctx.closePath();ctx.fillStyle='#ffcf4a';ctx.fill();ctx.lineWidth=1.6;ctx.strokeStyle='#6b3d12';ctx.stroke();ctx.restore()}
  ctx.save();ctx.translate(X,Y);const s=r/12;ctx.scale(s,s);ctx.translate(-20,-24);
  for(const q of cfeat(id)){ctx.fillStyle=q.f;ctx.fill(q.p);ctx.lineWidth=2;ctx.strokeStyle='#120a06';ctx.stroke(q.p)}
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(20,24,12,0,7);ctx.fill();ctx.lineWidth=2.4;ctx.strokeStyle='#120a06';ctx.stroke();
  ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(15.5,19.5,3.2,2.2,-.5,0,7);ctx.fill();
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(19,24,2.8,0,7);ctx.arc(26,24,2.8,0,7);ctx.fill();
  ctx.fillStyle='#120a06';ctx.beginPath();ctx.arc(19.8,24.3,1.7,0,7);ctx.arc(26.8,24.3,1.7,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,120,120,.45)';ctx.beginPath();ctx.ellipse(15,28,2.2,1.4,0,0,7);ctx.ellipse(29,28,2.2,1.4,0,0,7);ctx.fill();
  ctx.restore();
  if(S.cl[CI[id]]>=10&&SPT[id]!=null){const pr=clamp(1-SPT[id]/SPEC[id].cd,0,1);ctx.lineWidth=2.5*K;ctx.strokeStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.arc(X,Y,r*1.45,0,7);ctx.stroke();ctx.strokeStyle=pr>.95?'#fff':col;ctx.beginPath();ctx.arc(X,Y,r*1.45,-1.571,-1.571+pr*6.283);ctx.stroke()}
  if(en0&&!RM&&Math.random()<.018&&orbs.length<16)orbs.push({x0:X+r,y0:Y,x1:en0.x+rnd(-en0.r*.4,en0.r*.4),y1:en0.y+rnd(-en0.r*.4,en0.r*.2),t:0,c:col});
 });
}
function drawEnemy(){drawEnemyOn(ctx,en,enPos(),glints,K)}
// params shadow the globals so the Nightfall fight can draw a boss on its own canvas
function drawEnemyOn(ctx,e,p,glints,K){
 const col=ELC[e.el],age=clamp((T-e.born)*5,0,1),bob=Math.sin(T*3+e.seed)*3*K,kb=(e.kb||0)*12*K;
 const r=p.r*(1+e.sq*.5);
 ctx.save();ctx.translate(p.x+kb,p.y+(1-age)*30+bob);ctx.globalAlpha=age;
 ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(-kb*.5,p.r*.95-bob,p.r*.85,p.r*.15,0,0,7);ctx.fill();
 const dark='#120a06',body='#221838';
 if(e.k.wings){const fl=Math.sin(T*14)*.3;for(const s of[-1,1]){ctx.fillStyle=mix(col,'#221838',.45);ctx.beginPath();ctx.ellipse(s*r*.95,-r*.35,r*.72,r*.36,s*(.5+fl),0,7);ctx.fill();ctx.lineWidth=3*K;ctx.strokeStyle=dark;ctx.stroke()}}
 if(e.k.ears||e.k.horns){for(const s of[-1,1]){ctx.fillStyle=e.k.horns?'#e8dcc4':body;ctx.beginPath();ctx.moveTo(s*r*.22,-r*.72);ctx.quadraticCurveTo(s*r*(e.k.horns?.95:.6),-r*(e.k.horns?1.1:1.0),s*r*(e.k.horns?.85:.55),-r*(e.k.horns?1.42:1.25));ctx.lineTo(s*r*.62,-r*.5);ctx.closePath();ctx.fill();ctx.lineWidth=3*K;ctx.strokeStyle=dark;ctx.stroke()}}
 const path=new Path2D();const N=40;
 for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;let rr=r*(1+.06*Math.sin(a*e.lobes+T*2.2+e.seed));if(e.k.spikes&&a>Math.PI*1.1&&a<Math.PI*1.9&&i%2)rr*=1.22;
  const x=Math.cos(a)*rr*(e.k.wide?1.18:1),y=Math.sin(a)*rr*(e.k.wide?.8:.92)*(1-e.sq*.7);i?path.lineTo(x,y):path.moveTo(x,y)}
 path.closePath();
 const bg=ctx.createRadialGradient(-r*.35,-r*.45,r*.1,0,0,r*1.05);bg.addColorStop(0,'#4a3878');bg.addColorStop(.65,body);bg.addColorStop(1,mix(body,col,.5));
 ctx.fillStyle=bg;ctx.fill(path);ctx.lineWidth=5*K;ctx.strokeStyle=dark;ctx.stroke(path);ctx.lineWidth=2*K;ctx.strokeStyle=col;ctx.globalAlpha=.7*age;ctx.save();ctx.clip(path);ctx.translate(r*.06,-r*.06);ctx.stroke(path);ctx.restore();ctx.globalAlpha=age;
 ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(-r*.38,-r*.45,r*.22,r*.12,-.6,0,7);ctx.fill();
 // face looks toward the Warden
 const ey=-r*.12,hit=e.flash>0;
 for(const s of[-1,1]){const ex=-r*.24+s*r*.2;ctx.fillStyle=col;ctx.beginPath();if(hit){ctx.ellipse(ex,ey,r*.12,r*.03,0,0,7)}else{ctx.ellipse(ex,ey,r*.12,r*.13,0,0,7)}ctx.fill();ctx.lineWidth=2.5*K;ctx.strokeStyle=dark;ctx.stroke();
  if(!hit){ctx.fillStyle=dark;ctx.beginPath();ctx.arc(ex-r*.05,ey+r*.02,r*.055,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-r*.02,ey-r*.04,r*.025,0,7);ctx.fill()}}
 // brows + mouth
 ctx.strokeStyle=dark;ctx.lineWidth=3.5*K;ctx.beginPath();ctx.moveTo(-r*.6,ey-r*.2);ctx.lineTo(-r*.3,ey-r*.13);ctx.moveTo(-r*.18,ey-r*.13);ctx.lineTo(r*.12,ey-r*.2);ctx.stroke();
 const mw=e.boss?r*.6:r*.4,my=r*.22;ctx.fillStyle='#0b0610';ctx.beginPath();ctx.moveTo(-r*.24-mw/2,my);ctx.quadraticCurveTo(-r*.24,my+r*(e.boss?.32:.2),-r*.24+mw/2,my);ctx.closePath();ctx.fill();
 ctx.fillStyle='#fff';const nt=e.boss?6:4;for(let i=0;i<nt;i++){const tx=-r*.24-mw/2+mw*(i+.5)/nt;ctx.beginPath();ctx.moveTo(tx-mw/nt*.4,my);ctx.lineTo(tx,my+r*.07);ctx.lineTo(tx+mw/nt*.4,my);ctx.fill()}
 if(e.boss){ctx.fillStyle='#ffcf4a';ctx.beginPath();ctx.moveTo(-r*.42,-r*.8);for(let i=0;i<5;i++){ctx.lineTo(-r*.42+i*r*.21+r*.105,-r*(i%2?1.02:1.24));ctx.lineTo(-r*.42+(i+1)*r*.21,-r*.86)}ctx.lineTo(r*.63,-r*.72);ctx.lineTo(-r*.42,-r*.72);ctx.closePath();ctx.fill();ctx.lineWidth=3*K;ctx.strokeStyle=dark;ctx.stroke();
  ctx.fillStyle='#e0503f';ctx.beginPath();ctx.arc(r*.1,-r*.8,r*.05,0,7);ctx.fill();
  ctx.strokeStyle=col;ctx.lineWidth=4*K;ctx.setLineDash([14*K,10*K]);ctx.lineDashOffset=-T*30;ctx.globalAlpha=.75*age;ctx.beginPath();ctx.arc(0,0,r*1.28,0,7);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=age}
 if(e.chest){ctx.fillStyle='#c98a2a';ctx.beginPath();ctx.roundRect(-r*.22,r*.48,r*.44,r*.3,3);ctx.fill();ctx.lineWidth=2.5*K;ctx.strokeStyle=dark;ctx.stroke();ctx.fillStyle='#ffcf4a';ctx.fillRect(-r*.05,r*.56,r*.1,r*.1)}
 if(e.flash>0){ctx.globalAlpha=Math.min(.4,e.flash*3)*age;ctx.fillStyle='#fff';ctx.fill(path);ctx.globalAlpha=age}
 for(const g of glints){const gx=g.x*p.r,gy=g.y*p.r,a=g.life/g.max,s=(16+6*Math.sin(T*16))*K;
  ctx.strokeStyle=`rgba(255,240,180,${a})`;ctx.lineWidth=3;ctx.beginPath();ctx.arc(gx,gy,(14+22*a)*K,0,7);ctx.stroke();
  ctx.fillStyle='#fff8d8';ctx.strokeStyle=dark;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(gx,gy-s);ctx.quadraticCurveTo(gx,gy,gx+s,gy);ctx.quadraticCurveTo(gx,gy,gx,gy+s);ctx.quadraticCurveTo(gx,gy,gx-s,gy);ctx.quadraticCurveTo(gx,gy,gx,gy-s);ctx.fill();ctx.stroke()}
 ctx.restore();
}
function mothPos(){const m=moth,t=m.t/m.dur,x=m.dir>0?-40+t*(W+80):W+40-t*(W+80);return{x,y:H*m.y0+Math.sin(m.t*2.2)*H*.07}}
function drawMoth(){const p=mothPos(),f=Math.abs(Math.sin(T*18)),k=K;
 const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,44*k);g.addColorStop(0,'rgba(255,215,100,.6)');g.addColorStop(1,'rgba(255,215,100,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,44*k,0,7);ctx.fill();
 ol(2);ctx.fillStyle='#ffd04a';for(const s of[-1,1]){ctx.beginPath();ctx.ellipse(p.x+s*12*k*f,p.y-4*k,14*k*f+2,9*k,s*.5,0,7);ctx.fill();ctx.stroke()}
 ctx.fillStyle='#7a4a10';ctx.beginPath();ctx.ellipse(p.x,p.y,3.5*k,10*k,0,0,7);ctx.fill();ctx.stroke()}

/* ---------- input ---------- */
cv.addEventListener('pointerdown',ev=>{
 audioInit();const r=cv.getBoundingClientRect(),x=ev.clientX-r.left,y=ev.clientY-r.top;
 {let bf=null,bd=Math.max(36,42*K);for(const f of lootFx){if(f.age<.5)continue;const p=lootPos(f),d=Math.hypot(x-p.x,y-p.y);if(d<bd){bd=d;bf=f}}if(bf){if(bf.it.k==='gear'&&lootStk())collectStack();else collectLoot(bf);return}}
 if(moth){const p=mothPos();if(Math.hypot(x-p.x,y-p.y)<Math.max(46,50*K)){catchMoth();return}}
 tapAt(x,y,false);
});
function catchMoth(){
 moth=null;mothT=rnd(70,140)/(1+.1*R('gMoth'))/(sty('gild')?2:1)/hm('lcoin')/gm('mothF');S.st.moths++;sfx('moth');if(Math.random()<.1){const g=Math.round((15+Math.floor(S.best/8))*(1+hs('gems')));S.gems+=g;setTimeout(()=>toast(`The moth left +${g} Starglass!`),400)}const m=hm('mothl')*gm('goldM')*RX('gMothR');
 const pick=Math.floor(Math.random()*3);
 if(pick===0){const g=GOLD(S.stage).mul(goldMul()).mul(40*m);S.gold=S.gold.add(g);toast(`Golden moth: +${fmt(g)} Gold`)}
 else if(pick===1){B.fury=30*m;toast(`Golden moth: all damage ×3 for ${Math.round(30*m)} s`)}
 else{S.flare=1;toast('Golden moth: Flare meter full')}
}
document.addEventListener('keydown',e=>{if(/^(TEXTAREA|INPUT)$/.test(e.target.tagName))return;if(e.code==='Space'){e.preventDefault();const p=en?enPos():{x:0,y:0};tapAt(p.x,p.y,false)}if(e.key==='f'||e.key==='F')fireFlare();const i='123456'.indexOf(e.key);if(i>=0&&SKILLS[i])castSkill(SKILLS[i].id)});
$('#flareBtn').onclick=fireFlare;
$('#fightBoss').onclick=()=>{S.farm=false;S.wave=10;en=null;respawn=.1};

function buzz(ms){if(S.set.vib&&navigator.vibrate)try{navigator.vibrate(ms)}catch(e){}}
/* ---------- sound ---------- */
let AC=null,lastHit=0;
function audioInit(){if(AC||!S.set.snd)return;try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
function tone(f1,f2,dur,type,vol){if(!AC||!S.set.snd)return;const t=AC.currentTime,o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f1,t);o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+dur)}
function sfx(k){if(!AC)return;const now=performance.now();
 if(k==='hit'){if(now-lastHit<45)return;lastHit=now;tone(420,210,.06,'triangle',.05)}
 else if(k==='crit')tone(900,1500,.1,'sine',.07);
 else if(k==='kill')tone(300,650,.09,'triangle',.05);
 else if(k==='boss')tone(140,90,.45,'sawtooth',.04);
 else if(k==='bosskill'){tone(400,800,.2,'triangle',.07);setTimeout(()=>tone(600,1200,.3,'triangle',.06),120)}
 else if(k==='flare')tone(180,1400,.6,'sawtooth',.05);
 else if(k==='skill')tone(500,900,.15,'sine',.06);
 else if(k==='buy')tone(660,990,.08,'sine',.05);
 else if(k==='moth'){tone(800,1600,.15,'sine',.06);setTimeout(()=>tone(1200,2000,.2,'sine',.05),90)}}

