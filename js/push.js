// Wickstorm: Install as app (PWA) and push reminders.
/* ---------- v66 app install + reminders (push) ---------- */
// The service worker (sw.js) only exists on the game's own site, not inside the claude.ai preview.
let swReg=null,instEv=null;
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js').then(r=>{swReg=r;pushRefresh()}).catch(()=>{});
addEventListener('beforeinstallprompt',e=>{e.preventDefault();instEv=e;if(tab==='more')dirty=true});
addEventListener('appinstalled',()=>{instEv=null;toast('Wickstorm installed');if(tab==='more')dirty=true});
const isApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const isIOS=()=>/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const pushOK=()=>!!swReg&&'PushManager' in window&&'Notification' in window;
const PUSHK='ws-push';// per device, not in the save: {id, token, on, sub, k:{kind:false to mute}}
const pushSt=()=>{try{return JSON.parse(localStorage.getItem(PUSHK))||{}}catch(e){return{}}},pushSave=o=>{try{localStorage.setItem(PUSHK,JSON.stringify(o))}catch(e){}};
const PUSHT=[['egg','Eggs ready to hatch'],['chest','Free chest ready'],['daily','Daily reward waiting'],['idle','Idle Gold is full'],['pond','A fish is biting'],['exp','Expedition is back'],['nf','Nightfall Wicks are full'],['miss','A nudge after 2 days away']];
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
async function pushOn(){
 if(!pushOK()){toast(isIOS()&&!isApp()?'On iPhone, add Wickstorm to your Home Screen first, then open it from there':'Reminders work on the game\'s own site in Chrome, Edge, Firefox or Safari');return}
 const c=sbGet();if(!c){toast('Reminders need an internet connection');return}
 try{
  const perm=await Notification.requestPermission();if(perm!=='granted'){toast('Notifications are blocked for this site. Allow them in your browser settings.');return}
  const {data:key}=await c.rpc('push_key');if(!key){toast('Reminders are not ready yet. Try again in a few minutes.');return}
  const sub=await swReg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(key)});
  const st=pushSt();if(!st.token)st.token=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,'0')).join('');
  st.on=1;st.k=st.k||{};st.sub=sub.toJSON();pushSave(st);
  if(!(await pushSync([])))throw new Error('sync');
  toast('Reminders on');sfx('buy')}catch(e){toast('Could not turn on reminders. Try again.')}
 dirty=true}
async function pushOff(){const st=pushSt(),c=sbGet();st.on=0;pushSave(st);dirty=true;
 try{if(c&&st.id)await c.rpc('push_off',{p_id:st.id,p_token:st.token});const s=swReg&&await swReg.pushManager.getSubscription();if(s)await s.unsubscribe()}catch(e){}
 st.id=null;st.sub=null;pushSave(st);toast('Reminders off')}
async function pushSync(q){const st=pushSt(),c=sbGet();if(!st.on||!st.sub||!c)return false;
 try{const {data,error}=await c.rpc('push_sync',{p_id:st.id||null,p_token:st.token,p_sub:st.sub,p_queue:q});if(error)return false;if(data&&data!==st.id){st.id=data;pushSave(st)}return true}catch(e){return false}}
// on start: keep the stored subscription fresh (browsers can rotate it)
async function pushRefresh(){const st=pushSt();if(!st.on||!swReg)return;try{let s=await swReg.pushManager.getSubscription();
 if(!s&&Notification.permission==='granted'){const {data:key}=await sbGet().rpc('push_key');if(key)s=await swReg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(key)})}
 if(!s){st.on=0;pushSave(st);return}st.sub=s.toJSON();pushSave(st);pushSync([])}catch(e){}}
