// Wickstorm: Supabase client, title screen + attract mode, accounts, cloud save, leaderboard (ranks).
/* ---------- title screen, accounts, cloud save ---------- */
const SB_URL='https://csgpsmyesxxqftpybjto.supabase.co',SB_KEY='sb_publishable_T_kf8fHH4FpnADhOdWQSiQ_95jPTCdn';
function sbGet(){if(sb)return sb;try{if(window.supabase&&window.supabase.createClient)sb=window.supabase.createClient(SB_URL,SB_KEY)}catch(e){sb=null}return sb}
function attractStart(){
 const o={stage:640,maxStage:640,best:640,wl:4200,gold:1e60,own:{},cl:COMPS.map(()=>0),form:[],cx:{},sl:{},fc:1,lootTip:1,kv:1,hv2:1,ownv:1,gv2:1,gv3:1,mail:[],login:{n:1,day:today()},chestAt:Date.now()+9e6,set:Object.assign(fresh().set,{snd:false,vib:false,autoBoss:true})};
 COMPS.forEach((c,i)=>{o.own[c.id]=1;o.cl[i]=1200+CR[i]*350;o.cx[c.id]={st:5,sh:0,bx:400}});
 o.form=COMPS.map((c,i)=>i).sort((a,b)=>CR[b]-CR[a]).slice(0,5).map(i=>COMPS[i].id);
 for(const k of SKILLS)o.sl[k.id]=250;
 load(o);
 while(S.stage>60&&HP(S.stage).gt(tapDmg(false).mul(2.5)))S.stage--;S.maxStage=S.stage;S.best=S.stage+400;
 document.body.classList.add('att');$('#title').hidden=false;
 $('#ttFx').innerHTML=Array.from({length:22},(_,k)=>`<i style="left:${(k*4.7+Math.random()*3)%100}%;--dx:${Math.round(Math.random()*80-40)}px;animation-duration:${(5+Math.random()*5).toFixed(1)}s;animation-delay:${(Math.random()*7).toFixed(1)}s;width:${3+k%3*2}px;height:${3+k%3*2}px"></i>`).join('');
 ATTI.push(setInterval(()=>{if(!en||respawn>0)return;const p=enPos();tapAt(p.x+rnd(-p.r*.5,p.r*.5),p.y+rnd(-p.r*.6,p.r*.3))},140));
 ATTI.push(setInterval(()=>{for(const k of SKILLS)if(!(SK[k.id]>0)){castSkill(k.id);break}},1900));
 ATTI.push(setInterval(()=>{S.flare=1;fireFlare()},6500));
 requestAnimationFrame(()=>{resize();ttRender()});
 const w=()=>{if(sbGet())sbBoot();else setTimeout(w,300)};w();
}
function ttMsg(t,ok){const m=$('#ttMsg');if(m){m.textContent=t||'';m.classList.toggle('ok',!!ok)}}
function ttRender(){const c=$('#ttCard');if(!c)return;
 if(ttMode==='who'){c.innerHTML=`<p class="tt-hi">Welcome back</p><div class="tt-who">${esc(CLD.name||'Warden')}</div><button class="btn grn tt-go" id="ttPlay">Play</button><p class="tt-msg" id="ttMsg"></p><div class="tt-row" style="justify-content:center"><button class="tt-link" id="ttOut">Not you? Sign out</button></div>`;return}
 if(ttMode==='reset'){c.innerHTML=`<form id="ttF"><p class="tt-hi" style="margin-bottom:10px">Choose a new password</p><label>New password<input id="ttP" type="password" autocomplete="new-password" minlength="8" required></label><button class="btn grn tt-go" id="ttSub">Save password</button><p class="tt-msg" id="ttMsg"></p></form>`;return}
 const up=ttMode==='up';
 c.innerHTML=`<div class="tt-seg"><button data-ttm="in" class="${up?'':'on'}">Sign in</button><button data-ttm="up" class="${up?'on':''}">Create account</button></div>
 <form id="ttF" novalidate>${up?'<label>Warden name<input id="ttN" autocomplete="nickname" maxlength="16" placeholder="3 to 16 letters"></label>':''}
 <label>Email<input id="ttE" type="email" autocomplete="email" inputmode="email"></label>
 <label>Password<input id="ttP" type="password" autocomplete="${up?'new-password':'current-password'}"></label>
 <button class="btn grn tt-go" id="ttSub">${up?'Create account':'Sign in'}</button><p class="tt-msg" id="ttMsg"></p>
 ${up?'':'<div class="tt-row"><button type="button" class="tt-link" id="ttForgot">Forgot password?</button></div>'}</form>
 <div class="tt-or">or</div><button class="btn ghost tt-off" id="ttOff">Play offline</button><p class="tt-note">Offline progress stays on this device.</p>`}
function niceErr(e){const m=(e&&e.message)||String(e);if(/fetch|network|offline|Load failed/i.test(m))return"Can't reach the game server from this link. Play offline for now.";if(/Invalid login/i.test(m))return'Wrong email or password.';if(/already registered/i.test(m))return'That email already has an account. Sign in instead.';if(/confirm/i.test(m))return'Confirm your email first: tap the link we sent you.';return m}
async function sbBoot(){const c=sbGet();if(!c)return;
 c.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY'&&ATT){ttMode='reset';ttRender()}});
 try{const {data}=await c.auth.getSession();if(data&&data.session){CLD.u=data.session.user;await sbName();if(ATT&&ttMode!=='reset'){ttMode='who';ttRender()}}}catch(e){}
 if(!ATT&&CLD.u){setInterval(cloudPush,30000);addEventListener('pagehide',cloudPush);dirty=true;nfSync()}}
