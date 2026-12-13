/* EduAI website v2: renders every page from js/data.js, with product mock-ups from js/mocks.js.
   Hash routes: #home, #modules, #m-{id}, #ai, #a-{id}, #products, #p-{id}, #for-{role}, #learning, #whatsapp, #security, #go-live, #why, #faq, #demo */
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const timers = []; const later = (f, ms) => timers.push(setTimeout(f, ms)); const clearT = () => { timers.forEach(clearTimeout); timers.length = 0; };

/* Set this to your form endpoint (Formspree, Google Apps Script, your CRM) before launch. */
const FORM_ENDPOINT = '';

/* ---------- icons ---------- */
const P = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 4.5a3.5 3.5 0 010 7M18 14c2.2.6 3.5 2.8 3.5 6"/>',
  rupee: '<path d="M7 4h10M7 9h10M7 4c5 0 6.5 2.5 6.5 5S12 14 7 14l7 7"/>',
  check: '<rect x="3" y="4" width="18" height="17" rx="3"/><path d="M8 2v4M16 2v4M8 13.5l2.5 2.5L16 11"/>',
  exam: '<path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
  chat: '<path d="M21 12a8 8 0 01-11.6 7.1L4 20.5l1.4-4.9A8 8 0 1121 12z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 13h18"/>',
  door: '<path d="M4 21h16M6 21V4a1 1 0 011-1h10a1 1 0 011 1v17"/><circle cx="14.5" cy="12" r="1"/>',
  bus: '<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r=".8"/><circle cx="16" cy="14.5" r=".8"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5z"/><path d="M4 19.5A2.5 2.5 0 006.5 22H20v-5"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  bed: '<path d="M3 19V6M3 14h18v5M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="2"/>',
  cup: '<path d="M4 8h13v6a5 5 0 01-5 5H9a5 5 0 01-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 010 5H17M8 2v3M12 2v3"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 6-7"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
  layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/>',
  brain: '<path d="M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 003 3h1V4zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-3 3h-1V4z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  heart: '<path d="M12 20s-8-4.7-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 9c0 6.3-8 11-8 11z"/>',
  smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 007 0M9 9.5h.01M15 9.5h.01"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  school: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
  star: '<path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v3a6 6 0 01-12 0zM12 17v5"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  rocket: '<path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2M9 15l-3-3c1-4 4-8 9-9 2 0 3 1 3 3-1 5-5 8-9 9z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
  wifi: '<path d="M2 9a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0"/><circle cx="12" cy="19.5" r=".8"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'
};
const ic = n => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.star}</svg>`;
const chip = (n, c = '') => `<span class="ico ${c}">${ic(n)}</span>`;

/* ---------- lookups ---------- */
const M = Object.fromEntries(D.modules.map(m => [m.id, m]));
const A = Object.fromEntries(D.ai.map(a => [a.id, a]));
const PR = Object.fromEntries(D.products.map(p => [p.id, p]));
const R = Object.fromEntries(D.roles.map(r => [r.id, r]));
const GROUPS = [
  ['Academics', ['students', 'attendance', 'exams', 'timetable', 'library']],
  ['Operations', ['fees', 'admissions', 'transport', 'hostel', 'canteen', 'inventory', 'hr']],
  ['Engagement and platform', ['communication', 'parentapp', 'website', 'reports', 'multischool']]
];
const card1 = f => `<div class="vis">${f()}</div>`;
const appBox = () => `<div style="max-width:300px;margin:auto">${MK.app()}</div>`;
const intGrid = () => `<div class="g2" style="gap:12px">${PR.integrations.points.map(([a, b]) => `<div class="panel" style="padding:20px"><b style="font-family:var(--fh)">${esc(a)}</b><p class="mute" style="font-size:15px;margin-top:4px">${esc(b)}</p></div>`).join('')}</div>`;
const MODMOCK = { fees: () => card1(MK.receipt), attendance: () => card1(MK.att), exams: () => card1(MK.report), transport: () => card1(MK.bus), timetable: () => card1(MK.tt), canteen: () => card1(MK.wallet), admissions: () => card1(MK.pipe), reports: MK.dash, multischool: () => card1(MK.chains), website: MK.site, parentapp: appBox };
const AIMOCK = { academic: MK.concept, career: MK.radar, engagement: MK.gauge, health: MK.health, social: MK.social, wellbeing: MK.well };
const PRODMOCK = { 'admin-portal': MK.dash, 'eduai-app': appBox, 'school-page': MK.site, chains: () => card1(MK.chains), integrations: intGrid };
const ROLEMOCK = { 'for-principals': MK.dash, 'for-teachers': () => card1(MK.att), 'for-parents': appBox, 'for-students': () => card1(MK.tt) };
const ROLE_SHORT = { 'for-principals': 'principals', 'for-teachers': 'teachers', 'for-parents': 'parents', 'for-students': 'students' };

/* ---------- shared components ---------- */
const crumbs = list => `<nav class="crumbs" aria-label="Breadcrumb"><a href="#home">Home</a>${list.map(([h, t]) => h ? ` / <a href="#${h}">${esc(t)}</a>` : ` / <span>${esc(t)}</span>`).join('')}</nav>`;
const facts = f => `<div class="facts">${f.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div>`;
const hero = o => `<section class="hero"><div class="wrap g2">
  <div>${o.crumbs ? crumbs(o.crumbs) : ''}${o.kick ? `<span class="eyebrow">${o.kick}</span>` : ''}<h1>${o.title}</h1>${o.lede ? `<p class="lede">${o.lede}</p>` : ''}
  <div class="ctas">${o.ctas ?? '<a class="btn" href="#demo">Book a demo</a>'}</div>${o.facts ? facts(o.facts) : ''}</div>
  <div>${o.pic || ''}</div></div></section>`;
const centerHero = (cr, title, lede, extra = '') => `<section class="hero home"><div class="wrap">${crumbs(cr)}<h1 style="max-width:15ch">${title}</h1><p class="lede">${lede}</p>${extra}</div></section>`;
const tryS = (t, sub, html, cls = '', id = 'try') => `<section class="band ${cls}" id="${id}"><div class="wrap"><div class="tryh"><div><span class="pill t">Interactive · try it</span><h2 style="max-width:22ch">${esc(t)}</h2>${sub ? `<p class="lede">${esc(sub)}</p>` : ''}</div></div>${html}</div></section>`;
const ticks = arr => `<ul class="ticks">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const sh = (kick, title, lede, link, center) => `<div class="sh ${center ? 'center' : ''}"><div class="${link ? 'split' : ''}"><div>${kick ? `<span class="eyebrow">${kick}</span>` : ''}<h2>${title}</h2>${lede ? `<p class="lede">${lede}</p>` : ''}</div>${link || ''}</div></div>`;
const ctaBand = (t = 'See EduAI with your own school’s setup.', s = 'Tell us about your school. Our admin team will call you, show you a live demo and share a plan that fits your school.') =>
  `<section class="band tight"><div class="wrap"><div class="ctab"><h2>${t}</h2><p>${s}</p><div class="ctas"><a class="btn" href="#demo">Book a demo</a><a class="link" href="#go-live">How onboarding works</a></div></div></div></section>`;
const modCard = m => `<a class="card mcard" href="#m-${m.id}">${chip(m.icon)}<div><h3>${esc(m.name)}</h3><p>${esc(m.tag)}</p></div></a>`;
const aiCard = a => `<a class="card" href="#a-${a.id}"><div class="split">${chip(a.icon, 't')}<span class="pill t">${esc(a.phase)}</span></div><h3>${esc(a.name)}</h3><p>${esc(a.quote)}.</p><span class="link">Learn more</span></a>`;
const steps = (arr, id = '', cls = '') => `<ol class="steps ${cls}" ${id ? `id="${id}"` : ''}>${arr.map(([a, b]) => `<li ${cls ? 'tabindex="0"' : ''}><div><h3>${esc(a)}</h3>${b ? `<p>${esc(b)}</p>` : ''}</div></li>`).join('')}</ol>`;
const table = (heads, rows, id = '') => `<div class="scroll"><table class="tbl stack" ${id ? `id="${id}"` : ''}><thead><tr>${heads.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const faqItem = ([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`;
const tiles = (arr, c = '') => arr.map(([i, a, b]) => `<div class="card">${chip(i, c)}<h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('');

/* ---------- navigation ---------- */
const mi = (href, icon, t, s, c = '') => `<a class="mi" href="#${href}">${chip(icon, c)}<span><b>${esc(t)}</b><small>${esc(s)}</small></span></a>`;
const MENU = [
  { k: 'Products', html: () => `<div class="mg">${D.products.map(p => mi('p-' + p.id, p.icon, p.name, p.platform)).join('')}</div><div class="mfoot"><a class="link" href="#products">All products</a></div>` },
  { k: 'Modules', html: () => `<div class="mg" style="grid-template-columns:repeat(3,minmax(200px,1fr));gap:2px 8px">${GROUPS.map(([g, ids]) => `<div><p class="mgl">${g}</p>${ids.map(id => `<a class="mi" style="min-width:0;padding:7px 12px" href="#m-${id}"><b style="font-weight:500">${esc(M[id].name)}</b></a>`).join('')}</div>`).join('')}</div><div class="mfoot"><a class="link" href="#modules">All 17 modules</a></div>` },
  { k: 'AI', html: () => `<div class="mg" style="grid-template-columns:repeat(2,minmax(250px,1fr))">${D.ai.map(a => mi('a-' + a.id, a.icon, a.name, a.phase, 't')).join('')}</div><div class="mfoot"><a class="link" href="#ai">How EduAI uses AI</a></div>` },
  { k: 'For you', html: () => `<div class="mg">${D.roles.map(r => mi(r.id, r.icon, r.name, r.intro.split('.')[0] + '.', 'a')).join('')}${mi('learning', 'school', 'How children learn', 'Class 1 to 12, NEP 2020', 't')}</div>` },
  { k: 'Company', html: () => `<div class="mg">${mi('why', 'rocket', 'Why EduAI', 'What makes us different')}${mi('go-live', 'clock', 'Go live in an hour', 'How onboarding works')}${mi('whatsapp', 'chat', 'WhatsApp automation', '60+ automatic updates')}${mi('security', 'shield', 'Security and compliance', 'DPDP, RTE, UDISE+, CBSE')}${mi('faq', 'chat', 'FAQ', 'Questions schools ask')}</div>` }
];
$('#menu').innerHTML = MENU.map((m, i) => `<div><button class="top" aria-expanded="false" aria-controls="mega${i}">${m.k}<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">${P.down}</svg></button><div class="mega" id="mega${i}">${m.html()}</div></div>`).join('');
const closeMega = () => { $$('.top').forEach(b => b.setAttribute('aria-expanded', 'false')); $$('.mega').forEach(m => m.classList.remove('open')); };
$('#menu').addEventListener('click', e => { const b = e.target.closest('.top'); if (!b) return; const open = b.getAttribute('aria-expanded') === 'true'; closeMega(); if (!open) { b.setAttribute('aria-expanded', 'true'); $('#' + b.getAttribute('aria-controls')).classList.add('open'); } });
document.addEventListener('click', e => { if (!e.target.closest('.menu')) closeMega(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeMega(); setMob(false); } });

const mob = $('#mob'), burger = $('#burger');
mob.innerHTML = [['Products', D.products.map(p => `<a href="#p-${p.id}">${esc(p.name)}</a>`).join('') + '<a href="#products">All products</a>'], ['Modules', D.modules.map(x => `<a href="#m-${x.id}">${esc(x.name)}</a>`).join('') + '<a href="#modules">All 17 modules</a>'], ['AI', D.ai.map(a => `<a href="#a-${a.id}">${esc(a.name)}</a>`).join('') + '<a href="#ai">AI overview</a>'], ['For you', D.roles.map(r => `<a href="#${r.id}">${esc(r.name)}</a>`).join('') + '<a href="#learning">How children learn</a>']].map(([k, h]) => `<details><summary>${k}<span aria-hidden="true">+</span></summary>${h}</details>`).join('') +
  `<a class="single" href="#why">Why EduAI</a><a class="single" href="#go-live">Go live in an hour</a><a class="single" href="#whatsapp">WhatsApp automation</a><a class="single" href="#security">Security</a><a class="single" href="#faq">FAQ</a><a class="btn" href="#demo">Book a demo</a>`;
const setMob = open => { mob.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
burger.addEventListener('click', () => setMob(!mob.classList.contains('open')));

$('#fcols').innerHTML = `<div><a class="logo" href="#home"><span class="mark"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18V6.5l8 5 8-5V18" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="19.5" cy="4.5" r="2.6" fill="#F5A524"/></svg></span>EduAI</a><p style="margin-top:14px;max-width:32ch">The complete school platform for Indian schools, with AI that understands every child.</p></div>
<div><h4>Products</h4>${D.products.map(p => `<a href="#p-${p.id}">${esc(p.name)}</a>`).join('')}</div>
<div><h4>Modules</h4>${['students', 'fees', 'attendance', 'exams', 'admissions', 'transport'].map(id => `<a href="#m-${id}">${esc(M[id].name)}</a>`).join('')}<a href="#modules">All 17 modules</a></div>
<div><h4>AI</h4>${D.ai.map(a => `<a href="#a-${a.id}">${esc(a.name)}</a>`).join('')}</div>
<div><h4>For you</h4>${D.roles.map(r => `<a href="#${r.id}">${esc(r.name)}</a>`).join('')}<a href="#learning">How children learn</a></div>
<div><h4>Company</h4><a href="#why">Why EduAI</a><a href="#security">Security</a><a href="#go-live">Go live</a><a href="#whatsapp">WhatsApp</a><a href="#faq">FAQ</a><a href="#demo">Contact our team</a></div>`;

/* ---------- content ---------- */
const TRUST = [['shield', 'DPDP Act', 'Parental consent, encryption and deletion on request.'], ['user', 'APAAR and UDISE+', 'IDs tracked; government returns in one click.'], ['door', 'RTE Act', '25% quota, lottery and reimbursement tracking.'], ['exam', 'CBSE norms', 'Ratios, disclosures and 75% attendance alerts.'], ['rupee', 'GST and Tally', 'GST-ready receipts and Tally Prime sync.'], ['layers', 'State fee acts', 'Caps and notice periods for each state.'], ['heart', 'POCSO and POSH', 'Incident reporting and ICC tracking.'], ['lock', 'Audit trail', 'Every action logged and kept for three years.']];
const WHY = [['spark', 'Six AI services nobody else offers', 'Concept-level academic insight, career mapping, engagement, health, social skills and wellbeing.'], ['clock', 'Live on day one', 'Under an hour to set up, against weeks or months elsewhere.'], ['chat', 'WhatsApp-native', 'Meets parents where they already are, with 60+ automatic messages.'], ['shield', 'Indian rules built in', 'APAAR, UDISE+, RTE, DPDP, CBSE, state fee acts, GST and Tally.'], ['wifi', 'Works where India works', 'Offline mode, 2G-friendly app, SMS fallback and 12 languages.'], ['chart', 'Gets smarter every year', 'More data means better AI for your school and every school.']];
const ONBOARD = [['We add your school', 'School name, board, logo, admin name, phone and email. EduAI creates your secure space, an OTP-based admin account, the class structure for your board, a school code and your public school page.'], ['Your admin gets WhatsApp', 'A welcome with the admin login, school code and OTP. No passwords to remember.'], ['Confirm classes and sections', 'The setup wizard pre-fills your board’s structure. Adjust sections and capacities.'], ['Upload students and staff', 'Fill our Excel templates and upload. Duplicates and missing fields are flagged.'], ['Configure fees', 'Pick fee heads, set amounts and instalments, add concessions.'], ['Parents created automatically', 'Parent accounts from the phone numbers in your student list; siblings linked.'], ['Parents get WhatsApp', '“Your child is registered.” They download the app, enter the school code and log in with OTP.']];
const MARQ = ['CBSE', 'ICSE', 'IB', 'IGCSE', '30 state boards', 'APAAR ID', 'UDISE+', 'RTE Act', 'DPDP Act', 'NEP 2020', 'Tally Prime', 'UPI', 'WhatsApp Business', 'Razorpay', 'Cashfree', '12 Indian languages'];
const SECURITY = [['lock', 'Role-based access', 'Granular permissions; teachers see only their classes, parents only their children.'], ['shield', 'Encryption', 'AES-256 at rest and TLS 1.3 in transit.'], ['user', 'Parental consent', 'Digital consent captured at enrolment, under the DPDP Act.'], ['box', 'Right to deletion', 'Data deleted on request, with retention policies per data type.'], ['exam', 'Audit trail', 'Every action logged with who, what, when and device.'], ['globe', 'India-only servers', 'All data stays in India. Student data is never sold to third parties.'], ['check', 'Security audits', 'Annual security audits, with SOC 2 Type II readiness.'], ['wifi', 'Offline safe', 'Offline data syncs securely when back online.'], ['heart', 'Child safety', 'POCSO incident reporting and sensitive messages kept in-app.']];
const BENTO = [['attendance', 'w3', MK.att, 'Attendance in ten seconds.', 'Everyone present by default. Tap the absentees, and parents know by 9:30 AM.'], ['fees', 'w3', MK.receipt, 'Fees that collect themselves.', 'UPI, cards and cheques reconciled. GST-ready receipts on WhatsApp.'], ['exams', '', MK.report, 'Board-correct report cards.', 'CBSE, ICSE, state and NEP 2020, in each parent’s language.'], ['transport', '', MK.bus, 'Every bus, live.', 'Parents alerted five minutes before their stop.'], ['canteen', '', MK.wallet, 'A cashless, safe canteen.', 'Parent limits, and allergens blocked at the counter.']];

const pages = {};

/* Home hero video: "One morning, three people". Clips play in turn, muted, looping; a note pops up over each. */
const HV = [
  { id: 'amit', who: 'Amit', role: 'Student', time: '7:46 AM', note: ['Attendance', 'Amit arrived safely at 7:46 AM'], at: 2.4, pos: 'left:4%;top:20%' },
  { id: 'iyer', who: 'Mrs Iyer', role: 'Teacher', time: '9:02 AM', note: ['Attendance done', 'Class 6-B marked in 10 seconds'], at: 1.6, pos: 'right:calc(.45 * var(--bleed) + 2%);top:18%' },
  { id: 'priya', who: 'Priya', role: 'Parent', time: '10:15 AM', note: ['WhatsApp from school', '₹12,500 fees received · Homework: Maths sheet 4'], at: 2.2, pos: 'left:4%;bottom:20%' }
];
function hvInit() {
  const v = document.getElementById('hvV'), tabs = [...document.querySelectorAll('.hv-tabs button')], note = document.getElementById('hvNote');
  if (!v) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, SEG = 5;
  const nc = navigator.connection || {};
  const small = matchMedia('(max-width: 700px)').matches || nc.saveData || /2g|3g/.test(nc.effectiveType || '') || (nc.downlink && nc.downlink < 2);
  const tiny = nc.saveData || /2g/.test(nc.effectiveType || '') || (nc.downlink && nc.downlink < .8);
  const TIERS = ['media/hero.mp4', 'media/hero-sm.mp4', 'media/hero-xs.mp4'];
  let tier = tiny ? 2 : small ? 1 : 0;
  v.src = TIERS[tier];
  /* adaptive fallback: if the big file stalls during normal playback, continue from the same moment on the small file */
  let stallT = 0, seeking = false;
  v.addEventListener('seeking', () => { seeking = true; }); v.addEventListener('seeked', () => { seeking = false; });
  v.addEventListener('waiting', () => { if (seeking || v.currentTime < .2) return; clearTimeout(stallT); stallT = setTimeout(() => {
    if (v.readyState >= 3 || tier >= 2) return; const t = v.currentTime; v.src = TIERS[++tier]; v.addEventListener('loadedmetadata', () => { v.currentTime = t; play(); }, { once: true }); }, 1200); });
  v.addEventListener('playing', () => clearTimeout(stallT));
  let cur = -1, shown = false, visible = true, raf = 0;
  const show = i => { const c = HV[i]; note.querySelector('b').textContent = c.note[0]; note.querySelector('span').textContent = c.note[1]; note.style.cssText = c.pos; note.hidden = false; note.classList.remove('pop'); void note.offsetWidth; note.classList.add('pop'); };
  const seg = i => { cur = i; shown = false; note.hidden = true; tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i); t.querySelector('i').style.setProperty('--p', k < i ? 1 : 0); }); };
  /* one requestAnimationFrame loop instead of timeupdate: smooth progress, no layout work per video frame */
  const tick = () => { raf = 0; if (v.paused) return; const t = v.currentTime, i = Math.min(2, Math.floor(t / SEG)), local = t - i * SEG;
    if (i !== cur) seg(i);
    tabs[i].querySelector('i').style.setProperty('--p', Math.min(1, local / SEG));
    if (!shown && local >= HV[i].at) { shown = true; show(i); }
    raf = requestAnimationFrame(tick); };
  const play = () => { if (still || !visible || document.hidden) return; v.play().then(() => { if (!raf) raf = requestAnimationFrame(tick); }).catch(() => {}); };
  const pause = () => { v.pause(); if (raf) cancelAnimationFrame(raf); raf = 0; };
  tabs.forEach(t => t.onclick = () => { const i = +t.dataset.i; seg(i); v.currentTime = i * SEG + .01; if (still) show(i); else play(); });
  /* pause when the hero is off screen or the tab is hidden: frees the CPU for the rest of the page */
  new IntersectionObserver(es => { visible = es[0].isIntersecting; visible ? play() : pause(); }, { threshold: .15 }).observe(v);
  document.addEventListener('visibilitychange', () => document.hidden ? pause() : play());
  seg(0);
  if (still) { show(0); return; }
  v.addEventListener('canplay', play, { once: true }); play();
}

