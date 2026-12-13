/* EduAI product UI mock-ups, drawn in HTML/CSS. Every mock scales with its container (cqw units). Sample data only. */
window.MK = (() => {
  const card = (body, label, cls = '') => `<div class="mk mc ${cls}" role="img" aria-label="${label}">${body}</div>`;
  const head = (small, title, pill = '', pc = '') => `<div class="mh"><div><small>${small}</small><b>${title}</b></div>${pill ? `<span class="pl ${pc}">${pill}</span>` : ''}</div>`;
  const prog = (v, cls = '') => `<div class="pg"><i class="${cls}" style="width:${v}%"></i></div>`;

  const dash = () => `<div class="win"><div class="wb"><i></i><i></i><i></i><span>app.eduai.in</span></div><div class="mk dash" role="img" aria-label="EduAI admin dashboard showing attendance, fee collection, admissions and AI insights">
<aside><div class="dl"><i class="lg"></i>EduAI</div>${['Dashboard', 'Students', 'Fees', 'Attendance', 'Exams', 'Admissions', 'Transport', 'AI insights', 'Reports'].map((x, i) => `<span${i ? '' : ' class="on"'}><i></i>${x}</span>`).join('')}</aside>
<div class="dm"><div class="dh"><div><small>Monday, 6 April</small><b>Good morning, Principal Sharma</b></div><em>+ Quick action</em></div>
<div class="kp">${[['Attendance today', '94.2%', '▲ 1.3% vs last week', 'up'], ['Fees collected · April', '₹18.4L', '▲ 82% of due', 'up'], ['Admission enquiries', '128', '▲ 34 this week', 'up'], ['Need attention', '12', 'below 75% attendance', 'dn']].map(([a, b, c, d]) => `<div><small>${a}</small><b>${b}</b><span class="${d}">${c}</span></div>`).join('')}</div>
<div class="d2"><div class="dc"><b>Fee collection by week</b><div class="bars">${[38, 52, 47, 68, 60, 75, 82, 100].map((h, i) => `<i style="height:${h}%"${i === 7 ? ' class="on"' : ''}></i>`).join('')}</div><div class="bl">${[1, 2, 3, 4, 5, 6, 7, 8].map(w => `<span>W${w}</span>`).join('')}</div></div>
<div class="dc"><b>EduAI insights</b>${[['o', 'Class 6-B · Fractions', '14 of 38 students add denominators'], ['b', 'Bus Route 4', 'Running 4 min late · parents notified'], ['y', '3 cheque bounces', 'Section 138 notices ready']].map(([c, a, b]) => `<div class="ins"><i class="${c}"></i><div><b>${a}</b><small>${b}</small></div></div>`).join('')}</div></div>
</div></div></div>`;

  const app = () => `<div class="phone"><div class="mk ap" role="img" aria-label="EduAI parent app: child arrived safely, bus five minutes away, homework, fees paid and an AI insight">
<div class="sb"><span>9:41</span><span>●●● 5G</span></div>
<div class="ah"><i class="av">A</i><div><small>Good morning, Priya</small><b>Amit · Class 6-B</b></div></div>
<div class="h1c"><small>Today at school</small><b>Arrived safely, 7:46 AM</b><div>${['Present', '8 periods', '96% this month'].map(x => `<span>${x}</span>`).join('')}</div></div>
<div class="c1"><small>School bus · Route 4</small><b>5 min from your stop</b><svg viewBox="0 0 200 46" aria-hidden="true"><path d="M6 40C60 40 66 12 108 12S166 30 194 8" fill="none" stroke="#DCE3FF" stroke-width="5" stroke-linecap="round"/><path d="M6 40C60 40 66 12 108 12" fill="none" stroke="#2251FF" stroke-width="5" stroke-linecap="round"/><circle cx="108" cy="12" r="7" fill="#F5A524" stroke="#fff" stroke-width="3"/><circle cx="194" cy="8" r="5" fill="#1D1D1F"/></svg></div>
<div class="c2"><div class="c1"><small>Homework</small><b>Maths sheet 4</b><small>Due Thursday</small></div><div class="c1"><small>Fees</small><b>Paid ✓</b><small>Next due 10 Apr</small></div></div>
<div class="c1 dk"><small>EduAI insight</small><b>Fractions need practice</b>${prog(55, 'sf')}<small>10 questions · 15 min plan ready</small></div>
<div class="tb">${['Home', 'Learning', 'Bus', 'Fees', 'Chat'].map((x, i) => `<span${i ? '' : ' class="on"'}><i></i>${x}</span>`).join('')}</div></div></div>`;

  const att = () => { const n = ['AK', 'RS', 'PM', 'VR', 'DS', 'NK', 'AJ', 'SM', 'RT', 'KP', 'MG', 'YB', 'AR', 'IS', 'TN', 'HL', 'BC', 'OS', 'LV', 'EP', 'GD', 'FK', 'ZA', 'WQ'];
    return card(`${head('Class 6-B · Period 1', 'Mark attendance', '38 students')}<div class="ag">${n.map((x, i) => `<i class="${i === 5 || i === 17 ? 'ab' : ''}">${x}</i>`).join('')}</div>
<div class="mf"><span><b class="ok">36</b> present · <b class="no">2</b> absent</span><em>Submit</em></div><small class="mn">Parents of absent students told by 9:30 AM</small>`, 'Teacher marking attendance: everyone present by default, two absentees tapped'); };

  const receipt = () => card(`${head('Greenfield School · Receipt 2027/0418', 'Fee receipt', 'Paid', 'g')}
${[['Tuition · Q4', '₹9,500'], ['Transport · Route 4', '₹2,000'], ['Activities', '₹1,000']].map(([a, b]) => `<div class="ln"><span>${a}</span><span>${b}</span></div>`).join('')}
<div class="ln tot"><span>Total</span><span>₹12,500</span></div><div class="rq"><div class="qr">${Array.from({ length: 25 }, (_, i) => `<i${[0, 1, 2, 5, 7, 10, 12, 14, 17, 18, 19, 22, 24, 3, 9, 20].includes(i) ? ' class="f"' : ''}></i>`).join('')}</div><small>Paid via UPI · GSTIN on receipt · 80C note · scan to verify<br>Sent on WhatsApp</small></div>`, 'Fee receipt for 12,500 rupees paid by UPI with a verification QR code');

  const report = () => card(`${head('Amit · Class 6-B · CBSE', 'Report card · Term 1', 'English · हिन्दी')}
<div class="rg">${[['English', 'A1'], ['Hindi', 'A2'], ['Mathematics', 'B1'], ['Science', 'A1'], ['Social Science', 'A2']].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
<div class="rmk"><small>Remark drafted by EduAI · teacher approved</small><p>Amit reasons well in science. In maths he adds denominators when adding fractions; a short daily practice plan is ready.</p></div>`, 'CBSE report card with grades and an AI-drafted remark');

  const bus = () => card(`${head('Route 4 · Live', 'School bus', '38 km/h', 'g')}<ol class="rt">${[['Depot', '7:00', 'd'], ['Sector 14', '7:31', 'd'], ['Sector 21', '7:42 · 5 min', 'n'], ['Ring Road', '7:50', ''], ['Greenfield School', '8:05', '']].map(([a, b, c]) => `<li class="${c}"><i></i><span>${a}</span><b>${b}</b></li>`).join('')}</ol><small class="mn">Parents alerted 5 minutes before their stop</small>`, 'Live bus tracking with stops and arrival times');

  const tt = () => { const s = { M: ['#E8EEFF', 'Maths'], E: ['#FFF4DF', 'English'], S: ['#E3F6F2', 'Science'], H: ['#F3EAFB', 'Hindi'], P: ['#FDE8E8', 'PT'], C: ['#EDEEF2', 'Computer'] };
    const g = ['MESHPC', 'EMSCHM', 'SMEHMP', 'HSMECE', 'MPESHS'];
    return card(`${head('Class 6-B · Week 14', 'Timetable', 'Clash-free')}<div class="tt"><span></span>${[1, 2, 3, 4, 5, 6].map(p => `<span>P${p}</span>`).join('')}${g.map((r, d) => `<span>${['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][d]}</span>${[...r].map((k, p) => d === 0 && p === 0 ? `<i class="sub">Sub · Mrs Rao</i>` : `<i style="background:${s[k][0]}">${s[k][1]}</i>`).join('')}`).join('')}</div><small class="mn">Maths teacher absent: substitute suggested and notified</small>`, 'Weekly timetable with an automatic substitution'); };

  const wallet = () => card(`${head('Canteen · Counter 2', 'Student wallet', '₹415', 'g')}<div class="blk"><b>Blocked: Peanut bar · ₹30</b><span>Nut allergy on Amit’s profile</span></div>
${[['Samosa + Juice', '₹45', '11:30 AM'], ['Fruit bowl', '₹40', 'Yesterday']].map(([a, b, c]) => `<div class="ln"><span>${a}<small>${c}</small></span><span>${b}</span></div>`).join('')}<div class="ln"><span>Daily limit</span><span>₹100</span></div>`, 'Cashless canteen wallet blocking an allergen at checkout');

  const concept = () => card(`${head('Class 6-B · Unit test 2', 'Concept analysis', 'AI', 't')}<div class="mis"><small>Common misconception</small><b>a/b + c/d = (a+c)/(b+d)</b><span>14 of 38 students</span></div>
${[['Equivalent fractions', 82], ['LCM of denominators', 64], ['Adding unlike fractions', 41], ['Word problems', 55]].map(([a, v]) => `<div class="sk"><span>${a}</span><b>${v}%</b>${prog(v, v < 50 ? 'lo' : '')}</div>`).join('')}<div class="rec">Practice plan ready, with NCERT references</div>`, 'AI concept analysis of a fractions test showing a common misconception');

  const radar = () => { const d = [['Numerical', 86], ['Spatial', 72], ['Verbal', 64], ['Logical', 90], ['Creative', 70], ['Interpersonal', 58], ['Kinesthetic', 48], ['Musical', 40]];
    const pt = (i, r) => { const a = -Math.PI / 2 + i * Math.PI / 4; return [(110 + Math.cos(a) * r).toFixed(1), (100 + Math.sin(a) * r).toFixed(1)]; };
    const poly = r => d.map((_, i) => pt(i, r).join(',')).join(' ');
    return card(`${head('Riya · Class 9 · 4 years of data', 'Aptitude profile', 'AI', 't')}<svg viewBox="-34 -2 288 204" class="rad" aria-hidden="true">${[20, 40, 60, 80].map(r => `<polygon points="${poly(r)}" fill="none" stroke="#E5E5EA"/>`).join('')}<polygon points="${d.map(([, v], i) => pt(i, v * .8).join(',')).join(' ')}" fill="rgba(34,81,255,.14)" stroke="#2251FF" stroke-width="2"/>${d.map(([l], i) => { const [x, y] = pt(i, 94); return `<text x="${x}" y="${y}" text-anchor="${x > 112 ? 'start' : x < 108 ? 'end' : 'middle'}" dominant-baseline="middle">${l}</text>`; }).join('')}</svg>
<div class="tags">${['Engineering', 'Data science', 'Architecture'].map(t => `<span>${t}</span>`).join('')}</div>`, 'Eight-dimension aptitude radar with matching career paths'); };

  const gauge = () => { const v = 72, a = Math.PI * (1 - v / 100), x = 100 + Math.cos(a) * 80, y = 100 - Math.sin(a) * 80;
    return card(`${head('Amit’s family · this term', 'Parent engagement', 'AI', 't')}<svg viewBox="0 0 200 112" class="gg" aria-hidden="true"><path d="M20 100A80 80 0 01180 100" fill="none" stroke="#EDEEF2" stroke-width="14" stroke-linecap="round"/><path d="M20 100A80 80 0 01${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="#0E9F8A" stroke-width="14" stroke-linecap="round"/><text x="100" y="92" text-anchor="middle" class="gv">${v}</text><text x="100" y="108" text-anchor="middle" class="gl">out of 100</text></svg>
${[['App usage', 35, 80], ['PTM attendance', 30, 67], ['Message response', 20, 70], ['Fee punctuality', 15, 75]].map(([a, w, s]) => `<div class="sk"><span>${a} <small>(${w}%)</small></span><b>${s}</b>${prog(s)}</div>`).join('')}`, 'Parent engagement score of 72 with its four weighted factors'); };

  const health = () => card(`${head('Amit · Class 6-B', 'Health report', 'AI', 't')}${[['BMI', 'Healthy range'], ['600 m run', '3:10'], ['Vaccinations', 'Up to date'], ['Sick leave this term', '7 days']].map(([a, b]) => `<div class="ln"><span>${a}</span><span>${b}</span></div>`).join('')}<div class="blk am"><b>Pattern spotted</b><span>Absent every Monday for 6 weeks</span></div>`, 'Health report with fitness data and a sick-leave pattern alert');

  const social = () => card(`${head('Diya · Class 3-A · Term 1', 'Social and behavioural skills', 'NEP 2020')}${[['Leadership', 60], ['Teamwork', 80], ['Communication', 70], ['Emotional regulation', 65], ['Creativity', 90], ['Discipline', 75]].map(([a, v]) => `<div class="sk"><span>${a}</span><b></b>${prog(v)}</div>`).join('')}<small class="mn">From a weekly 2-minute teacher checklist</small>`, 'Six social and behavioural skill dimensions');

  const well = () => card(`${head('Counsellor dashboard · confidential', 'Wellbeing signals', 'Counsellor only', 'r')}<div class="who"><i class="av">M</i><div><b>Meera · Class 7-A</b><small>Signals worth a conversation</small></div></div>${['Attendance down over 4 weeks', 'Marks dropped in 3 subjects', 'Teacher note: often alone at lunch'].map(x => `<div class="sig">${x}</div>`).join('')}<div class="mf"><span>Never shown to students</span><em>Schedule check-in</em></div>`, 'Confidential counsellor dashboard with early wellbeing signals');

  const site = () => `<div class="win"><div class="wb"><i></i><i></i><i></i><span>greenfieldschool.edu.in</span></div><div class="mk web" role="img" aria-label="School website with online admissions and a CBSE disclosure check"><nav><b>Greenfield School</b><span>About</span><span>Admissions</span><span>Academics</span><span>Disclosures</span></nav><div class="wh2"><div><small>CBSE affiliated · Est. 1998</small><h5>Admissions open for 2027-28</h5><p>Apply online in ten minutes. Track your application anytime.</p><em>Apply online</em></div><div class="chk"><b>CBSE mandatory disclosures</b>${['Affiliation and trust details', 'Fire and building safety', 'Last 3 years’ results', 'Fee structure'].map(x => `<span>✓ ${x}</span>`).join('')}</div></div></div></div>`;

  const chains = () => card(`${head('Greenfield Group · 3 branches', 'Branch benchmarks')}<div class="bt"><span></span><span>Attendance</span><span>Fees</span><span>Results</span>${[['Delhi', 94, 88, 91], ['Noida', 91, 82, 86], ['Gurugram', 96, 90, 89]].map(([b, ...v]) => `<b>${b}</b>${v.map(x => `<span>${prog(x)}<small>${x}%</small></span>`).join('')}`).join('')}</div>`, 'Branch comparison across attendance, fee collection and results');

  const pipe = () => card(`${head('Admissions 2027-28', 'Enquiry to enrolment')}${[['Enquiry', 128], ['Applied', 64], ['Test', 40], ['Selected', 28], ['Enrolled', 22]].map(([a, v]) => `<div class="fn"><span>${a}</span><i style="width:${v / 1.28}%"></i><b>${v}</b></div>`).join('')}<small class="mn">RTE 25% lottery, randomised and auditable</small>`, 'Admissions funnel from enquiry to enrolment');

  const sec = () => card(`${head('Data region: India', 'Security', 'Protected', 'g')}<div class="tags"><span>AES-256 at rest</span><span>TLS 1.3</span><span>DPDP consent</span></div>${[['10:42', 'Accountant edited a fee receipt', 'before and after saved'], ['10:15', 'Teacher entered marks · 6-B', 'locked after deadline'], ['09:58', 'Admin login from a new device', 'alert sent']].map(([t, a, b]) => `<div class="lg2"><small>${t}</small><div><b>${a}</b><small>${b}</small></div></div>`).join('')}`, 'Security panel with encryption and an audit log');

  const wa = (msgs, id = '', title = 'Greenfield School') => `<div class="phone wa"><div class="mk wp" role="img" aria-label="WhatsApp messages a parent receives"><div class="wh"><i class="av">G</i><div><b>${title}</b><small>Official WhatsApp · EduAI</small></div></div><div class="feed" ${id ? `id="${id}"` : ''} aria-live="polite">${msgs.map(([a, b], i) => bubble(a, b, ['7:42 AM', '9:30 AM', '11:05 AM', '1:20 PM', '4:10 PM'][i % 5])).join('')}</div></div></div>`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const bubble = (t, m, time) => `<div class="msg"><b>${esc(t)}</b>${esc(m)}<i>${esc(time || '')}</i></div>`;

  const hero = () => `<div class="stage">${dash()}<div class="sp">${app()}</div></div>`;
  return { dash, app, att, receipt, report, bus, tt, wallet, concept, radar, gauge, health, social, well, site, chains, pipe, sec, wa, bubble, hero };
})();
