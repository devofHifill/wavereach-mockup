/* ============================================================
   WaveReach — WhatsApp Marketing Platform (mockup)
   Client-side routing + mock data + interactions
   ============================================================ */

const AVATARS = ['#2f80ed','#128C7E','#9b51e0','#e2483d','#f1a83c','#25D366','#0ca678','#e8590c'];
const avColor = (s) => AVATARS[(s.charCodeAt(0)+ (s.charCodeAt(1)||0)) % AVATARS.length];
const initials = (n) => n.split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase();

/* ---------------- Mock data ---------------- */
const stats = [
  {ico:'g', svg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>', val:'48,210', lbl:'Messages sent (30d)', trend:'+18.4%', dir:'up'},
  {ico:'t', svg:'<path d="M20 6 9 17l-5-5"/>', val:'96.4%', lbl:'Delivery rate', trend:'+1.2%', dir:'up'},
  {ico:'b', svg:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>', val:'71.8%', lbl:'Read rate', trend:'+4.1%', dir:'up'},
  {ico:'a', svg:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>', val:'1,204', lbl:'New leads (30d)', trend:'-2.3%', dir:'down'},
];
const weekData = [{x:'Mon',v:62},{x:'Tue',v:80},{x:'Wed',v:54},{x:'Thu',v:92},{x:'Fri',v:100},{x:'Sat',v:46},{x:'Sun',v:38}];
const donutSegs = [{l:'Delivered',v:96.4,c:'#25D366'},{l:'Read',v:71.8,c:'#128C7E'},{l:'Failed',v:3.6,c:'#e2483d'}];
const funnelData = [
  {l:'Sent', v:48210, w:100, c:'#075E54'},
  {l:'Delivered', v:46474, w:96, c:'#128C7E'},
  {l:'Read', v:34614, w:72, c:'#1da851'},
  {l:'Replied', v:9210, w:42, c:'#25D366'},
  {l:'Converted', v:1204, w:22, c:'#2f80ed'},
];
const recentCampaigns = [
  {n:'Botox Spring Promo', s:'Sent', sc:'green', sent:'3,210', read:'74%', rep:'18%'},
  {n:'Appt Reminders — Jun', s:'Sent', sc:'green', sent:'1,890', read:'88%', rep:'9%'},
  {n:'New Treatment Launch', s:'Scheduled', sc:'amber', sent:'—', read:'—', rep:'—'},
  {n:'VIP Member Offer', s:'Draft', sc:'gray', sent:'—', read:'—', rep:'—'},
];
const contacts = [
  {n:'Sofia Reyes', ph:'+1 305 442 1180', seg:'Lead', sc:'green', src:'CTWA Ad', last:'2 min ago', opt:true},
  {n:'James Carter', ph:'+1 786 220 9931', seg:'Customer', sc:'teal', src:'Website', last:'1 h ago', opt:true},
  {n:'Aisha Khan', ph:'+1 305 778 1042', seg:'VIP', sc:'blue', src:'Referral', last:'3 h ago', opt:true},
  {n:'Marco Diaz', ph:'+1 954 113 6677', seg:'Lead', sc:'green', src:'Instagram', last:'Yesterday', opt:true},
  {n:'Elena Petrova', ph:'+1 305 901 2280', seg:'Customer', sc:'teal', src:'CSV Import', last:'2 days ago', opt:true},
  {n:'David Okafor', ph:'+1 786 554 0098', seg:'Opted-out', sc:'red', src:'Website', last:'5 days ago', opt:false},
  {n:'Lina Tran', ph:'+1 305 667 3321', seg:'Lead', sc:'green', src:'CTWA Ad', last:'1 week ago', opt:true},
];
const contactStats = [
  {ico:'g', svg:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>', val:'4,820', lbl:'Total contacts'},
  {ico:'t', svg:'<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4 12 14.01l-3-3"/>', val:'4,732', lbl:'Opted-in'},
  {ico:'b', svg:'<path d="M12 2v20M2 12h20"/>', val:'1,204', lbl:'Active leads'},
  {ico:'a', svg:'<path d="M18 6 6 18M6 6l12 12"/>', val:'88', lbl:'Opted-out'},
];
const broadcasts = [
  {n:'Botox Spring Promo', tpl:'reactivation_offer_v2', aud:'3,210', s:'Sent', sc:'green', date:'Jun 12'},
  {n:'Appt Reminders — Jun', tpl:'appointment_reminder', aud:'1,890', s:'Sent', sc:'green', date:'Jun 10'},
  {n:'New Treatment Launch', tpl:'treatment_launch_v1', aud:'4,120', s:'Scheduled', sc:'amber', date:'Jun 24'},
  {n:'VIP Member Offer', tpl:'vip_exclusive', aud:'142', s:'Draft', sc:'gray', date:'—'},
  {n:'May Newsletter', tpl:'monthly_news', aud:'4,400', s:'Sent', sc:'green', date:'May 28'},
];
const threads = [
  {n:'Sofia Reyes', prev:'Do you have weekend slots?', time:'10:32', unread:2, tag:'Lead'},
  {n:'James Carter', prev:'Perfect, see you then!', time:'09:50', unread:0, tag:'Customer'},
  {n:'Aisha Khan', prev:'🤖 Bot: Your booking is confirmed', time:'09:14', unread:0, tag:'Bot'},
  {n:'Marco Diaz', prev:'How much is a full session?', time:'Yest', unread:1, tag:'Lead'},
  {n:'Elena Petrova', prev:'Thank you so much 🙏', time:'Yest', unread:0, tag:'Customer'},
  {n:'Lina Tran', prev:'I want to reschedule', time:'Mon', unread:3, tag:'Lead'},
];
let messages = [
  {sep:'Today'},
  {d:'in', t:'Hi! I saw your Botox promo on Instagram 😊', tm:'10:28 AM'},
  {d:'out', t:'Hi Sofia! 👋 Thanks for reaching out. Yes, we have 20% off Botox this week. Would you like to book?', tm:'10:29 AM'},
  {d:'in', t:'Do you have weekend slots?', tm:'10:32 AM'},
  {d:'out', t:'We have Saturday 11 AM and 2 PM open. Which works for you?', tm:'10:32 AM'},
];
const templates = [
  {n:'reactivation_offer_v2', cat:'Marketing', st:'Approved', sc:'green', hd:'We miss you, {{1}}! 👋', body:'Book this week and get 20% off your next visit + free skin consult.', ft:'Reply STOP to opt out', btns:['📅 Book now','💬 Talk to us'], lang:'EN'},
  {n:'appointment_reminder', cat:'Utility', st:'Approved', sc:'green', hd:'Appointment reminder', body:'Hi {{1}}, your appointment is on {{2}} at {{3}}. See you soon!', ft:'', btns:['Confirm','Reschedule'], lang:'EN'},
  {n:'welcome_intro', cat:'Marketing', st:'Approved', sc:'green', hd:'Welcome to MedSpa Florida 🌸', body:'Thanks for connecting! Tap below to explore treatments or book a consult.', ft:'', btns:['View treatments'], lang:'EN'},
  {n:'treatment_launch_v1', cat:'Marketing', st:'Pending', sc:'amber', hd:'New: Hydrafacial Glow ✨', body:'Be the first to try our newest treatment. Limited launch slots available!', ft:'', btns:['Learn more'], lang:'EN'},
  {n:'vip_exclusive', cat:'Marketing', st:'Approved', sc:'green', hd:'VIP exclusive 💎', body:'As a valued VIP, enjoy early access + 25% off this month.', ft:'', btns:['Claim offer'], lang:'EN'},
  {n:'flash_sale_blast', cat:'Marketing', st:'Rejected', sc:'red', hd:'🔥🔥 HUGE SALE NOW!!!', body:'Buy now!!! Limited time!!! Click here!!!', ft:'', btns:['BUY'], lang:'EN'},
];
const analyticsStats = [
  {ico:'g', svg:'<path d="M3 3v18h18"/><path d="m7 14 3-4 4 3 5-7"/>', val:'14', lbl:'Campaigns (30d)'},
  {ico:'t', svg:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>', val:'71.8%', lbl:'Avg read rate'},
  {ico:'b', svg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>', val:'19.1%', lbl:'Avg reply rate'},
  {ico:'a', svg:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', val:'$28.4k', lbl:'Attributed revenue'},
];
const campaignBars = [40,65,52,78,90,60,84,72,95,58].map((v,i)=>({x:'C'+(i+1), v}));
const rateRows = [
  {l:'Botox Spring Promo', read:74, rep:18},
  {l:'Appt Reminders', read:88, rep:9},
  {l:'VIP Member Offer', read:81, rep:24},
  {l:'May Newsletter', read:69, rep:12},
];
const analyticsTable = [
  {n:'Botox Spring Promo', sent:'3,210', del:'98%', read:'74%', rep:'18%', conv:'112'},
  {n:'Appt Reminders — Jun', sent:'1,890', del:'99%', read:'88%', rep:'9%', conv:'74'},
  {n:'VIP Member Offer', sent:'142', del:'100%', read:'81%', rep:'24%', conv:'31'},
  {n:'May Newsletter', sent:'4,400', del:'95%', read:'69%', rep:'12%', conv:'88'},
];
const workspaces = [
  {n:'MedSpa Florida', t:'128 broadcasts · Tier 2', i:'MS', c:'#128C7E'},
  {n:'JDM Furniture', t:'64 broadcasts · Tier 1', i:'JD', c:'#9b51e0'},
  {n:'Fill Design Group', t:'Agency HQ · Tier 3', i:'FD', c:'#25D366'},
];

/* ---------------- Agency / Lead / CTWA / Integrations data ---------------- */
const agencyStats = [
  {ico:'t', svg:'<path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/>', val:'3', lbl:'Active clients'},
  {ico:'g', svg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>', val:'112k', lbl:'Messages sent (30d)'},
  {ico:'b', svg:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', val:'$6,450', lbl:'Total MRR'},
  {ico:'a', svg:'<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>', val:'2', lbl:'Quality flags'},
];
const agencyBars = [{x:'Mon',v:70},{x:'Tue',v:88},{x:'Wed',v:60},{x:'Thu',v:95},{x:'Fri',v:100},{x:'Sat',v:52},{x:'Sun',v:44}];
const agencyMrr = [
  {l:'MedSpa Florida', v:3200, w:100, c:'#128C7E'},
  {l:'JDM Furniture', v:1950, w:61, c:'#9b51e0'},
  {l:'FDG HQ (internal)', v:1300, w:41, c:'#25D366'},
];
const agencyClients = [
  {n:'MedSpa Florida', i:'MS', c:'#128C7E', tier:'Tier 2', tc:'green', qual:'High', qc:'green', sent:'48,210', mrr:'$3,200', plan:'Pro'},
  {n:'JDM Furniture', i:'JD', c:'#9b51e0', tier:'Tier 1', tc:'teal', qual:'Medium', qc:'amber', sent:'31,540', mrr:'$1,950', plan:'Growth'},
  {n:'Fill Design Group', i:'FD', c:'#25D366', tier:'Tier 3', tc:'green', qual:'High', qc:'green', sent:'32,180', mrr:'$1,300', plan:'Agency'},
];
const leadStats = [
  {ico:'g', svg:'<path d="M3 11l19-9-9 19-2-8-8-2Z"/>', val:'1,204', lbl:'Leads captured (30d)'},
  {ico:'t', svg:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>', val:'3,980', lbl:'Link clicks'},
  {ico:'b', svg:'<path d="M20 6 9 17l-5-5"/>', val:'30.2%', lbl:'Click → opt-in'},
  {ico:'a', svg:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', val:'$4.10', lbl:'Avg cost / lead'},
];
const leadTable = [
  {n:'Sofia Reyes', src:'QR · Flyer', t:'2 min ago'},
  {n:'Marco Diaz', src:'Web bubble', t:'18 min ago'},
  {n:'Lina Tran', src:'IG form', t:'1 h ago'},
];
const ctwaStats = [
  {ico:'t', svg:'<path d="M15 3h6v6"/><path d="M10 14 21 3"/>', val:'4', lbl:'Active ad links'},
  {ico:'g', svg:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>', val:'3,980', lbl:'Clicks (30d)'},
  {ico:'b', svg:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z"/>', val:'1,204', lbl:'Conversations'},
  {ico:'a', svg:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>', val:'112', lbl:'Bookings'},
];
const ctwaTable = [
  {n:'IG · Botox Jun', ref:'ig_botox_jun26', clk:'1,820', conv:'612', s:'Live', sc:'green'},
  {n:'FB · Hydrafacial', ref:'fb_hydra_jun', clk:'1,140', conv:'388', s:'Live', sc:'green'},
  {n:'IG · VIP retarget', ref:'ig_vip_q2', clk:'620', conv:'140', s:'Paused', sc:'amber'},
  {n:'wa.me · Storefront QR', ref:'qr_store', clk:'400', conv:'64', s:'Live', sc:'green'},
];
const ctwaBars = [4.1,3.6,5.2,2.9].map((v,i)=>({x:['IG','FB','VIP','QR'][i], v:v*16}));
const integrations = [
  {n:'HubSpot', i:'HS', c:'#ff7a59', desc:'2-way contact & deal sync', on:true},
  {n:'Zoho CRM', i:'ZO', c:'#e42527', desc:'Lead & contact sync', on:true},
  {n:'Google Sheets', i:'GS', c:'#0f9d58', desc:'Append captured leads to a sheet', on:true},
  {n:'n8n', i:'n8', c:'#ea4b71', desc:'Trigger workflows on every event', on:true},
  {n:'Calendly', i:'Cal', c:'#006bff', desc:'Sync bookings into chats', on:false},
  {n:'Shopify', i:'Sh', c:'#95bf47', desc:'Order updates & abandoned cart', on:false},
  {n:'Salesforce', i:'SF', c:'#00a1e0', desc:'Enterprise CRM sync', on:false},
  {n:'Zapier', i:'Zp', c:'#ff4f00', desc:'Connect 6,000+ apps', on:false},
  {n:'Stripe', i:'St', c:'#635bff', desc:'Payment links in WhatsApp', on:false},
];

/* ---------------- Render helpers ---------------- */
const $ = (s) => document.querySelector(s);
const el = (id) => document.getElementById(id);

function renderStats(target, data){
  el(target).innerHTML = data.map(s=>`
    <div class="card stat">
      <div class="ico ${s.ico}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${s.svg}</svg></div>
      <div class="val">${s.val}</div>
      <div class="lbl">${s.lbl}</div>
      ${s.trend?`<div class="trend ${s.dir}">${s.dir==='up'?'▲':'▼'} ${s.trend}</div>`:''}
    </div>`).join('');
}

function renderBars(target, data){
  el(target).innerHTML = data.map(d=>`
    <div class="bar-col"><div class="bar" style="height:0" data-h="${d.v}%"></div><div class="x">${d.x}</div></div>`).join('');
  requestAnimationFrame(()=> setTimeout(()=>{
    document.querySelectorAll(`#${target} .bar`).forEach(b=> b.style.height=b.dataset.h);
  },60));
}

function renderDonut(){
  const d = el('donut');
  d.style.background = `conic-gradient(#25D366 0 96.4%, #e2483d 96.4% 100%)`;
  el('donutLegend').innerHTML = donutSegs.map(s=>`
    <div class="legend-item"><span class="sw" style="background:${s.c}"></span>${s.l}<b>${s.v}%</b></div>`).join('');
}

function renderFunnel(){
  el('funnel').innerHTML = funnelData.map(f=>`
    <div class="funnel-row">
      <div class="funnel-bar" style="width:${f.w}%; background:linear-gradient(90deg, ${f.c}, ${f.c}cc)">${f.l}</div>
      <div class="meta">${f.v.toLocaleString()}</div>
    </div>`).join('');
}

function renderRecentCampaigns(){
  el('recentCampaigns').innerHTML = `
    <thead><tr><th>Campaign</th><th>Status</th><th>Sent</th><th>Read</th><th>Reply</th></tr></thead>
    <tbody>${recentCampaigns.map(c=>`
      <tr><td><b>${c.n}</b></td><td><span class="pill ${c.sc}">${c.s}</span></td><td>${c.sent}</td><td>${c.read}</td><td>${c.rep}</td></tr>`).join('')}</tbody>`;
}

function renderContactStats(){ renderStats('contactStats', contactStats); }

function renderContacts(){
  el('contactsTable').innerHTML = `
    <thead><tr><th>Contact</th><th>Phone</th><th>Segment</th><th>Source</th><th>Opt-in</th><th>Last active</th></tr></thead>
    <tbody>${contacts.map(c=>`
      <tr>
        <td><div class="cell-user"><div class="av-sm" style="background:${avColor(c.n)}">${initials(c.n)}</div><div><b>${c.n}</b></div></div></td>
        <td>${c.ph}</td>
        <td><span class="pill ${c.sc}">${c.seg}</span></td>
        <td>${c.src}</td>
        <td>${c.opt?'<span class="pill green">Opted-in</span>':'<span class="pill red">Out</span>'}</td>
        <td style="color:var(--text-mute)">${c.last}</td>
      </tr>`).join('')}</tbody>`;
}

function renderBroadcasts(){
  el('broadcastsTable').innerHTML = `
    <thead><tr><th>Campaign</th><th>Template</th><th>Audience</th><th>Status</th><th>Date</th><th></th></tr></thead>
    <tbody>${broadcasts.map(b=>`
      <tr>
        <td><b>${b.n}</b></td>
        <td><code style="font-size:12px;color:var(--wa-teal)">${b.tpl}</code></td>
        <td>${b.aud}</td>
        <td><span class="pill ${b.sc}">${b.s}</span></td>
        <td style="color:var(--text-mute)">${b.date}</td>
        <td><button class="btn btn-ghost btn-sm">View</button></td>
      </tr>`).join('')}</tbody>`;
}

function renderThreads(){
  el('threads').innerHTML = threads.map((t,i)=>`
    <div class="thread ${i===0?'active':''}" data-i="${i}">
      <div class="av-sm" style="background:${avColor(t.n)}">${initials(t.n)}</div>
      <div class="t-main">
        <div class="t-top"><b>${t.n}</b><span>${t.time}</span></div>
        <div class="t-prev">${t.prev}</div>
      </div>
      ${t.unread?`<div class="t-unread">${t.unread}</div>`:''}
    </div>`).join('');
  document.querySelectorAll('.thread').forEach(t=> t.onclick=()=>{
    document.querySelectorAll('.thread').forEach(x=>x.classList.remove('active'));
    t.classList.add('active');
  });
}

function renderMessages(){
  el('messages').innerHTML = messages.map(m=>{
    if(m.sep) return `<div class="day-sep">${m.sep}</div>`;
    return `<div class="msg ${m.d}">${m.t}<span class="time">${m.tm}</span></div>`;
  }).join('');
  el('messages').scrollTop = el('messages').scrollHeight;
}

function renderTemplates(){
  el('tplGrid').innerHTML = templates.map(t=>`
    <div class="tpl-card">
      <div class="tpl-head"><b>${t.n}</b><span class="pill ${t.sc}">${t.st}</span></div>
      <div class="tpl-preview">
        <div class="tpl-bubble">
          <div class="hd">${t.hd}</div>
          ${t.body}
          ${t.ft?`<div class="ft">${t.ft}</div>`:''}
          <div class="tpl-btns">${t.btns.map(b=>`<div class="tb">${b}</div>`).join('')}</div>
        </div>
      </div>
      <div class="tpl-foot"><span>${t.cat} · ${t.lang}</span><span>Edit</span></div>
    </div>`).join('');
}

function renderAnalytics(){
  renderStats('analyticsStats', analyticsStats);
  renderBars('campaignBars', campaignBars);
  el('rateRows').innerHTML = rateRows.map(r=>`
    <div style="margin-bottom:16px">
      <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:6px"><b>${r.l}</b><span style="color:var(--text-mute)">Read ${r.read}% · Reply ${r.rep}%</span></div>
      <div style="height:8px;background:#eef2f1;border-radius:5px;overflow:hidden;position:relative">
        <div style="position:absolute;inset:0;width:${r.read}%;background:linear-gradient(90deg,var(--wa-teal),var(--wa-green));border-radius:5px"></div>
      </div>
    </div>`).join('');
  el('analyticsTable').innerHTML = `
    <thead><tr><th>Campaign</th><th>Sent</th><th>Delivered</th><th>Read</th><th>Reply</th><th>Conversions</th></tr></thead>
    <tbody>${analyticsTable.map(a=>`
      <tr><td><b>${a.n}</b></td><td>${a.sent}</td><td>${a.del}</td><td>${a.read}</td><td>${a.rep}</td><td><span class="pill green">${a.conv}</span></td></tr>`).join('')}</tbody>`;
}

function renderWorkspaces(){
  el('wsList').innerHTML = workspaces.map(w=>`
    <div class="thread" style="border-radius:10px;border-bottom:none" onclick="selectWs('${w.n}','${w.i}','${w.c}')">
      <div class="av-sm" style="background:${w.c}">${w.i}</div>
      <div class="t-main"><div class="t-top"><b>${w.n}</b></div><div class="t-prev">${w.t}</div></div>
    </div>`).join('');
}
function selectWs(n,i,c){
  el('wsSwitch').querySelector('.ws-avatar').textContent = i;
  el('wsSwitch').querySelector('.ws-avatar').style.background = c;
  el('wsSwitch').querySelector('.ws-meta b').textContent = n;
  closeModal('wsModal');
}

function renderAgency(){
  renderStats('agencyStats', agencyStats);
  renderBars('agencyBars', agencyBars);
  el('agencyMrr').innerHTML = agencyMrr.map(f=>`
    <div class="funnel-row"><div class="funnel-bar" style="width:${f.w}%;background:linear-gradient(90deg,${f.c},${f.c}cc)">${f.l}</div><div class="meta">$${f.v.toLocaleString()}</div></div>`).join('');
  el('agencyTable').innerHTML = `
    <thead><tr><th>Client</th><th>Plan</th><th>Tier</th><th>Quality</th><th>Sent (30d)</th><th>MRR</th><th></th></tr></thead>
    <tbody>${agencyClients.map(c=>`
      <tr>
        <td><div class="cell-user"><div class="av-sm" style="background:${c.c}">${c.i}</div><b>${c.n}</b></div></td>
        <td><span class="pill gray">${c.plan}</span></td>
        <td><span class="pill ${c.tc}">${c.tier}</span></td>
        <td><span class="pill ${c.qc}">${c.qual}</span></td>
        <td>${c.sent}</td><td><b>${c.mrr}</b></td>
        <td><button class="btn btn-ghost btn-sm">Open</button></td>
      </tr>`).join('')}</tbody>`;
}
function renderLeadCapture(){
  renderStats('leadStats', leadStats);
  renderQR();
  el('leadTable').innerHTML = `
    <thead><tr><th>Lead</th><th>Source</th><th>Captured</th></tr></thead>
    <tbody>${leadTable.map(l=>`
      <tr><td><div class="cell-user"><div class="av-sm" style="background:${avColor(l.n)}">${initials(l.n)}</div><b>${l.n}</b></div></td><td><span class="pill teal">${l.src}</span></td><td style="color:var(--text-mute)">${l.t}</td></tr>`).join('')}</tbody>`;
}
function renderCtwa(){
  renderStats('ctwaStats', ctwaStats);
  renderBars('ctwaBars', ctwaBars);
  el('ctwaTable').innerHTML = `
    <thead><tr><th>Ad / link</th><th>Ref</th><th>Clicks</th><th>Conv.</th><th>Status</th></tr></thead>
    <tbody>${ctwaTable.map(c=>`
      <tr><td><b>${c.n}</b></td><td><code style="font-size:11.5px;color:var(--wa-teal)">${c.ref}</code></td><td>${c.clk}</td><td>${c.conv}</td><td><span class="pill ${c.sc}">${c.s}</span></td></tr>`).join('')}</tbody>`;
}
function renderIntegrations(){
  el('integrationGrid').innerHTML = integrations.map((g,i)=>`
    <div class="int-card">
      <div class="int-top"><div class="int-logo" style="background:${g.c}">${g.i}</div><b>${g.n}</b></div>
      <div class="desc">${g.desc}</div>
      <div class="int-foot">
        <span class="pill ${g.on?'green':'gray'}">${g.on?'Connected':'Not connected'}</span>
        <div class="switch ${g.on?'on':''}" data-i="${i}" onclick="this.classList.toggle('on')"></div>
      </div>
    </div>`).join('');
}
function renderQR(){
  let cells = '';
  for(let i=0;i<121;i++){ const on = ((i*73+17)%5<2) || [0,1,2,9,10,11,22,33,99,108,109,110,118,119,120].includes(i); cells += `<i class="${on?'':'off'}"></i>`; }
  el('qrBox').innerHTML = `<div class="qr">${cells}</div>`;
}
function copyLink(){ /* mock */ }

/* ---------------- Routing ---------------- */
const titles = {
  agency:['Agency Overview','All client workspaces, performance and revenue in one place'],
  leadcapture:['Lead Capture','Capture links, QR codes, forms and inbound lead routing'],
  ctwa:['Click-to-WhatsApp','Build trackable ad links that open WhatsApp conversations'],
  integrations:['Integrations','Connect your CRM, sheets, automation and payment tools'],
  dashboard:['Dashboard','Overview of WhatsApp performance across your workspace'],
  contacts:['Contacts','Manage your audience, segments and opt-in status'],
  campaigns:['Broadcasts','Create and schedule WhatsApp broadcast campaigns'],
  inbox:['Team Inbox','Shared WhatsApp inbox with AI assist & assignments'],
  templates:['Templates','Meta-approved message templates'],
  chatbot:['Chatbot Builder','Visual flow builder for automated conversations'],
  analytics:['Analytics','Campaign performance & conversion insights'],
};
function go(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  el('view-'+view).classList.add('active');
  document.querySelectorAll('.nav-item[data-view]').forEach(n=>n.classList.toggle('active', n.dataset.view===view));
  el('pageTitle').textContent = titles[view][0];
  el('pageSub').textContent = titles[view][1];
  const noCta = ['inbox','chatbot','integrations','leadcapture','ctwa'];
  el('topCta').style.display = noCta.includes(view) ? 'none' : 'inline-flex';
  el('sidebar').classList.remove('open');
  if(view==='dashboard'){ renderBars('weekBars', weekData); renderDonut(); }
  if(view==='analytics') renderAnalytics();
  if(view==='agency') renderAgency();
  if(view==='leadcapture') renderLeadCapture();
  if(view==='ctwa') renderCtwa();
  window.scrollTo(0,0);
}
document.addEventListener('click', e=>{
  const t = e.target.closest('[data-view]');
  if(t){ go(t.dataset.view); }
});

/* ---------------- Modals ---------------- */
function openModal(id){ el(id).classList.add('show'); }
function closeModal(id){ el(id).classList.remove('show'); }
document.querySelectorAll('.modal-back').forEach(m=> m.addEventListener('click', e=>{ if(e.target===m) m.classList.remove('show'); }));

/* ---------------- Inbox send ---------------- */
function sendMsg(){
  const inp = el('msgInput');
  if(!inp.value.trim()) return;
  const now = new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
  messages.push({d:'out', t:inp.value, tm:now});
  inp.value='';
  renderMessages();
  setTimeout(()=>{
    messages.push({d:'in', t:'Great, thank you! 🙏', tm:new Date().toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})});
    renderMessages();
  }, 1100);
}

/* ---------------- Init ---------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  renderStats('statRow', stats);
  renderBars('weekBars', weekData);
  renderDonut();
  renderFunnel();
  renderRecentCampaigns();
  renderContactStats();
  renderContacts();
  renderBroadcasts();
  renderThreads();
  renderMessages();
  renderTemplates();
  renderWorkspaces();
  renderIntegrations();

  el('sendBtn').onclick = sendMsg;
  el('msgInput').addEventListener('keydown', e=>{ if(e.key==='Enter') sendMsg(); });
  el('wsSwitch').onclick = ()=> openModal('wsModal');
  el('topCta').onclick = ()=> go('campaigns');
  el('menuToggle').onclick = ()=> el('sidebar').classList.toggle('open');
});