/* Home H3: platform dashboard preview */
const PFMOCK = { attendance: 'att', fees: 'receipt', exams: 'report', timetable: 'tt', admissions: 'pipe', transport: 'bus', canteen: 'wallet', parentapp: 'app', website: 'site', multischool: 'chains', reports: 'dash' };

function aiPane(i) { const a = D.ai[i]; return `<div class="aiscr">${AIMOCK[a.id]()}</div><div class="aitxt"><p class="aiq">${esc(a.quote)}.</p><p class="aiw">${esc(a.what)}</p><ul>${a.does.slice(0, 3).map(d => `<li>${esc(d)}</li>`).join('')}</ul><a class="link" href="#a-${a.id}">Learn about ${esc(a.name.toLowerCase())}</a></div>`; }
function aiInit() {
  const tabs = $$('.aitabs button'), pane = $('#aiPane'); if (!pane) return; let cur = 0, t = null;
  const show = (k, focus) => { cur = k; tabs.forEach((b, j) => { b.setAttribute('aria-selected', j === k); b.tabIndex = j === k ? 0 : -1; b.classList.remove('run'); }); pane.setAttribute('aria-labelledby', 'aiT' + k); pane.innerHTML = aiPane(k); pane.classList.remove('in'); void pane.offsetWidth; pane.classList.add('in'); if (focus) tabs[k].focus(); if (t) { void tabs[k].offsetWidth; tabs[k].classList.add('run'); } };
  const stop = () => { if (t) clearInterval(t); t = null; tabs.forEach(b => b.classList.remove('run')); };
  tabs.forEach((b, j) => { b.onclick = () => { stop(); show(j); }; b.onkeydown = e => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); stop(); show((cur + d + tabs.length) % tabs.length, true); } }; });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting && !t && !pane.dataset.done) { pane.dataset.done = 1; t = TOOLS.every(() => show((cur + 1) % tabs.length), 6000); tabs[cur].classList.add('run'); io.disconnect(); } }, { threshold: .4 });
    io.observe(pane); $('.aiband').addEventListener('pointerdown', stop, { once: true });
  }
}

