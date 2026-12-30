/* التواريخ: حالة واحدة يشترك فيها شريط السؤال والتقويم وبطاقة الاستفسار والشريط السفلي.
   الأيام المحجوزة تنكتب في config.js (booked) وتظهر مشطوبة. */
(function () {
  'use strict';
  const C = window.KANAF || {},
    DAY = 864e5,
    KEY = 'kanaf-draft';
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const parse = s => {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(s || '');
    return m ? new Date(+m[1], m[2] - 1, +m[3]) : null;
  };
  const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n),
    today = () => {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      return d;
    };
  const loc = l => (l === 'en' ? 'en-GB' : 'ar-SA-u-ca-gregory-nu-latn'),
    hij = l => (l === 'en' ? 'en' : 'ar-SA') + '-u-ca-islamic-umalqura-nu-latn';
  const fmt = (d, l, o) => d.toLocaleDateString(loc(l), o || { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const nights = (n, l) =>
    l === 'en' ? n + (n === 1 ? ' night' : ' nights') : n === 1 ? 'ليلة واحدة' : n === 2 ? 'ليلتان' : n <= 10 ? n + ' ليالٍ' : n + ' ليلة';
  const people = (n, l) =>
    l === 'en' ? n + (n === 1 ? ' guest' : ' guests') : n === 1 ? 'شخص واحد' : n === 2 ? 'شخصان' : n <= 10 ? n + ' أشخاص' : n + ' شخصًا';
  const T = {
    ar: {
      pickIn: 'اختر يوم الوصول',
      pickOut: 'والآن يوم المغادرة',
      clear: 'امسح التواريخ',
      prev: 'الشهر السابق',
      next: 'الشهر التالي',
      full: 'محجوز',
      cal: 'تقويم التواريخ',
      to: ' إلى ',
      hi: 'السلام عليكم، أرغب بالسؤال عن توفر شاليه كنف' + (C.priceFrom ? '.' : ' وسعره.'),
      in: 'الوصول',
      out: 'المغادرة',
      any: 'التواريخ: لم تحدد بعد',
      count: 'العدد',
      name: 'الاسم',
      note: 'ملاحظة',
    },
    en: {
      pickIn: 'Pick your arrival day',
      pickOut: 'Now your departure day',
      clear: 'Clear dates',
      prev: 'Previous month',
      next: 'Next month',
      full: 'Booked',
      cal: 'Dates calendar',
      to: ' to ',
      hi: 'Hello, I would like to ask about ' + (C.priceFrom ? 'availability' : 'availability and the price') + ' at Kanaf chalet.',
      in: 'Arrival',
      out: 'Departure',
      any: 'Dates: not chosen yet',
      count: 'Guests',
      name: 'Name',
      note: 'Note',
    },
  };
  const S = { in: '', out: '', guests: 2, name: '', note: '' },
    subs = new Set(),
    cap = parseInt(C.maxGuests, 10) || 0,
    max = cap || 10;
  const full = new Set();
  (Array.isArray(C.booked) ? C.booked : []).forEach(r => {
    const [a, b] = String(r).split('/').map(parse);
    if (a) for (let d = a; d <= (b || a); d = add(d, 1)) full.add(iso(d));
  });
  function clean() {
    const a = parse(S.in),
      b = parse(S.out);
    if (!a || a < today() || full.has(S.in)) S.in = S.out = '';
    else if (!b || b <= a) S.out = '';
    else
      for (let d = a; d < b; d = add(d, 1))
        if (full.has(iso(d))) {
          S.out = '';
          break;
        }
    S.guests = Math.max(1, Math.min(max, Math.round(S.guests) || 2));
  }
  function take(o) {
    if (o && typeof o === 'object') {
      for (const k of ['in', 'out', 'name', 'note']) if (typeof o[k] === 'string') S[k] = o[k];
      if (o.guests) S.guests = +o.guests;
    }
    clean();
  }
  try {
    take(JSON.parse(sessionStorage.getItem(KEY)));
  } catch (e) {
    clean();
  }
  function set(p) {
    Object.assign(S, p);
    clean();
    try {
      sessionStorage.setItem(KEY, JSON.stringify(S));
    } catch (e) {}
    subs.forEach(f => f());
  }
  const count = () => (S.in && S.out ? Math.round((parse(S.out) - parse(S.in)) / DAY) : 0);
  function message(l) {
    const t = T[l],
      a = parse(S.in),
      b = parse(S.out),
      r = [t.hi];
    if (a) r.push(t.in + ': ' + fmt(a, l));
    else r.push(t.any);
    if (b) r.push(t.out + ': ' + fmt(b, l) + ' (' + nights(count(), l) + ')');
    r.push(t.count + ': ' + people(S.guests, l));
    if (S.name.trim()) r.push(t.name + ': ' + S.name.trim());
    if (S.note.trim()) r.push(t.note + ': ' + S.note.trim());
    return r.join('\n');
  }
  const link = l => 'https://wa.me/' + String(C.whatsapp || '').replace(/\D/g, '') + '?text=' + encodeURIComponent(message(l));

  /* تقويم بشهر أو شهرين، ووصول ومغادرة */
  function Calendar(el, opt) {
    let l = opt.lang || 'ar',
      view = parse(S.in) || add(today(), 3),
      hover = null;
    view = new Date(view.getFullYear(), view.getMonth(), 1);
    el.classList.add('cal');
    const h = (t, c, x) => {
        const e = document.createElement(t);
        if (c) e.className = c;
        if (x != null) e.textContent = x;
        return e;
      },
      two = () => (opt.wide ? opt.wide() : innerWidth >= 760);
    function build() {
      const t = T[l],
        n = two() ? 2 : 1;
      el.textContent = '';
      el.dir = l === 'en' ? 'ltr' : 'rtl';
      const box = h('div', 'cal-months');
      box.setAttribute('role', 'group');
      box.setAttribute('aria-label', t.cal);
      const arrow = (d, name) => {
        const b = h('button', 'cal-go ' + (d < 0 ? 'back' : 'fwd'));
        b.type = 'button';
        b.setAttribute('aria-label', name);
        b.innerHTML =
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d < 0 === (l !== 'en') ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7') + '"/></svg>';
        b.onclick = () => {
          view = new Date(view.getFullYear(), view.getMonth() + d, 1);
          build();
          el.querySelector(d < 0 ? '.back' : '.fwd').focus();
        };
        return b;
      };
      const back = arrow(-1, t.prev),
        now = today();
      back.disabled = view <= now;
      el.append(back, arrow(1, t.next));
      for (let k = 0; k < n; k++) {
        const y = view.getFullYear(),
          m = view.getMonth() + k,
          first = new Date(y, m, 1),
          last = new Date(y, m + 1, 0),
          w = h('div', 'cal-m'),
          hm = d => d.toLocaleDateString(hij(l), { month: 'long' }).replace(/[ʻʿʼ]/g, '’'),
          a = hm(first),
          b = hm(last);
        const head = h('p', 'cal-t');
        head.append(h('b', '', fmt(first, l, { month: 'long', year: 'numeric' })), h('span', '', a === b ? a : a + t.to + b));
        w.append(head);
        const g = h('div', 'cal-g');
        for (let i = 0; i < 7; i++)
          g.append(h('i', 'dow', new Date(2026, 1, 1 + i).toLocaleDateString(loc(l), { weekday: l === 'en' ? 'short' : 'long' }).replace(/^ال/, '')));
        for (let i = 0; i < first.getDay(); i++) g.append(h('i'));
        for (let i = 1; i <= last.getDate(); i++) {
          const d = new Date(y, m, i),
            q = h('button', 'day');
          q.type = 'button';
          q.dataset.d = iso(d);
          q.append(h('span', '', String(i)));
          q.onclick = () => pick(d);
          q.onpointerenter = e => {
            if (e.pointerType === 'mouse' && S.in && !S.out) {
              hover = d;
              marks();
            }
          };
          g.append(q);
        }
        w.append(g);
        box.append(w);
      }
      box.onpointerleave = () => {
        if (hover) {
          hover = null;
          marks();
        }
      };
      box.onkeydown = e => {
        const c = parse((document.activeElement.dataset || {}).d),
          s = { ArrowRight: l === 'en' ? 1 : -1, ArrowLeft: l === 'en' ? -1 : 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
        if (!c || !s) return;
        e.preventDefault();
        const d = add(c, s);
        if (d < today()) return;
        if (!el.querySelector('[data-d="' + iso(d) + '"]')) {
          view = new Date(d.getFullYear(), d.getMonth() - (s > 0 ? n - 1 : 0), 1);
          build();
        }
        el.querySelector('[data-d="' + iso(d) + '"]').focus();
      };
      const foot = h('div', 'cal-f'),
        hint = h('p');
      hint.setAttribute('aria-live', 'polite');
      const cl = h('button', '', t.clear);
      cl.type = 'button';
      cl.onclick = () => set({ in: '', out: '' });
      foot.append(hint, cl);
      el.append(box, foot);
      marks();
    }
    const stop = () => {
      const a = parse(S.in);
      if (!a || S.out || !full.size) return null;
      for (let d = add(a, 1), i = 0; i < 400; i++, d = add(d, 1)) if (full.has(iso(d))) return d;
      return null;
    };
    function pick(d) {
      const a = parse(S.in),
        end = stop();
      if (!a || S.out || d <= a || (end && d > end)) {
        if (full.has(iso(d))) return;
        set({ in: iso(d), out: '' });
      } else {
        set({ out: iso(d) });
        if (opt.done) opt.done();
      }
      hover = null;
      marks();
    }
    function marks() {
      const t = T[l],
        a = parse(S.in),
        b = parse(S.out) || (hover && a && hover > a ? hover : null),
        now = today(),
        end = stop();
      el.querySelectorAll('.day').forEach(q => {
        const d = parse(q.dataset.d),
          A = a && +d === +a,
          B = b && +d === +b,
          F = full.has(q.dataset.d) && !(end && +d === +end);
        q.disabled = d < now || F;
        q.classList.toggle('full', F);
        q.classList.toggle('from', !!A);
        q.classList.toggle('to', !!B);
        q.classList.toggle('mid', !!(a && b && d > a && d < b));
        q.classList.toggle('one', !!(A && !b));
        q.setAttribute('aria-pressed', A || (S.out && B) ? 'true' : 'false');
        q.setAttribute('aria-label', fmt(d, l) + (F ? '، ' + t.full : ''));
      });
      const f = el.querySelector('.cal-f');
      f.firstChild.textContent = !a ? t.pickIn : !S.out ? t.pickOut : nights(count(), l);
      f.lastChild.hidden = !a;
    }
    let was = two();
    addEventListener('resize', () => {
      if (two() !== was) {
        was = two();
        build();
      }
    });
    subs.add(marks);
    build();
    return {
      lang(x) {
        l = x;
        build();
      },
      show(d) {
        view = new Date(d.getFullYear(), d.getMonth(), 1);
        build();
      },
    };
  }

  /* إذا تحدّثت الصفحة وهي مفتوحة داخل عارض Claude، يرجع اللي اختاره الزائر */
  const hot = window.claude && window.claude.hot;
  if (hot)
    try {
      if (hot.snapshot) hot.snapshot(() => ({ draft: Object.assign({}, S) }));
      const back = d => {
        if (d && d.draft) {
          take(d.draft);
          set({});
        }
      };
      if (hot.ready) hot.ready(back);
      else back(hot.data);
    } catch (e) {}

  window.KanafDates = { S, T, set, on: f => subs.add(f), count, message, link, Calendar, fmt, parse, nights, people, cap, max };
})();