async function sbName(){try{const {data}=await sb.from('profiles').select('name').eq('id',CLD.u.id).maybeSingle();if(data)CLD.name=data.name}catch(e){}if(!CLD.name&&CLD.u.user_metadata)CLD.name=CLD.u.user_metadata.name||''}
function go(){try{sessionStorage.setItem('ws-go','1')}catch(e){}location.hash='play';location.reload()}
async function enterOnline(u){CLD.u=u;await sbName();
 let loc=null;try{loc=JSON.parse(localStorage.getItem(SAVE_KEY))}catch(e){}let owner='';try{owner=localStorage.getItem('ws-owner')||''}catch(e){}
 if(loc&&owner&&owner!==u.id)loc=null;
 const {data,error}=await sb.from('saves').select('data').eq('user_id',u.id).maybeSingle();if(error)throw error;
 const cl=data&&data.data;let use=loc;
 if(cl&&(!loc||(cl.best||0)>(loc.best||0)||((cl.best||0)===(loc.best||0)&&(cl.last||0)>=(loc.last||0))))use=cl;
 try{if(use)localStorage.setItem(SAVE_KEY,JSON.stringify(use));else localStorage.removeItem(SAVE_KEY);localStorage.setItem('ws-owner',u.id)}catch(e){}
 if(use&&use!==cl){const r=await sb.from('saves').upsert({user_id:u.id,data:use,best:use.best|0});if(r.error)throw r.error}
 go()}
async function lbLoad(){const c=sbGet();if(!c){LB.err="Leaderboards need the game's website. They can't load on this link.";dirty=true;return}
 LB.err='';dirty=true;try{if(CLD.u){CLD.d=1;await cloudPush()}const {data,error}=await c.rpc('ranks2',{kind:LB.k});if(error)throw error;LB[LB.k]=data||[];LB.at=Date.now()}catch(e){LB.err=niceErr(e).replace('Play offline for now.','Leaderboards need the game\'s website.')}dirty=true}
async function cloudPush(){if(ATT||!CLD.u||!CLD.d||!sb)return;CLD.d=0;try{const r=await sb.from('saves').upsert({user_id:CLD.u.id,data:S,best:S.best|0});if(r.error)CLD.d=1}catch(e){CLD.d=1}}
async function acctBtn(){if(CLD.u){await cloudPush();try{await sb.auth.signOut()}catch(e){}try{localStorage.removeItem('ws-owner')}catch(e){}}
 try{sessionStorage.removeItem('ws-go')}catch(e){}history.replaceState?location.replace(location.href.split('#')[0]):location.reload();setTimeout(()=>location.reload(),200)}
$('#title').addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||ttBusy)return;
 if(b.dataset.ttm){ttMode=b.dataset.ttm;ttRender();return}
 if(b.id==='ttOff'){try{localStorage.removeItem('ws-owner')}catch(e){}go();return}
 if(b.id==='ttOut'){try{await sbGet().auth.signOut()}catch(e){}CLD.u=null;CLD.name='';ttMode='in';ttRender();return}
 if(b.id==='ttPlay'){ttBusy=1;b.disabled=true;ttMsg('Loading your save…',1);try{await enterOnline(CLD.u)}catch(er){ttMsg(niceErr(er))}ttBusy=0;b.disabled=false;return}
 if(b.id==='ttForgot'){const em=($('#ttE').value||'').trim();if(!em){ttMsg('Type your email first, then tap Forgot password.');return}
  try{if(!sbGet())throw new Error('offline');const {error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});if(error)throw error;ttMsg('Check your email for a link to reset your password.',1)}catch(er){ttMsg(niceErr(er))}}});
$('#title').addEventListener('submit',async e=>{e.preventDefault();if(ttBusy)return;const btn=$('#ttSub');ttBusy=1;btn.disabled=true;ttMsg('');
 try{if(!sbGet())throw new Error('offline');const pw=$('#ttP').value;
  if(ttMode==='reset'){if(pw.length<8)throw new Error('Password needs 8 or more characters.');const {error}=await sb.auth.updateUser({password:pw});if(error)throw error;const {data}=await sb.auth.getSession();CLD.u=data.session.user;await sbName();ttMode='who';ttRender();ttMsg('Password saved.',1)}
  else{const em=$('#ttE').value.trim();if(!/^\S+@\S+\.\S+$/.test(em))throw new Error('Type a valid email.');
   if(ttMode==='up'){const nm=$('#ttN').value.trim();if(!/^[A-Za-z0-9_ ]{3,16}$/.test(nm))throw new Error('Warden name: 3 to 16 letters, numbers, spaces or _.');if(pw.length<8)throw new Error('Password needs 8 or more characters.');
    const {data,error}=await sb.auth.signUp({email:em,password:pw,options:{data:{name:nm},emailRedirectTo:location.origin+location.pathname}});if(error)throw error;
    if(!data.session){ttMode='in';ttRender();$('#ttE').value=em;ttMsg('Almost there! Tap the link in the email we sent you, then sign in.',1)}else await enterOnline(data.session.user)}
   else{if(!pw)throw new Error('Type your password.');const {data,error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)throw error;await enterOnline(data.user)}}
 }catch(er){ttMsg(niceErr(er))}ttBusy=0;const b2=$('#ttSub');if(b2)b2.disabled=false});