const GRC = ['#F59E0B', '#0E8F7C', '#2251FF', '#7C3AED', '#DB2777'];
const GRIMG = [['1-foundational', 'Amit at six, building with wooden blocks beside a storybook'], ['2-preparatory', 'Amit at nine, reading a book with delight'], ['3-middle', 'Amit at eleven, showing a chart on his tablet'], ['4-secondary', 'Amit at fifteen, studying at his desk for the board exam'], ['5-senior', 'Amit at seventeen, holding a laptop and a certificate']];
function grInit() {
  const r = $('#grR'), box = $('#gr'), img = $('#grImg'); if (!r) return; let t = null, last = -1;
  GRIMG.forEach(([f]) => { new Image().src = 'media/grow/' + f + '.webp'; });
  const set = () => { const c = +r.value, k = D.stages.findIndex(st => c >= st.r[0] && c <= st.r[1]), s = D.stages[k];
    box.style.setProperty('--sc', GRC[k]); box.style.setProperty('--v', (c - 1) / 11);
    $('#grV').textContent = 'Class ' + c; r.setAttribute('aria-valuetext', 'Class ' + c + ', ' + s.name);
    $$('.grnums span').forEach((x, i) => x.classList.toggle('on', i + 1 === c));
    $$('.grsegs button').forEach((x, i) => x.setAttribute('aria-pressed', i === k));
    if (k !== last) { last = k; $('#grS').textContent = s.name; $('#grT').textContent = s.how; $('#grA').innerHTML = s.assess.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join(''); $('#grAI').textContent = s.ai;
      img.src = 'media/grow/' + GRIMG[k][0] + '.webp'; img.alt = GRIMG[k][1]; box.classList.remove('grsw'); void box.offsetWidth; box.classList.add('grsw'); } };
  const stop = () => { if (t) clearInterval(t); t = null; $('#grP').textContent = '▶'; $('#grP').setAttribute('aria-label', 'Play through the stages'); };
  const play = () => { if (t) return stop(); if (+r.value >= 12) r.value = 1; else r.value = +r.value + 1; set(); $('#grP').textContent = '❚❚'; $('#grP').setAttribute('aria-label', 'Pause');
    t = TOOLS.every(() => { if (+r.value >= 12) return stop(); r.value = +r.value + 1; set(); }, 1300); };
  r.addEventListener('input', () => { stop(); set(); });
  $('#grP').onclick = play;
  $('.grsegs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { stop(); r.value = b.dataset.c; set(); } });
  set();
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); r.value = 1; set(); setTimeout(() => { if (+r.value === 1 && !t) play(); }, 500); } }, { threshold: .5 });
    io.observe(box);
  }
}

const PXAPPROVE = () => `<div class="px" role="img" aria-label="Admin portal: today's approvals and fee collection"><div class="px-bar"><i></i><i></i><i></i><span>app.eduai.in/approvals</span></div><div class="px-body">
<div class="px-stats">${[['Fees collected today', '₹3.8L', '142 receipts'], ['Pending approvals', '3', 'oldest 2 hrs'], ['Defaulters reminded', '64', 'on WhatsApp']].map(([a, b, c]) => `<div><small>${a}</small><b>${b}</b><em>${c}</em></div>`).join('')}</div>
<p class="px-t">Waiting for you</p>${[['Leave request', 'Mrs Iyer · 2 days · sub assigned'], ['Fee concession', 'Amit Sourav · sibling 10%'], ['Purchase order', 'Science lab · ₹18,400']].map(([a, b]) => `<div class="px-row"><div><b>${a}</b><small>${b}</small></div><span>Approve</span></div>`).join('')}</div></div>`;
const PXINT = () => `<div class="pxi" role="img" aria-label="Works with Tally, payment gateways, WhatsApp, government portals and attendance devices"><span class="pxi-core">EduAI</span>${['Tally Prime', 'Razorpay', 'UPI', 'WhatsApp', 'UDISE+', 'CBSE', 'Paytm', 'Biometric', 'GPS', 'REST API'].map((x, i) => `<span style="--k:${i}">${x}</span>`).join('')}</div>`;
const PBENTO = [
  ['admin-portal', 'pt-a', 'The principal’s command centre. Every module, report and approval in one tab.', 'Principal, accountant, office staff · Web', PXAPPROVE],
  ['eduai-app', 'pt-b', 'One app for parents, teachers, students and drivers.', 'Android and iOS · works on 2G', () => MK.app()],
  ['school-page', 'pt-c', 'A modern website with online admissions and CBSE disclosures, always up to date.', 'Prospective parents · your own domain', () => MK.site()],
  ['chains', 'pt-d', 'Run every branch as one, and compare them side by side.', 'Owners and group management', () => MK.chains()],
  ['integrations', 'pt-e', 'Works with Tally, UPI, WhatsApp and government portals.', 'IT teams and partners · REST API', PXINT],
];

const RPEOPLE = {
  'for-principals': ['principal', 'Mr Sharma', 'Principal', 'I see the whole school before my first cup of tea.', '#2251FF'],
  'for-teachers': ['teacher', 'Mrs Iyer', 'Maths teacher', 'Attendance takes ten seconds. Marks go in from my phone.', '#0E8F7C'],
  'for-parents': ['parent', 'Priya Sourav', 'Parent', 'I know Amit reached school safely, without calling anyone.', '#F59E0B'],
  'for-students': ['student', 'Amit Sourav', 'Class 6-B', 'My plan tells me exactly what to practise tonight.', '#7C3AED'],
};

const RFSCREENS = [
  ['for-principals', () => `<div class="rf-scr rf-lap" aria-label="Principal's dashboard: students present goes from 1,247 to 1,248"><div class="rf-bar"><i></i><i></i><i></i><span>app.eduai.in</span></div><div class="rf-in">
    <small>Present today</small><b class="rf-big"><span class="rf-old">1,247</span><span class="rf-new">1,248</span></b><em class="rf-up">▲ 94.2% of 1,325</em>
    <div class="rf-mini">${['6-A 39/40', '6-B 37/38', '6-C 36/39'].map((x, i) => `<span class="${i === 1 ? 'rf-hit' : ''}">${x}</span>`).join('')}</div></div></div>`, 'The whole school updates live. No register to chase.'],
  ['for-teachers', () => `<div class="rf-scr rf-tab" aria-label="Teacher's class list: Amit marked present from the gate"><div class="rf-in"><small>Class 6-B · Period 1</small><b class="rf-h">Attendance</b>
    ${[['Aditi Rao', 1], ['Amit Sourav', 2], ['Ananya Das', 1], ['Arjun Mehta', 0]].map(([n, st]) => `<div class="rf-row ${st === 2 ? 'rf-hit' : ''}"><span>${n}</span><em class="${st ? 'p' : 'w'}">${st === 2 ? '<span class="rf-old">Waiting</span><span class="rf-new">Present · gate</span>' : st ? 'Present' : 'Waiting'}</em></div>`).join('')}</div></div>`, 'Marked present from the gate before class even starts.'],
  ['for-parents', () => `<div class="rf-scr rf-ph rf-lock" aria-label="Parent's phone notification: Amit arrived safely at 7:46 AM"><div class="rf-in"><p class="rf-clock">7:46</p><p class="rf-date">Monday, 12 January</p>
    <div class="rf-note"><div><b>EduAI · Greenfield School</b><small>now</small></div><p>Amit arrived safely at 7:46 AM.</p></div></div></div>`, 'Peace of mind, without calling the school.'],
  ['for-students', () => `<div class="rf-scr rf-ph" aria-label="Student's app: checked in, today's timetable and homework due"><div class="rf-in"><small>Good morning</small><b class="rf-h">Amit</b>
    <div class="rf-chk"><span class="rf-old">Not checked in</span><span class="rf-new">✓ Checked in 7:46</span></div>
    ${[['8:00', 'Maths · Mrs Iyer'], ['8:45', 'Science · Lab 2'], ['9:30', 'English']].map(([t, x]) => `<div class="rf-tt"><em>${t}</em><span>${x}</span></div>`).join('')}<div class="rf-hw">Due today: Maths sheet 4</div></div></div>`, 'His day, sorted: timetable and homework in one place.'],
];
function rfInit() {
  const box = $('#rf'); if (!box) return;
  const run = () => { box.classList.remove('go'); void box.offsetWidth; box.classList.add('go'); };
  $('#rfR').onclick = run;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { box.classList.add('go', 'still'); return; }
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: .45 }); io.observe(box);
}

const OBSTEPS = [
  [0, 'We set up your school', `<div class="ob-form">${[['School', 'Greenfield School'], ['Board', 'CBSE'], ['School code', '30412']].map(([a, b]) => `<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>`],
  [5, 'Your admin gets a WhatsApp login', `<div class="ob-wa"><b>EduAI</b>Welcome, Mr Sharma! Your admin login is ready: eduai.in/l/9XK2<i>9:05 AM</i></div>`],
  [15, 'Guided wizard: upload your Excel', `<div class="ob-wiz"><p class="ob-file">students.xlsx · staff.xlsx</p>${['Classes', 'Students', 'Staff', 'Fees'].map(x => `<div><span>${x}</span><em>✓</em></div>`).join('')}<span class="ob-bar"><i></i></span></div>`],
  [45, 'Parent accounts are created', `<div class="ob-cnt"><b id="obN">0</b><small>parent accounts created</small><p>Linked to each child, class and fee plan</p></div>`],
  [55, 'Parents get the app', `<div class="ob-ph"><span class="ob-live">Your school is live</span><div class="ob-msg"><b>Greenfield School</b>Welcome to EduAI. Tap to see Amit's attendance, homework and fees.</div></div>`],
];
function obInit() {
  const box = $('#ob'); if (!box) return; const steps = $$('.ob-s'), times = [0, 5, 15, 45, 55]; let tm = [];
  const count = () => { const n = $('#obN'); let v = 0; const go = () => { v = Math.min(1325, v + 53); n.textContent = v.toLocaleString('en-IN'); if (v < 1325) tm.push(setTimeout(go, 28)); }; go(); };
  const at = k => { steps.forEach((s, i) => s.classList.toggle('on', i <= k)); steps.forEach((s, i) => s.classList.toggle('now', i === k)); $('#obT').textContent = times[k]; $('#obFill').style.width = (k / 4 * 100) + '%'; if (k === 3) count(); if (k === 4) box.classList.add('done'); const ol = $('.ob-steps'); if (ol.scrollWidth > ol.clientWidth + 4 && !ol.dataset.touched) ol.scrollTo({ left: steps[k].offsetLeft - 20, behavior: 'smooth' }); };
  const run = () => { tm.forEach(clearTimeout); tm = []; box.classList.remove('done'); $('#obN').textContent = '0'; steps.forEach(s => s.classList.remove('on', 'now')); [0, 1, 2, 3, 4].forEach(k => tm.push(setTimeout(() => at(k), 400 + k * 1100))); };
  $('#obR').onclick = () => { delete $('.ob-steps').dataset.touched; run(); };
  $('.ob-steps').addEventListener('touchstart', e => { e.currentTarget.dataset.touched = 1; }, { passive: true });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { at(4); $('#obN').textContent = '1,325'; steps.forEach(s => s.classList.remove('now')); return; }
  const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { io.disconnect(); run(); } }, { threshold: .4 }); io.observe(box);
}

