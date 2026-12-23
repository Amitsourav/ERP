/* EduAI interactive tools: every "Try it" demo from the original artifacts, rebuilt in the v2 design.
   Each tool is { t: title, s: subtitle, h: (ctx) => html, i: (ctx) => wire-up }. Sample data only. */
window.TOOLS = (() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let iv = [], to = [];
  const every = (f, ms) => { const t = setInterval(f, ms); iv.push(t); return t; };
  const later = (f, ms) => { const t = setTimeout(f, ms); to.push(t); return t; };
  const stop = () => { iv.forEach(clearInterval); to.forEach(clearTimeout); iv = []; to = []; };
  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const now = () => new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  const fmtD = d => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  /* an in-page notification, styled like a WhatsApp message */
  const nw = (t, m, c = '') => `<div class="nw ${c}"><b>${esc(t)}</b>${esc(m)}</div>`;
  const big = (id, v, l, c = '') => `<div class="kpi"><b id="${id}" class="${c}">${v}</b><span>${l}</span></div>`;
  const rng = (i, label, v, min = 0, max = 100, unit = '') => `<label class="rg2"><span><span>${esc(label)}</span><b><span data-v="${i}">${v}</span>${unit}</b></span><input class="slider" type="range" min="${min}" max="${max}" value="${v}" data-i="${i}" aria-label="${esc(label)}"></label>`;
  const seg = (id, items, on = 0, label = '') => `<div class="seg" id="${id}" role="group" aria-label="${esc(label)}">${items.map((x, i) => `<button type="button" aria-pressed="${i === on}" data-i="${i}">${esc(x)}</button>`).join('')}</div>`;
  const segOn = (id, b) => $$('#' + id + ' button').forEach(x => x.setAttribute('aria-pressed', x === b));
  const barRow = (a, v, c = '') => `<div class="row"><span>${esc(a)}</span><b>${v}%</b><div class="bar"><i class="${c}" style="width:${v}%"></i></div></div>`;
  const pushFeed = (el, html, max = 5, top = false) => { el.insertAdjacentHTML(top ? 'afterbegin' : 'beforeend', html); while (el.children.length > max) (top ? el.lastElementChild : el.firstElementChild).remove(); };
  const bubble = (t, m) => (window.MK ? MK.bubble(t, m, now()) : nw(t, m));

  /* ================= module tools ================= */
  const MOD = {};
  const names = ['Amit', 'Ananya', 'Kabir', 'Diya', 'Ishaan', 'Meera', 'Rohan', 'Sara', 'Vivaan', 'Anika', 'Arjun', 'Kavya', 'Reyansh', 'Myra', 'Aditya', 'Zoya', 'Krish', 'Ira', 'Dev', 'Navya', 'Yash', 'Tara', 'Om', 'Riya', 'Kian', 'Pari', 'Advik', 'Siya', 'Neel', 'Avni'];

  MOD.attendance = { t: 'Mark Class 6-B attendance', s: 'Everyone starts present. Tap a child once for absent, twice for late. Then submit and see what parents get.',
    h: () => `<div class="g2 top-a tool"><div class="panel"><div class="attg" id="attG" role="group" aria-label="Class 6-B students"></div></div>
<div class="panel"><div class="kpis">${big('attP', 30, 'present', 'tg')}${big('attA', 0, 'absent', 'rd')}${big('attL', 0, 'late', 'sf')}${big('attPc', '100%', 'attendance')}</div>
<button class="btn" id="attS" style="width:100%;margin-top:24px">Submit attendance</button><div id="attOut" class="stackv" aria-live="polite"></div></div></div>`,
    i: () => { const st = names.map(() => 0), lab = ['P', 'A', 'L'], cls = ['', 'a', 'l']; let locked = false;
      const draw = () => { $('#attG').innerHTML = names.map((n, i) => `<button type="button" data-i="${i}" class="${cls[st[i]]}" aria-label="${n}: ${['present', 'absent', 'late'][st[i]]}">${n}<b>${lab[st[i]]}</b></button>`).join('');
        const a = st.filter(x => x === 1).length, l = st.filter(x => x === 2).length; $('#attP').textContent = 30 - a - l; $('#attA').textContent = a; $('#attL').textContent = l; $('#attPc').textContent = Math.round((30 - a) / 30 * 100) + '%'; };
      $('#attG').addEventListener('click', e => { const b = e.target.closest('button'); if (!b || locked) return; st[b.dataset.i] = (st[b.dataset.i] + 1) % 3; draw(); });
      $('#attS').addEventListener('click', () => { if (locked) { locked = false; $('#attG').classList.remove('locked'); $('#attS').textContent = 'Submit attendance'; $('#attOut').innerHTML = ''; return; }
        locked = true; $('#attG').classList.add('locked'); $('#attS').textContent = 'Unlock (admin)'; const ab = names.filter((n, i) => st[i] === 1);
        $('#attOut').innerHTML = `<p class="note">Locked at ${now()}. ${ab.length} WhatsApp message${ab.length === 1 ? '' : 's'} sent to parents.</p>` + (ab.length ? ab.slice(0, 3).map(n => nw('Attendance', `${n} is absent today. If unplanned, please inform the school.`)).join('') + (ab.length > 3 ? `<p class="note">+ ${ab.length - 3} more</p>` : '') : nw('Class teacher', 'Full attendance today. Well done, 6-B!')); });
      draw(); } };

  MOD.fee = { t: 'Work out a fee with concessions', s: 'Sample school fees. Pick a class, a concession and an instalment plan: EduAI calculates the rest and writes the receipt.',
    h: () => `<div class="g2 top-a tool"><div class="panel form1">
<div class="fld"><label for="fC">Class</label><select id="fC"><option value="60000">Class 1 to 5</option><option value="72000" selected>Class 6 to 8</option><option value="84000">Class 9 to 10</option><option value="96000">Class 11 to 12</option></select></div>
<div class="fld"><label for="fK">Concession</label><select id="fK"><option value="0">None</option><option value="10">Sibling discount (10%)</option><option value="25">Merit scholarship (25%)</option><option value="20">Sports scholarship (20%)</option><option value="50">Staff child (50%)</option><option value="100">RTE 25% quota (100%)</option></select></div>
<div class="fld"><label for="fI">Instalments</label><select id="fI"><option value="1">Annual</option><option value="2">Half-yearly</option><option value="4" selected>Quarterly</option><option value="12">Monthly</option></select></div>
${rng('d', 'Days late on this instalment', 0, 0, 45)}</div>
<div class="tv"><div class="mk mc"><div class="mh"><div><small>Greenfield School · receipt preview</small><b id="fOut"></b></div><span class="pl g">Live</span></div><div id="fRows"></div><small class="mn">GSTIN shown where applicable · tuition eligible under Section 80C · QR verification</small></div></div></div>`,
    i: () => { const run = () => { const base = +$('#fC').value, k = +$('#fK').value, n = +$('#fI').value, d = +$('.tool [data-i="d"]').value; $('.tool [data-v="d"]').textContent = d;
        const net = base * (1 - k / 100), per = net / n, late = net === 0 ? 0 : Math.min(500, Math.max(0, d - 5) * 20); $('#fOut').textContent = inr(per + late) + ' due now';
        $('#fRows').innerHTML = [['Annual tuition', inr(base)], ['Concession', k ? '− ' + inr(base * k / 100) : 'None'], ['Annual payable', inr(net)], [`Instalment (${n === 1 ? 'annual' : '1 of ' + n})`, inr(per)], ['Late fee (5-day grace, ₹20/day, max ₹500)', late ? inr(late) : 'Nil']].map(([a, b]) => `<div class="ln"><span>${a}</span><b>${b}</b></div>`).join('') + `<div class="ln tot"><span>Pay now</span><span>${inr(per + late)}</span></div>`; };
      $$('#fC,#fK,#fI,.tool [data-i="d"]').forEach(x => x.addEventListener('input', run)); run(); } };

  MOD.grade = { t: 'Turn marks into a CBSE report card', s: 'Move the sliders. EduAI applies the CBSE 9-point scale, works out the CGPA and drafts a remark.',
    h: () => `<div class="g2 top-a tool"><div class="panel" id="gS"></div><div class="tv"><div class="mk mc"><div class="mh"><div><small>Amit · Class 9-B · Term 1</small><b>Report card</b></div><span class="pl">CBSE</span></div>
<div class="cg"><b id="gC"></b><span>CGPA</span></div><div class="rg" id="gR"></div><div class="rmk"><small>AI remark · teacher approves before sending</small><p id="gN"></p></div></div></div></div>`,
    i: () => { const subs = [['English', 84], ['Hindi', 76], ['Mathematics', 58], ['Science', 91], ['Social Science', 72]];
      const G = m => m > 90 ? ['A1', 10] : m > 80 ? ['A2', 9] : m > 70 ? ['B1', 8] : m > 60 ? ['B2', 7] : m > 50 ? ['C1', 6] : m > 40 ? ['C2', 5] : m >= 33 ? ['D', 4] : m > 20 ? ['E1', 0] : ['E2', 0];
      $('#gS').innerHTML = subs.map((s, i) => rng(i, s[0] + ' (out of 100)', s[1])).join('');
      const run = () => { const g = subs.map(s => G(s[1])), c = (g.reduce((a, x) => a + x[1], 0) / g.length).toFixed(1); $('#gC').textContent = c;
        $('#gR').innerHTML = subs.map((s, i) => `<div><span>${s[0]} <small class="mute">${s[1]}</small></span><b>${g[i][0]}</b></div>`).join('');
        const best = subs.reduce((a, b) => b[1] > a[1] ? b : a), weak = subs.reduce((a, b) => b[1] < a[1] ? b : a);
        $('#gN').textContent = `Amit shows real strength in ${best[0]} (${G(best[1])[0]}). ${weak[0]} needs focused practice${weak[1] < 60 ? '; a short daily practice plan has been shared' : ''}. Overall a ${c >= 8 ? 'very good' : c >= 6 ? 'steady' : 'challenging'} term.`; };
      $('#gS').addEventListener('input', e => { const i = e.target.dataset.i; if (i == null) return; subs[i][1] = +e.target.value; $(`#gS [data-v="${i}"]`).textContent = e.target.value; run(); }); run(); } };

  MOD.timetable = { t: 'Generate a clash-free timetable', s: 'Press generate. EduAI respects every rule below; mark a teacher absent to see substitution.',
    h: () => `<div class="panel tool"><div class="ctas" style="margin-top:0"><button class="btn" id="tG" type="button">Generate timetable</button><button class="btn ghost" id="tA" type="button">Mark Mrs Iyer (Maths) absent today</button></div>
<div class="scroll" style="margin-top:24px"><table class="ttg" id="tT"></table></div><div id="tC" class="tags2"></div></div>`,
    i: () => { const need = { Maths: 7, English: 6, Science: 6, Hindi: 5, SSt: 5, Computer: 2, PT: 2, Library: 1, Art: 2 }, days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const col = { Maths: '#E8EEFF', Science: '#E3F6F2', English: '#FFF4DF', Hindi: '#F3EAFB', SSt: '#E9F5E1', Computer: '#FFEBDD', PT: '#DDF6F1', Library: '#F4EEE2', Art: '#FCE7F2' }; let tt = null, absent = false;
      const gen = () => { for (let n = 0; n < 300; n++) { let pool = []; Object.entries(need).forEach(([s, k]) => { for (let i = 0; i < k; i++) pool.push(s); }); pool = pool.sort(() => Math.random() - .5);
        const g = days.map((_, d) => pool.slice(d * 6, d * 6 + 6)); const ok = g.every(r => { for (let i = 0; i < 4; i++) if (r[i] === 'Maths' && r[i + 1] === 'Maths' && r[i + 2] === 'Maths') return false; return r.filter(x => x === 'Maths').length <= 2 && r.filter(x => x === 'PT').length <= 1; }); if (ok) return g; } return null; };
      const draw = () => { $('#tT').innerHTML = `<tr><th></th>${[1, 2, 3, 4, 5, 6].map(p => `<th>P${p}</th>`).join('')}</tr>` + tt.map((r, d) => `<tr><th>${days[d]}</th>${r.map(s => { const sub = absent && d === 0 && s === 'Maths'; return `<td${sub ? ' class="sub"' : ` style="background:${col[s]}"`}>${sub ? 'Maths<small>Sub: Mr Khan</small>' : s}</td>`; }).join('')}</tr>`).join('');
        $('#tC').innerHTML = ['No teacher clashes', 'Max 2 maths periods a day', 'No 3 maths in a row', 'One PT a day', 'Library and art included', absent ? 'Substitute notified on WhatsApp' : 'Substitutions ready'].map(c => `<span class="pill t">✓ ${c}</span>`).join(''); };
      $('#tG').addEventListener('click', () => { tt = gen() || tt; draw(); }); $('#tA').addEventListener('click', e => { absent = !absent; e.target.textContent = absent ? 'Mrs Iyer is back' : 'Mark Mrs Iyer (Maths) absent today'; draw(); }); tt = gen(); draw(); } };

  MOD.pipeline = { t: 'Move applicants through admissions', s: 'Tap an applicant to move them to the next stage, and see the WhatsApp the parent receives.',
    h: () => `<div class="tool"><div class="scroll"><div class="kb" id="pK"></div></div><div id="pW" style="margin-top:20px;max-width:460px" aria-live="polite"></div></div>`,
    i: () => { const st = ['Enquiry', 'Applied', 'Test', 'Selected', 'Enrolled']; const msg = ['Thank you for your interest. Apply online: link', 'Application received. App No 2027-0418.', 'Admission test on 12 Feb, 10 AM. Google Maps: link', 'Congratulations! Selected for Class 1. Pay fee by 15 Feb.', 'Enrolled! Download the EduAI app. School code GFS-DEL-01.'];
      const ap = [['Riya', 0], ['Vihaan', 0], ['Saanvi', 1], ['Arnav', 1], ['Kiara', 2], ['Reyan', 3]];
      const draw = () => { $('#pK').innerHTML = st.map((s, i) => `<div class="kc"><h4>${s} <span class="mute">${ap.filter(a => a[1] === i).length}</span></h4>${ap.map((a, j) => a[1] === i ? `<button type="button" data-j="${j}"${i === 4 ? ' class="done"' : ''}>${a[0]}<small>Class 1 · ${i < 4 ? 'tap to move →' : 'enrolled ✓'}</small></button>` : '').join('')}</div>`).join(''); };
      $('#pK').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const a = ap[b.dataset.j]; if (a[1] < 4) a[1]++; draw(); $('#pW').innerHTML = nw(`Admissions · to ${a[0]}’s parent`, msg[a[1]]); }); draw(); } };

  MOD.bus = { t: 'Follow Route 4 live', s: 'Drag the bus along its route. Parents at each stop are alerted five minutes before it arrives.',
    h: () => `<div class="panel tool"><div class="route"><div class="rl"></div><div class="rf" id="bF"></div><div id="bS"></div><div class="rb" id="bB"><svg width="54" height="32" viewBox="0 0 58 34" aria-hidden="true"><rect x="2" y="2" width="54" height="24" rx="7" fill="#F5A524"/><rect x="8" y="7" width="10" height="8" rx="2" fill="#fff"/><rect x="22" y="7" width="10" height="8" rx="2" fill="#fff"/><rect x="36" y="7" width="10" height="8" rx="2" fill="#fff"/><circle cx="14" cy="28" r="5" fill="#1D1D1F"/><circle cx="44" cy="28" r="5" fill="#1D1D1F"/></svg></div></div>
<input type="range" class="slider" id="bR" min="0" max="100" value="0" aria-label="Bus position along Route 4"><div id="bN" class="stackv" aria-live="polite"></div></div>`,
    i: () => { const stops = [['Depot', 0, '7:00'], ['Sector 18', 30, '7:30'], ['Sector 21', 55, '7:42'], ['Green Park', 78, '7:51'], ['School', 100, '8:00']];
      $('#bS').innerHTML = stops.map(s => `<div class="rs" style="left:${s[1]}%"><i></i><b>${s[0]}</b><span>${s[2]}</span></div>`).join('');
      const run = () => { const v = +$('#bR').value; $('#bB').style.left = v + '%'; $('#bF').style.width = v + '%'; const next = stops.find(s => s[1] > v) || stops[4], mins = Math.max(0, Math.round((next[1] - v) * .6)); const ev = [];
        stops.forEach(s => { if (s[1] > 0 && v >= s[1] - 8 && v < s[1]) ev.push(nw(`Transport · ${s[0]} parents`, `Bus is ${Math.max(1, Math.round((s[1] - v) * .6))} minutes from your stop. Please be ready.`)); if (v >= s[1] && s[1] > 0 && s[1] < 100 && v < s[1] + 6) ev.push(nw('Transport', `Bus has reached ${s[0]}. 6 students boarded.`)); });
        if (v >= 100) ev.push(nw('Transport · all parents', 'Bus has arrived at school safely. 42 of 42 students on board.', 'g'));
        $('#bN').innerHTML = `<p style="font-size:18px"><b>Next: ${next[0]}</b> <span class="mute">· ${v >= 100 ? 'arrived' : 'about ' + mins + ' min'}</span></p>` + ev.join(''); };
      $('#bR').addEventListener('input', run); run(); } };

  MOD.library = { t: 'Issue and return a book', s: 'Issue a book, then drag to say how late it came back. EduAI works out the fine (sample rate: ₹2 a day after 14 days).',
    h: () => `<div class="g2 top-a tool"><div class="panel"><div class="books" id="lB"></div></div><div class="panel" id="lO" aria-live="polite"><p class="mute">Choose a book to issue.</p></div></div>`,
    i: () => { const books = [['Wings of Fire', 'A P J Abdul Kalam', '#E5484D'], ['The Jungle Book', 'Rudyard Kipling', '#0E9F8A'], ['Malgudi Days', 'R K Narayan', '#2251FF'], ['Panchatantra', 'Vishnu Sharma', '#F5A524']];
      $('#lB').innerHTML = books.map((b, i) => `<button type="button" data-i="${i}"><span style="background:${b[2]}"></span><span><b>${b[0]}</b><small>${b[1]}</small></span></button>`).join('');
      $('#lB').addEventListener('click', e => { const x = e.target.closest('button'); if (!x) return; $$('#lB button').forEach(y => y.setAttribute('aria-pressed', y === x)); const b = books[x.dataset.i], due = new Date(); due.setDate(due.getDate() + 14);
        $('#lO').innerHTML = `<h3>${b[0]}</h3><p class="mute" style="margin-top:4px">Issued to Amit, Class 6-B · due ${fmtD(due)}</p><div style="margin:18px 0">${nw('Library', `${b[0]} issued, due back ${fmtD(due)}.`)}</div>${rng('l', 'Returned days late', 0, 0, 30)}<p class="bigf" id="lF">No fine</p>`;
        $('#lO [data-i="l"]').addEventListener('input', ev => { const d = +ev.target.value; $('#lO [data-v="l"]').textContent = d; $('#lF').textContent = d ? 'Fine ' + inr(d * 2) : 'No fine'; }); }); } };

  MOD.wallet = { t: 'Shop at the cashless canteen', s: 'Amit has a nut allergy, a ₹150 daily limit and fried food blocked on weekdays by his parents. Try buying.',
    h: () => `<div class="g2 top-a tool"><div class="panel"><div class="kpis">${big('wB', '', 'wallet balance')}${big('wS', '', 'spent today')}</div><div class="items" id="wI"></div><button class="btn ghost sm" id="wT" type="button" style="margin-top:16px">Parent tops up ₹200</button></div><div id="wF" class="stackv" aria-live="polite" style="margin-top:0"><p class="mute">Tap an item to buy it.</p></div></div>`,
    i: () => { let bal = 300, spent = 0; const items = [['Veg poha', 30, ''], ['Fruit bowl', 40, ''], ['Lassi', 35, ''], ['Samosa', 20, 'fried'], ['Peanut chikki', 15, 'nuts'], ['Idli plate', 40, '']]; let first = true;
      const feed = h => { if (first) { $('#wF').innerHTML = ''; first = false; } pushFeed($('#wF'), h, 5, true); };
      const draw = () => { $('#wB').textContent = inr(bal); $('#wS').textContent = inr(spent); };
      $('#wI').innerHTML = items.map((it, i) => `<button type="button" data-i="${i}"><span>${it[0]}</span><b>₹${it[1]}</b></button>`).join('');
      $('#wI').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const it = items[b.dataset.i];
        if (it[2] === 'nuts') return feed(nw('Allergy alert', `Amit tried to buy ${it[0]}. Blocked due to nut allergy.`, 'r'));
        if (it[2] === 'fried') return feed(nw('Blocked by parent', 'Fried food is blocked on weekdays.', 'a'));
        if (spent + it[1] > 150) return feed(nw('Daily limit', '₹150 daily limit reached.', 'a'));
        if (bal < it[1]) return feed(nw('Wallet', 'Balance too low. Top up: link'));
        bal -= it[1]; spent += it[1]; draw(); feed(nw('Wallet', `Amit bought ${it[0]} for ₹${it[1]} at ${now()}.`)); if (bal < 60) feed(nw('Wallet', `Low balance: ${inr(bal)}. Top up: link`, 'a')); });
      $('#wT').addEventListener('click', () => { bal += 200; draw(); feed(nw('Wallet', `₹200 added via UPI. Balance ${inr(bal)}.`, 'g')); }); draw(); } };

  MOD.profile = { t: 'Search students and open a profile', s: 'Sample students. Search by name, class or house, then open a timeline.',
    h: () => `<div class="g2 top-a tool"><div class="panel"><label class="search" for="sQ" style="max-width:none;background:var(--bg)"><input id="sQ" type="search" placeholder="Search name, class or house" aria-label="Search students"></label><div id="sL" class="plist"></div></div><div class="panel" id="sP" aria-live="polite"></div></div>`,
    i: () => { const S = [['Amit Sourav', '6-B', 'Red', 'Sibling: Diya (3-A)', ['Jun 2021 · Admitted to Class 1', 'Apr 2026 · Promoted to Class 6', 'Sep 2026 · Inter-house quiz winner', 'Nov 2026 · Term 1: CGPA 8.8', 'Dec 2026 · 96% attendance']], ['Ananya Rao', '9-C', 'Blue', 'RTE student', ['Apr 2019 · Admitted under RTE quota', 'Apr 2026 · Promoted to Class 9', 'Oct 2026 · APAAR ID linked', 'Nov 2026 · Science olympiad']], ['Kabir Singh', '7-A', 'Green', 'Transport: Route 4', ['Jul 2023 · Transferred in (TC verified by QR)', 'Apr 2026 · Promoted to Class 7', 'Aug 2026 · Football team captain']], ['Meera Iyer', '11-Sci', 'Yellow', 'CWSN: extra time', ['Apr 2016 · Admitted', 'May 2026 · Class 10: 92%', 'Jun 2026 · Science stream (AI recommended)']]];
      const prof = i => { const s = S[i]; $$('#sL button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); $('#sP').innerHTML = `<div class="who2"><i class="av2">${s[0][0]}</i><div><h3 style="margin:0">${s[0]}</h3><p class="mute">Class ${s[1]} · ${s[2]} house · ${s[3]}</p></div></div><ol class="tl2">${s[4].map(t => `<li>${t}</li>`).join('')}</ol>`; };
      let cur = 0; const list = q => { $('#sL').innerHTML = S.map((s, i) => (s.join(' ').toLowerCase().includes(q) ? `<button type="button" data-i="${i}" aria-pressed="${i === cur}"><span>${s[0]}</span><small>${s[1]}</small></button>` : '')).join('') || '<p class="mute">No match.</p>'; };
      $('#sQ').addEventListener('input', e => list(e.target.value.toLowerCase())); $('#sL').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { cur = +b.dataset.i; prof(cur); } }); list(''); prof(0); } };

  /* ---------- the EduAI app, four roles ---------- */
  const ROLES = ['Parent', 'Teacher', 'Student', 'Driver'];
  const SCR = [
    [['Home', [['h', 'Amit · Class 6-B', 'Present today'], ['', 'Bus · Route 4', '5 min from your stop'], ['', 'Homework', 'Maths worksheet 4 · due Thu'], ['', 'Canteen wallet', '₹415 · spent ₹45 today']]], ['Fees', [['', 'Next due · 10 Jan', '₹12,500'], ['d', '', 'Pay with UPI'], ['', 'Last payment', '₹12,500 · receipt PDF']]], ['Bus', [['h', 'Live · Route 4', 'ETA 7:42 AM'], ['', 'Stops', '● Depot  ● Sector 18  ● Sector 21 (your stop)  ○ School']]], ['Results', [['h', 'Term 1', 'CGPA 8.8'], ['', 'AI remark', 'Amit reasons well in science. Fractions need practice: adding unlike denominators.']]]],
    [['Home', [['h', 'Class 6-B · Period 1', 'Take attendance'], ['', 'Today', '5 periods · 1 substitution'], ['', 'AI insight', '14 students add fractions incorrectly']]], ['Marks', [['h', 'Unit test 2 · Maths', '31 of 38 entered'], ['', 'Recent', 'Kabir 18/20 · Ananya 15/20 · Ishaan 19/20…']]], ['Homework', [['h', 'Worksheet 4', '31 submitted'], ['', 'Pending', '7 pending · reminder at 6 PM']]], ['Chat', [['', 'Quiet hours', '9 PM to 7 AM'], ['', 'Inbox', '2 parent messages waiting']]]],
    [['Home', [['h', 'Next class', 'Science · 10:30'], ['', 'Practise today', 'Fractions · 15 min']]], ['Homework', [['', 'Maths', 'Worksheet 4 · upload photo'], ['', 'English', 'Essay · submitted']]], ['Library', [['', 'Borrowed', 'Wings of Fire · due Fri']]], ['Results', [['h', 'Skill radar', 'Logic ▲ · Fractions ▼']]]],
    [['Trip', [['h', 'Route 4 · Bus DL 1P 4521', 'Start trip'], ['', 'Students', '42 assigned · 0 boarded']]], ['Stops', [['', 'Today', '● Depot 7:00  ● Sector 18 7:30  ● Sector 21 7:42  ○ School 8:00']]], ['SOS', [['r', 'Emergency', 'SOS alerts admin, parents and police']]], ['Profile', [['', 'Licence', 'Valid till 2029']]]]
  ];
  /* who holds the phone, and what happens behind each screen: [what it does, [notification from, text], [[link, label]...]] */
  const RWHO = [
    ['Priya Sourav', 'Parent of Amit, Class 6-B', 'parent', '#F59E0B', 'for-parents', 'EduAI for parents'],
    ['Mrs Iyer', 'Maths teacher, Class 6-B', 'teacher', '#0E8F7C', 'for-teachers', 'EduAI for teachers'],
    ['Amit Sourav', 'Student, Class 6-B', 'student', '#7C3AED', 'for-students', 'EduAI for students'],
    ['Ramesh Kumar', 'Driver, Route 4', '', '#0891B2', 'm-transport', 'Transport module']
  ];
  const SINFO = [
    [['Everything about Amit today, on one screen: attendance, bus, homework and canteen.', ['Attendance', 'Amit marked present at 7:46 AM.'], [['m-attendance', 'Attendance'], ['m-transport', 'Transport'], ['m-canteen', 'Canteen and wallet']]],
     ['Pay by UPI or card in two taps. The receipt, with GSTIN and QR, arrives on WhatsApp.', ['Fees', '₹12,500 received. Receipt PDF attached.'], [['m-fees', 'Fee management']]],
     ['The bus on a live map, with an alert a few minutes before your stop.', ['Transport', 'Bus is 5 minutes from Sector 21. Please be ready.'], [['m-transport', 'Transport']]],
     ['Report cards with an AI remark in plain Hindi or English, not just grades.', ['Exams', 'Term 1 report card for Amit is ready.'], [['m-exams', 'Exams and report cards'], ['a-academic', 'Academic intelligence']]]],
    [['Today’s classes, a substitution, and the concept the class is struggling with.', ['Timetable', 'Period 3 substitution: 7-A Maths, Room 12.'], [['m-timetable', 'Timetable'], ['m-attendance', 'Attendance']]],
     ['Marks go in from the phone. Report cards and parent updates fill themselves.', ['Exams', '31 of 38 marks saved for Unit test 2.'], [['m-exams', 'Exams and report cards']]],
     ['See who has submitted. Reminders to parents go out on their own.', ['Homework', 'Reminder sent to 7 parents at 6 PM.'], [['m-communication', 'Communication']]],
     ['Parents can message the teacher, only within the quiet hours the school sets.', ['Communication', 'New message from Priya Sourav (Amit, 6-B).'], [['m-communication', 'Communication']]]],
    [['The next class, and a short practice plan made for what Amit got wrong.', ['EduAI', 'Your 15-minute fractions practice is ready.'], [['a-academic', 'Academic intelligence'], ['m-timetable', 'Timetable']]],
     ['Upload a photo of the work. The teacher sees it straight away.', ['Homework', 'English essay submitted to Mrs Iyer.'], [['m-communication', 'Communication']]],
     ['Borrowed books, due dates and reading suggestions.', ['Library', 'Wings of Fire is due back on Friday.'], [['m-library', 'Library']]],
     ['A skill radar shows strengths and gaps, so the next step is clear.', ['EduAI', 'Logic is up 12% this term.'], [['m-exams', 'Exams and report cards'], ['a-career', 'Career and aptitude mapping']]]],
    [['Start the trip and every parent on the route is told, with no calls.', ['Transport', 'Trip started. 42 parents notified.'], [['m-transport', 'Transport']]],
     ['Every stop in order, with timings, and who boards where.', ['Transport', 'Sector 18 reached. 6 students boarded.'], [['m-transport', 'Transport']]],
     ['One press alerts the admin, parents on the route and the police.', ['Safety', 'SOS drill logged for Route 4.'], [['m-transport', 'Transport'], ['security', 'Security and compliance']]],
     ['Licence and police verification, tracked for compliance.', ['HR', 'Police verification valid till 2028.'], [['m-hr', 'HR and payroll'], ['m-transport', 'Transport']]]]
  ];
  const appPhone = (id, withSeg = true, role = 0) => `<div class="appx">${withSeg ? seg(id + 'R', ROLES, role, 'Choose a role') : ''}<div class="ax" id="${id}X" style="--c:${RWHO[role][3]}">
<aside class="axp ax-l"><div class="ax-who" data-w></div><p class="ax-k">Screens</p><div class="ax-list" data-l role="group" aria-label="Choose a screen"></div><a class="link" data-h href="#"></a></aside>
<div class="phone"><div class="mk ap live" id="${id}" data-r="${role}" data-t="0"></div></div>
<aside class="axp ax-r" aria-live="polite"><p class="ax-k">Behind this screen</p><div data-i></div></aside>
</div><p class="note" style="text-align:center">Tap the phone, or pick a screen from the list. Sample data.</p></div>`;
  const appInit = id => { const el = $('#' + id); if (!el) return; const X = $('#' + id + 'X');
    const side = () => { if (!X) return; const r = +el.dataset.r, t = +el.dataset.t, w = RWHO[r], s = SCR[r], f = SINFO[r][t];
      X.style.setProperty('--c', w[3]);
      $('[data-w]', X).innerHTML = `<span class="ax-av"${w[2] ? ` style="background-image:url(media/roles/${w[2]}.webp)"` : ''} aria-hidden="true">${w[2] ? '' : w[0][0]}</span><div><b>${w[0]}</b><small>${w[1]}</small></div>`;
      $('[data-l]', X).innerHTML = s.map((x, i) => `<button type="button" data-t="${i}" aria-pressed="${i === t}"><i>${i + 1}</i><span><b>${x[0]}</b><small>${SINFO[r][i][0].split(/[.:,]/)[0]}</small></span></button>`).join('');
      const h = $('[data-h]', X); h.href = '#' + w[4]; h.textContent = w[5];
      $('[data-i]', X).innerHTML = `<h3>${s[t][0]}</h3><p>${f[0]}</p><div class="ax-n"><span class="ax-wa" aria-hidden="true"></span><div><small>${f[1][0]} · Greenfield School</small><p>${f[1][1]}</p></div><time>now</time></div><p class="ax-k">Powered by</p><div class="ax-m">${f[2].map(([h, l]) => `<a href="#${h}">${l}</a>`).join('')}</div>`; };
    const draw = () => { const r = +el.dataset.r, t = +el.dataset.t, s = SCR[r];
      el.innerHTML = `<div class="sb"><span>9:41</span><span>●●● 4G</span></div><div class="ah"><i class="av">${ROLES[r][0]}</i><div><small>${ROLES[r]} · Greenfield School</small><b>${s[t][0]}</b></div></div>
<div class="scr">${s[t][1].map(([k, a, b]) => k === 'h' ? `<div class="h1c"><small>${a}</small><b>${b}</b></div>` : k === 'd' ? `<div class="c1 dk" style="text-align:center"><b>${b}</b></div>` : k === 'r' ? `<div class="c1" style="background:#E5484D;text-align:center"><b style="color:#fff;font-size:7cqw">SOS</b><small style="color:#fff">${b}</small></div>` : `<div class="c1"><small>${a}</small><b>${b}</b></div>`).join('')}</div>
<div class="tb" role="tablist">${s.map((x, i) => `<button type="button" role="tab" aria-selected="${i === t}" data-t="${i}" class="${i === t ? 'on' : ''}"><i></i>${x[0]}</button>`).join('')}</div>`; side(); };
    el.addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b && b !== el) { el.dataset.t = b.dataset.t; draw(); } });
    if (X) $('[data-l]', X).addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { el.dataset.t = b.dataset.t; draw(); } });
    const sg = $('#' + id + 'R'); if (sg) sg.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; segOn(id + 'R', b); el.dataset.r = b.dataset.i; el.dataset.t = 0; draw(); });
    draw(); };
  MOD.app = { t: 'Tap through the app', s: 'Switch roles and screens: one app, four experiences.', h: () => appPhone('mApp'), i: () => appInit('mApp') };

  /* ---------- "how it works" with live WhatsApp messages (all modules) ---------- */
  const flowInit = m => { const li = $$('#fl li'), feed = $('#flF'), btn = $('#flP'); let i = -1, t = null;
    const set = k => { i = k; li.forEach((l, j) => { l.classList.toggle('on', j === k); l.classList.toggle('done', j < k); }); const w = m.wa[k % m.wa.length]; pushFeed(feed, bubble(w[0], w[1]), 4); };
    const halt = () => { if (t) clearInterval(t); t = null; btn.textContent = '▶ Play'; };
    const pick = e => { const l = e.target.closest('li'); if (l) { halt(); set(li.indexOf(l)); } };
    $('#fl').addEventListener('click', pick); $('#fl').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } });
    btn.addEventListener('click', () => { if (t) return halt(); btn.textContent = '❚❚ Pause'; if (i >= li.length - 1) { i = -1; feed.innerHTML = ''; } set(i + 1); t = every(() => { if (i >= li.length - 1) return halt(); set(i + 1); }, RM ? 1200 : 2200); });
    set(0); };

  /* ================= AI tools ================= */
  const AI = {};
  AI.scan = { t: 'Watch AI read an answer sheet', s: 'Choose a sample answer, then press scan. EduAI reads the handwriting, finds the misconception and plans the next lesson.',
    h: () => `<div class="g2 top-a tool"><div>${seg('scSeg', ['Fractions (Class 6)', 'Photosynthesis (Class 7)', 'Linear equations (Class 8)'], 0, 'Sample answer')}<div class="sheet" id="scSheet"></div><button class="btn" id="scGo" type="button" style="margin-top:18px">Scan with AI</button></div><div class="panel" id="scOut" aria-live="polite" style="min-height:320px"></div></div>`,
    i: () => { const S = [['Q4. Add 2/3 + 1/4', '2/3 + 1/4 = 3/7', 'Conceptual', 'Adds numerators and denominators instead of finding a common denominator.', 'Fractions → LCM → equivalent fractions', '14 of 38 students in 6-B made the same error.', 'A 10-minute LCM recap before Chapter 5, then 8 practice questions (NCERT Class 6, Ch 7).'], ['Q2. Why do leaves need sunlight?', 'Leaves eat sunlight to grow bigger.', 'Conceptual', 'Treats sunlight as food rather than as the energy used to make food from CO₂ and water.', 'Photosynthesis → energy conversion', '9 of 41 students used “eat” or “food” for sunlight.', 'Use the leaf-starch iodine activity, then revisit NCERT Class 7, Ch 1.'], ['Q6. Solve 3x + 5 = 20', '3x = 25, x = 25/3', 'Procedural', 'Added 5 to both sides instead of subtracting: the inverse operation is reversed.', 'Linear equations → inverse operations', '6 of 39 students reversed the operation.', 'Balance-scale visual and 5 two-step equations (NCERT Class 8, Ch 2).']];
      let k = 0; const sheet = () => { const s = S[k]; $('#scSheet').innerHTML = `<b>${s[0]}</b><p class="hand">${s[1]}</p><div class="scanl" id="scLine"></div>`; $('#scOut').innerHTML = '<p class="mute">Press “Scan with AI”.</p>'; };
      $('#scSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; k = +b.dataset.i; segOn('scSeg', b); sheet(); });
      $('#scGo').addEventListener('click', () => { const s = S[k], ln = $('#scLine'); ln.style.opacity = 1; if (!RM) ln.animate([{ top: '0%' }, { top: '100%' }, { top: '0%' }], { duration: 1400 }); $('#scOut').innerHTML = '<p class="mute">Reading handwriting… mapping to the skill graph…</p>';
        later(() => { ln.style.opacity = 0; $('#scOut').innerHTML = `<div class="enter"><span class="pill r">${s[2]} error</span><h3 style="margin-top:14px">${s[3]}</h3><p class="mute" style="margin-top:12px"><b style="color:var(--text)">Skill chain:</b> ${s[4]}</p><p style="margin-top:10px"><b>Class insight:</b> ${s[5]}</p><div style="margin-top:18px">${nw('Recommended next step', s[6], 'g')}</div></div>`; }, RM ? 200 : 1500); });
      sheet(); } };

  AI.radar = { t: 'Build an aptitude profile', s: 'Move the sliders. The radar redraws and EduAI re-ranks the career paths that fit this profile.',
    h: () => `<div class="g2 top-a tool"><div class="panel" id="rdS"></div><div class="panel"><svg id="rdG" viewBox="0 0 400 400" class="radar" role="img" aria-label="Aptitude radar chart"></svg><h3 style="margin-top:8px">Top career matches</h3><div id="rdM"></div><p class="note" style="margin-top:16px">Sample profile. Real profiles build from 5+ years of school data.</p></div></div>`,
    i: () => { const dims = ['Numerical', 'Spatial', 'Verbal', 'Logical', 'Creative', 'Interpersonal', 'Kinesthetic', 'Musical'], v = [80, 70, 55, 85, 50, 45, 40, 30];
      const paths = [['Engineering (JEE / IIT)', [3, 2, 0, 3, 1, 0, 0, 0]], ['Medicine (NEET)', [2, 1, 1, 2, 0, 2, 1, 0]], ['Chartered Accountancy', [3, 0, 1, 2, 0, 1, 0, 0]], ['Law (CLAT)', [0, 0, 3, 2, 0, 2, 0, 0]], ['Design (NID / NIFT)', [0, 3, 0, 1, 3, 0, 1, 0]], ['Sports science', [0, 1, 0, 0, 0, 1, 3, 0]], ['Music and performing arts', [0, 0, 1, 0, 2, 1, 1, 3]], ['Psychology and teaching', [0, 0, 2, 1, 0, 3, 0, 0]]];
      $('#rdS').innerHTML = dims.map((d, i) => rng(i, d, v[i])).join('');
      const draw = () => { const c = 200, R = 128, pt = (i, r) => [c + r * Math.sin(i / 8 * Math.PI * 2), c - r * Math.cos(i / 8 * Math.PI * 2)].map(n => n.toFixed(1)); let s = '';
        [.25, .5, .75, 1].forEach(f => { s += `<polygon points="${dims.map((_, i) => pt(i, R * f).join(',')).join(' ')}" class="rgd"/>`; });
        dims.forEach((d, i) => { const [x, y] = pt(i, R); s += `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" class="rgd"/>`; const [lx, ly] = pt(i, R + 30); s += `<text x="${lx}" y="${ly}" text-anchor="${lx > 210 ? 'start' : lx < 190 ? 'end' : 'middle'}" dominant-baseline="middle">${d}</text>`; });
        s += `<polygon points="${v.map((x, i) => pt(i, R * x / 100).join(',')).join(' ')}" class="rpoly"/>` + v.map((x, i) => { const [px, py] = pt(i, R * x / 100); return `<circle cx="${px}" cy="${py}" r="4.5" class="rdot"/>`; }).join('');
        $('#rdG').innerHTML = s;
        const top = paths.map(([n, w]) => [n, Math.round(w.reduce((a, x, i) => a + x * v[i], 0) / (w.reduce((a, x) => a + x, 0) * 100) * 100)]).sort((a, b) => b[1] - a[1]).slice(0, 3);
        $('#rdM').innerHTML = top.map(([n, p], i) => barRow(n, p, i ? '' : 'sf')).join(''); };
      $('#rdS').addEventListener('input', e => { const i = e.target.dataset.i; if (i == null) return; v[i] = +e.target.value; $(`#rdS [data-v="${i}"]`).textContent = v[i]; draw(); }); draw(); } };

  AI.engage = { t: 'Calculate a parent engagement score', s: 'Four weighted signals make one score. Move them to see how the school responds.',
    h: () => `<div class="g2 top-a tool"><div class="panel" id="egS"></div><div class="panel" style="text-align:center"><svg viewBox="0 0 240 140" class="gauge" role="img" aria-label="Engagement score gauge"><path d="M20 120 A100 100 0 0 1 220 120" class="gtrack"/><path id="egA" d="M20 120 A100 100 0 0 1 220 120" class="garc" pathLength="100" stroke-dasharray="0 100"/><text x="120" y="112" text-anchor="middle" id="egV" class="gval">0</text></svg><h3 id="egL" style="margin-top:8px"></h3><p class="mute" id="egT" style="margin-top:8px"></p><p class="note" style="margin-top:16px">Sample family.</p></div></div>`,
    i: () => { const f = [['App usage frequency', 35, 70], ['PTM attendance', 30, 50], ['Message response rate', 20, 60], ['Fee payment punctuality', 15, 90]];
      $('#egS').innerHTML = f.map((x, i) => rng(i, `${x[0]} (${x[1]}% weight)`, x[2], 0, 100, '%')).join('');
      const run = () => { const s = Math.round(f.reduce((a, x) => a + x[1] * x[2] / 100, 0)), a = $('#egA'); $('#egV').textContent = s; a.setAttribute('stroke-dasharray', `${s} 100`); a.style.stroke = s >= 70 ? 'var(--teal)' : s >= 45 ? 'var(--saffron)' : 'var(--red)';
        $('#egL').textContent = s >= 70 ? 'Highly engaged family' : s >= 45 ? 'Moderately engaged' : 'Needs outreach';
        $('#egT').textContent = s >= 70 ? 'Keep them close: invite them to volunteer or join the PTA.' : s >= 45 ? 'A personal note from the class teacher after the next PTM helps.' : 'Added to the class teacher’s outreach list: a friendly call this week.'; };
      $('#egS').addEventListener('input', e => { const i = e.target.dataset.i; if (i == null) return; f[i][2] = +e.target.value; $(`#egS [data-v="${i}"]`).textContent = f[i][2]; run(); }); run(); } };

  AI.health = { t: 'Spot a pattern in sick leave', s: 'Sample student: Ishaan, Class 4-B. Absences over the last 8 weeks, by weekday.',
    h: () => `<div class="panel tool"><div class="hgrid" id="hG" role="img" aria-label="Absence heatmap by weekday over eight weeks"></div><div class="ctas"><button class="btn" id="hGo" type="button">Run anomaly detection</button><span class="note"><i class="sw y"></i> absent <i class="sw"></i> present</span></div><div id="hO" aria-live="polite" style="margin-top:18px;max-width:560px"></div></div>`,
    i: () => { const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'], abs = [[1, 1, 1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0], [0, 1, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 1, 0, 0, 0]];
      const draw = hl => { $('#hG').innerHTML = '<span></span>' + [...Array(8)].map((_, i) => `<b>W${i + 1}</b>`).join('') + days.map((d, r) => `<b>${d}</b>` + abs[r].map(a => `<i class="${a ? (hl && r === 0 ? 'r' : 'y') : ''}"></i>`).join('')).join(''); }; draw(false);
      $('#hGo').addEventListener('click', () => { draw(true); $('#hO').innerHTML = nw('Pattern found', 'Ishaan has been absent 7 of the last 8 Mondays. Suggested: a gentle check-in with the family and the school counsellor.', 'r'); }); } };

  AI.social = { t: 'A teacher’s 2-minute weekly check-in', s: 'Rate six skills from 1 to 5. EduAI turns it into a profile and a note for the NEP progress card.',
    h: () => `<div class="g2 top-a tool"><div class="panel" id="soS"></div><div class="panel"><h3 style="margin:0">Meera · Class 7-A</h3><div id="soB"></div><div style="margin-top:20px"><div class="nw g"><b>For the NEP progress card</b><span id="soN"></span></div></div></div></div>`,
    i: () => { const d = [['Leadership', 3], ['Teamwork', 4], ['Communication', 4], ['Emotional regulation', 3], ['Creativity', 5], ['Discipline', 4]];
      const draw = () => { $('#soS').innerHTML = d.map((x, i) => `<div class="rate"><b>${x[0]}</b><div class="seg">${[1, 2, 3, 4, 5].map(n => `<button type="button" aria-pressed="${x[1] === n}" data-i="${i}" data-n="${n}" aria-label="${x[0]} ${n} of 5">${n}</button>`).join('')}</div></div>`).join('');
        $('#soB').innerHTML = d.map(x => `<div class="row"><span>${x[0]}</span><b>${x[1]}/5</b><div class="bar"><i class="${x[1] >= 4 ? 'tl' : x[1] >= 3 ? 'sf' : 'rd'}" style="width:${x[1] * 20}%"></i></div></div>`).join('');
        const top = [...d].sort((a, b) => b[1] - a[1]), low = top[top.length - 1]; $('#soN').textContent = `Meera shines in ${top[0][0].toLowerCase()} and ${top[1][0].toLowerCase()}. This term we’ll gently build her ${low[0].toLowerCase()} through group roles.`; };
      $('#soS').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; d[b.dataset.i][1] = +b.dataset.n; draw(); $(`#soS button[data-i="${b.dataset.i}"][data-n="${b.dataset.n}"]`).focus(); }); draw(); } };

  AI.wellbeing = { t: 'What a counsellor sees, and only with consent', s: 'Tick consent and the signals observed. Nothing is analysed without consent.',
    h: () => `<div class="g2 top-a tool"><div class="panel"><label class="cb big"><input type="checkbox" id="wbC"> Parent has given consent under the DPDP Act</label><p class="mute" style="margin-top:18px;font-size:15px">Signals observed this month (sample student):</p><div id="wbS" class="stackv"></div></div><div class="panel" id="wbO" aria-live="polite"></div></div>`,
    i: () => { const sig = [['Attendance dropped from 96% to 81%', true], ['Marks fell in 3 subjects', true], ['Stopped joining group activities', false], ['Eats alone at lunch (teacher note)', false], ['Missed two counsellor sessions', false]];
      $('#wbS').innerHTML = sig.map((s, i) => `<label class="cb"><input type="checkbox" data-i="${i}" ${s[1] ? 'checked' : ''}> ${s[0]}</label>`).join('');
      const run = () => { $$('#wbS input').forEach(x => sig[x.dataset.i][1] = x.checked); const n = sig.filter(s => s[1]).length;
        if (!$('#wbC').checked) { $('#wbO').innerHTML = `<span class="pill">Locked</span><h3 style="margin-top:14px">Nothing is analysed</h3><p class="mute" style="margin-top:8px">Without consent, EduAI does not process wellbeing signals at all.</p>`; return; }
        $('#wbO').innerHTML = `<span class="pill ${n >= 3 ? 'r' : n >= 2 ? 'a' : 't'}">${n >= 3 ? 'Worth a conversation soon' : n >= 2 ? 'Keep an eye' : 'No concern'}</span><h3 style="margin-top:14px">Counsellor dashboard</h3><p class="mute" style="margin-top:8px">${n} signal${n === 1 ? '' : 's'} this month. This is not a diagnosis, only a prompt for a trained counsellor to check in.</p>${ticks2(['Visible to: school counsellor only', 'Never shown to the student', 'Logged in the audit trail'])}`; };
      $('#wbC').addEventListener('change', run); $('#wbS').addEventListener('change', run); run(); } };
  const ticks2 = arr => `<ul class="ticks">${arr.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;

  /* ================= product tools ================= */
  const PORTAL = {
    dash: ['Good morning, Principal', [['Attendance today', '94%', '1,128 of 1,200'], ['Fees this month', '₹18.4L', '82% of due'], ['New enquiries', '6', '34 this week'], ['Approvals', '9', 'leave, TCs, concessions']], `<div class="dc"><b>Needs attention</b>${[['o', '12 students below 75% attendance', 'board exam eligibility'], ['b', 'Class 9-B maths', 'fractions misconception'], ['y', '3 cheque bounce notices due', 'Section 138 notices ready']].map(([c, a, b]) => `<div class="ins"><i class="${c}"></i><div><b>${a}</b><small>${b}</small></div></div>`).join('')}</div>`],
    fees: ['Fee collection', [['Collected today', '₹2.4L', ''], ['Overdue 15+ days', '42', ''], ['Online share', '71%', '']], `<div class="dc"><b>Overdue</b><table><tr><th>Student</th><th>Class</th><th>Due</th><th>Days</th></tr>${[['Kabir S', '7-A', '₹12,500', 16], ['Ananya R', '9-C', '₹8,200', 9], ['Ishaan P', '4-B', '₹6,750', 7]].map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>`],
    att: ['Attendance', [['Present', '1,128', ''], ['Absent', '58', ''], ['Late', '14', '']], `<div class="dc"><b>Below 75% (Class 9 to 12)</b><div class="ins"><i class="o"></i><div><b>12 students</b><small>parents alerted · class teachers notified</small></div></div></div>`],
    adm: ['Admissions 2027-28', [['Enquiries', '412', ''], ['Applications', '238', ''], ['Selected', '96', ''], ['Enrolled', '71', '']], `<div class="dc"><b>Top sources</b><div class="ins"><i class="b"></i><div><b>School website 38%</b><small>referrals 27% · walk-in 21%</small></div></div></div>`]
  };
  const portalHtml = () => `<div class="tool">${seg('apSeg', ['Dashboard', 'Fees', 'Attendance', 'Admissions'], 0, 'Admin portal screen')}<div class="win" style="margin-top:24px"><div class="wb"><i></i><i></i><i></i><span>app.eduai.in</span></div><div class="mk dash big2"><aside><div class="dl"><i class="lg"></i>EduAI</div>${['Dashboard', 'Fees', 'Attendance', 'Admissions'].map((x, i) => `<span data-k="${i}"${i ? '' : ' class="on"'}><i></i>${x}</span>`).join('')}</aside><div class="dm" id="apMain"></div></div></div><p class="note" style="margin-top:12px;text-align:center">Sample data.</p></div>`;
  const portalInit = () => { const keys = ['dash', 'fees', 'att', 'adm'];
    const set = k => { const [t, kp, body] = PORTAL[keys[k]]; $('#apMain').innerHTML = `<div class="dh"><div><small>Greenfield School</small><b>${t}</b></div><em>+ Quick action</em></div><div class="kp" style="grid-template-columns:repeat(${kp.length},minmax(0,1fr))">${kp.map(([a, b, c]) => `<div><small>${a}</small><b>${b}</b><span class="up">${c}</span></div>`).join('')}</div>${body}`;
      $$('.dash aside span[data-k]').forEach(s => s.classList.toggle('on', +s.dataset.k === k)); $$('#apSeg button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === k)); };
    $('#apSeg').addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); });
    $('.dash.big2 aside').addEventListener('click', e => { const s = e.target.closest('[data-k]'); if (s) set(+s.dataset.k); }); set(0); };

  const chainsHtml = () => `<div class="panel tool" style="max-width:720px;margin:auto"><div class="split"><h3 style="margin:0">Group dashboard</h3>${seg('chMet', ['Attendance', 'Fee collection', 'Board results'], 0, 'Metric')}</div><div id="chBars" style="margin-top:12px"></div><p class="note" style="margin-top:16px">Sample branches and figures.</p></div>`;
  const chainsInit = () => { const data = [[96, 92, 89, 94], [88, 76, 91, 83], [91, 87, 79, 85]];
    const set = i => { const mx = Math.max(...data[i]); $('#chBars').innerHTML = data[i].map((v, j) => barRow(`Branch ${j + 1}${v === mx ? ' · top' : ''}`, v, v === mx ? 'sf' : '')).join(''); $$('#chMet button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === i)); };
    $('#chMet').addEventListener('click', e => { const b = e.target.closest('button'); if (b) set(+b.dataset.i); }); set(0); };

  const INTEGRATIONS = [['Tally Prime', 'Accounting'], ['Razorpay', 'Payments'], ['PayU', 'Payments'], ['Cashfree', 'Payments and auto-collect'], ['Paytm', 'Payments'], ['WhatsApp Business API', 'Messaging'], ['DLT SMS gateways', 'Messaging'], ['UDISE+', 'Government data'], ['CBSE and CISCE portals', 'Board data'], ['National Scholarship Portal', 'Scholarships'], ['NDEAR', 'Digital education architecture'], ['ZKTeco and Mantra', 'Biometric devices'], ['RFID readers', 'Attendance and canteen'], ['GPS trackers', 'Transport'], ['Google Maps', 'Distance and directions'], ['REST API and webhooks', 'Build your own']];

  /* ================= other interactive pieces ================= */
  const morning = () => `<div class="panel"><div class="kpis k2">${[['94%', 'attendance today'], ['₹18.4L', 'fees this month'], ['6', 'new enquiries'], ['9', 'approvals waiting']].map(([a, b]) => `<div class="kpi"><b>${a}</b><span>${b}</span></div>`).join('')}</div><div style="margin-top:22px" class="stackv">${nw('Needs attention', '12 students below 75% attendance (board eligibility)', 'a')}${nw('EduAI insight', 'Class 9-B maths: fractions misconception')}</div><p class="note" style="margin-top:14px">Sample data.</p></div>`;

  /* go-live: clock + WhatsApp messages as each step completes */
  const goLiveInit = () => { const mins = [5, 8, 15, 32, 45, 50, 58]; const msgs = [['EduAI', 'Greenfield School has been created. Code GFS-DEL-01.'], ['EduAI', 'Welcome to EduAI! Admin login: admin.eduai.app · OTP to 98XXXXX890'], ['Setup', '12 classes and 38 sections confirmed.'], ['Setup', '1,200 students and 84 staff imported. 3 rows need a phone number.'], ['Setup', 'Fee structure saved: 9 heads, quarterly instalments.'], ['Setup', '1,146 parent accounts created; 214 sibling links found.'], ['To parents', 'Your child Amit is registered at Greenfield School. Download the EduAI app, enter GFS-DEL-01, log in with OTP.']];
    const li = $$('#glS li'), feed = $('#glF'), btn = $('#glP'); let i = -1, t = null;
    const set = k => { i = k; li.forEach((l, j) => { l.classList.toggle('on', j === k); l.classList.toggle('done', j < k); }); $('#glClock').textContent = mins[k] + ' min'; pushFeed(feed, bubble(msgs[k][0], msgs[k][1]), 4); };
    const halt = lbl => { if (t) clearInterval(t); t = null; btn.textContent = lbl || '▶ Play onboarding'; };
    const pick = e => { const l = e.target.closest('li'); if (l) { halt(); set(li.indexOf(l)); } };
    $('#glS').addEventListener('click', pick); $('#glS').addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(e); } });
    btn.addEventListener('click', () => { if (t) return halt(); feed.innerHTML = ''; btn.textContent = '❚❚ Pause'; set(0); t = every(() => { if (i >= li.length - 1) return halt('▶ Replay'); set(i + 1); }, RM ? 900 : 1600); }); };

  return { MOD, AI, appPhone, appInit, flowInit, portalHtml, portalInit, chainsHtml, chainsInit, INTEGRATIONS, morning, goLiveInit, every, later, stop, seg, segOn };
})();
