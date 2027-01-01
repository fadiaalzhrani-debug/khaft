/* صفحة كنف: جدار الصور، المواصفات، الجولة في الغرف، التواريخ، والمعرض */
(function () {
  'use strict';
  const C = window.KANAF || {},
    D = window.KanafDates,
    S = D.S,
    $ = (s, p) => (p || document).querySelector(s),
    $$ = (s, p) => [...(p || document).querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  };
  const icon = (n, c) => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'),
      u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    u.setAttribute('href', '#i-' + n);
    s.setAttribute('aria-hidden', 'true');
    if (c) s.setAttribute('class', c);
    s.append(u);
    return s;
  };
  const fonts = $('#fonts'),
    fontsOn = () => (fonts.media = 'all');
  if (fonts && fonts.media !== 'all') fonts.sheet ? fontsOn() : fonts.addEventListener('load', fontsOn);
  let L = 'ar';
  const i = () => (L === 'en' ? 1 : 0),
    tr = p => p[i()],
    has = v => v !== undefined && v !== null && String(v).trim() !== '',
    list = v => (Array.isArray(v) ? v.filter(has) : []);

  /* الصور: العرض الأصلي والارتفاع والمقاسات المتوفرة */
  const PICS = window.KANAF_PICS,
    src = (k, w) => 'images/rooms/' + k + '-' + w + '.webp',
    set = (m, k, sizes) => {
      const p = PICS[k];
      m.srcset = p.s.map(w => src(k, w) + ' ' + w + 'w').join(', ');
      m.sizes = sizes;
      m.width = p.w;
      m.height = p.h;
      m.src = src(k, p.s[Math.min(1, p.s.length - 1)]);
    };
  const SHOTS = {
    living: ['الصالة', 'Living room'],
    dining: ['السفرة', 'Dining'],
    tv: ['ركن التلفزيون', 'TV corner'],
    bed: ['الغرفة الرئيسية', 'Main bedroom'],
    master: ['الغرفة الرئيسية من الجهة الثانية', 'Main bedroom, the other side'],
    tub: ['حوض الاستحمام', 'Bathtub'],
    twin: ['غرفة السريرين', 'Twin bedroom'],
    single: ['سرير مفرد', 'Single bed'],
  };
  const ALL = Object.keys(SHOTS).filter(k => PICS[k]);

  /* ---------- جدار الصور: الواجهة تصغر وتصير وسط باقي الغرف ---------- */
  const hero = $('#hero'),
    wall = $('.wall'),
    say = $('.say'),
    all = $('.all'),
    front = $('.t0');
  // باقي صور الجدار تنزل بعد صورة الواجهة، حتى تظهر الصالة أسرع شيء
  const cover = $('img', front),
    fill = () =>
      $$('.wall img[data-p]').forEach(m => {
        m.decoding = 'async';
        set(m, m.dataset.p, '(min-aspect-ratio:1/1) 38vw, 70vw');
      });
  if (cover.complete) fill();
  else ['load', 'error'].forEach(n => cover.addEventListener(n, fill, { once: true }));
  $$('#dates img[data-p]').forEach(m => {
    m.loading = 'lazy';
    set(m, m.dataset.p, '100vw');
  });
  if (!calm) {
    let q = 0;
    const ease = t => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const move = () => {
      q = 0;
      const pin = hero.offsetHeight - innerHeight,
        y = Math.max(0, scrollY);
      if (y > hero.offsetHeight) return;
      const p = Math.min(1, y / (pin * 0.92)),
        e = ease(p);
      wall.style.transform = 'scale(' + (1 - 0.38 * e).toFixed(4) + ')';
      front.style.borderRadius = Math.min(46, p * 260).toFixed(1) + 'px';
      const a = Math.max(0, 1 - p * 3.2);
      say.style.transform = 'translate3d(0,' + (p * 130).toFixed(1) + 'px,0)';
      say.style.opacity = a.toFixed(3);
      say.style.visibility = a ? '' : 'hidden';
      const b = Math.max(0, Math.min(1, (p - 0.72) / 0.2));
      all.style.opacity = b.toFixed(3);
      all.style.visibility = b ? 'visible' : '';
    };
    const ask = () => q || (q = requestAnimationFrame(move));
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    move();
  }

  /* ---------- داخل الشاليه: الثابت مكتوب في الصفحة، والباقي يجي من config.js ---------- */
  const clock = v =>
    String(v)
      .replace(/\s*ص\s*$/, ' am')
      .replace(/\s*م\s*$/, ' pm');
  const extras = () =>
    [
      has(C.maxGuests) && ['people', 'السعة', D.people(+C.maxGuests, 'ar'), 'Sleeps', D.people(+C.maxGuests, 'en')],
      has(C.area) && ['size', 'المساحة', C.area + ' متر مربع', 'Area', C.area + ' m²'],
      has(C.bathrooms) && ['tap', 'دورات المياه', String(C.bathrooms), 'Bathrooms', String(C.bathrooms)],
      has(C.checkIn) && ['clock', 'الدخول', 'من ' + C.checkIn, 'Check-in', 'From ' + clock(C.checkIn)],
      has(C.checkOut) && ['clock', 'الخروج', 'حتى ' + C.checkOut, 'Check-out', 'Until ' + clock(C.checkOut)],
      ...list(C.amenities).map((a, n) => ['star', a, '', list(C.amenitiesEn)[n] || a, '']),
    ].filter(Boolean);
  function drawMore() {
    const u = $('#more'),
      x = extras();
    u.textContent = '';
    u.hidden = !x.length;
    x.forEach(f => {
      const l = el('li', 'ico');
      l.append(icon(f[0]), el('b', '', f[1 + i() * 2]));
      if (f[2 + i() * 2]) l.append(el('span', '', f[2 + i() * 2]));
      u.append(l);
    });
  }

  /* ---------- الجولة: كاميرا تتحرك داخل الصورة نحو كل تفصيل ----------
     بيانات الغرف والنقاط في js/rooms.js، وكل صورة لها كاميرا واحدة */
  const ROOMS = window.KANAF_TOUR,
    CAM = {};
  const stage = $('.stage'),
    cams = $('.cams'),
    tabs = $('.tabs'),
    note = $('.note'),
    tour = $('#tour'),
    play = $('.play');
  let room = 0,
    spot = 0,
    auto = !calm,
    seen = false,
    timer = 0;
  const BEAT = 5200;
  const aim = cut => {
    const s = ROOMS[room].s[spot],
      c = CAM[s[8]],
      m = c.firstChild,
      w = stage.clientWidth,
      h = stage.clientHeight,
      p = PICS[s[8]],
      s0 = Math.max(w / p.w, h / p.h),
      W = p.w * s0,
      H = p.h * s0,
      wide = innerWidth >= 900,
      top = wide ? 84 : 0, // الشرح فوق الصورة من تحت، وعلى الكمبيوتر الأزرار فوقها بعد، فالمشهد يتوسط اللي بينهما
      low = wide ? note.offsetHeight + 24 : $('p', note).offsetHeight + 10,
      view = h - top - low;
    const z = Math.max(1, Math.min(2.3, w / (s[6] * W), view / (s[7] * H)));
    const ax = w / 2,
      ay = top + view / 2;
    const x = Math.min(0, Math.max(w - W * z, ax - s[4] * W * z)),
      y = Math.min(0, Math.max(h - H * z, ay - s[5] * H * z));
    c.classList.toggle('cut', !!cut);
    m.style.width = W + 'px';
    m.style.height = H + 'px';
    m.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) scale(' + z.toFixed(4) + ')';
  };
  const load = (r, s) => {
    const q = ROOMS[r] && ROOMS[r].s[s],
      m = q && CAM[q[8]].firstChild;
    if (m && !m.src) set(m, q[8], '(min-width:900px) 130vw, 190vw');
  };
  function label() {
    const r = ROOMS[room],
      s = r.s[spot];
    $('h3', note).textContent = r.n[i()];
    $('#view').setAttribute('aria-label', r.n[i()]);
    $('p', note).textContent = s[1 + i() * 2];
    $$('button', $('.spots')).forEach((b, n) => b.setAttribute('aria-pressed', n === spot));
    $$('button', tabs).forEach((b, n) => {
      b.setAttribute('aria-selected', n === room);
      b.tabIndex = n === room ? 0 : -1;
    });
  }
  function drawSpots() {
    const b = $('.spots');
    b.textContent = '';
    ROOMS[room].s.forEach((s, n) => {
      const q = el('button', '', s[i() * 2]);
      q.type = 'button';
      q.onclick = () => {
        stop();
        go(room, n);
      };
      b.append(q);
    });
  }
  // يوسّط الزر المختار في صفه إذا كان الصف أطول من الشاشة
  const middle = (row, n) => {
    const a = row.children[n].getBoundingClientRect(),
      b = row.getBoundingClientRect();
    if (row.scrollWidth > row.clientWidth) row.scrollBy({ left: a.left + a.width / 2 - b.left - b.width / 2, behavior: calm ? 'auto' : 'smooth' });
  };
  function go(r, s) {
    const was = ROOMS[room].s[spot][8],
      fresh = r !== room;
    room = r;
    spot = s;
    load(r, s);
    const pic = ROOMS[r].s[s][8];
    for (const k in CAM) CAM[k].classList.toggle('on', k === pic);
    if (fresh) {
      drawSpots();
      middle(tabs, r);
    }
    middle($('.spots'), s);
    label();
    aim(pic !== was);
    setTimeout(() => (ROOMS[r].s[s + 1] ? load(r, s + 1) : load((r + 1) % ROOMS.length, 0)), 900);
    beat();
  }
  const beat = () => {
    clearTimeout(timer);
    tour.classList.toggle('auto', auto && seen);
    if (auto && seen)
      timer = setTimeout(() => {
        if (spot + 1 < ROOMS[room].s.length) go(room, spot + 1);
        else go((room + 1) % ROOMS.length, 0);
      }, BEAT);
  };
  const face = () => {
    play.textContent = '';
    play.append(icon(auto ? 'stop' : 'play'));
    play.setAttribute('aria-label', tr(auto ? ['إيقاف الحركة', 'Pause'] : ['تشغيل الجولة', 'Play']));
  };
  const stop = () => {
    auto = false;
    face();
    beat();
  };
  play.onclick = () => {
    auto = !auto;
    face();
    beat();
  };
  tour.style.setProperty('--beat', BEAT + 'ms');
  ROOMS.forEach(r =>
    r.s.forEach(s => {
      if (CAM[s[8]]) return;
      const c = (CAM[s[8]] = el('div', 'cam')),
        m = el('img');
      m.alt = '';
      m.decoding = 'async';
      c.append(m);
      cams.append(c);
    }),
  );
  ROOMS.forEach((r, n) => {
    const t = el('button');
    t.type = 'button';
    t.setAttribute('role', 'tab');
    t.setAttribute('aria-controls', 'view');
    t.onclick = () => {
      stop();
      go(n, 0);
    };
    tabs.append(t);
  });
  tabs.addEventListener('keydown', e => {
    const d = { ArrowLeft: L === 'en' ? -1 : 1, ArrowRight: L === 'en' ? 1 : -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    stop();
    go((room + d + ROOMS.length) % ROOMS.length, 0);
    tabs.children[room].focus();
  });
  $('.full').onclick = () => {
    stop();
    openBox(ROOMS[room].s[spot][8]);
  };
  cams.children[0].classList.add('on');
  new IntersectionObserver(
    q => {
      const on = q[q.length - 1].isIntersecting;
      if (on) load(room, spot);
      if (on !== seen) {
        seen = on;
        beat();
      }
    },
    { threshold: 0.35 },
  ).observe(stage);
  new IntersectionObserver(q => q.some(e => e.isIntersecting) && load(0, 0), { rootMargin: '900px 0px' }).observe(stage);
  new ResizeObserver(() => aim(true)).observe(stage);
  // سحب باليد على الجوال: يمين ويسار بين التفاصيل
  let sx = null,
    sy = 0;
  stage.addEventListener('touchstart', e => ((sx = e.touches[0].clientX), (sy = e.touches[0].clientY)), { passive: true });
  stage.addEventListener(
    'touchend',
    e => {
      if (sx === null) return;
      const dx = e.changedTouches[0].clientX - sx,
        dy = e.changedTouches[0].clientY - sy;
      sx = null;
      if (Math.abs(dx) < 44 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      stop();
      const d = dx > 0 === (L !== 'en') ? 1 : -1,
        n = spot + d;
      if (n >= 0 && n < ROOMS[room].s.length) go(room, n);
      else {
        const r = (room + d + ROOMS.length) % ROOMS.length;
        go(r, d > 0 ? 0 : ROOMS[r].s.length - 1);
      }
    },
    { passive: true },
  );

  /* ---------- التواريخ ---------- */
  const W = {
    pick: ['اختر اليوم', 'Pick a day'],
    guests: ['الأشخاص', 'Guests'],
    less: ['أقل', 'Fewer'],
    more: ['أكثر', 'More'],
    ask: ['اسأل عن التوفر', 'Ask about dates'],
    send: ['أرسل في الواتساب', 'Send on WhatsApp'],
    dates: ['اختر التواريخ', 'Choose dates'],
    of: [' من ', ' of '],
    book: ['احجز من ', 'Book on '],
    fine: [
      'الواتساب للأسئلة، والحجز والدفع من منصة حجز مرخصة.',
      'WhatsApp is for questions. Booking and payment happen on a licensed booking platform.',
    ],
  };
  const short = d => D.fmt(d, L, { weekday: 'short', day: 'numeric', month: 'short' }),
    ready = () => S.in && S.out;
  const out = a => {
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  };
  let syncs = [];
  function drawSend() {
    const b = $('#send');
    b.textContent = '';
    const w = el('div', 'step'),
      r = el('span'),
      m = el('button', '', '−'),
      o = el('output'),
      p = el('button', '', '+');
    m.type = p.type = 'button';
    m.onclick = () => D.set({ guests: S.guests - 1 });
    p.onclick = () => D.set({ guests: S.guests + 1 });
    m.setAttribute('aria-label', tr(W.less));
    p.setAttribute('aria-label', tr(W.more));
    r.append(m, o, p);
    w.append(el('span', '', tr(W.guests)), r);
    b.append(w);
    const P = [
      ['gathern', ['جاذر إن', 'Gathern']],
      ['airbnb', ['Airbnb', 'Airbnb']],
    ].filter(([k]) => /^https:\/\//.test(C[k] || ''));
    P.forEach(([k, n]) => {
      const q = out(el('a', 'btn', tr(W.book) + tr(n)));
      q.href = C[k];
      b.append(q);
    });
    const a = out(el('a', P.length ? 'btn ghost' : 'btn'));
    a.append(icon('wa'), el('span', '', tr(W.send)));
    b.append(a);
    if (!P.length) b.append(el('p', 'fine', tr(W.fine)));
    syncs.push(() => {
      o.textContent = D.people(S.guests, L);
      m.disabled = S.guests <= 1;
      p.disabled = S.guests >= D.max;
      a.href = D.link(L);
      $$('[data-v]').forEach(e => {
        const d = D.parse(S[e.dataset.v]);
        e.textContent = d ? short(d) : tr(W.pick);
      });
    });
  }
  function drawDock() {
    const w = $('#dock-when'),
      g = $('#dock-go');
    w.onclick = () => $('#pick').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    syncs.push(() => {
      w.textContent = '';
      const r = ready(),
        o = { day: 'numeric', month: 'short' };
      w.append(
        el(
          'b',
          '',
          r ? D.nights(D.count(), L) : has(C.priceFrom) ? (L === 'en' ? 'From SAR ' + C.priceFrom : 'من ' + C.priceFrom + ' ريال') : tr(W.dates),
        ),
        el('span', '', r ? D.fmt(D.parse(S.in), L, o) + D.T[L].to + D.fmt(D.parse(S.out), L, o) : D.people(S.guests, L)),
      );
      g.textContent = r ? tr(W.send) : tr(W.ask);
      if (r) out(g).href = D.link(L);
      else {
        g.removeAttribute('target');
        g.href = '#pick';
      }
    });
  }

  /* ---------- المعرض ---------- */
  const lb = $('#box'),
    reel = $('.reel', lb);
  function fillBox() {
    reel.textContent = '';
    ALL.forEach(k => {
      const f = el('figure'),
        m = el('img');
      m.loading = 'lazy';
      m.alt = tr(SHOTS[k]);
      set(m, k, '(min-width:900px) 90vh, 96vw');
      m.style.setProperty('--a', PICS[k].w / PICS[k].h);
      f.append(m);
      reel.append(f);
    });
  }
  const now = () => {
    const c = reel.getBoundingClientRect();
    let b = 0,
      d = 1e9;
    [...reel.children].forEach((f, n) => {
      const r = f.getBoundingClientRect(),
        q = Math.abs(r.left + r.width / 2 - c.left - c.width / 2);
      if (q < d) {
        d = q;
        b = n;
      }
    });
    return b;
  };
  const title = () => {
    const n = now();
    $('.box-top b').textContent = tr(SHOTS[ALL[n]]);
    $('.box-top span').textContent = n + 1 + tr(W.of) + ALL.length;
  };
  const to = (n, smooth) => {
    const f = reel.children[(n + ALL.length) % ALL.length],
      a = f.getBoundingClientRect(),
      c = reel.getBoundingClientRect();
    reel.scrollTo({ left: reel.scrollLeft + a.left + a.width / 2 - c.left - c.width / 2, behavior: smooth && !calm ? 'smooth' : 'instant' });
  };
  let aimN = null,
    at = 0;
  reel.addEventListener('pointerdown', () => (aimN = null));
  const turn = d => {
    const t = performance.now(),
      n = (aimN !== null && t - at < 1200 ? aimN : now()) + d;
    aimN = (n + ALL.length) % ALL.length;
    at = t;
    to(aimN, aimN === n);
  };
  function openBox(k) {
    if (!reel.children.length) fillBox();
    lb.showModal();
    to(ALL.indexOf(k));
    title();
  }
  let lt = 0;
  reel.addEventListener('scroll', () => lt || (lt = requestAnimationFrame(() => ((lt = 0), title()))), { passive: true });
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b) openBox(b.dataset.k);
  });
  $('.x', lb).onclick = () => lb.close();
  $('.nx', lb).onclick = () => turn(1);
  $('.pv', lb).onclick = () => turn(-1);
  lb.addEventListener('click', e => e.target.tagName === 'FIGURE' && lb.close());
  lb.addEventListener('keydown', e => {
    const s = { ArrowLeft: L === 'en' ? -1 : 1, ArrowRight: L === 'en' ? 1 : -1 }[e.key];
    if (s) {
      e.preventDefault();
      turn(s);
    }
  });

  /* ---------- النصوص واللغة ---------- */
  $$('[data-en]').forEach(e => (e.dataset.ar = e.innerHTML));
  $$('[data-en-label]').forEach(e => (e.dataset.arLabel = e.getAttribute('aria-label')));
  $$('[data-en-alt]').forEach(e => (e.dataset.arAlt = e.alt));
  let cal = null;
  const sync = () => syncs.forEach(f => f());
  function paint() {
    const en = L === 'en',
      h = document.documentElement;
    h.lang = L;
    h.dir = en ? 'ltr' : 'rtl';
    $$('[data-en]').forEach(e => (e.innerHTML = en ? e.dataset.en : e.dataset.ar));
    $$('[data-en-label]').forEach(e => e.setAttribute('aria-label', en ? e.dataset.enLabel : e.dataset.arLabel));
    $$('[data-en-alt]').forEach(e => (e.alt = en ? e.dataset.enAlt : e.dataset.arAlt));
    $$('.lang').forEach((b, n) => {
      b.textContent = n ? (en ? 'العربية' : 'English') : en ? 'ع' : 'EN';
      b.lang = en ? 'ar' : 'en';
      if (!n) b.setAttribute('aria-label', en ? 'ع: التبديل إلى العربية' : 'EN: Switch to English');
    });
    document.title = en ? 'Kanaf chalet | Furnished chalet for daily rent' : 'شاليه كنف | شاليه مفروش للإيجار اليومي';
    const city = en ? C.cityEn || C.city : C.city,
      cost = has(C.priceFrom) ? (en ? 'From SAR ' + C.priceFrom + ' per night' : 'من ' + C.priceFrom + ' ريال لليلة') : '',
      line = [has(city) && city, cost].filter(Boolean).join(en ? ' · ' : ' · ');
    $('#price').hidden = !line;
    $('#price').textContent = line;
    const map = /^https:\/\//.test(C.mapUrl || ''),
      place = map || has(city);
    $('#place').hidden = !place;
    $('#bar a[href="#place"]').hidden = !place;
    $('#where').textContent = city || '';
    $('#map').hidden = !map;
    if (map) $('#map').href = C.mapUrl;
    drawMore();
    [...tabs.children].forEach((b, n) => (b.textContent = ROOMS[n].t[i()]));
    drawSpots();
    label();
    face();
    aim(true);
    syncs = [];
    drawSend();
    drawDock();
    const ln = $('#links');
    ln.textContent = '';
    [
      ['instagram', ['انستقرام', 'Instagram']],
      ['gathern', ['جاذر إن', 'Gathern']],
      ['airbnb', ['Airbnb', 'Airbnb']],
    ].forEach(([k, n]) => {
      if (/^https:\/\//.test(C[k] || '')) {
        const a = out(el('a', '', tr(n)));
        a.href = C[k];
        ln.append(a);
      }
    });
    $('#legal').textContent = has(C.licence) ? (en ? 'Licence no. ' : 'رقم الترخيص ') + C.licence : '';
    if (cal) cal.lang(L);
    else cal = D.Calendar($('#cal'), { lang: L, wide: () => false });
    reel.textContent = '';
    $$('.box-top b, .box-top span').forEach(e => (e.textContent = ''));
    sync();
  }
  D.on(sync);
  $$('.lang').forEach(
    b =>
      (b.onclick = () => {
        L = L === 'en' ? 'ar' : 'en';
        paint();
      }),
  );
  paint();

  /* شريط الجوال: يطلع بعد الواجهة ويختفي عند التقويم إلا إذا اكتملت التواريخ */
  const dock = $('#dock'),
    near = { hero: true, dates: false },
    show = () => dock.classList.toggle('up', !near.hero && (!near.dates || !!ready()) && !near.send);
  const eye = (s, k, m) =>
    new IntersectionObserver(
      q => {
        near[k] = q[q.length - 1].isIntersecting;
        show();
      },
      { rootMargin: m || '0px' },
    ).observe($(s));
  eye('#hero', 'hero', '-40% 0px 0px');
  eye('.panel', 'dates', '-30% 0px -30%');
  eye('#send', 'send');
  D.on(show);
})();