function crInit() {
  const box = $('#cr'); if (!box) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { box.classList.add('go', 'still'); return; }
  const n = $('#crN'); n.textContent = '0';
  const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); box.classList.add('go'); TRUST.forEach((_, i) => setTimeout(() => { n.textContent = i + 1; }, 300 + i * 180)); }, { threshold: .35 }); io.observe(box);
}

const FQCATS = [['Getting started', [0, 1, 2, 4]], ['Data and safety', [5, 6, 7]], ['Features', [3, 8, 9]]];
function fqInit() {
  const list = $('.fq-list'); if (!list) return; const items = $$('details', list);
  const show = c => { $$('.fq-chips button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === c)); let first = true; items.forEach(d => { const on = +d.dataset.c === c; d.hidden = !on; d.open = on && first; if (on) first = false; }); };
  $('.fq-chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(+b.dataset.c); });
  show(0);
}
function pfPane(id) {
  const m = M[id], k = PFMOCK[id];
  const screen = k ? MK[k]() : `<div class="pf-flow"><p class="pf-k">How it works</p><ol>${(m.flow || []).slice(0, 4).map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol></div>`;
  const wa = (m.wa || [])[0];
  return `<div class="pf-head"><div><h3>${esc(m.name)}</h3><p>${esc(m.tag)}</p></div><a class="btn sm" href="#m-${id}">Open module</a></div>
  <div class="pf-grid"><div class="pf-screen">${screen}</div>
  <div class="pf-info"><p class="pf-k">What it covers</p><ul class="pf-list">${m.groups.slice(0, 4).map(g => `<li>${esc(g.t)}</li>`).join('')}</ul>
  ${wa ? `<p class="pf-k">Parents get on WhatsApp</p><div class="pf-wa"><small>${esc(wa[0])}</small>${esc(wa[1])}</div>` : ''}
  ${m.rules && m.rules.length ? `<p class="pf-k">Rules handled</p><div class="pf-rules">${[...new Map(m.rules.map(r => [r[0], r])).values()].slice(0, 3).map(r => `<span title="${esc(r[1])}">${esc(r[0])}</span>`).join('')}</div>` : ''}</div></div>`;
}
function pfInit() {
  const side = document.querySelector('.pf-side'); if (!side) return;
  side.addEventListener('click', e => { const b = e.target.closest('button[data-id]'); if (!b) return;
    side.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    const main = document.getElementById('pfMain'); main.innerHTML = pfPane(b.dataset.id); main.classList.remove('in'); void main.offsetWidth; main.classList.add('in');
    document.getElementById('pfUrl').textContent = 'app.eduai.in/' + b.dataset.id; });
}

/* Home */
pages.home = () => `
<section class="hero hv-hero"><div class="wrap hv-grid">
<div class="hv-copy"><a class="chipline" href="#ai"><b>AI</b>Six AI services that understand every child</a>
<h1>Run your whole school. Understand every child.</h1>
<p class="lede">One app for fees, attendance, exams and parents, with AI that spots who needs help.</p>
<ul class="hv-facts"><li>17 modules</li><li>6 AI services</li><li>WhatsApp updates for parents</li></ul>
<div class="ctas"><a class="btn" href="#demo">Book a demo</a><a class="link" href="#modules">Explore the platform</a></div></div>
<div class="hv">
  <div class="hv-box"><div class="hv-stage"><video class="hv-v on" id="hvV" poster="media/hero-amit.jpg" muted playsinline loop preload="auto" aria-hidden="true" disablepictureinpicture></video></div>
    <div class="nw hv-note" id="hvNote" hidden><b></b><span></span></div></div>
  <div class="hv-tabs" role="tablist" aria-label="One morning with EduAI">${HV.map((c, i) => `<button role="tab" aria-selected="${!i}" data-i="${i}"><i style="--p:0"></i><b>${c.who}</b><span>${c.role} · ${c.time}</span></button>`).join('')}</div>
</div></div></section>

<section class="band h2band"><div class="wrap"><div class="ostats">${[['oc1', '10 sec', 'to take attendance', 'One tap per class, and parents are told straight away.'], ['oc2', '<1 hr', 'from sign-up to live', 'Upload your student list and you are running today.'], ['oc3', '60+', 'WhatsApp updates, sent for you', 'Fees, attendance, homework and results reach parents automatically.'], ['oc4', '12', 'Indian languages', 'Parents read every message in the language they prefer.']].map(([c, a, b, d]) => `<div class="ost ${c}" title="${esc(d)}"><b>${esc(a)}</b><strong>${esc(b)}</strong></div>`).join('')}</div>
<p class="marqt" style="margin-top:36px">Built for Indian boards, laws and the tools schools already use</p><div class="marq" aria-label="Built for"><div>${[0, 1].map(() => MARQ.map(b => `<span>${b}</span>`).join('')).join('')}</div></div></div></section>

<section class="band grey pfband"><div class="wrap">${sh('The platform', 'Everything a school runs on. In one place.', 'Pick any module to see the screen your staff will use.', '', true)}
<div class="pf" role="region" aria-label="EduAI admin portal preview">
  <div class="pf-bar"><i></i><i></i><i></i><span id="pfUrl">app.eduai.in/attendance</span></div>
  <div class="pf-body">
    <nav class="pf-side" aria-label="Modules"><div class="pf-logo"><span class="pf-lg"><svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18V6.5l8 5 8-5V18" stroke="#fff" stroke-width="3" fill="none" stroke-linejoin="round" stroke-linecap="round"/><circle cx="19.5" cy="4.5" r="2.6" fill="#F5A524"/></svg></span>EduAI</div>${GROUPS.map(([g, ids]) => `<p class="pf-g">${g}</p>${ids.map(id => `<button type="button" data-id="${id}" aria-pressed="${id === 'attendance'}">${ic(M[id].icon)}<span>${esc(M[id].name)}</span></button>`).join('')}`).join('')}</nav>
    <div class="pf-main" id="pfMain" aria-live="polite">${pfPane('attendance')}</div>
  </div>
</div>
<p class="pf-foot">17 modules, one database. <a class="link" href="#modules">See all modules in detail</a></p></div></section>

<section class="band dayband"><div class="wrap">${sh('A day with EduAI', 'From the first bus to tonight’s homework.', 'Tap a time, or press play. The phone shows what Amit’s parents see.')}
<div class="drail"><button class="btn sm" id="dayP" type="button">▶ Play the day</button>
<div class="dtrack"><span class="dfill" id="dayFill"></span><ol id="dayL">${D.day.map((d, i) => `<li><button aria-pressed="false" data-i="${i}" aria-label="${esc(d.t)}, ${esc(d.who)}"><i></i><time>${esc(d.t.replace(' ', '\u00a0'))}</time><span>${esc(d.who)}</span></button></li>`).join('')}</ol></div></div>
<div class="dgrid"><div class="dcard" aria-live="polite"><img class="dimg" id="dayImg" src="media/day/04-marks.webp" width="560" height="700" alt="" decoding="async">
  <div class="dtop"><span id="dayIco"></span><b id="dayWho"></b><small id="dayN"></small></div>
  <p class="dtime" id="dayT"></p>
  <p class="ddesc" id="dayD"></p>
  <div class="dfoot"><div class="dnav"><button type="button" id="dayPrev" aria-label="Previous moment">‹</button><button type="button" id="dayNext" aria-label="Next moment">›</button></div><a class="link" id="dayM" href="#modules">Open module</a></div>
</div>
<div class="dside"><div class="phone dphone"><div class="mk ap dapp" aria-label="EduAI parent app showing today's updates about Amit">
<div class="sb"><span id="dayClock">10:30</span><span>●●● 5G</span></div>
<div class="ah"><i class="av">A</i><div><small id="dayHi">Good morning, Priya</small><b>Amit · Class 6-B</b></div></div>
<div class="dfeed" id="dayF" aria-live="polite"></div>
<div class="tb" id="dayTb">${['Home', 'Learning', 'Bus', 'Fees', 'Chat'].map((x, i) => `<span${i ? '' : ' class="on"'}><i></i>${x}</span>`).join('')}</div></div></div>
<p class="note" style="text-align:center;margin-top:14px">The EduAI parent app. Parents without the app get the same updates on WhatsApp.</p></div></div></div></section>

<section class="band aiband" aria-labelledby="aiH"><div class="wrap">
<div class="aihead"><div><span class="eyebrow">EduAI intelligence</span><h2 id="aiH">AI that knows every child.</h2></div><p>Six AI services read the marks, attendance and activity your school already records, and tell you which child needs help and why. Private by design.</p></div>
<div class="aitabs" role="tablist" aria-label="AI services">${D.ai.map((a, i) => `<button role="tab" id="aiT${i}" aria-controls="aiPane" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}" data-i="${i}">${ic(a.icon)}<span>${esc(a.name)}</span><i></i></button>`).join('')}</div>
<div class="aipane" id="aiPane" role="tabpanel" aria-labelledby="aiT0">${aiPane(0)}</div>
<div class="aifoot"><a class="btn light" href="#ai">How EduAI uses AI</a><span>Consent first. Data stays in India. Wellbeing insights go only to trained counsellors.</span></div>
</div></section>

<section class="band grband" aria-labelledby="grH"><div class="wrap">
<div class="aihead grhead"><div><span class="eyebrow">NEP 2020 and CBSE</span><h2 id="grH">Built around how children actually learn.</h2></div><p>From play in Class 1 to stream choices in Class 11, EduAI changes with each stage, the way NEP 2020 and CBSE describe it. Drag to watch Amit grow.</p></div>
<div class="gr" id="gr" style="--sc:#2251FF">
  <div class="grstage">
    <div class="grpic"><span class="grblob"></span><img id="grImg" src="media/grow/3-middle.webp" alt="" width="400" height="640" decoding="async"></div>
    <div class="grtxt" aria-live="polite">
      <div class="grtop"><b class="grclass" id="grV">Class 6</b><span class="grpill" id="grS"></span></div>
      <p class="grhow" id="grT"></p>
      <p class="grlab">How children are assessed</p><ul class="grlist" id="grA"></ul>
      <div class="grai"><span>AI</span><p id="grAI"></p></div>
    </div>
  </div>
  <div class="grtrack">
    <button class="grplay" id="grP" type="button" aria-label="Play through the stages">▶</button>
    <div class="grrail">
      <div class="grnums" aria-hidden="true">${[...Array(12)].map((_, i) => `<span style="--i:${i}">${i + 1}</span>`).join('')}</div>
      <input class="grrange" id="grR" type="range" min="1" max="12" value="6" aria-label="Class" aria-valuetext="Class 6">
      <div class="grsegs">${D.stages.map(st => `<button type="button" data-c="${st.r[0]}" style="--a:${st.r[0]};--b:${st.r[1]}">${esc(st.name.split(' (')[0])}</button>`).join('')}</div>
    </div>
  </div>
</div>
</div></section>

<section class="band grey prband"><div class="wrap">${sh('Products', 'Five products. One connected school.', '', `<a class="link" href="#products">All products</a>`)}
<div class="pb">${PBENTO.map(([id, cls, line, who, vis]) => `<a class="pt ${cls}" href="#p-${id}"><div class="pt-h">${chip(PR[id].icon)}<div><h3>${esc(PR[id].name)}</h3><p>${esc(line)}</p><small>${esc(who)}</small></div></div><div class="pt-v">${vis()}</div><span class="pt-go" aria-hidden="true">›</span></a>`).join('')}</div>
</div></section>

<section class="band rpband" aria-labelledby="rfH"><div class="wrap">
${sh('For everyone in school', 'One moment, four screens.', '7:46 AM. Amit taps his ID card at the school gate. A second later, this is what each person sees.', '', true)}
<div class="rfx" id="rf">
  <div class="rf-moment"><span class="rf-dot"></span><b>7:46 AM</b><span>Amit taps in at the school gate</span><button type="button" class="rf-replay" id="rfR">Replay</button></div>
  <div class="rf-line" aria-hidden="true"><i></i></div>
  <div class="rf-grid">${RFSCREENS.map(([id, screen, line], i) => { const [img, who, role, , c] = RPEOPLE[id]; return `<article class="rf-col" style="--c:${c};--d:${i}">
    <div class="rf-who"><span class="rf-av" style="background-image:url(media/roles/${img}.webp)" role="img" aria-label="${esc(who)}"></span><div><b>${esc(who)}</b><small>${esc(role)}</small></div></div>
    ${screen()}
    <p class="rf-txt">${esc(line)}</p><a class="link" href="#${id}">EduAI for ${esc(ROLE_SHORT[id])}</a></article>`; }).join('')}</div>
</div></div></section>

<section class="band grey obband" aria-labelledby="obH"><div class="wrap">
<div class="aihead obhead"><div><span class="eyebrow">Onboarding</span><h2 id="obH">From sign-up to live in under an hour.</h2></div><p>No months-long implementation and no IT team. Your admin follows a guided wizard, and parents get their login on WhatsApp the same day.</p></div>
<div class="ob" id="ob">
  <div class="ob-top"><div class="ob-clock" aria-hidden="true"><span id="obT">0</span><small>min</small></div><div class="ob-rail"><i id="obFill"></i></div><button type="button" class="rf-replay" id="obR">Replay</button></div>
  <ol class="ob-steps">${OBSTEPS.map(([t, h, vis], i) => `<li class="ob-s" style="--d:${i}"><p class="ob-t">${t === 0 ? 'Start' : t + ' min'}</p><h3>${esc(h)}</h3><div class="ob-v">${vis}</div></li>`).join('')}</ol>
  <div class="ob-foot"><ul>${['Excel templates for students, staff and fees', 'No IT team needed', 'Hindi and English for parents'].map(x => `<li>${x}</li>`).join('')}</ul><a class="link" href="#go-live">See how onboarding works</a></div>
</div></div></section>

<section class="band crband"><div class="wrap">${sh('Trust', 'Compliance built in. Data that stays in India.', '', `<a class="link" href="#security">Security and compliance</a>`)}
<div class="cr" id="cr">
  <div class="cr-sec"><div class="cr-shield" aria-hidden="true"><svg viewBox="0 0 120 140"><defs><linearGradient id="crg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4C74FF"/><stop offset="1" stop-color="#1638C9"/></linearGradient></defs><path d="M60 6l48 18v38c0 32-21 56-48 70C33 118 12 94 12 62V24z" fill="url(#crg)"/><path d="M60 18l36 13.5V62c0 24-15.5 42.5-36 53.5C39.5 104.5 24 86 24 62V31.5z" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="2"/><path d="M40 68l14 14 28-30" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <p class="cr-k">Your school's data</p><h3>Stored in India. Encrypted. Logged.</h3>
    <ul>${[['Data region', 'India'], ['Encryption at rest', 'AES-256'], ['Encryption in transit', 'TLS 1.3'], ['Parental consent', 'DPDP Act'], ['Audit log', 'Every action, 3 years']].map(([a, b]) => `<li><span>${a}</span><b>${b}</b></li>`).join('')}</ul></div>
  <div class="cr-rep"><div class="cr-head"><div><p class="cr-k">Compliance report</p><h3>Greenfield School</h3><small>Indian laws and board rules, built into the software</small></div>
    <div class="cr-ring" aria-label="8 of 8 handled"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="27" fill="none" stroke="#E6F5F2" stroke-width="7"/><circle class="cr-arc" cx="32" cy="32" r="27" fill="none" stroke="#0E8F7C" stroke-width="7" stroke-linecap="round" pathLength="100" transform="rotate(-90 32 32)"/></svg><b><span id="crN">8</span>/8</b><small>handled</small></div></div>
    <ol class="cr-rows">${TRUST.map(([icon, law, d], i) => `<li style="--i:${i}">${chip(icon)}<div><b>${esc(law)}</b><span>${esc(d)}</span></div><em>Handled</em></li>`).join('')}</ol></div>
</div></div></section>

<section class="band grey fqband" aria-labelledby="fqH"><div class="wrap fq">
<aside class="fq-help"><span class="eyebrow">FAQ</span><h2 id="fqH">Questions schools ask.</h2>
  <div class="fq-card"><div class="fq-avs">${['principal', 'teacher', 'parent'].map(n => `<span style="background-image:url(media/roles/${n}.webp)"></span>`).join('')}</div>
  <h3>Didn’t find your question?</h3><p>Ask us on the demo call. We answer every question, including pricing for your school.</p>
  <div class="ctas"><a class="btn light" href="#demo">Book a demo</a><a class="link" href="#faq">All questions</a></div></div></aside>
<div class="fq-main"><div class="fq-chips" role="group" aria-label="Filter questions">${FQCATS.map(([c], i) => `<button type="button" data-c="${i}" aria-pressed="${i === 0}">${esc(c)}</button>`).join('')}</div>
  <div class="faq fq-list">${D.faq.map((f, i) => `<details data-c="${FQCATS.findIndex(c => c[1].includes(i))}"${i === 0 ? ' open' : ''}><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join('')}</div></div>
</div></section>
${ctaBand()}`;
pages.home.init = () => {
  hvInit();
  pfInit(); aiInit(); rfInit(); obInit(); crInit(); fqInit();
  /* a day with EduAI: tap or play */
  const btns = $$('#dayL button'), feed = $('#dayF'), play = $('#dayP'); let cur = 0, t = null;
  const set = k => { cur = k; btns.forEach((b, i) => b.setAttribute('aria-pressed', i === k)); $('#dayFill').style.setProperty('--p', k / (D.day.length - 1)); const mm = M[D.day[k].mod];
    const DIMG = [['01-bus', 'Amit and his mother Priya at the bus stop as the school bus arrives'], ['02-gate', 'Amit taps his ID card at the school gate'], ['03-class', 'Mrs Iyer marks attendance on a tablet in class'], ['04-marks', 'Mrs Iyer enters marks on her phone in the staff room'], ['05-canteen', 'Amit taps his ID card to pay at the canteen'], ['06-lab', 'Amit pours a solution in the science lab'], ['07-library', 'Amit holds a book just issued from the library'], ['08-sports', 'Amit running on the sports track'], ['09-dropoff', 'Amit steps off the school bus and waves to his mother'], ['10-homework', 'Amit does homework at home while Priya checks the app']];
    const di = $('#dayImg'), [f, alt] = DIMG[k]; if (!di.src.endsWith(f + '.webp')) { di.classList.remove('in'); di.src = 'media/day/' + f + '.webp'; di.alt = alt; requestAnimationFrame(() => di.classList.add('in')); }
    [k + 1, k - 1].forEach(j => { if (DIMG[j]) new Image().src = 'media/day/' + DIMG[j][0] + '.webp'; });
    $('#dayIco').innerHTML = chip(mm.icon); $('#dayWho').textContent = D.day[k].who; $('#dayN').textContent = (k + 1) + ' of ' + D.day.length; $('#dayT').textContent = D.day[k].t; $('#dayD').textContent = D.day[k].d;
    const now = D.day[k], prev = D.day.slice(Math.max(0, k - 4), k).reverse();
    feed.innerHTML = `<div class="h1c dnow"><small>${esc(now.who)} · ${esc(now.t)}</small><b>${esc(now.msg)}</b></div>${prev.length ? `<p class="dlab">Earlier today</p>` : ''}${prev.map(d => `<div class="c1 dold"><small>${esc(d.who)} · ${esc(d.t)}</small><b>${esc(d.msg)}</b></div>`).join('')}`;
    const h = parseInt(now.t), pm = /PM/.test(now.t), hr = pm && h !== 12 ? h + 12 : h;
    $('#dayHi').textContent = (hr < 12 ? 'Good morning' : hr < 17 ? 'Good afternoon' : 'Good evening') + ', Priya';
    $('#dayClock').textContent = now.t.replace(/ ?[AP]M/, '');
    const tab = { transport: 2, fees: 3, canteen: 3, exams: 1, library: 1, parentapp: 1 }[now.mod] || 0;
    $$('#dayTb span').forEach((x, i) => x.classList.toggle('on', i === tab)); const m = M[D.day[k].mod]; $('#dayM').href = '#m-' + m.id; $('#dayM').textContent = 'Open ' + m.name.toLowerCase(); };
  const halt = () => { if (t) clearInterval(t); t = null; play.textContent = '▶ Play the day'; };
  $('#dayL').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { halt(); set(+b.dataset.i); } });
  $('#dayPrev').onclick = () => { halt(); set((cur - 1 + D.day.length) % D.day.length); };
  $('#dayNext').onclick = () => { halt(); set((cur + 1) % D.day.length); };
  play.addEventListener('click', () => { if (t) return halt(); play.textContent = '❚❚ Pause'; set(cur >= D.day.length - 1 ? 0 : cur + 1); t = TOOLS.every(() => { if (cur >= D.day.length - 1) return halt(); set(cur + 1); }, 2600); });
  set(3);
  /* module filter */
  /* growth slider */
  grInit();

};

/* Modules index */
pages.modules = () => `${centerHero([[null, 'Modules']], 'Seventeen modules, built around Indian rules.', 'RTE, UDISE+, APAAR, CBSE norms, state fee acts, GST and court rulings on fees are part of the product, not an afterthought. Every module feeds one database, so nothing is entered twice.',
  `<div class="ctas"><label class="search" for="mq" style="flex:1">${ic('search')}<input id="mq" type="search" placeholder="Search features: TC, UPI, biometric, RTE…" autocomplete="off"></label></div><p class="note" id="mqN" style="margin-top:12px;min-height:1.4em"></p>`)}
<section class="band" style="padding-top:0"><div class="wrap">${GROUPS.map(([g, ids]) => `<div class="mgrp" style="margin-top:48px"><h2 style="font-size:28px;margin-bottom:22px">${g}</h2><div class="g3">${ids.map(id => modCard(M[id])).join('')}</div></div>`).join('')}</div></section>${ctaBand()}`;
pages.modules.init = () => {
  $('#mq').addEventListener('input', e => {
    const q = e.target.value.toLowerCase().trim(); let n = 0;
    $$('.mcard').forEach(c => { const m = M[c.getAttribute('href').slice(3)]; const hit = !q || [m.name, m.tag, m.intro, ...m.groups.flatMap(g => [g.t, ...g.i])].join(' ').toLowerCase().includes(q); c.style.display = hit ? '' : 'none'; n += hit; });
    $$('.mgrp').forEach(g => g.style.display = $$('.mcard', g).some(c => c.style.display !== 'none') ? '' : 'none');
    $('#mqN').textContent = q ? (n ? `${n} module${n > 1 ? 's' : ''} match “${e.target.value}”.` : `No module mentions “${e.target.value}”. Ask us on the demo call.`) : '';
  });
};

/* Module detail */
const modPage = m => {
  const i = D.modules.indexOf(m), prev = D.modules[(i + 16) % 17], next = D.modules[(i + 1) % 17];
  const nf = m.groups.reduce((k, g) => k + g.i.length, 0);
  const pic = MODMOCK[m.id] ? MODMOCK[m.id]() : MK.wa(m.wa.slice(0, 4));
  const tool = m.demo !== 'flow' && TOOLS.MOD[m.demo];
  return `${hero({ crumbs: [['modules', 'Modules'], [null, m.name]], kick: 'Module', title: esc(m.name), lede: esc(m.intro), ctas: '<a class="btn" href="#demo">Book a demo</a><a class="link" href="#modules">All modules</a>', pic, facts: [[String(nf), 'features'], [String(m.wa.length), 'WhatsApp updates'], [String(m.rules.length), 'rules built in']] })}
<nav class="subnav" aria-label="On this page"><div class="wrap">${[...(tool ? [['try', 'Try it']] : []), ['features', 'Features'], ['how', 'How it works'], ['messages', 'WhatsApp'], ['rules', 'Compliance']].map(([a, b]) => `<button data-jump="${a}">${b}</button>`).join('')}</div></nav>
${tool ? tryS(tool.t, tool.s, tool.h(m), 'grey') : ''}
<section class="band" id="features"><div class="wrap">${sh('', `Everything inside ${esc(m.name.toLowerCase())}.`, esc(m.tag))}
<div class="fg">${m.groups.map(g => `<div class="card"><h3>${esc(g.t)}<small>${g.i.length}</small></h3>${ticks(g.i)}</div>`).join('')}</div></div></section>
<section class="band grey" id="how"><div class="wrap"><div class="tryh"><div>${tool ? '' : '<span class="pill t">Interactive · try it</span>'}<h2>How it works.</h2><p class="lede">Press play, or tap any step, to watch the workflow and the WhatsApp messages it sends.</p></div><button class="btn" id="flP" type="button">▶ Play</button></div>
<div class="g2 top-a">${steps(m.flow, 'fl', 'click')}<div>${MK.wa([], 'flF', 'Greenfield School')}</div></div></div></section>
<section class="band" id="messages"><div class="wrap g2 top-a"><div>${sh('', 'What parents receive.', 'Sent automatically on WhatsApp the moment something happens, with SMS fallback for families without smartphones.')}${table(['Trigger', 'Message'], m.wa.map(([a, b]) => [esc(a), esc(b)]))}<p class="note" style="margin-top:12px">Sample names, amounts and dates.</p></div>${MK.wa(m.wa.slice(-4))}</div></section>
<section class="band grey" id="rules"><div class="wrap">${sh('', 'The rules it follows for you.', '', `<a class="link" href="#security">Every rule across EduAI</a>`)}
${table(['Rule', 'Requirement', 'How EduAI handles it'], m.rules.map(r => r.map(esc)))}</div></section>
<section class="band tight"><div class="wrap pn"><a class="card" href="#m-${prev.id}"><small>← Previous</small><b>${esc(prev.name)}</b></a><a class="card" href="#m-${next.id}"><small>Next →</small><b>${esc(next.name)}</b></a></div></section>${ctaBand()}`;
};
const player = (listSel, btnSel, label, gap) => {
  const li = $$(listSel + ' li'); let t = null;
  const set = k => li.forEach((l, i) => { l.classList.toggle('on', i === k); l.classList.toggle('done', i < k); });
  const stop = () => { clearT(); t = null; $(btnSel).textContent = label; };
  const pick = e => { const l = e.target.closest('li'); if (l) { stop(); set(li.indexOf(l)); } };
  $(listSel).addEventListener('click', pick);
  $(listSel).addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } });
  $(btnSel).addEventListener('click', () => { if (t) return stop(); t = 1; $(btnSel).textContent = '❚❚ Pause'; li.forEach((_, i) => later(() => { set(i); if (i === li.length - 1) later(stop, 1400); }, RM ? 0 : i * gap)); });
};
const jumps = () => $$('[data-jump]').forEach(b => b.addEventListener('click', () => document.getElementById(b.dataset.jump).scrollIntoView({ behavior: RM ? 'auto' : 'smooth' })));
const modInit = m => {
  jumps(); TOOLS.flowInit(m);
  if (m.demo !== 'flow' && TOOLS.MOD[m.demo]) TOOLS.MOD[m.demo].i(m);
};