// what to remind about, worked out from the save when the player leaves. No reminders 22:00-09:00 local time.
function pushQueue(){const st=pushSt(),k=st.k||{},q=[],now=Date.now();
 const quiet=t=>{const d=new Date(t);if(d.getHours()>=22){d.setDate(d.getDate()+1);d.setHours(9,0,0,0)}else if(d.getHours()<9)d.setHours(9,0,0,0);return d};
 const add=(kind,t,title,body)=>{if(k[kind]===false||!(t>now+60e3))return;q.push({kind,at:quiet(t).toISOString(),title,body})};
 const ends=a=>a.filter(x=>x&&x.end>now).map(x=>x.end);
 if(UL('eggs')){const e=ends(nests());if(e.length)add('egg',Math.min(...e),'An egg is ready to hatch','Something is wriggling in your nest. Come see who it is!')}
 if(UL('chest')&&S.chestAt)add('chest',S.chestAt,'Your free chest is ready','A free chest is waiting for you in the Shop.');
 if(UL('quest')){const d=new Date();if(!loginReady())d.setDate(d.getDate()+1);d.setHours(18,0,0,0);add('daily',+d,'Your daily reward is waiting',`Day ${S.login.n%7+1}: +${LOGIN[S.login.n%7]} Starglass. Claim it before the day ends!`)}
 if(S.best>=10)add('idle',now+(8+hv('quilt')+R('gHours'))*36e5,'Your Gold pouch is full','Your companions earned all the idle Gold they can hold. Come spend it!');
 if(UL('pond')){const e=ends(rods());if(e.length)add('pond',Math.min(...e),'A fish is biting!','Something is tugging on your line at the Pond.')}
 if(UL('exp')){const e=ends(Object.values(S.exp||{}));if(e.length)add('exp',Math.min(...e),'Your expedition is back','Your companions are home with loot to collect.')}
 if(NF.s&&CLD.u){const s=NF.s;if(s.wicks<s.cap)add('nf',new Date(s.wick_at).getTime()+(s.cap-s.wicks)*288e5,'Your Wicks are full',`${nfBoss().n} is waiting. Spend your Wicks on the Nightfall boss!`)}
 add('miss',now+48*36e5,'The lantern is flickering','Your companions miss you. Come back and keep the light burning!');
 return q}
// one-time invite after the first Rekindle stage, when nothing else is on screen
function appAsk(){if(ATT||S.appAsk||S.best<25||!swReg||open||!$('#modal').hidden)return;const st=pushSt();if(st.on)return;
 const canPush=pushOK()&&(!isIOS()||isApp());if(!canPush&&!instEv&&!(isIOS()&&!isApp()))return;S.appAsk=1;save();
 const txt=canPush?'Get a reminder when an egg is ready to hatch, your free chest is back or your idle Gold is full. Only while you\'re away, never at night.':isIOS()?'Tap <b>Share</b>, then <b>Add to Home Screen</b>. Wickstorm gets its own icon, and from there you can turn on reminders for eggs, chests and idle Gold.':'Install Wickstorm with its own icon, then turn on reminders for eggs, chests and idle Gold.';
 modal(`<h2>Never miss a hatch</h2><p>${txt}</p>`,[['Not now','ghost',null],[canPush?'Turn on reminders':isIOS()?'Got it':'Install','grn',canPush?pushOn:instEv?()=>{instEv.prompt();instEv.userChoice.finally(()=>{instEv=null})}:null]])}
function appCard(){const st=pushSt();let ins;
 if(isApp())ins=`<p class="sub">✓ Installed as an app.</p>`;
 else if(instEv)ins=`<div class="row"><p class="sub" style="margin:0">Add Wickstorm to your home screen with its own icon.</p><button class="btn grn" id="appIns">Install</button></div>`;
 else if(!swReg)ins=`<p class="sub">Install from <b>rasmusbusinessmail-spec.github.io/wickstorm</b></p>`;
 else if(isIOS())ins=`<p class="sub">On iPhone or iPad: tap <b>Share</b>, then <b>Add to Home Screen</b>. Open Wickstorm from there to turn on reminders.</p>`;
 else ins=`<p class="sub">Use your browser menu: <b>Install app</b> or <b>Add to Home screen</b>.</p>`;
 let rm=`<div class="tg"><span>Reminders<small>Only when you're away, never 22:00-09:00</small></span><button class="sw" role="switch" aria-checked="${!!st.on}" id="pushT" aria-label="Reminders"></button></div>`;
 if(st.on)rm+=PUSHT.map(([kk,n])=>`<div class="tg sub2"><span>${n}</span><button class="sw" role="switch" aria-checked="${(st.k||{})[kk]!==false}" data-pushk="${kk}" aria-label="${n}"></button></div>`).join('');
 return`<div class="ttl">App & reminders</div><div class="card appc">${ins}${rm}</div>`}
document.addEventListener('visibilitychange',()=>{if(ATT||!pushSt().on)return;pushSync(document.hidden?pushQueue():[])});
addEventListener('pagehide',()=>{if(!ATT&&pushSt().on)pushSync(pushQueue())});
