// Wickstorm: UI icons and small UI helpers (ICO, IC, NIC, FEAT).
/* ---------- UI ---------- */
const ICO={
 warden:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 2h6v2H9z"/><path d="M7 5h10a1 1 0 0 1 1 1v11a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V6a1 1 0 0 1 1-1z"/><path d="M12 8c2 2.6 2.6 4.2 0 8-2.6-3.8-2-5.4 0-8z" fill="#ffcf4a"/></svg>',
 comp:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="8" cy="8" r="3.5"/><circle cx="16.5" cy="9" r="3"/><path d="M1.5 20c0-4 3-6.5 6.5-6.5s6.5 2.5 6.5 6.5z"/><path d="M15 20c0-2.6-.8-4.5-2-5.6 1-.9 2.2-1.4 3.5-1.4 3.2 0 6 2.3 6 7z"/></svg>',
 gear:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.5 1.5l3 1-1 3-11 11-2.6-.4-.4-2.6z"/><path d="M3.5 14l6.5 6.5-1.6 1.6-1.8-1.8-2.6 2.6-1.6-1.6 2.6-2.6-1.8-1.8z"/></svg>',
 tree:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1.5l3 6.4 7 .8-5.2 4.8 1.4 6.9L12 17l-6.2 3.4 1.4-6.9L2 8.7l7-.8z"/></svg>',
 rek:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 1c3 5.5 7 7.5 7 13a7 7 0 0 1-14 0c0-3 1.5-4.8 3-6 0 2.6 1.3 4 3 4C9.5 8 10.5 5 12 1z"/></svg>',
 shop:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 9h18l-1.6 12H4.6z"/><path d="M8 9V7a4 4 0 0 1 8 0v2" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>',
 more:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h12a2 2 0 0 1 2 2v14a2 2 0 0 0 2 2H7a2 2 0 0 1-2-2z"/><path d="M8 8h8M8 12h8M8 16h5" stroke="#3a2414" stroke-width="1.6" stroke-linecap="round" opacity=".55"/></svg>'};
const SKI={
 sun:'<svg viewBox="0 0 24 24"><g fill="#ffcf4a" stroke="#3a2414" stroke-width="1.5"><circle cx="12" cy="12" r="5"/><path d="M12 1.5l1.6 3.4h-3.2zM12 22.5l-1.6-3.4h3.2zM1.5 12l3.4-1.6v3.2zM22.5 12l-3.4 1.6v-3.2zM4.6 4.6l3.5 1.2-2.3 2.3zM19.4 19.4l-3.5-1.2 2.3-2.3zM4.6 19.4l1.2-3.5 2.3 2.3zM19.4 4.6l-1.2 3.5-2.3-2.3z"/></g></svg>',
 rain:'<svg viewBox="0 0 24 24"><g fill="#ff8a3d" stroke="#3a2414" stroke-width="1.4"><path d="M6 3c2 3.5 3 4.5 3 6.5a3 3 0 0 1-6 0C3 7.5 4 6.5 6 3z"/><path d="M17 2c2 3.5 3 4.5 3 6.5a3 3 0 0 1-6 0c0-2 1-3 3-6.5z"/><path d="M11.5 11c2 3.5 3 4.5 3 6.5a3 3 0 0 1-6 0c0-2 1-3 3-6.5z"/></g></svg>',
 storm:'<svg viewBox="0 0 24 24"><g stroke="#3a2414" stroke-width="1.4" stroke-linejoin="round"><path d="M5 11a5 5 0 0 1 9.6-2A4 4 0 1 1 18 16H6.5A3.5 3.5 0 0 1 5 11z" fill="#c9d6ff"/><path d="M12 13l-3 5h3l-1.5 4.5L16 16h-3l1.5-3z" fill="#ffe08a"/></g></svg>',
 frenzy:'<svg viewBox="0 0 24 24"><g fill="#fff3c4" stroke="#3a2414" stroke-width="1.2" stroke-linejoin="round"><path d="M7 2l1.4 4.6L13 8l-4.6 1.4L7 14l-1.4-4.6L1 8l4.6-1.4z"/><path d="M17 9l1.1 3.4 3.4 1.1-3.4 1.1L17 18l-1.1-3.4-3.4-1.1 3.4-1.1z"/><path d="M9.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/></g></svg>',
 still:'<svg viewBox="0 0 24 24"><g stroke="#3a2414" stroke-width="1.4" stroke-linejoin="round"><circle cx="12" cy="13" r="8.5" fill="#d9ecff"/><path d="M9 2.5h6M12 2.5v2" fill="none"/><path d="M12 13V8.5" stroke-width="2" stroke-linecap="round"/><rect x="8.6" y="16" width="2.2" height="4" rx=".6" fill="#3a2414" stroke="none" transform="translate(0 -3.5)"/><rect x="13.2" y="16" width="2.2" height="4" rx=".6" fill="#3a2414" stroke="none" transform="translate(0 -3.5)"/></g></svg>',
 gold:'<svg viewBox="0 0 24 24"><g stroke="#3a2414" stroke-width="1.4"><circle cx="12" cy="12" r="9" fill="#ffcf4a"/><circle cx="12" cy="12" r="6" fill="#f0a325"/><path d="M12 8.2l1.2 2.5 2.7.3-2 1.9.5 2.7-2.4-1.3-2.4 1.3.5-2.7-2-1.9 2.7-.3z" fill="#fff3a8" stroke-width="1"/></g></svg>'};
const FEAT={pip:'<path d="M20 2c3.5 5 6.5 7 3.5 12h-7C13.5 9 16.5 7 20 2z" fill="#ffd36b" stroke="#3a2414" stroke-width="1.5"/>',
 marrow:'<path d="M9 11l4-5h14l4 5z" fill="#d6f3ff" stroke="#3a2414" stroke-width="1.5"/>',
 sable:'<path d="M6 25C6 12 12 6 20 5c8 1 14 7 14 20l-4-9-10-5-10 5z" fill="#4a3170" stroke="#3a2414" stroke-width="1.5"/>',
 volta:'<path d="M6 13h28l-5-7H11z" fill="#2e1d12" stroke="#3a2414" stroke-width="1.5"/><circle cx="20" cy="9.5" r="1.8" fill="#fff"/>',
 cinder:'<path d="M8 16l1-11 8 7zM32 16l-1-11-8 7z" fill="#a83c18" stroke="#3a2414" stroke-width="1.5"/>',
 rime:'<path d="M7 14h26L22 0z" fill="#2c4a7a" stroke="#3a2414" stroke-width="1.5"/>',
 zephra:'<path d="M20 1l6 10h-12z" fill="#fff6a8" stroke="#3a2414" stroke-width="1.5"/><path d="M20 11v-6" stroke="#3a2414"/>',
 nox:'<path d="M8 15l1-11 8 6zM32 15l-1-11-8 6z" fill="#5a3a8a" stroke="#3a2414" stroke-width="1.5"/>',
 thistle:'<path d="M8 15l2-8 3 6 3-9 3 8 3-8 3 9 3-6 2 8z" fill="#6a5a3a" stroke="#3a2414" stroke-width="1.5"/>',
 bub:'<path d="M9 16a4 4 0 1 1 5-6zM31 16a4 4 0 1 0-5-6z" fill="#8a6a4a" stroke="#3a2414" stroke-width="1.5"/>',
 quill:'<path d="M14 14l-4-10 7 6zM18 12l2-10 3 10zM26 14l5-9-1 9z" fill="#2a2340" stroke="#3a2414" stroke-width="1.5"/>',
 flick:'<path d="M18 13l-3-6 4 1-2-6 6 8-4-1 2 5z" fill="#ffe04a" stroke="#3a2414" stroke-width="1.5"/>',
 fen:'<path d="M8 19l2-16 9 9zM32 19l-2-16-9 9z" fill="#e8f4ff" stroke="#3a2414" stroke-width="1.5"/>',
 bram:'<path d="M9 17c0-6 5-10 11-10s11 4 11 10l-4-3-3 3-4-4-4 4-3-3z" fill="#7a3a1a" stroke="#3a2414" stroke-width="1.5"/>',
 murk:'<path d="M14 14c2-8 10-10 15-6-3 0-6 2-7 6z" fill="#3a2a5a" stroke="#3a2414" stroke-width="1.5"/>',
 koi:'<path d="M10 15c-4-6-2-10 2-10 1 4 2 7 4 9zM22 13c2-6 6-9 9-8-1 4-3 7-6 9z" fill="#ffd36b" stroke="#3a2414" stroke-width="1.5"/>',
 glim:'<path d="M8 6a2.5 2.5 0 1 0 .1 0zM32 4a2.5 2.5 0 1 0 .1 0zM20 1a2.5 2.5 0 1 0 .1 0z" fill="#fff6a8" stroke="#3a2414" stroke-width="1.5"/>',
 sol:'<path d="M20 6a18 18 0 1 0 .1 0z" fill="#e8a020" stroke="#3a2414" stroke-width="1.5"/>',
 tide:'<path d="M8 17l-4-10 9 6zM32 17l4-10-9 6zM20 12l-3-9h6z" fill="#2fcfc0" stroke="#3a2414" stroke-width="1.5"/>',
 ash:'<path d="M12 14c-2-6 2-9 2-13 3 3 3 6 4 9 1-4 3-6 5-8 0 4 1 6 3 4 0 4-2 7-4 9z" fill="#ff7a3d" stroke="#3a2414" stroke-width="1.5"/>',
 lumen:'<path d="M13 14h14V8H13zM18 8V4h4v4z" fill="#ffd36b" stroke="#3a2414" stroke-width="1.5"/>',
 aurum:'<path d="M8 17l1-10 7 6zM32 17l-1-10-7 6zM15 9l2-6 3 4 3-4 2 6z" fill="#ffcf4a" stroke="#3a2414" stroke-width="1.5"/>'};
const IC={
 sword:'<svg viewBox="0 0 16 16"><path d="M13.5 1.5l1 1-7 7-1.5-.5-.5-1.5z" fill="#d9e2f0" stroke="#3a2414" stroke-width="1"/><path d="M3 10l3 3M2 14l2.5-2.5" stroke="#8a5a32" stroke-width="2" stroke-linecap="round"/></svg>',
 crit:'<svg viewBox="0 0 16 16"><path d="M8 1l1.8 4.6L15 6l-4 3.3L12.3 15 8 12.2 3.7 15 5 9.3 1 6l5.2-.4z" fill="#ffcf4a" stroke="#3a2414" stroke-width="1"/></svg>',
 paw:'<svg viewBox="0 0 16 16"><g fill="#e0503f" stroke="#3a2414" stroke-width=".9"><ellipse cx="8" cy="11" rx="3.6" ry="3"/><circle cx="3.5" cy="7" r="1.6"/><circle cx="6.3" cy="4.3" r="1.6"/><circle cx="9.7" cy="4.3" r="1.6"/><circle cx="12.5" cy="7" r="1.6"/></g></svg>',
 clock:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="6.5" fill="#fff4d6" stroke="#3a2414" stroke-width="1.3"/><path d="M8 4v4l3 2" stroke="#3a2414" stroke-width="1.5" fill="none" stroke-linecap="round"/></svg>',
 hour:'<svg viewBox="0 0 16 16"><path d="M4 1.5h8M4 14.5h8M5 2c0 4 6 4 6 6s-6 2-6 6M11 2c0 4-6 4-6 6s6 2 6 6" stroke="#3a2414" stroke-width="1.3" fill="none"/><path d="M6.5 12.5h3l-1.5-2z" fill="#e0a526"/></svg>',
 lock:'<svg viewBox="0 0 16 16"><rect x="3" y="7" width="10" height="7.5" rx="1.5" fill="#a8946f" stroke="#3a2414" stroke-width="1.2"/><path d="M5 7V5a3 3 0 0 1 6 0v2" stroke="#3a2414" stroke-width="1.4" fill="none"/></svg>',
 shield:'<svg viewBox="0 0 16 16"><path d="M8 1l6 2.5c0 5-2.5 9-6 11.5C4.5 12.5 2 8.5 2 3.5z" fill="var(--e)" stroke="#3a2414" stroke-width="1.3"/></svg>',
 up:'<svg viewBox="0 0 16 16"><path d="M8 2l6 7h-4v5H6V9H2z" fill="#5cbf4f" stroke="#1c3d18" stroke-width="1"/></svg>',
 down:'<svg viewBox="0 0 16 16"><path d="M8 14l6-7h-4V2H6v5H2z" fill="#e0503f" stroke="#8e2318" stroke-width="1"/></svg>'};
const ELI={flame:'<svg viewBox="0 0 16 16"><path d="M8 1c2 3.5 5 4.5 5 8.5a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3C6.5 6 6.8 3.5 8 1z" fill="#fff" stroke="#3a2414" stroke-width="1.2"/></svg>',
 frost:'<svg viewBox="0 0 16 16"><g stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M8 1.5v13M2.4 4.7l11.2 6.6M2.4 11.3l11.2-6.6"/></g></svg>',
 storm:'<svg viewBox="0 0 16 16"><path d="M9.5 1L3 9h4l-1.5 6L13 6.5H8.7z" fill="#fff" stroke="#3a2414" stroke-width="1.1"/></svg>',
 shade:'<svg viewBox="0 0 16 16"><path d="M10.5 1.5a6.5 6.5 0 1 0 4 11.6A7 7 0 0 1 10.5 1.5z" fill="#fff" stroke="#3a2414" stroke-width="1.1"/></svg>'};
function portrait(id){const c=COMPS[CI[id]],col=ELC[c.el];return`<div class="por ${cx(id).aw?'awk':''}" style="--e:${RAR[CR[CI[id]]].c}"><svg viewBox="0 0 40 40">${FEAT[id]||''}<circle cx="20" cy="24" r="12" fill="${col}" stroke="#3a2414" stroke-width="2"/><circle cx="15.5" cy="20" r="3" fill="#fff" opacity=".45"/><circle cx="17" cy="24" r="2.2" fill="#1d120b"/><circle cx="24" cy="24" r="2.2" fill="#1d120b"/><path d="M18 29q2.5 2 5 0" stroke="#1d120b" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg></div>`}
const WPOR='<div class="por" style="--e:#3d6fb0"><svg viewBox="0 0 40 40"><circle cx="31" cy="15" r="9" fill="#ffcf4a" opacity=".45"/><path d="M5 40c1-12 6-19 13-19s12 7 13 19z" fill="#24306e" stroke="#1d120b" stroke-width="2"/><circle cx="18" cy="17" r="10" fill="#2b3a7a" stroke="#1d120b" stroke-width="2"/><ellipse cx="19.5" cy="18.5" rx="6" ry="6.5" fill="#0b0f22"/><circle cx="17.5" cy="18" r="1.4" fill="#ffd27a"/><circle cx="22" cy="18" r="1.4" fill="#ffd27a"/><rect x="28" y="11" width="6" height="8" rx="1.5" fill="#fff1c0" stroke="#3a2414" stroke-width="1.5"/><path d="M31 13.5c1 1.2 1.3 2 0 3.5-1.3-1.5-1-2.3 0-3.5z" fill="#ff8a3d"/></svg></div>';
const NIC={drop:'<svg viewBox="0 0 24 24"><path d="M12 2C15 7 19 10.5 19 15a7 7 0 0 1-14 0c0-4.5 4-8 7-13z" fill="#ffb347" stroke="#3a2414" stroke-width="1.5"/><path d="M9.5 13.5a3 3 0 0 0 2 4" stroke="#fff3c4" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>',sword:IC.sword,crit:IC.crit,paw:IC.paw,clock:IC.clock,hour:IC.hour,up:IC.up,sun:SKI.sun,
 spark:'<svg viewBox="0 0 24 24"><path d="M12 1.5l2.4 8.1L22.5 12l-8.1 2.4L12 22.5l-2.4-8.1L1.5 12l8.1-2.4z" fill="#fff3c4" stroke="#3a2414" stroke-width="1.4" stroke-linejoin="round"/></svg>',
 spark2:'<svg viewBox="0 0 24 24"><g fill="#fff3c4" stroke="#3a2414" stroke-width="1.3" stroke-linejoin="round"><path d="M8.5 2l1.7 5.3 5.3 1.7-5.3 1.7-1.7 5.3-1.7-5.3L1.5 9l5.3-1.7z"/><path d="M16.5 10l1.4 4.1 4.1 1.4-4.1 1.4-1.4 4.1-1.4-4.1-4.1-1.4 4.1-1.4z"/></g></svg>',
 flame:'<svg viewBox="0 0 24 24"><path d="M12 1.5c3 5 7.5 6.5 7.5 12.5a7.5 7.5 0 0 1-15 0c0-3 1.5-4.5 3-6 0 3 1.5 4.5 3 4.5C9.8 9 10.2 5 12 1.5z" fill="#ff8a3d" stroke="#3a2414" stroke-width="1.4"/><path d="M12 11c1.6 2.6 3.5 3.3 3.5 5.5a3.5 3.5 0 0 1-7 0c0-1.7 2-2.7 3.5-5.5z" fill="#ffe08a"/></svg>',
 flare:'<svg viewBox="0 0 24 24"><g stroke="#3a2414" stroke-width="1.2" stroke-linejoin="round"><path d="M12 .8l2 5.2 5.2-2.2-2.2 5.2 5.2 2-5.2 2 2.2 5.2-5.2-2.2-2 5.2-2-5.2-5.2 2.2 2.2-5.2-5.2-2 5.2-2L4.8 3.8 10 6z" fill="#ffb547"/><circle cx="12" cy="11" r="4.2" fill="#fff0a8"/></g></svg>',
 gear:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2" fill="none" stroke="#3a2414" stroke-width="6.4" stroke-dasharray="3.2 3.24"/><circle cx="12" cy="12" r="8.2" fill="none" stroke="#d8dde8" stroke-width="4" stroke-dasharray="3.2 3.24"/><circle cx="12" cy="12" r="6.6" fill="#d8dde8" stroke="#3a2414" stroke-width="1.3"/><circle cx="12" cy="12" r="2.4" fill="#3a2414"/></svg>',
 coin:'<svg viewBox="0 0 16 16"><circle cx="8" cy="8" r="7" fill="#ffcf4a" stroke="#8a5a12" stroke-width="1.2"/><circle cx="8" cy="8" r="4.2" fill="none" stroke="#c98a14" stroke-width="1.3"/><circle cx="6" cy="5.5" r="1.3" fill="#fff6c8"/></svg>',
 moth:'<svg viewBox="0 0 24 24"><g stroke="#3a2414" stroke-width="1.2" stroke-linejoin="round"><path d="M12 12C8.5 4 2 4.5 2.5 9.5S8 14 12 12z" fill="#ffcf4a"/><path d="M12 12c3.5-8 10-7.5 9.5-2.5S16 14 12 12z" fill="#ffcf4a"/><path d="M12 12c-2.5 3-6 7.5-3 8.5s3-4.5 3-8.5zM12 12c2.5 3 6 7.5 3 8.5s-3-4.5-3-8.5z" fill="#f0a325"/><ellipse cx="12" cy="13" rx="1.3" ry="4.5" fill="#3a2414"/></g></svg>',
 shield:'<svg viewBox="0 0 24 24"><path d="M12 1.5l9 3.8c0 7.5-3.8 13.5-9 17.2C6.8 18.8 3 12.8 3 5.3z" fill="#8cc4ff" stroke="#3a2414" stroke-width="1.5"/><path d="M12 5v13.5" stroke="#fff" stroke-width="2" opacity=".6"/></svg>',
 link:'<svg viewBox="0 0 24 24"><g fill="none" stroke-width="3.4"><circle cx="8.5" cy="12" r="5.5" stroke="#3a2414"/><circle cx="15.5" cy="12" r="5.5" stroke="#3a2414"/><circle cx="8.5" cy="12" r="5.5" stroke="#7be495" stroke-width="2"/><circle cx="15.5" cy="12" r="5.5" stroke="#ff9b5e" stroke-width="2"/></g></svg>',
 chest:'<svg viewBox="0 0 24 24"><g stroke="#3a2414" stroke-width="1.4" stroke-linejoin="round"><rect x="2.5" y="10" width="19" height="11" rx="1.5" fill="#a5672f"/><path d="M2.5 10c0-5 3-6.5 9.5-6.5s9.5 1.5 9.5 6.5z" fill="#c98a4a"/><rect x="10" y="8.5" width="4" height="5.5" rx="1" fill="#ffcf4a"/></g></svg>',
 star6:'<svg viewBox="0 0 24 24"><path d="M12 1.5l2.6 5.6 6.1-.6-3.5 5 3.5 5-6.1-.6L12 22.5l-2.6-5.6-6.1.6 3.5-5-3.5-5 6.1.6z" fill="#ffe08a" stroke="#3a2414" stroke-width="1.3" stroke-linejoin="round"/></svg>'};
const RH=124;
function nodeState(n){const L=S.tree.l[S.tree.a],r=L[n.id]||0,sp=spentIn(n.tree),tr=TREES.find(t=>t.id===n.tree);
 if(sp<TP(n.tree)[n.t])return{r,lock:`Spend ${TP(n.tree)[n.t]} points in ${tr.n} to open tier ${n.t} (${sp} so far)`};
 if(S.best<TST[n.t])return{r,lock:`Reach stage ${TST[n.t]} to open tier ${n.t}`};
 if(n.req&&!(L[n.req]>0))return{r,lock:`Learn ${NODE[n.req].n} first`};
 if(r>=n.max)return{r,full:1};
 const c=lvCost(n,r);return{r,c,can:ptsFree()>=c}}
let tdOpen=false;const treeSel={f:'fRoot',l:'lRoot',k:'kRoot',g:'gRoot'};
let tab='warden',treeTab='f',UP=[];const skOpen=new Set();// spell cards on the Hero tab: details open when the icon is tapped