/* AI */
pages.ai = () => `${hero({ crumbs: [[null, 'AI services']], kick: 'EduAI intelligence', title: 'Six AI services that understand every child.', lede: 'The ERP is where your school runs. The AI is where it learns. Every service is built on data your school already records, gets sharper every year, and switches on only when you want it.', pic: `<div class="vis duo">${MK.concept()}${MK.radar()}</div>`, facts: [['6', 'AI dimensions'], ['4', 'rollout phases'], ['0', 'data sold, ever']] })}
<section class="band"><div class="wrap">${sh('', 'Academic, career, family, health, social and emotional.', '', '', true)}<div class="g3">${D.ai.map(aiCard).join('')}</div></div></section>
<section class="band grey"><div class="wrap g2 top-a"><div><h2>Why the ERP comes first.</h2><p class="lede">AI is only as good as its data. Because every module feeds one database, EduAI sees attendance, marks, activities, health and engagement together, for years. More schools on the platform means better AI for every school.</p></div>
${steps([['ERP', 'Gets every process running on one platform.'], ['Data', 'Builds a rich, consented picture of each child over time.'], ['AI', 'Turns that picture into insight teachers and parents can act on.']])}</div></section>
<section class="band"><div class="wrap">${sh('', 'Rolled out in phases.', 'Each service switches on per school when you are ready, and gets sharper the longer your data has been on EduAI.')}
${table(['Phase', 'AI service', 'In one line'], D.ai.map(a => [esc(a.phase), `<a href="#a-${a.id}">${esc(a.name)}</a>`, esc(a.quote)]))}</div></section>
<section class="band grey"><div class="wrap">${sh('', 'Responsible by design.', '', '', true)}<div class="g4">${tiles([['shield', 'Consent first', 'Parental consent captured at enrolment, under the DPDP Act.'], ['lock', 'Least access', 'Wellbeing signals go to counsellors only, never to students.'], ['heart', 'No diagnosis', 'Signals worth investigating, never labels on a child.'], ['globe', 'Stays in India', 'India-only hosting. Student data is never sold.']], 't')}</div></div></section>${ctaBand()}`;

