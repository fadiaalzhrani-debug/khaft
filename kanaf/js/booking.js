/* الحجز: تقويم نطاق (وصول ومغادرة) ورسالة واتساب تتكوّن قدام الزائر.
   KanafBooking(el, {lang}) يركّب النموذج داخل أي عنصر، والألوان من متغيرات CSS تبدأ بـ --bk */
(function () {
  'use strict';
  const C = window.KANAF || {}, DAY = 864e5, KEY = 'kanaf-draft';
  const T = {
    ar: { pickIn: 'اختر يوم الوصول', pickOut: 'والآن يوم المغادرة', clear: 'امسح التواريخ', prev: 'الشهر السابق', next: 'الشهر التالي', guests: 'عدد الأشخاص', less: 'أقل', more: 'أكثر', name: 'الاسم', namePh: 'اكتب اسمك', note: 'ملاحظة', notePh: 'مناسبة، وقت الوصول، أي طلب', msg: 'رسالتك جاهزة', send: 'أرسلها على واتساب', need: 'اختر التواريخ أولًا', book: 'احجز من', ask: 'عندك سؤال قبل؟ أرسله على واتساب:', gathern: 'جاذر إن', airbnb: 'Airbnb', hi: 'السلام عليكم، ودي أسأل عن توفر كنف.', in: 'الوصول', out: 'المغادرة', count: 'العدد', nameL: 'الاسم', noteL: 'ملاحظة', any: 'التواريخ: لم تتحدد بعد', cal: 'تقويم الحجز', fits: n => 'الشاليه يتسع إلى ' + n },
    en: { pickIn: 'Pick your arrival day', pickOut: 'Now your departure day', clear: 'Clear dates', prev: 'Previous month', next: 'Next month', guests: 'Guests', less: 'Fewer', more: 'More', name: 'Name', namePh: 'Your name', note: 'Note', notePh: 'Occasion, arrival time, any request', msg: 'Your message is ready', send: 'Send on WhatsApp', need: 'Pick your dates first', book: 'Book on', ask: 'A question first? Send it on WhatsApp:', gathern: 'Gathern', airbnb: 'Airbnb', hi: 'Hello, I would like to ask if Kanaf is available.', in: 'Arrival', out: 'Departure', count: 'Guests', nameL: 'Name', noteL: 'Note', any: 'Dates: not decided yet', cal: 'Booking calendar', fits: n => 'Sleeps up to ' + n }
  };
  const loc = l => l === 'en' ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn';
  const hij = l => (l === 'en' ? 'en' : 'ar-SA') + '-u-ca-islamic-umalqura-nu-latn';
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = s => { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || ''); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; };
  const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const long = (d, l) => d.toLocaleDateString(loc(l), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  function nights(n, l) {
    if (l === 'en') return n + (n === 1 ? ' night' : ' nights');
    return n === 1 ? 'ليلة واحدة' : n === 2 ? 'ليلتان' : n <= 10 ? n + ' ليالٍ' : n + ' ليلة';
  }
  function people(n, l) {
    if (l === 'en') return n + (n === 1 ? ' guest' : ' guests');
    return n === 1 ? 'شخص واحد' : n === 2 ? 'شخصان' : n <= 10 ? n + ' أشخاص' : n + ' شخصًا';
  }
  const store = { get() { try { return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }, set(s) { try { sessionStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { } } };
  const wa = text => 'https://wa.me/' + String(C.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(text);

  /* الحجز النهائي من منصة مرخصة: يظهر الزر أول ما ينحط الرابط في config.js */
  function platforms(L) {
    const t = T[L || 'ar'], ok = ['gathern', 'airbnb'].filter(k => /^https:\/\//.test(C[k] || '')); if (!ok.length) return null;
    const w = document.createElement('div'); w.className = 'bk-book';
    ok.forEach(k => { const a = document.createElement('a'); a.href = C[k]; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t.book + ' ' + t[k]; w.append(a); });
    const p = document.createElement('p'); p.textContent = t.ask; w.append(p); return w;
  }

  function KanafBooking(el, opt) {
    let L = (opt && opt.lang) || 'ar', t = T[L];
    const s = Object.assign({ in: '', out: '', guests: 2, name: '', note: '' }, store.get());
    if (parse(s.in) && parse(s.in) < today()) s.in = s.out = '';
    let view = parse(s.in); if (!view) { view = today(); view.setDate(view.getDate() + 3); } view = new Date(view.getFullYear(), view.getMonth(), 1); let hover = null;
    const cap = parseInt(C.maxGuests, 10) || 0, max = cap || 10; s.guests = Math.min(s.guests, max);
    el.classList.add('bk');
    const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };

    function message() {
      const a = parse(s.in), b = parse(s.out), r = [t.hi];
      if (a) r.push(t.in + ': ' + long(a, L)); if (a && b) r.push(t.out + ': ' + long(b, L) + ' (' + nights(Math.round((b - a) / DAY), L) + ')');
      if (!a) r.push(t.any);
      r.push(t.count + ': ' + people(s.guests, L)); if (s.name.trim()) r.push(t.nameL + ': ' + s.name.trim()); if (s.note.trim()) r.push(t.noteL + ': ' + s.note.trim());
      return r.join('\n');
    }
    let grid, title, sub, hint, out, bubble, send, prev, clear, gOut, nIn, nNote;
    function build() {
      t = T[L]; el.textContent = '';
      const cal = h('div', 'bk-cal'); cal.setAttribute('role', 'group'); cal.setAttribute('aria-label', t.cal);
      const top = h('div', 'bk-top'), mid = h('div', 'bk-month'); title = h('strong'); sub = h('small'); mid.append(title, sub); mid.setAttribute('aria-live', 'polite');
      const arrow = (dir, lab) => { const b = h('button', 'bk-arrow'); b.type = 'button'; b.setAttribute('aria-label', lab); b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ((dir < 0) === (L === 'ar') ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7') + '"/></svg>'; b.onclick = () => { view = new Date(view.getFullYear(), view.getMonth() + dir, 1); paint(); }; return b; };
      prev = arrow(-1, t.prev); top.append(prev, mid, arrow(1, t.next));
      const dow = h('div', 'bk-dow'); for (let i = 0; i < 7; i++) { const d = new Date(2026, 1, 1 + i); const e = h('span', '', d.toLocaleDateString(loc(L), { weekday: L === 'en' ? 'short' : 'long' }).replace(/^ال/, '')); dow.append(e); }
      grid = h('div', 'bk-days'); hint = h('p', 'bk-hint'); hint.setAttribute('aria-live', 'polite');
      clear = h('button', 'bk-clear', t.clear); clear.type = 'button'; clear.onclick = () => { s.in = s.out = ''; hover = null; save(); };
      const foot = h('div', 'bk-foot'); foot.append(hint, clear); cal.append(top, dow, grid, foot);
      grid.onpointerleave = () => { if (hover) { hover = null; marks(); } };
      grid.onkeydown = e => { const k = { ArrowRight: L === 'ar' ? -1 : 1, ArrowLeft: L === 'ar' ? 1 : -1, ArrowUp: -7, ArrowDown: 7 }[e.key]; const c = document.activeElement.dataset.d; if (!k || !c) return; e.preventDefault(); const d = parse(c); d.setDate(d.getDate() + k); if (d < today()) return; if (d.getMonth() !== view.getMonth() || d.getFullYear() !== view.getFullYear()) { view = new Date(d.getFullYear(), d.getMonth(), 1); paint(); } const q = grid.querySelector('[data-d="' + iso(d) + '"]'); if (q) q.focus(); };

      const form = h('div', 'bk-form');
      const g = h('div', 'bk-field bk-guests'); const gl = h('span', 'bk-label', t.guests), st = h('div', 'bk-step');
      const mk = (d, lab, sign) => { const b = h('button', '', sign); b.type = 'button'; b.setAttribute('aria-label', lab); b.onclick = () => { s.guests = Math.max(1, Math.min(max, s.guests + d)); save(); }; return b; };
      gOut = h('output'); gOut.setAttribute('aria-live', 'polite'); st.append(mk(-1, t.less, '−'), gOut, mk(1, t.more, '+')); g.append(gl, st); if (cap) g.append(h('small', 'bk-cap', t.fits(people(cap, L))));
      const inp = (id, lab, ph, tag) => { const w = h('label', 'bk-field'); w.htmlFor = id; const i = h(tag); i.id = id; i.placeholder = ph; i.autocomplete = tag === 'input' ? 'name' : 'off'; if (tag === 'textarea') i.rows = 2; w.append(h('span', 'bk-label', lab), i); return [w, i]; };
      const [nw, ni] = inp('kanaf-name', t.name, t.namePh, 'input'), [mw, mi] = inp('kanaf-note', t.note, t.notePh, 'textarea'); nIn = ni; nNote = mi; ni.value = s.name; mi.value = s.note; ni.maxLength = 60; mi.maxLength = 300;
      ni.oninput = () => { s.name = ni.value; save(true); }; mi.oninput = () => { s.note = mi.value; save(true); }; form.append(g, nw, mw);

      const side = h('div', 'bk-msg'); side.append(h('span', 'bk-label', t.msg)); bubble = h('div', 'bk-bubble'); bubble.setAttribute('aria-live', 'polite');
      send = h('a', 'bk-send'); send.target = '_blank'; send.rel = 'noopener'; send.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4a12 12 0 0 0-10.300 18.100L4 28l6.100-1.600A12 12 0 1 0 16 4zm6.900 16.900c-.3.800-1.700 1.600-2.400 1.600-.600.100-1.400.100-2.300-.100-4-1.200-6.600-4.800-6.800-5.100-.200-.300-1.600-2.200-1.600-4.200s1-2.900 1.400-3.300c.400-.400.800-.5 1.100-.5h.8c.3 0 .6 0 .9.700l1.200 2.800c.100.200.2.500 0 .8l-.5.8-.6.600c-.2.200-.4.400-.200.800.2.400 1 1.700 2.200 2.700 1.500 1.300 2.700 1.700 3.100 1.900.4.200.6.200.8-.100l1.200-1.400c.3-.4.600-.3.900-.200l2.700 1.300c.4.200.7.300.8.500.100.100.100.900-.2 1.700z"/></svg>'; send.append(h('span', '', t.send));
      side.append(bubble, send);
      const book = platforms(L); if (book) side.insertBefore(book, side.firstChild);
      el.append(cal, form, side); paint();
    }
    function paint() {
      const y = view.getFullYear(), m = view.getMonth(), n = new Date(y, m + 1, 0).getDate(), lead = new Date(y, m, 1).getDay(), now = today();
      title.textContent = view.toLocaleDateString(loc(L), { month: 'long', year: 'numeric' });
      const f = d => d.toLocaleDateString(hij(L), { month: 'long' }), a = f(new Date(y, m, 1)), b = f(new Date(y, m, n)); sub.textContent = a === b ? a : a + (L === 'en' ? ' to ' : ' إلى ') + b;
      prev.disabled = view <= now; grid.textContent = '';
      for (let i = 0; i < lead; i++) grid.append(h('i'));
      for (let i = 1; i <= n; i++) { const d = new Date(y, m, i), b2 = h('button', 'bk-day'); b2.type = 'button'; b2.dataset.d = iso(d); b2.append(h('span', '', String(i))); b2.setAttribute('aria-label', long(d, L)); if (d < now) b2.disabled = true; if (d.getDay() > 4) b2.classList.add('we'); b2.onclick = () => pick(d); b2.onpointerenter = e => { if (e.pointerType === 'mouse' && s.in && !s.out) { hover = d; marks(); } }; grid.append(b2); }
      marks(); sync();
    }
    function marks() {
      const a = parse(s.in), b = parse(s.out) || (hover && a && hover > a ? hover : null);
      for (const q of grid.querySelectorAll('.bk-day')) { const d = parse(q.dataset.d); const A = a && +d === +a, B = b && +d === +b; q.classList.toggle('from', !!(A)); q.classList.toggle('to', !!B); q.classList.toggle('mid', !!(a && b && d > a && d < b)); q.classList.toggle('one', !!(A && !b)); q.setAttribute('aria-pressed', A || (s.out && B) ? 'true' : 'false'); }
    }
    function pick(d) { const a = parse(s.in); if (!a || s.out || d <= a) { s.in = iso(d); s.out = ''; } else s.out = iso(d); hover = null; save(); if (opt && opt.onpick) opt.onpick(s); }
    function sync() {
      const a = parse(s.in), b = parse(s.out); hint.textContent = !a ? t.pickIn : !b ? t.pickOut : nights(Math.round((b - a) / DAY), L); clear.hidden = !a;
      gOut.textContent = people(s.guests, L); const msg = message(); bubble.textContent = msg; send.href = wa(msg); send.classList.toggle('ready', !!(a && b));
      if (opt && opt.onchange) opt.onchange({ in: a, out: b, nights: a && b ? Math.round((b - a) / DAY) : 0, guests: s.guests, name: s.name, note: s.note, href: send.href, message: msg, lang: L, fmt: { nights, people, long, loc: loc(L) } });
    }
    function save(light) { store.set(s); if (!light) marks(); sync(); }
    build();
    /* إذا تحدّثت الصفحة وهي مفتوحة داخل عارض Claude، يرجع اللي كتبه الزائر مثل ما كان */
    const hot = window.claude && window.claude.hot;
    if (hot) {
      const back = d => { d = d && d.booking; if (!d || typeof d !== 'object') return; for (const k of ['in', 'out', 'name', 'note']) if (typeof d[k] === 'string') s[k] = d[k]; if (d.guests >= 1 && d.guests <= max) s.guests = Math.round(d.guests); const a = parse(s.in); if (a && a < today()) s.in = s.out = ''; if (parse(s.in)) view = new Date(parse(s.in).getFullYear(), parse(s.in).getMonth(), 1); store.set(s); build(); };
      try { if (hot.snapshot) hot.snapshot(() => ({ booking: Object.assign({}, s) })); if (hot.ready) hot.ready(back); else back(hot.data); } catch (e) { }
    }
    return { lang(l) { L = l; build(); }, state: s, refresh: sync };
  }
  window.KanafBooking = KanafBooking; window.kanafWa = wa; window.kanafPlatforms = platforms;
})();
