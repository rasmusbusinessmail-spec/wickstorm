// Wickstorm: Orders (guilds): RPC calls, chat, membership.
const OCOST=0,OEM=['flame','sun','paw','sword','shield','star6','moth','coin','crit','drop'],OCOL=['#e0503f','#f0a325','#5fae5a','#3d8fd9','#8a5ad9','#d95a9a','#4fb8b0','#8a6a4a'];
const ORL={leader:'Lightbearer',officer:'Wickkeeper',member:'Ember'};
const ORD={me:undefined,v:'find',cv:'mem',q:'',list:null,chat:[],err:'',d:{em:'flame',col:'#e0503f',jt:'open'},t:0};
const oEm=(o,big)=>`<span class="oem${big?' big':''}" style="--oc:${/^#[0-9a-f]{6}$/i.test(o.color)?o.color:'#e0503f'}">${NIC[o.emblem]||NIC.flame}</span>`;
const ago=t=>{if(!t)return'';const m=(Date.now()-new Date(t))/6e4;return m<5?'online':m<60?Math.floor(m)+' min ago':m<1440?Math.floor(m/60)+' h ago':Math.floor(m/1440)+' d ago'};
async function ordRpc(fn,args){const c=sbGet();if(!c)throw new Error("Orders need the game's website. They can't load on this link.");const {data,error}=await c.rpc(fn,args||{});if(error)throw new Error(error.message||'Something went wrong');return data}
async function ordLoad(){if(!CLD.u){dirty=true;return}ORD.err='';try{if(CLD.u){CLD.d=1;await cloudPush()}const v=await ordRpc('order_view',{});ORD.me=v||null;if(v){const o=v.order;if(ORD.cv!=='set')ORD.d={em:o.emblem,col:o.color,jt:o.join_type};if(ORD.cv==='chat')await ordChat()}else{ORD.d={em:'flame',col:'#e0503f',jt:'open'};await ordList()}}catch(e){ORD.err=e.message}ORD.t=Date.now();dirty=true}
async function ordList(){try{ORD.list=await ordRpc('order_list',{p_q:ORD.q||null})||[]}catch(e){ORD.err=e.message}dirty=true}
async function ordChat(){if(!ORD.me)return;const {data,error}=await sb.from('order_chat').select('id,user_id,name,msg,created_at').eq('order_id',ORD.me.order.id).order('id',{ascending:false}).limit(60);if(error)return;const L=(data||[]).reverse(),a=ORD.chat.length?ORD.chat[ORD.chat.length-1].id:0,b=L.length?L[L.length-1].id:0;if(a!==b||L.length!==ORD.chat.length){ORD.chat=L;ORD.chatNew=1;dirty=true}}
async function ordDo(fn,args,ok){try{const r=await ordRpc(fn,args);if(ok)toast(typeof ok==='function'?ok(r):ok);await ordLoad();return r}catch(e){toast(e.message);return null}}
async function ordSay(){const i=document.getElementById('ochI');const m=(i&&i.value||'').trim();if(!m)return;i.value='';try{await ordRpc('order_say',{p_msg:m});await ordChat()}catch(e){toast(e.message);i.value=m}}
function ordClick(t){const D=t.dataset;
 if(t.id==='ordR'){ordLoad();return 1}
 if(D.ov){ORD.v=D.ov;dirty=true;if(D.ov==='find')ordList();if(D.ov==='nf')nfSync();return 1}
 if(D.ocv){ORD.cv=D.ocv;ORD.chatNew=1;dirty=true;if(D.ocv==='chat')ordChat();if(D.ocv==='nf')nfSync();if(D.ocv==='set'&&ORD.me){const o=ORD.me.order;ORD.d={em:o.emblem,col:o.color,jt:o.join_type}}return 1}
 if(D.oem){ORD.d.em=D.oem;dirty=true;return 1}if(D.ocol){ORD.d.col=D.ocol;dirty=true;return 1}if(D.ojt){ORD.d.jt=D.ojt;dirty=true;return 1}
 if(t.id==='ordS'){ORD.q=(document.getElementById('ordQ').value||'').trim();ORD.list=null;dirty=true;ordList();return 1}
 if(D.ojoin){ordDo('order_join',{p_id:D.ojoin},r=>r==='joined'?'Welcome to your new Order!':'Request sent');return 1}
 if(D.ocx){ordDo('order_cancel_request',{p_id:D.ocx},'Request cancelled');return 1}
 if(t.id==='ocGo'){const g=id=>(document.getElementById(id).value||'').trim(),n=g('ocN').replace(/\s+/g,' '),tg=g('ocT').toUpperCase(),mn=Math.max(0,Math.floor(+g('ocM')||0));
  if(!/^[A-Za-z0-9 '-]{3,20}$/.test(n)){toast('Name: 3–20 letters, numbers or spaces');return 1}if(!/^[A-Z0-9]{2,4}$/.test(tg)){toast('Tag: 2–4 letters or numbers');return 1}
  if(S.gems<OCOST){toast(`You need ${OCOST} Starglass`);return 1}
  // shortcut: Starglass is only checked on this device (saves are client-side); move the charge to the server if cheating shows up.
  ordRpc('order_create',{p_name:n,p_tag:tg,p_emblem:ORD.d.em,p_color:ORD.d.col,p_descr:g('ocD'),p_join:ORD.d.jt,p_min:mn}).then(()=>{S.gems-=OCOST;save();toast(`[${tg}] ${n} is founded!`);ORD.cv='mem';ordLoad()}).catch(e=>toast(e.message));return 1}
 if(t.id==='oeGo'){ordDo('order_edit',{p_descr:document.getElementById('oeD').value,p_emblem:ORD.d.em,p_color:ORD.d.col,p_join:ORD.d.jt,p_min:Math.max(0,Math.floor(+document.getElementById('oeM').value||0))},'Settings saved');return 1}
 if(t.id==='ochGo'){ordSay();return 1}
 if(D.rlv&&RELN[D.rlv]){const o=S.rel[D.rlv],c=relCost(o.l);if(o.s<c)return 0;o.s-=c;o.l++;sfx('buy');toast(`${RELN[D.rlv].n} Lv ${o.l}: ${RELN[D.rlv].w.toLowerCase()} ×${fmt(relM(D.rlv))}`);gDirty=1;save();dirty=true;return 1}
 if(t.id==='nfGo'){nfFight();return 1}
 if(D.nfb){nfBuy(D.nfb);return 1}
 if(D.oacc){ordDo('order_answer',{p_user:D.oacc,p_accept:true},'Accepted');return 1}
 if(D.odec){ordDo('order_answer',{p_user:D.odec,p_accept:false},'Declined');return 1}
 if(t.id==='oLeave'){const alone=ORD.me.members.length===1;modal(`<h2>Leave Order?</h2><p>${alone?'You are the last member, so the Order will be disbanded.':ORD.me.my_role==='leader'?'Your role passes to the longest-serving Wickkeeper or Ember.':'You can join another Order right away.'}</p>`,[['Stay','ghost',null],['Leave','red',()=>ordDo('order_leave',{},'You left the Order').then(()=>{ORD.chat=[];ORD.cv='mem';if(S.nf)S.nf.ol=0;nfSync()})]]);return 1}
 if(D.omem){const me=ORD.me,m=me.members.find(x=>x.id===D.omem);if(!m||m.id===CLD.u.id)return 1;const lead=me.my_role==='leader',off=me.my_role==='officer',B=[];
  if(lead){if(m.role==='member')B.push(['Make Wickkeeper','grn',()=>ordDo('order_set_role',{p_user:m.id,p_role:'officer'},`${m.name} is now a Wickkeeper`)]);else B.push(['Make Ember','ghost',()=>ordDo('order_set_role',{p_user:m.id,p_role:'member'},`${m.name} is now an Ember`)]);
   B.push(['Hand over the light','ghost',()=>modal(`<h2>Make ${esc(m.name)} Lightbearer?</h2><p>They lead the Order and you become a Wickkeeper.</p>`,[['Cancel','ghost',null],['Hand over','grn',()=>ordDo('order_set_role',{p_user:m.id,p_role:'leader'},`${m.name} is the new Lightbearer`)]])])}
  if(lead||(off&&m.role==='member'))B.push(['Remove','red',()=>modal(`<h2>Remove ${esc(m.name)}?</h2>`,[['Cancel','ghost',null],['Remove','red',()=>ordDo('order_kick',{p_user:m.id},`${m.name} was removed`)]])]);
  B.push(['Close','ghost',null]);modal(`<h2 class="omod">${esc(m.name)}</h2><p>${ORL[m.role]} · best stage ${m.best} · ${ago(m.last)||'not seen yet'}</p>`,B);return 1}
 return 0}
setInterval(()=>{if(!open||tab!=='ord'||!CLD.u||!sb||document.hidden)return;if((ORD.me?ORD.cv:ORD.v)==='nf'&&Date.now()-NF.t>20000)nfSync();if(ORD.me&&ORD.cv==='chat')ordChat();if(Date.now()-ORD.t>30000)ordLoad()},5000);