const aiPage = a => `${hero({ crumbs: [['ai', 'AI services'], [null, a.name]], kick: esc(a.phase), title: esc(a.name), lede: esc(a.what), pic: card1(AIMOCK[a.id]), ctas: '<button class="btn" type="button" data-jump="try">Try it yourself</button><a class="link" href="#demo">Book a demo</a>' })}
${tryS(TOOLS.AI[a.demo].t, TOOLS.AI[a.demo].s, TOOLS.AI[a.demo].h(a), 'grey')}
<section class="band tight"><div class="wrap"><p style="font:700 clamp(30px,4vw,52px)/1.1 var(--fh);letter-spacing:-.03em;text-align:center;max-width:20ch;margin:0 auto">“${esc(a.quote)}.”</p></div></section>
<section class="band grey"><div class="wrap g2 top-a"><div class="card"><h2 style="font-size:28px">What it does.</h2>${ticks(a.does)}</div><div class="card"><h2 style="font-size:28px">Key features.</h2>${ticks(a.features)}</div></div></section>
<section class="band"><div class="wrap g2"><div><h2>The data it learns from.</h2><p class="lede">${esc(a.data)}</p></div><div class="panel"><p style="font-size:19px">All of it already lives in the EduAI ERP, so there is nothing extra for teachers to enter.</p><p class="mute" style="margin-top:12px">Hosted in India, with consent under the DPDP Act. Student data is never sold.</p><div class="ctas" style="margin-top:20px"><a class="link" href="#security">Security and privacy</a></div></div></div></section>
<section class="band grey"><div class="wrap">${sh('', 'Other AI services.')}<div class="g3">${D.ai.filter(x => x !== a).slice(0, 3).map(aiCard).join('')}</div></div></section>${ctaBand()}`;

