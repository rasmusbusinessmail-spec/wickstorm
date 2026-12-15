// Wickstorm screen: the "orders" panel. Only function declarations: called by renderPanel0 (js/ui.js) at render time.
// renderPanel0 calls this when tab==='ord'. Add to the panel html h and return it.
function pnOrd(P,h){
  const keep={};P.querySelectorAll('input[id],textarea[id]').forEach(e=>keep[e.id]=[e.value,document.activeElement===e,e.selectionStart]);
  const me=ORD.me,o=me&&me.order,d=ORD.d;
  const pick=()=>`<div class="ofld">Emblem<div class="opick">${OEM.map(k=>`<button data-oem="${k}" class="${d.em===k?'on':''}" aria-label="${k}">${NIC[k]}</button>`).join('')}</div></div><div class="ofld">Colour<div class="opick">${OCOL.map(c=>`<button data-ocol="${c}" class="${d.col===c?'on':''}" style="background:${c}" aria-label="Colour"></button>`).join('')}</div></div><div class="ofld">Who can join<div class="seg" style="margin-top:4px">${[['open','Anyone'],['request','By request'],['closed','Closed']].map(([k,n])=>`<button data-ojt="${k}" class="${d.jt===k?'on':''}">${n}</button>`).join('')}</div></div>`;
  if(!CLD.u)h+=`<div class="card"><h3>Orders</h3><p class="sub">Teams of up to 30 Wardens. Sign in to join one.</p><button class="btn grn" id="acB">Sign in</button></div>`;
  else if(ORD.err)h+=`<div class="card"><p>${esc(ORD.err)}</p><button class="btn ghost" id="ordR">Try again</button></div>`;
  else if(me===undefined)h+=`<div class="card"><p class="sub">Loading…</p></div>`;
  else if(!me){
   h+=`<div class="seg gseg"><button data-ov="find" class="${ORD.v==='find'?'on':''}">Find an Order</button><button data-ov="new" class="${ORD.v==='new'?'on':''}">Create</button><button data-ov="nf" class="${ORD.v==='nf'?'on':''}">Nightfall</button></div>`;
   if(ORD.v==='nf')h+=nfView();
   else if(ORD.v==='new'){h+=`<div class="card"><h3>Create an Order</h3><p class="sub">You become its Lightbearer. ${OCOST?`Costs ${OCOST} Starglass.`:'Free to create for now!'}</p>
    <label class="ofld">Name (3–20 letters)<input id="ocN" maxlength="20" autocomplete="off"></label><label class="ofld">Tag (2–4 letters, shown as [TAG])<input id="ocT" maxlength="4" autocomplete="off" style="text-transform:uppercase"></label>
    <label class="ofld">Description<textarea id="ocD" maxlength="200"></textarea></label>${pick()}<label class="ofld">Lowest best stage to join<input id="ocM" type="number" min="0" inputmode="numeric" value="0"></label>
    <button class="btn grn" id="ocGo" style="margin-top:12px;width:100%">${OCOST?`Create for ${OCOST} Starglass`:'Create Order (free)'}</button></div>`}
   else{h+=`<div class="card"><div class="osrch"><input id="ordQ" placeholder="Search by name or tag" autocomplete="off"><button class="btn ghost" id="ordS">Search</button></div></div>`;
    if(!ORD.list)h+=`<div class="card"><p class="sub">Loading Orders…</p></div>`;
    else if(!ORD.list.length)h+=`<div class="card"><p>No Orders found. Create the first one!</p></div>`;
    else for(const x of ORD.list){const full=x.members>=30,low=S.best<x.min_stage;
     h+=`<div class="card ocard">${oEm(x)}<div class="oi"><h3><i class="otag">[${esc(x.tag)}]</i>${esc(x.name)}</h3><p>${x.members}/30 members · strength ${fmt(x.strength)} · ${x.min_stage?'stage '+x.min_stage+'+':'any stage'}</p>${x.descr?`<p class="sub">${esc(x.descr)}</p>`:''}</div>${x.requested?`<button class="btn ghost" data-ocx="${x.id}">Cancel request</button>`:x.join_type==='closed'||full||low?`<span class="sub">${full?'Full':low?'Stage '+x.min_stage:'Closed'}</span>`:`<button class="btn grn" data-ojoin="${x.id}">${x.join_type==='open'?'Join':'Request'}</button>`}</div>`}}
  }else{const lead=me.my_role==='leader',off=lead||me.my_role==='officer',str=me.members.reduce((a,m)=>a+m.best,0);
   h+=`<div class="card ocard">${oEm(o,1)}<div class="oi"><h3><i class="otag">[${esc(o.tag)}]</i>${esc(o.name)}</h3><p>${me.members.length}/30 members · strength ${fmt(str)}</p><p>You are ${ORL[me.my_role]}</p>${o.descr?`<p class="sub">${esc(o.descr)}</p>`:''}</div></div>`;
   const tabs=[['mem','Members'],['nf','Nightfall'],['chat','Chat']];if(off)tabs.push(['req','Requests'+(me.requests.length?` (${me.requests.length})`:'')]);if(lead)tabs.push(['set','Settings']);
   if(!tabs.some(x=>x[0]===ORD.cv))ORD.cv='mem';
   h+=`<div class="seg gseg">${tabs.map(([k,n])=>`<button data-ocv="${k}" class="${ORD.cv===k?'on':''}">${n}</button>`).join('')}</div>`;
   if(ORD.cv==='nf')h+=nfView();
   else if(ORD.cv==='mem'){h+=`<div class="card">${me.members.map(m=>`<button class="omem" data-omem="${m.id}"><span class="orole ${m.role}">${ORL[m.role]}</span><b>${m.lv?`<i class="lglv f${lgFi(m.lv)}">${m.lv}</i>`:''}${esc(m.name)}${m.id===CLD.u.id?' (you)':''}${TI[m.title]?`<small class="lbt">${TI[m.title].n}</small>`:''}</b><small>Stage ${m.best}<br>${ago(m.last)}</small></button>`).join('')}</div>${hw('Roles',`<b>Lightbearer</b> leads the Order: changes settings, promotes and removes anyone, and can hand the light to another member.<br><b>Wickkeepers</b> accept join requests and remove Embers.<br><b>Embers</b> are members.<br><br>If the Lightbearer leaves, the longest-serving Wickkeeper takes over (or the longest-serving Ember).`)}<button class="btn ghost" id="oLeave" style="margin-top:10px;width:100%">Leave Order</button>`}
   else if(ORD.cv==='chat'){h+=`<div class="card ochat"><div class="msgs" id="ochL">${ORD.chat.length?ORD.chat.map(m=>`<div class="m ${m.user_id===CLD.u.id?'mine':''}"><b>${esc(m.name||'Warden')}<small>${new Date(m.created_at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</small></b>${esc(m.msg)}</div>`).join(''):'<p class="sub">No messages yet. Say hello!</p>'}</div><div class="send"><input id="ochI" maxlength="200" placeholder="Write a message" autocomplete="off" enterkeyhint="send"><button class="btn grn" id="ochGo">Send</button></div></div>`}
   else if(ORD.cv==='req'){h+=`<div class="card">${me.requests.length?me.requests.map(r=>`<div class="omem"><b>${esc(r.name)}</b><small>Stage ${r.best}</small><button class="btn grn" data-oacc="${r.id}">Accept</button><button class="btn ghost" data-odec="${r.id}">No</button></div>`).join(''):'<p class="sub">No requests right now.</p>'}</div>`}
   else{h+=`<div class="card"><h3>Order settings</h3><label class="ofld">Description<textarea id="oeD" maxlength="200">${esc(o.descr)}</textarea></label>${pick()}<label class="ofld">Lowest best stage to join<input id="oeM" type="number" min="0" inputmode="numeric" value="${o.min_stage}"></label><button class="btn grn" id="oeGo" style="margin-top:12px;width:100%">Save</button></div>`}
  }
  P.innerHTML=h;
  for(const id in keep){const e=document.getElementById(id);if(!e)continue;e.value=keep[id][0];if(keep[id][1]){e.focus();try{e.setSelectionRange(keep[id][2],keep[id][2])}catch(_){}}}
  {const L=document.getElementById('ochL');if(L&&ORD.chatNew){L.scrollTop=L.scrollHeight;ORD.chatNew=0}}
  {const i=document.getElementById('ochI');if(i)i.onkeydown=e=>{if(e.key==='Enter')ordSay()};const q=document.getElementById('ordQ');if(q){if(!keep.ordQ)q.value=ORD.q;q.onkeydown=e=>{if(e.key==='Enter')document.getElementById('ordS').click()}}}
 
return h}