/* Products */
pages.products = () => `${centerHero([[null, 'Products']], 'Five products. One school, fully connected.', 'EduAI gives every person in the school community the right tool: the admin portal for staff, one app for parents, teachers, students and drivers, a public school website, tools for school chains, and open integrations.', `<div class="ctas"><a class="btn" href="#demo">Book a demo</a></div>`)}
<section class="band" style="padding-top:clamp(24px,3vw,48px)"><div class="wrap" style="display:grid;gap:clamp(96px,12vw,160px)">${D.products.map((p, i) => `<div class="g2"><div style="order:${i % 2}"><span class="eyebrow">${esc(p.platform)}</span><h2>${esc(p.name)}</h2><p class="lede">${esc(p.intro)}</p><p class="note" style="margin-top:16px">For ${esc(p.users.charAt(0).toLowerCase() + p.users.slice(1))}</p><div class="ctas"><a class="link" href="#p-${p.id}">Explore ${esc(p.name.toLowerCase())}</a></div></div><div>${PRODMOCK[p.id]()}</div></div>`).join('')}</div></section>${ctaBand()}`;
const PRODTRY = {
  'admin-portal': ['Click around the admin portal.', 'Switch screens the way a principal does every morning.', () => TOOLS.portalHtml(), () => TOOLS.portalInit()],
  'eduai-app': ['Try the app.', 'Switch roles and screens: one app, four experiences.', () => TOOLS.appPhone('pApp'), () => TOOLS.appInit('pApp')],
  chains: ['Compare your branches.', 'Pick a metric to benchmark every branch side by side.', () => TOOLS.chainsHtml(), () => TOOLS.chainsInit()]
};
const PRODMODS = { 'admin-portal': ['reports', 'fees', 'attendance', 'admissions'], 'eduai-app': ['parentapp', 'communication', 'transport', 'canteen'], 'school-page': ['website', 'admissions'], chains: ['multischool', 'reports', 'fees'], integrations: ['fees', 'communication', 'transport', 'reports'] };
const prodPage = p => { const tr = PRODTRY[p.id], isInt = p.id === 'integrations'; return `${hero({ crumbs: [['products', 'Products'], [null, p.name]], kick: esc(p.platform), title: esc(p.name), lede: esc(p.intro), ctas: '<a class="btn" href="#demo">Book a demo</a><a class="link" href="#products">All products</a>', pic: PRODMOCK[p.id](), facts: [['For', p.users]] })}
${tr ? tryS(tr[0], tr[1], tr[2]()) : ''}
<section class="band grey"><div class="wrap">${sh('', 'What you get.', '', '', true)}<div class="g3">${p.points.map(([a, b], i) => `<div class="card">${chip(['star', 'shield', 'rocket', 'wifi', 'layers', 'lock'][i], i % 2 ? 't' : '')}<h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div></div></section>
${isInt ? `<section class="band"><div class="wrap">${sh('', 'Connected to what Indian schools use.', `${TOOLS.INTEGRATIONS.length} integrations, plus an open API for anything else.`)}<div class="int">${TOOLS.INTEGRATIONS.map(([a, b]) => `<div><b>${esc(a)}</b><span>${esc(b)}</span></div>`).join('')}</div></div></section>` : ''}
<section class="band ${isInt ? 'grey' : ''}"><div class="wrap">${sh('', 'Modules you’ll use here.')}<div class="g4">${PRODMODS[p.id].map(i => modCard(M[i])).join('')}</div></div></section>
<section class="band ${isInt ? '' : 'grey'}"><div class="wrap">${sh('', 'Other products.')}<div class="g4">${D.products.filter(x => x !== p).map(x => `<a class="card" href="#p-${x.id}">${chip(x.icon)}<h3>${esc(x.name)}</h3><p>${esc(x.platform)}</p></a>`).join('')}</div></div></section>${ctaBand()}`; };

/* Roles */
const rolePage = r => `${hero({ crumbs: [[null, r.name]], kick: 'For ' + esc(r.name.toLowerCase()), title: esc(r.intro.split('.')[0]) + '.', lede: esc(r.intro.split('.').slice(1).join('.').trim()), pic: ROLEMOCK[r.id]() })}
<section class="band grey"><div class="wrap">${sh('', 'What changes for you.', '', '', true)}<div class="g3">${r.wins.map(([a, b], i) => `<div class="card">${chip(['star', 'shield', 'rupee', 'users', 'chart', 'spark'][i], i === 5 ? 't' : '')}<h3>${esc(a)}</h3><p>${esc(b)}</p></div>`).join('')}</div></div></section>
${r.id === 'for-principals' ? `<section class="band" id="try"><div class="wrap g2"><div><span class="eyebrow">Every morning</span><h2>Your morning dashboard.</h2><p class="lede">Everything that needs you, before the first bell.</p><div class="ctas"><a class="link" href="#p-admin-portal">Try the admin portal</a></div></div>${TOOLS.morning()}</div></section>` : `<section class="band" id="try"><div class="wrap g2"><div><span class="pill t">Interactive · try it</span><h2 style="margin-top:14px">Try the app.</h2><p class="lede">This is the EduAI app as ${esc(r.name.toLowerCase())} see it. Tap the tabs at the bottom of the phone.</p><div class="ctas"><a class="link" href="#p-eduai-app">See all four roles</a></div></div>${TOOLS.appPhone('rApp', false, { 'for-parents': 0, 'for-teachers': 1, 'for-students': 2 }[r.id])}</div></section>`}
<section class="band grey"><div class="wrap">${sh('', 'Modules you’ll use most.')}<div class="g3">${r.mods.map(id => modCard(M[id])).join('')}</div></div></section>
<section class="band"><div class="wrap">${sh('', 'EduAI for everyone else.')}<div class="g3">${D.roles.filter(x => x !== r).map(x => `<a class="card" href="#${x.id}">${chip(x.icon, 'a')}<h3>${esc(x.name)}</h3><p>${esc(x.intro)}</p></a>`).join('')}</div></div></section>${ctaBand()}`;

/* Learning */
pages.learning = () => `${hero({ crumbs: [[null, 'How children learn']], kick: 'NEP 2020 and CBSE', title: 'How children learn, from Class 1 to 12.', lede: 'Learning changes at every stage. EduAI follows NEP 2020 and CBSE norms so assessment, report cards and AI support fit the child in front of you.', pic: card1(MK.report) })}
<section class="band grey"><div class="wrap"><div class="panel"><div class="split"><label for="lnR" style="font:700 clamp(24px,3vw,34px) var(--fh);letter-spacing:-.02em">Drag to grow: <span id="lnV">Class 6</span></label><span class="pill t" id="lnS"></span></div>
<input class="slider" id="lnR" type="range" min="1" max="12" value="6"><div class="split note"><span>Class 1</span><span>Class 12</span></div><div id="lnO" style="margin-top:28px"></div></div></div></section>
<section class="band"><div class="wrap g2"><div><h2>The NEP 2020 holistic progress card.</h2><p class="lede">More than marks: a 360-degree view built from data teachers already record, with self, peer and parent assessment.</p>${ticks(['Descriptive indicators in the early years, not marks and ranks', 'Teachers record observations in 2 minutes a week', 'Plain-language notes in Hindi or English'])}</div>
<div class="vis"><div class="mk mc" role="img" aria-label="Sample NEP 2020 holistic progress card"><div class="mh"><div><small>Diya · Class 3-A</small><b>Holistic progress card · Term 1</b></div><span class="pl">NEP 2020</span></div>${[['Reading', 4], ['Numbers', 3], ['Curiosity', 5], ['Teamwork', 4], ['Health and fitness', 4], ['Self-assessment', 3]].map(([a, n]) => `<div class="sk"><span>${a}</span><b style="font-weight:600">${['', 'Needs improvement', 'Good', 'Good', 'Very good', 'Excellent'][n]}</b><div class="pg"><i style="width:${n * 20}%"></i></div></div>`).join('')}<small class="mn">Sample card</small></div></div></div></section>
<section class="band grey"><div class="wrap g2"><div class="vis">${MK.concept()}</div><div><h2>Inside an EduAI classroom.</h2><p class="lede">Children raise their hands, the teacher works through fractions, and EduAI quietly builds a picture of each child’s understanding: which concept is secure and which needs another look.</p></div></div></section>
<section class="band"><div class="wrap">${sh('', 'Learning happens everywhere.', 'EduAI connects what happens in every part of school life.', '', true)}<div class="g3">${[['school', 'In class', 'Concept-level insights show the exact misconception to fix next.', 'exams'], ['book', 'In the library', 'Reading levels and recommendations build lifelong readers.', 'library'], ['heart', 'On the field', 'Fitness and sports data feed the health dashboard.', 'a-health'], ['spark', 'In the lab', 'Practicals and projects count towards internal assessment.', 'exams'], ['phone', 'At home', 'Homework, results and practice plans reach parents.', 'parentapp'], ['compass', 'Over the years', 'Aptitude mapping finds each child’s genius zone.', 'a-career']].map(([i, a, b, l], k) => `<a class="card" href="#${l.startsWith('a-') ? l : 'm-' + l}">${chip(i, k % 3 === 1 ? 't' : k % 3 === 2 ? 'a' : '')}<h3>${a}</h3><p>${b}</p></a>`).join('')}</div>
<div class="ctas" style="justify-content:center"><a class="btn" href="#a-academic">See academic intelligence</a><a class="link" href="#a-career">Try career mapping</a></div></div></section>${ctaBand()}`;
pages.learning.init = () => {
  const r = $('#lnR');
  const run = () => { const c = +r.value, s = D.stages.find(st => c >= st.r[0] && c <= st.r[1]); $('#lnV').textContent = 'Class ' + c; $('#lnS').textContent = s.name;
    $('#lnO').innerHTML = `<div class="g2 top-a" style="gap:40px"><div><h3 style="font-size:26px">${esc(s.name)}</h3><p class="lede" style="margin-top:8px">${esc(s.how)}</p><div style="margin-top:24px;padding:20px 22px;border-radius:20px;background:var(--teal50)"><b style="color:var(--teal)">How EduAI helps at this stage</b><p style="margin-top:6px">${esc(s.ai)}</p></div></div><div><b style="font-family:var(--fh);font-size:19px">How they are assessed</b>${ticks(s.assess)}</div></div>`; };
  r.addEventListener('input', run); run();
};

/* WhatsApp */
pages.whatsapp = () => `${hero({ crumbs: [[null, 'WhatsApp automation']], kick: 'WhatsApp-native', title: 'Parents hear from school on WhatsApp, the moment it matters.', lede: 'More than 60 automatic messages across the school year, each triggered by something real in the ERP. SMS and voice-call fallback for families without smartphones, and each parent in their own language.', pic: MK.wa(M.transport.wa.slice(0, 4)), facts: [['60+', 'automatic triggers'], ['9:30 AM', 'absence alerts by'], ['12', 'languages']] })}
<section class="band grey"><div class="wrap">${sh('', 'Play a message journey.', 'Pick a part of school life and watch the messages arrive.')}
<div class="seg" id="waSeg" role="group" aria-label="Message category">${Object.keys(D.wa).map(k => `<button aria-pressed="false" data-k="${esc(k)}">${esc(k)}</button>`).join('')}</div>
<div class="g2 top-a" style="margin-top:40px"><div id="waT"></div><div>${MK.wa([], 'waF')}</div></div></div></section>
<section class="band"><div class="wrap">${sh('', 'Smart about real families.', '', '', true)}<div class="g3">${M.communication.groups.find(g => g.t === 'Edge cases handled').i.map((x, i) => `<div class="card">${chip(['users', 'heart', 'globe', 'lock', 'phone', 'shield'][i], 't')}<h3>${esc(x)}</h3></div>`).join('')}</div></div></section>${ctaBand()}`;
pages.whatsapp.init = () => {
  const set = k => { $$('#waSeg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k)); $('#waT').innerHTML = table(['Trigger', 'What the parent gets'], D.wa[k].map(([a, b]) => [esc(a), esc(b)])); clearT(); const f = $('#waF'); f.innerHTML = '';
    D.wa[k].forEach(([a, b], i) => later(() => { f.insertAdjacentHTML('beforeend', MK.bubble(a, b, '')); while (f.children.length > 5) f.firstElementChild.remove(); }, RM ? 0 : i * 800)); };
  $('#waSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(b.dataset.k); }); set(Object.keys(D.wa)[0]);
};

/* Security */
pages.security = () => { const all = D.modules.flatMap(m => m.rules.map(r => [...r, m])); return `${hero({ crumbs: [[null, 'Security and compliance']], kick: 'Security and compliance', title: 'Your children’s data, protected like it should be.', lede: 'India-only hosting, strong encryption, consent under the DPDP Act, and every Indian education rule built into the modules that need it.', pic: card1(MK.sec), facts: [['AES-256', 'encryption at rest'], ['TLS 1.3', 'in transit'], ['3+ yrs', 'audit log retention']] })}
<section class="band grey"><div class="wrap">${sh('', 'Security and privacy.', '', '', true)}<div class="g3">${tiles(SECURITY)}</div></div></section>
<section class="band"><div class="wrap">${sh('', 'Compliance built in.', '', '', true)}<div class="g4">${tiles(TRUST, 't')}</div></div></section>
<section class="band grey"><div class="wrap">${sh('', 'Every rule, and where EduAI handles it.', `${all.length} rules across 17 modules. Search by law, board or topic.`)}
<label class="search" for="secQ" style="margin-bottom:24px;background:var(--bg)">${ic('search')}<input id="secQ" type="search" placeholder="Search: RTE, CBSE, GST, POCSO…" autocomplete="off"></label>
${table(['Rule', 'Requirement', 'How EduAI handles it', 'Module'], all.map(([a, b, c, m]) => [esc(a), esc(b), esc(c), `<a href="#m-${m.id}">${esc(m.name)}</a>`]), 'secT')}</div></section>${ctaBand()}`; };
pages.security.init = () => $('#secQ').addEventListener('input', e => { const q = e.target.value.toLowerCase(); $$('#secT tbody tr').forEach(tr => tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none'); });

/* Go live */
pages['go-live'] = () => `<section class="hero home"><div class="wrap">${crumbs([[null, 'Go live in an hour']])}<p class="bigc">&lt;1 hour</p><h1 style="font-size:clamp(32px,4.4vw,56px);margin-top:16px;max-width:18ch">From sign-up to a live school.</h1><p class="lede">No months-long implementation and no IT team. Your admin follows a guided wizard, uploads Excel templates, and parents get their login on WhatsApp the same day.</p>
<div class="g4" style="margin-top:64px;text-align:left">${tiles([['globe', 'No installs', 'The admin portal runs in any browser; the app is on Play Store and App Store.'], ['lock', 'No passwords', 'Everyone logs in with OTP and a school code.'], ['exam', 'Excel templates', 'Students, staff and fees come in from simple templates.'], ['chat', 'Same-day parents', 'Every parent gets a welcome and their login on WhatsApp.']])}</div></div></section>
<section class="band grey"><div class="wrap"><div class="tryh"><div><span class="pill t">Interactive · try it</span><h2>Seven steps, one afternoon.</h2><p class="lede">Press play, or tap any step, to watch a typical setup and the WhatsApp messages it sends.</p></div><button class="btn" id="glP" type="button">▶ Play onboarding</button></div>
<div class="g2 top-a">${steps(ONBOARD, 'glS', 'click')}<div style="position:sticky;top:110px"><div class="clock" id="glClock" aria-live="polite">0 min</div><p class="note" style="text-align:center;margin:8px 0 24px">elapsed in a typical setup</p>${MK.wa([], 'glF', 'EduAI')}</div></div></div></section>${ctaBand('Ready when you are.')}`;
pages['go-live'].init = () => TOOLS.goLiveInit();

/* Why */
pages.why = () => `${centerHero([[null, 'Why EduAI']], 'Why schools choose EduAI.', 'A complete school platform built around Indian rules, WhatsApp-native for parents, live in under an hour, and the only one with six AI services that understand every child.', `<div class="ctas"><a class="btn" href="#demo">Book a demo</a></div>${MK.hero()}`)}
<section class="band grey"><div class="wrap"><div class="g3">${WHY.map(([i, a, b], k) => `<div class="card">${chip(i, k === 0 ? 't' : '')}<h3>${a}</h3><p>${b}</p></div>`).join('')}</div></div></section>
<section class="band"><div class="wrap" style="max-width:980px">${sh('', 'EduAI compared with a typical school ERP.', '', '', true)}
${table(['Capability', 'EduAI', 'Typical school ERP'], [['AI narrative report cards', 'No'], ['Concept-level answer-sheet analysis', 'No'], ['Career and aptitude mapping', 'Rare'], ['Parent engagement score', 'No'], ['NEP 2020 holistic progress card', 'Partial'], ['Cashless canteen wallet', 'Rare'], ['Deep WhatsApp integration', 'Partial'], ['Go live in under an hour', 'Weeks'], ['Offline support', 'Rare'], ['APAAR ID and RTE built in', 'Partial'], ['Tally integration', 'Sometimes'], ['Multi-board support', 'Often']].map(([a, c]) => [esc(a), '<span class="yes">✓ Yes</span>', `<span class="mute">${c}</span>`]))}</div></section>${ctaBand()}`;

/* FAQ */
pages.faq = () => `${centerHero([[null, 'FAQ']], 'Questions schools ask.', 'Cost, setup, boards, data, languages and more. Anything else, ask us on the demo call.')}
<section class="band" style="padding-top:0"><div class="wrap" style="max-width:880px"><div class="faq">${D.faq.map(faqItem).join('')}</div></div></section>${ctaBand()}`;

/* Demo */
const fld = (id, label, type, req) => `<div class="fld"><label for="${id}">${label}${req ? ' <span aria-hidden="true" style="color:var(--red)">*</span>' : ''}</label><input id="${id}" type="${type}" ${req ? 'required' : ''} autocomplete="${{ 'f-name': 'name', 'f-phone': 'tel', 'f-email': 'email', 'f-city': 'address-level2', 'f-school': 'organization' }[id] || 'off'}"><p class="err">${type === 'tel' ? 'Enter a 10-digit mobile number.' : 'Please fill this in.'}</p></div>`;
const sel = (id, label, opts) => `<div class="fld"><label for="${id}">${label}</label><select id="${id}">${opts.map(o => `<option>${o}</option>`).join('')}</select></div>`;
pages.demo = () => `<section class="hero"><div class="wrap">${crumbs([[null, 'Book a demo']])}<h1 style="max-width:16ch">See EduAI with your own school’s setup.</h1><p class="lede">Tell us about your school. Our admin team will call you, show you a live demo and share a plan that fits your school. We are onboarding a first group of CBSE and ICSE private schools now.</p></div></section>
<section class="band" style="padding-top:0"><div class="wrap g2 top-a" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)">
<form class="form" id="lead" novalidate>
${fld('f-school', 'School name', 'text', true)}${fld('f-city', 'City', 'text', true)}${fld('f-name', 'Your name', 'text', true)}
${sel('f-role', 'Your role', ['Principal', 'Owner or trustee', 'Administrator', 'Accountant', 'Teacher', 'Other'])}
${fld('f-phone', 'Phone (WhatsApp)', 'tel', true)}${fld('f-email', 'Email', 'email', false)}
${sel('f-board', 'Board', ['CBSE', 'ICSE', 'State board', 'IB', 'IGCSE', 'Multiple boards'])}${sel('f-size', 'Students', ['Under 300', '300 to 1,000', '1,000 to 3,000', 'Over 3,000', 'Chain of schools'])}
<fieldset class="fld full"><legend>Interested in</legend><div class="chips">${['Fees', 'Attendance', 'Exams and report cards', 'Admissions', 'Transport', 'WhatsApp', 'AI services', 'Everything'].map((o, i) => `<label for="f-i${i}"><input type="checkbox" id="f-i${i}" value="${o}">${o}</label>`).join('')}</div></fieldset>
<div class="full split"><button class="btn" type="submit">Request a call back</button><span class="note">Fields marked * are required.</span></div>
<div id="done" role="status" class="full"></div></form>
<div><h2 style="font-size:28px;margin-bottom:28px">What happens next.</h2>${steps([['We call you', 'Our admin team calls you on the number you give.'], ['Live demo with your setup', 'Your board, your classes, your fee heads.'], ['A plan that fits', 'Tailored to your school’s size, branches and the services you choose.']])}
<div class="panel" style="margin-top:12px">${ticks(['Live in under an hour once you decide', 'Data hosted in India, DPDP Act compliant', 'CBSE, ICSE, IB, IGCSE and 30 state boards'])}</div></div></div></section>`;
pages.demo.init = () => $('#lead').addEventListener('submit', async e => {
  e.preventDefault(); let ok = true;
  ['f-school', 'f-city', 'f-name', 'f-phone'].forEach(id => { const el = document.getElementById(id), v = el.value.trim(); const bad = !v || (id === 'f-phone' && v.replace(/\D/g, '').length < 10); el.parentElement.classList.toggle('bad', bad); el.setAttribute('aria-invalid', bad); if (bad && ok) { el.focus(); ok = false; } });
  if (!ok) return;
  const data = { school: $('#f-school').value.trim(), city: $('#f-city').value.trim(), name: $('#f-name').value.trim(), role: $('#f-role').value, phone: $('#f-phone').value.trim(), email: $('#f-email').value.trim(), board: $('#f-board').value, students: $('#f-size').value, interests: $$('#lead .chips input:checked').map(c => c.value) };
  const done = $('#done');
  if (!FORM_ENDPOINT) { done.innerHTML = `<div class="ok"><b>Details checked.</b> This preview isn’t connected to a form service yet, so nothing was sent. Set FORM_ENDPOINT in js/app.js before launch.</div>`; return; }
  try { const r = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }); if (!r.ok) throw 0;
    done.innerHTML = `<div class="ok"><b>Thank you, ${esc(data.name)}.</b> Our admin team will call you on ${esc(data.phone)} to set up your demo.</div>`; e.target.reset(); }
  catch { done.innerHTML = `<div class="ok" style="background:color-mix(in srgb,var(--red) 12%,transparent)">Something went wrong sending your request. Please try again.</div>`; }
});

/* ---------- router ---------- */
const TITLES = { home: 'EduAI school platform', modules: 'Modules · EduAI', ai: 'AI services · EduAI', products: 'Products · EduAI', learning: 'How children learn · EduAI', whatsapp: 'WhatsApp automation · EduAI', security: 'Security and compliance · EduAI', 'go-live': 'Go live in an hour · EduAI', why: 'Why EduAI', faq: 'FAQ · EduAI', demo: 'Book a demo · EduAI' };
const app = $('#app');
const route = () => {
  let h = decodeURIComponent(location.hash.slice(1));
  if (h === 'app') { app.focus(); return; }
  clearT(); TOOLS.stop(); closeMega(); setMob(false);
  let html, init, title;
  try {
    if (h.startsWith('m-') && M[h.slice(2)]) { const m = M[h.slice(2)]; html = modPage(m); init = () => modInit(m); title = m.name + ' · EduAI'; }
    else if (h.startsWith('a-') && A[h.slice(2)]) { const a = A[h.slice(2)]; html = aiPage(a); init = () => { jumps(); TOOLS.AI[a.demo].i(a); }; title = a.name + ' · EduAI'; }
    else if (h.startsWith('p-') && PR[h.slice(2)]) { const p = PR[h.slice(2)]; html = prodPage(p); init = PRODTRY[p.id] && PRODTRY[p.id][3]; title = p.name + ' · EduAI'; }
    else if (R[h]) { html = rolePage(R[h]); init = () => TOOLS.appInit('rApp'); title = 'EduAI for ' + ROLE_SHORT[h]; }
    else { if (!pages[h]) h = 'home'; html = pages[h](); init = pages[h].init; title = TITLES[h]; }
    app.innerHTML = `<div class="enter">${html}</div>`; document.title = title; window.scrollTo(0, 0);
    if (init) init();
  } catch (err) { console.error(err); app.innerHTML = `<section class="band"><div class="wrap"><h1>Something went wrong.</h1><p class="lede">Please go back to the <a href="#home">home page</a>.</p></div></section>`; }
};
$('#skip').addEventListener('click', e => { e.preventDefault(); app.focus(); });
addEventListener('hashchange', route); route();
}
