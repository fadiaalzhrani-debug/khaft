/* صفحة كنف العقارية: شريط الغرف، استعراض الغرف (رسم وصورة)، المواصفات، التوفر، ومعرض الصور */
(function () {
  'use strict';
  const C = window.KANAF || {},
    D = window.KanafDates,
    S = D.S,
    $ = (s, p) => (p || document).querySelector(s),
    $$ = (s, p) => [...(p || document).querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
    phone = matchMedia('(max-width:760px)'),
    img = k => 'images/photos/' + k + '.webp';
  const el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  };
  const icon = id => {
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'),
      u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
    s.setAttribute('aria-hidden', 'true');
    u.setAttribute('href', '#' + id);
    s.append(u);
    return s;
  };
  // احتياط لو السطر اللي يشغّل الخطوط في رأس الصفحة انمنع
  const fonts = $('#fonts'),
    fontsOn = () => (fonts.media = 'all');
  if (fonts && fonts.media !== 'all') fonts.sheet ? fontsOn() : fonts.addEventListener('load', fontsOn);
  let L = 'ar';
  const i = () => (L === 'en' ? 1 : 0),
    tr = p => p[i()];

  /* كل صورة: العرض على الارتفاع، نقطة التركيز، الوصف، وأسماء القطع عليها (يسار%، أعلى%) */
  const SHOTS = {
    living: {
      r: 1164 / 1567,
      f: 0.3,
      y: 0.62,
      alt: ['صالة الشاليه: كنبتان وثلاث طاولات وستارة طويلة', 'Living room: two sofas, three tables and a long curtain'],
      pins: [
        [19, 36, 'ستارة من السقف إلى الأرض', 'Ceiling-to-floor curtain'],
        [36, 24, 'مصباح معلق', 'Pendant lamp'],
        [90, 30, 'مكيف سبليت', 'Split air conditioner'],
        [24, 62, 'كنبة بثلاثة مقاعد', 'Three-seat sofa'],
        [73, 65, 'كنبة بمقعدين', 'Two-seat sofa'],
        [36, 72, 'ثلاث طاولات', 'Three tables'],
      ],
    },
    dining: {
      r: 1116 / 1576,
      f: 0.5,
      y: 0.8,
      sy: 0.3,
      alt: ['طاولة طعام وأربعة كراسي تحت مصباح معلق', 'Dining table and four chairs under a pendant lamp'],
      pins: [
        [24, 30, 'لوحة جدارية', 'Wall art'],
        [60, 16, 'مصباح معلق', 'Pendant lamp'],
        [95, 66, 'خزانة بإضاءة مخفية', 'Cabinet with concealed light'],
        [22, 69, 'طاولة طعام', 'Dining table'],
        [58, 78, 'أربعة كراسي', 'Four chairs'],
      ],
    },
    tv: {
      r: 1151 / 1414,
      f: 0.63,
      y: 0.3,
      alt: ['تلفزيون داخل جدار أبيض وسط المكان', 'Television set into a freestanding white wall'],
      pins: [
        [63, 51, 'تلفزيون داخل الجدار', 'Television in the wall'],
        [29, 69, 'خزانة بأرفف مضاءة', 'Cabinet with lit shelves'],
        [34, 31, 'مكيف سبليت', 'Split air conditioner'],
        [70, 87, 'أرضية بنقشة خشب', 'Wood-pattern floor'],
      ],
    },
    master: {
      r: 1143 / 1153,
      f: 0.37,
      y: 0.5,
      alt: ['الغرفة الرئيسية: سرير مزدوج وحوض استحمام', 'Main bedroom: a double bed and a bathtub'],
      pins: [
        [42, 13, 'مكيف سبليت', 'Split air conditioner'],
        [22, 56, 'سرير مزدوج', 'Double bed'],
        [57, 60, 'طاولة جانبية', 'Side table'],
        [89, 38, 'رف مضاء', 'Lit niche'],
        [79, 72, 'حوض استحمام', 'Bathtub'],
      ],
    },
    master2: {
      r: 1149 / 1147,
      f: 0.4,
      y: 0.5,
      alt: ['السرير المزدوج والحوض جنب الستارة', 'The double bed, with the bathtub by the curtain'],
      pins: [
        [36, 52, 'سرير مزدوج', 'Double bed'],
        [74, 12, 'ستارة من السقف إلى الأرض', 'Ceiling-to-floor curtain'],
        [84, 38, 'حوض استحمام', 'Bathtub'],
      ],
    },
    tub: {
      r: 1158 / 1486,
      f: 0.6,
      y: 0.9,
      sy: 0.5,
      alt: ['حوض استحمام مستقل جنب الستارة', 'Freestanding bathtub by the curtain'],
      pins: [
        [25, 11, 'مصباح منسوج', 'Woven lamp'],
        [66, 44, 'ستارة من السقف إلى الأرض', 'Ceiling-to-floor curtain'],
        [9, 70, 'خلاط أرضي', 'Floor-standing tap'],
        [55, 84, 'حوض مستقل', 'Bathtub'],
      ],
    },
    twin: {
      r: 1069 / 1150,
      f: 0.63,
      y: 0.4,
      alt: ['غرفة بسريرين ومرآة طويلة وستارة', 'Twin bedroom with a tall mirror and a curtain'],
      pins: [
        [39, 13, 'مكيف سبليت', 'Split air conditioner'],
        [59, 31, 'مرآة طويلة', 'Tall mirror'],
        [90, 15, 'ستارة من السقف إلى الأرض', 'Ceiling-to-floor curtain'],
        [34, 57, 'سرير مفرد', 'Single bed'],
        [62, 80, 'سرير مفرد', 'Single bed'],
      ],
    },
    single: {
      r: 1030 / 1051,
      f: 0.5,
      y: 0.5,
      alt: ['سرير مفرد برأس منجّد ولوح خشب خلفه', 'Single bed with an upholstered headboard and a wood panel'],
      pins: [
        [62, 41, 'إضاءة مخفية', 'Concealed lighting'],
        [88, 58, 'لوح خشب', 'Wood panel'],
        [50, 78, 'سرير مفرد', 'Single bed'],
      ],
    },
  };
  const ALL = Object.keys(SHOTS);
  const STRIP = [
    ['living', 'الصالة', 'Living room'],
    ['dining', 'السفرة', 'Dining'],
    ['tv', 'ركن التلفزيون', 'TV corner'],
    ['master', 'الغرفة الرئيسية', 'Main bedroom'],
    ['tub', 'الحوض', 'Bathtub'],
    ['twin', 'غرفة السريرين', 'Twin bedroom'],
  ];
  const ROOMS = [
    {
      shots: ['living'],
      n: ['الصالة', 'Living room'],
      d: [
        'كنبتان حول ثلاث طاولات، ومصباح معلق في الوسط، وستارة على كامل الجدار.',
        'Two sofas around three tables, a pendant lamp in the middle, and a curtain across the whole wall.',
      ],
    },
    {
      shots: ['dining'],
      n: ['السفرة', 'Dining'],
      d: [
        'طاولة لأربعة أشخاص تحت مصباح معلق، وبجانبها خزانة بإضاءة مخفية.',
        'A table for four under a pendant lamp, next to a cabinet with concealed lighting.',
      ],
    },
    {
      shots: ['tv'],
      n: ['ركن التلفزيون', 'TV corner'],
      d: [
        'التلفزيون مثبت داخل جدار أبيض وسط المكان، بحافة منحنية وخطوط سوداء رفيعة.',
        'The television is set into a freestanding white wall with a curved edge and thin black lines.',
      ],
    },
    {
      shots: ['master', 'master2', 'tub'],
      n: ['الغرفة الرئيسية', 'Main bedroom'],
      d: [
        'سرير مزدوج برأس منجّد، وحوض استحمام مستقل داخل الغرفة.',
        'A double bed with an upholstered headboard, and a freestanding bathtub in the room.',
      ],
    },
    {
      shots: ['twin', 'single'],
      n: ['غرفة السريرين', 'Twin bedroom'],
      d: ['سريران مفردان، ومرآة طويلة تحتها رف بأدراج.', 'Two single beds, and a tall mirror above a shelf with drawers.'],
    },
  ];
  const QUICK = [
    ['p-bed', 'غرفتا نوم', 'سرير مزدوج وسريران مفردان', 'Two bedrooms', 'One double bed, two singles'],
    ['p-sofa', 'صالة', 'كنبتان وثلاث طاولات', 'Living room', 'Two sofas and three tables'],
    ['p-table', 'سفرة', 'طاولة وأربعة كراسي', 'Dining', 'A table and four chairs'],
    ['p-tub', 'حوض استحمام', 'داخل الغرفة الرئيسية', 'Bathtub', 'Inside the main bedroom'],
  ];
  const has = v => v !== undefined && v !== null && String(v).trim() !== '';
  const hour = v =>
      String(v)
        .replace(/(\d)\s*ص$/, '$1 AM')
        .replace(/(\d)\s*م$/, '$1 PM'),
    list = v => (Array.isArray(v) ? v.filter(has) : []);
  const sheet = () =>
    [
      ['نوع العقار', 'شاليه مفروش', 'Property', 'Furnished chalet'],
      ['التأجير', 'يومي', 'Rental', 'Daily'],
      has(C.priceFrom) && ['السعر', 'من ' + C.priceFrom + ' ريال لليلة', 'Price', 'From SAR ' + C.priceFrom + ' per night'],
      has(C.area) && ['المساحة', C.area + ' متر مربع', 'Area', C.area + ' m²'],
      has(C.maxGuests) && ['السعة', D.people(+C.maxGuests, 'ar'), 'Sleeps', D.people(+C.maxGuests, 'en')],
      ['غرف النوم', 'غرفتان', 'Bedrooms', 'Two'],
      ['الأسرّة', 'سرير مزدوج وسريران مفردان', 'Beds', 'One double, two singles'],
      has(C.bathrooms) && ['دورات المياه', String(C.bathrooms), 'Bathrooms', String(C.bathrooms)],
      ['الاستحمام', 'حوض مستقل داخل الغرفة الرئيسية', 'Bathtub', 'Freestanding, inside the main bedroom'],
      ['الجلوس', 'كنبة بثلاثة مقاعد وكنبة بمقعدين', 'Seating', 'A three-seat and a two-seat sofa'],
      ['السفرة', 'طاولة وأربعة كراسي', 'Dining', 'A table and four chairs'],
      ['التكييف', 'سبليت في الصالة وغرفتي النوم', 'Cooling', 'Split units in the living room and both bedrooms'],
      ['التلفزيون', 'مثبت داخل الجدار', 'Television', 'Set into the wall'],
      ['الإضاءة', 'مخفية على الجدران ومصابيح معلقة', 'Lighting', 'Concealed wall lights and pendant lamps'],
      ['الأرضية', 'بنقشة خشب متعرجة', 'Flooring', 'Chevron wood pattern'],
      ['الستائر', 'من السقف إلى الأرض', 'Curtains', 'Ceiling to floor'],
      has(C.checkIn) && ['الدخول', C.checkIn, 'Check-in', hour(C.checkIn)],
      has(C.checkOut) && ['الخروج', C.checkOut, 'Check-out', hour(C.checkOut)],
      list(C.amenities).length && [
        'المرافق',
        list(C.amenities).join('، '),
        'Amenities',
        (list(C.amenitiesEn).length ? list(C.amenitiesEn) : list(C.amenities)).join(', '),
      ],
      has(C.licence) && ['رقم الترخيص', C.licence, 'Licence no.', C.licence],
    ].filter(Boolean);

  // الضغط السريع يتقدم من آخر هدف، وليس من مكان الحركة الحالي
  const pager = (box, now, go) => {
    let aim = null,
      at = 0;
    box.addEventListener('pointerdown', () => (aim = null));
    return d => {
      const t = performance.now();
      aim = go((aim !== null && t - at < 1200 ? aim : now()) + d);
      at = t;
    };
  };

  /* ---------- شريط الغرف: ينرسم خطوطًا ثم تنكشف الصور ---------- */
  const strip = $('#strip'),
    flip = $('#flip'),
    swipe = matchMedia('(max-width:900px)');
  const pans = STRIP.map(([k]) => {
    const b = el('button', 'pan'),
      s = SHOTS[k];
    b.type = 'button';
    b.dataset.k = k;
    b.style.setProperty('--f', s.f);
    b.style.setProperty('--y', s.y * 100 + '%');
    b.innerHTML =
      '<span class="pic"><span class="in"><img class="ln" alt=""><img class="ph" alt=""></span><i class="all"></i></span><span class="cap"></span>';
    const ph = $('.ph', b);
    $('.ln', b).src = img(k + '-l');
    b.load = () =>
      b.ready ||
      (b.ready = new Promise(ok => {
        ph.onload = () => (ph.decode ? ph.decode() : Promise.resolve()).then(ok, ok);
        ph.onerror = ok;
        ph.sizes = '(max-width:900px) 82vw, 640px';
        ph.srcset = img(k + '-s') + ' 640w, ' + img(k) + ' 1150w';
        ph.src = img(k);
      }));
    b.light = wait => b.load().then(() => setTimeout(() => requestAnimationFrame(() => b.classList.add('lit')), calm ? 0 : wait || 0));
    b.onclick = () => (b.classList.contains('on') ? openBox(k) : show(k, true));
    if (k === 'living') b.classList.add('on');
    strip.append(b);
    return b;
  });
  let cur = 0;
  function show(k, go) {
    pans.forEach((b, n) => {
      const on = b.dataset.k === k;
      b.classList.toggle('on', on);
      b.setAttribute('aria-expanded', on);
      if (on) {
        cur = n;
        b.light();
      }
    });
    names();
    if (go && swipe.matches) slide(cur);
  }
  const slide = n => {
    const a = pans[n].getBoundingClientRect(),
      c = strip.getBoundingClientRect(),
      g = parseFloat(getComputedStyle(strip).paddingInlineStart),
      d = L === 'en' ? a.left - c.left - g : a.right - c.right + g;
    strip.scrollTo({ left: strip.scrollLeft + d, behavior: calm ? 'instant' : 'smooth' });
  };
  function names() {
    pans.forEach((b, n) => {
      const t = STRIP[n][1 + i()];
      $('.cap', b).textContent = t;
      b.setAttribute('aria-label', n === cur ? t + (L === 'en' ? ', ' : '، ') + $('.all', b).textContent : t);
    });
    $('b', flip).textContent = STRIP[cur][1 + i()];
    $('span', flip).textContent = cur + 1 + tr(W.of) + pans.length;
    $('.pv', flip).disabled = !cur;
    $('.nx', flip).disabled = cur === pans.length - 1;
  }
  const turnStrip = pager(
    strip,
    () => cur,
    n => {
      const m = Math.max(0, Math.min(pans.length - 1, n));
      slide(m);
      return m;
    },
  );
  $('.pv', flip).onclick = () => turnStrip(-1);
  $('.nx', flip).onclick = () => turnStrip(1);
  pans.forEach(b =>
    b.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && !swipe.matches) {
        clearTimeout(strip.t);
        strip.t = setTimeout(() => show(b.dataset.k), 90);
      }
    }),
  );
  strip.addEventListener('pointerleave', () => clearTimeout(strip.t));
  const fit = () => {
    const n = pans.length,
      st = getComputedStyle(strip),
      g = parseFloat(st.columnGap) || 0,
      w = parseFloat(st.getPropertyValue('--grow'));
    strip.style.setProperty('--w', swipe.matches ? '100%' : ((strip.clientWidth - g * (n - 1)) * w) / (w + n - 1) + 'px');
  };
  /* في الجوال: الغرفة الأقرب لحافة البداية هي المختارة، وآخر غرفة لما يوصل الشريط نهايته */
  let tick = 0;
  strip.addEventListener(
    'scroll',
    () => {
      if (!swipe.matches || tick) return;
      tick = requestAnimationFrame(() => {
        tick = 0;
        const c = strip.getBoundingClientRect(),
          mid = c.left + c.width / 2;
        let best = 0,
          d = 1e9;
        pans.forEach((b, n) => {
          const r = b.getBoundingClientRect(),
            q = Math.abs(r.left + r.width / 2 - mid);
          if (q < d) {
            d = q;
            best = n;
          }
        });
        if (best !== cur) show(pans[best].dataset.k);
      });
    },
    { passive: true },
  );
  const openAll = () => {
    if (!swipe.matches) pans.forEach((b, n) => b.light(n * 150));
  };
  addEventListener('resize', () => {
    fit();
    openAll();
  });
  fit();
  setTimeout(
    () => {
      show('living');
      openAll();
    },
    calm ? 0 : 450,
  );
  if (swipe.matches) (window.requestIdleCallback || (f => setTimeout(f, 1500)))(() => setTimeout(() => pans.forEach(b => b.load()), 1200));

  /* ---------- استعراض الغرف ---------- */
  const stage = $('#stage'),
    box = $('.fit', stage),
    sLn = $('.ln', box),
    sPh = $('.ph', box),
    pins = $('#pins'),
    cut = $('#cut'),
    tabs = $('#tabs');
  let at = 0,
    shot = 'living',
    run = 0,
    X = 34;
  const setX = v => {
    X = Math.max(0, Math.min(100, v));
    stage.style.setProperty('--k', X / 100);
    cut.setAttribute('aria-valuenow', Math.round(X));
  };
  function glide(a, b, ms) {
    cancelAnimationFrame(run);
    if (calm) return setX(b);
    const t0 = performance.now();
    (function f(t) {
      const k = Math.min(1, (t - t0) / ms),
        e = 1 - Math.pow(1 - k, 3);
      setX(a + (b - a) * e);
      if (k < 1) run = requestAnimationFrame(f);
    })(t0);
  }
  // اللافتات ما تغطي بعضها ولا مقبض السحب: نجرب الجهتين لكل لافتة ونختار أقل عدد يختفي، واللي يختفي يصير نقطة تفتح باللمس
  const inside = r => {
    const g = stage.getBoundingClientRect();
    return !r.width || (r.left >= g.left + 4 && r.right <= g.right - 4);
  };
  const keepIn = b => {
    const ok = () => inside($('span', b).getBoundingClientRect());
    if (!ok() && (b.classList.toggle('end'), !ok())) b.classList.toggle('end');
  };
  const hit = (a, b) => a.left < b.right + 5 && a.right > b.left - 5 && a.top < b.bottom + 3 && a.bottom > b.top - 3;
  function settle() {
    const all = $$('.pin', pins),
      turnAll = end => {
        all.forEach(b => b.classList.toggle('end', end));
        return all.map(b => $('span', b).getBoundingClientRect());
      };
    all.forEach(b => b.classList.remove('dot'));
    const right = turnAll(false),
      left = turnAll(true);
    if (phone.matches) {
      all.forEach(b => b.classList.toggle('end', b.side));
      return all.forEach(keepIn);
    }
    const g = stage.getBoundingClientRect(),
      h = $('i', cut).getBoundingClientRect(),
      x = g.left + g.width * 0.34,
      fixed = all.map(b => $('i', b).getBoundingClientRect());
    fixed.push({ left: x - h.width / 2, right: x + h.width / 2, top: h.top, bottom: h.bottom });
    const picks = all.map((b, n) => {
      const both = [b.side, !b.side].map((end, cost) => ({ end, cost, r: (end ? left : right)[n] })).filter(o => inside(o.r));
      return [...both.filter(o => !fixed.some((q, m) => m !== n && hit(o.r, q))), { end: (both[0] || { end: b.side }).end, cost: 100 }];
    });
    let best = { cost: 1e4 };
    (function walk(n, got, cost) {
      if (cost >= best.cost) return;
      if (n === all.length) return (best = { cost, got });
      picks[n].forEach(o => (o.r && got.some(q => q.r && hit(o.r, q.r))) || walk(n + 1, [...got, o], cost + o.cost));
    })(0, [], 0);
    all.forEach((b, n) => {
      b.classList.toggle('end', best.got[n].end);
      b.classList.toggle('dot', !best.got[n].r);
    });
  }
  function drawPins() {
    pins.textContent = '';
    SHOTS[shot].pins.forEach(([x, y, a, e]) => {
      const b = el('button', 'pin');
      b.type = 'button';
      b.side = x > 60;
      b.style.left = x + '%';
      b.style.top = y + '%';
      b.append(el('i'), el('span', '', L === 'en' ? e : a));
      b.onclick = () => {
        const on = b.classList.contains('on');
        $$('.pin', pins).forEach(q => q.classList.remove('on'));
        if (!on) b.classList.add('on');
        keepIn(b);
      };
      pins.append(b);
    });
    settle();
  }
  addEventListener('resize', settle);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', settle);
  let turn = 0;
  const about = $('#about');
  function look(k, slow) {
    shot = k;
    const s = SHOTS[k],
      id = ++turn;
    if (!slow) stage.classList.add('swap');
    cancelAnimationFrame(run);
    const a = new Image(),
      b = new Image();
    a.src = img(k + '-l');
    b.src = img(k);
    Promise.all([a, b].map(q => (q.decode ? q.decode().catch(() => {}) : 0))).then(() => {
      if (id !== turn) return;
      box.style.setProperty('--r', s.r);
      box.style.setProperty('--py', s.sy || s.y);
      sLn.src = a.src;
      sPh.src = b.src;
      sPh.alt = tr(s.alt);
      drawPins();
      setX(100);
      stage.classList.remove('swap');
      glide(100, 34, slow ? 1700 : 1100);
    });
    $$('.thumbs button').forEach(q => q.setAttribute('aria-pressed', q.dataset.k === k));
  }
  function drawTabs() {
    tabs.textContent = '';
    ROOMS.forEach((r, n) => {
      const w = el('div', 'tab' + (n === at ? ' on' : '')),
        b = el('button', '', tr(r.n)),
        m = el('div', 'more');
      w.setAttribute('role', 'presentation');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.id = 'tab-' + n;
      b.setAttribute('aria-selected', n === at);
      b.setAttribute('aria-controls', 'stage');
      b.tabIndex = n === at ? 0 : -1;
      b.onclick = () => go(n);
      fillMore(m, r);
      w.append(b, m);
      tabs.append(w);
    });
    about.textContent = '';
    fillMore(about, ROOMS[at]);
  }
  function fillMore(box, r) {
    box.append(el('p', '', tr(r.d)));
    if (r.shots.length < 2) return;
    const t = el('div', 'thumbs');
    r.shots.forEach(k => {
      const q = el('button'),
        g = el('img');
      q.type = 'button';
      q.dataset.k = k;
      q.setAttribute('aria-pressed', k === shot);
      q.setAttribute('aria-label', tr(SHOTS[k].alt));
      g.src = img(k + '-s');
      g.alt = '';
      g.loading = 'lazy';
      q.append(g);
      q.onclick = () => look(k);
      t.append(q);
    });
    box.append(t);
  }
  function go(n, focus) {
    at = n;
    shot = ROOMS[n].shots[0];
    drawTabs();
    look(shot);
    const b = $('#tab-' + n);
    if (focus) b.focus({ preventScroll: true });
    if (phone.matches) {
      const w = b.parentElement;
      tabs.scrollTo({ left: w.offsetLeft - (tabs.clientWidth - w.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    }
  }
  tabs.addEventListener('keydown', e => {
    if (e.target.getAttribute('role') !== 'tab') return;
    const s = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: L === 'en' ? -1 : 1, ArrowRight: L === 'en' ? 1 : -1 }[e.key];
    if (s) {
      e.preventDefault();
      go((at + s + ROOMS.length) % ROOMS.length, true);
    }
  });
  const px = e => {
    const r = stage.getBoundingClientRect();
    return ((e.clientX - r.left) / r.width) * 100;
  };
  let drag = null;
  stage.addEventListener('pointerdown', e => {
    if (e.target.closest('.pin') || (e.pointerType === 'mouse' && e.button)) return;
    const mouse = e.pointerType === 'mouse',
      grip = !!e.target.closest('#cut');
    drag = { x: e.clientX, y: e.clientY, on: mouse || grip, off: grip ? X - px(e) : 0 };
    if (drag.on) {
      cancelAnimationFrame(run);
      stage.setPointerCapture(e.pointerId);
      if (!grip) glide(X, px(e), 260);
    }
  });
  stage.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = Math.abs(e.clientX - drag.x),
      dy = Math.abs(e.clientY - drag.y);
    if (!drag.on) {
      if (dx < 9 || dx < dy * 1.3) return;
      drag.on = true;
      drag.off = X - px(e);
      stage.setPointerCapture(e.pointerId);
    }
    if (dx > 2) {
      cancelAnimationFrame(run);
      setX(px(e) + drag.off);
    }
  });
  ['pointerup', 'pointercancel'].forEach(t =>
    stage.addEventListener(t, () => {
      drag = null;
    }),
  );
  cut.addEventListener('keydown', e => {
    const s = { ArrowLeft: -5, ArrowRight: 5, Home: -100, End: 100 }[e.key];
    if (s) {
      e.preventDefault();
      cancelAnimationFrame(run);
      setX(X + s);
    }
  });
  // الرسم موجود في الإطار من البداية، والصورة تنسحب عليه أول ما يوصل الزائر للقسم
  box.style.setProperty('--r', SHOTS[shot].r);
  box.style.setProperty('--py', SHOTS[shot].sy || SHOTS[shot].y);
  sLn.src = img(shot + '-l');
  setX(100);
  const first = new IntersectionObserver(
    q => {
      if (!q.some(e => e.isIntersecting)) return;
      first.disconnect();
      look(shot, true);
    },
    { threshold: 0.35 },
  );

  /* ---------- السؤال عن التوفر ---------- */
  const W = {
    in: ['الوصول', 'Arrival'],
    out: ['المغادرة', 'Departure'],
    pick: ['اختر التاريخ', 'Choose a date'],
    guests: ['الأشخاص', 'Guests'],
    less: ['أقل', 'Fewer'],
    more: ['أكثر', 'More'],
    ask: ['اسأل عن التوفر', 'Ask about dates'],
    send: ['أرسل في الواتساب', 'Send on WhatsApp'],
    card: has(C.priceFrom) ? ['استفسار عن التوفر', 'Ask about availability'] : ['استفسار عن التوفر والسعر', 'Ask about availability and price'],
    stay: ['المدة', 'Stay'],
    name: ['الاسم', 'Name'],
    note: ['ملاحظة', 'Note'],
    notePh: ['وقت الوصول أو أي طلب', 'Arrival time, or any request'],
    opt: ['اختياري', 'Optional'],
    dates: ['اختر التواريخ', 'Choose dates'],
    all: ['كل الصور', 'All photos'],
    of: [' من ', ' of '],
    fits: ['يتسع إلى ', 'Sleeps '],
    book: ['احجز من ', 'Book on '],
    or: ['أو اسأل أولًا', 'Or ask first'],
  };
  const short = d => D.fmt(d, L, { weekday: 'short', day: 'numeric', month: 'short' }),
    ready = () => S.in && S.out;
  const wa =
    '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4a12 12 0 0 0-10.300 18.100L4 28l6.100-1.600A12 12 0 1 0 16 4zm6.900 16.900c-.3.800-1.700 1.600-2.400 1.600-.600.100-1.400.100-2.300-.100-4-1.200-6.600-4.800-6.800-5.100-.200-.300-1.600-2.200-1.600-4.200s1-2.900 1.400-3.300c.400-.400.800-.5 1.100-.5h.8c.3 0 .6 0 .9.700l1.200 2.800c.100.200.2.500 0 .8l-.5.8-.6.600c-.2.200-.4.400-.200.800.2.400 1 1.700 2.200 2.700 1.500 1.300 2.700 1.700 3.100 1.900.4.200.6.200.8-.100l1.200-1.400c.3-.4.600-.3.900-.200l2.700 1.300c.4.200.7.300.8.500.100.100.100.900-.2 1.700z"/></svg>';
  const link = a => {
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  };
  function stepper() {
    const w = el('div', 'step'),
      m = el('button', '', '−'),
      o = el('output'),
      p = el('button', '', '+');
    m.type = p.type = 'button';
    m.onclick = () => D.set({ guests: S.guests - 1 });
    p.onclick = () => D.set({ guests: S.guests + 1 });
    w.append(m, o, p);
    w.sync = () => {
      o.textContent = D.people(S.guests, L);
      m.disabled = S.guests <= 1;
      p.disabled = S.guests >= D.max;
      m.setAttribute('aria-label', tr(W.less));
      p.setAttribute('aria-label', tr(W.more));
    };
    return w;
  }
  const ask = $('#ask'),
    card = $('#card'),
    dock = $('#dock');
  let pop,
    popCal,
    syncs = [];
  const shut = () => {
    if (pop) {
      pop.hidden = true;
      $$('.when', ask).forEach(b => b.setAttribute('aria-expanded', 'false'));
    }
  };
  const open = () => {
    pop.hidden = false;
    $$('.when', ask).forEach(b => b.setAttribute('aria-expanded', 'true'));
    const q = $('.day.from,.day:not(:disabled)', pop);
    if (q) q.focus({ preventScroll: true });
  };
  function drawAsk() {
    ask.textContent = '';
    const f = ['in', 'out'].map(k => {
      const b = el('button', 'when'),
        v = el('b');
      b.type = 'button';
      b.setAttribute('aria-haspopup', 'dialog');
      b.setAttribute('aria-expanded', 'false');
      b.append(el('span', '', tr(W[k])), v);
      b.onclick = () => (pop.hidden ? open() : shut());
      b.sync = () => {
        const d = D.parse(S[k]);
        v.textContent = d ? short(d) : tr(W.pick);
        b.classList.toggle('set', !!d);
      };
      return b;
    });
    const g = el('div', 'who'),
      st = stepper();
    g.append(el('span', '', tr(W.guests)), st);
    const a = el('a', 'btn', tr(W.ask));
    a.href = '#dates';
    a.onclick = e => {
      if (!ready()) {
        e.preventDefault();
        open();
      }
    };
    pop = el('div', 'pop');
    pop.hidden = true;
    pop.setAttribute('role', 'dialog');
    pop.setAttribute('aria-label', tr(W.dates));
    const inner = el('div');
    pop.append(inner);
    popCal = D.Calendar(inner, {
      lang: L,
      wide: () => innerWidth >= 1000,
      done: () =>
        setTimeout(() => {
          shut();
          a.focus({ preventScroll: true });
        }, 250),
    });
    ask.append(...f, g, a, pop);
    syncs.push(() => {
      f.forEach(b => b.sync());
      st.sync();
      if (ready()) {
        link(a).href = D.link(L);
        a.textContent = tr(W.send);
      } else {
        a.removeAttribute('target');
        a.href = '#dates';
        a.textContent = tr(W.ask);
      }
    });
  }
  document.addEventListener('pointerdown', e => {
    if (pop && !pop.hidden && !ask.contains(e.target)) shut();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') shut();
  });
  function drawCard() {
    card.textContent = '';
    card.append(el('h3', '', tr(W.card)));
    const dl = el('dl'),
      rows = [
        ['in', W.in],
        ['out', W.out],
        ['stay', W.stay],
      ].map(([k, w]) => {
        const d = el('div'),
          v = el('dd');
        d.append(el('dt', '', tr(w)), v);
        dl.append(d);
        return [k, v, d];
      });
    const g = el('div', 'field'),
      st = stepper();
    g.append(el('span', '', tr(W.guests)), st);
    if (D.cap) g.append(el('small', '', tr(W.fits) + D.people(D.cap, L)));
    const inp = (id, w, ph, tag, n) => {
      const q = el('label', 'field'),
        f = el(tag),
        s = el('span', '', tr(w));
      q.htmlFor = f.id = id;
      s.append(el('em', '', tr(W.opt)));
      f.maxLength = n;
      f.value = S[id.slice(3)];
      if (ph) f.placeholder = tr(ph);
      if (tag === 'input') f.autocomplete = 'name';
      else f.rows = 2;
      f.oninput = () => D.set({ [id.slice(3)]: f.value });
      q.append(s, f);
      return q;
    };
    const a = link(el('a', 'btn wide'));
    a.innerHTML = wa;
    a.append(el('span', '', tr(W.send)));
    const P = [
      ['gathern', ['جاذر إن', 'Gathern']],
      ['airbnb', ['Airbnb', 'Airbnb']],
    ].filter(([k]) => /^https:\/\//.test(C[k] || ''));
    card.append(dl, g, inp('my-name', W.name, null, 'input', 60), inp('my-note', W.note, W.notePh, 'textarea', 300));
    if (P.length) {
      const w = el('div', 'book');
      P.forEach(([k, n]) => {
        const b = link(el('a', 'btn wide', tr(W.book) + tr(n)));
        b.href = C[k];
        w.append(b);
      });
      w.append(el('p', '', tr(W.or)));
      card.append(w);
      a.classList.add('ghost');
    }
    card.append(a);
    syncs.push(() => {
      rows.forEach(([k, v, d]) => {
        if (k === 'stay') {
          d.hidden = !ready();
          v.textContent = ready() ? D.nights(D.count(), L) : '';
        } else {
          const q = D.parse(S[k]);
          v.textContent = q ? short(q) : tr(W.pick);
          d.classList.toggle('set', !!q);
        }
      });
      st.sync();
      a.href = D.link(L);
    });
  }
  function drawDock() {
    const w = $('#dock-when'),
      g = $('#dock-go');
    w.onclick = () => $('#dates').scrollIntoView({ behavior: calm ? 'auto' : 'smooth' });
    syncs.push(() => {
      w.textContent = '';
      const r = ready();
      w.append(
        el(
          'b',
          '',
          r ? D.nights(D.count(), L) : has(C.priceFrom) ? (L === 'en' ? 'From SAR ' + C.priceFrom : 'من ' + C.priceFrom + ' ريال') : tr(W.dates),
        ),
        el(
          'span',
          '',
          r
            ? D.fmt(D.parse(S.in), L, { day: 'numeric', month: 'short' }) + D.T[L].to + D.fmt(D.parse(S.out), L, { day: 'numeric', month: 'short' })
            : D.people(S.guests, L),
        ),
      );
      g.textContent = r ? tr(W.send) : tr(W.ask);
      if (r) link(g).href = D.link(L);
      else {
        g.removeAttribute('target');
        g.href = '#dates';
      }
    });
  }

  /* ---------- معرض الصور ---------- */
  const lb = $('#box'),
    reel = $('.reel', lb);
  function fillBox() {
    reel.textContent = '';
    ALL.forEach(k => {
      const f = el('figure'),
        m = el('img');
      m.loading = 'lazy';
      m.src = img(k);
      m.alt = tr(SHOTS[k].alt);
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
  const label = () => {
    const n = now();
    $('.box-top b').textContent = tr(SHOTS[ALL[n]].alt);
    $('.box-top span').textContent = n + 1 + tr(W.of) + ALL.length;
  };
  // scrollTo وليس scrollBy: المتصفح يوقف scrollBy عند أول صورة يمر عليها
  const to = (n, smooth) => {
    const f = reel.children[(n + ALL.length) % ALL.length],
      a = f.getBoundingClientRect(),
      c = reel.getBoundingClientRect();
    reel.scrollTo({ left: reel.scrollLeft + a.left + a.width / 2 - c.left - c.width / 2, behavior: smooth && !calm ? 'smooth' : 'instant' });
  };
  const turnBox = pager(reel, now, n => {
    const m = (n + ALL.length) % ALL.length;
    to(m, m === n);
    return m;
  });
  function openBox(k) {
    if (!reel.children.length) fillBox();
    lb.showModal();
    to(ALL.indexOf(k));
    label();
  }
  let lt = 0;
  reel.addEventListener(
    'scroll',
    () => {
      if (!lt)
        lt = requestAnimationFrame(() => {
          lt = 0;
          label();
        });
    },
    { passive: true },
  );
  $('.x', lb).onclick = () => lb.close();
  $('.nx', lb).onclick = () => turnBox(1);
  $('.pv', lb).onclick = () => turnBox(-1);
  lb.addEventListener('click', e => {
    if (e.target.tagName === 'FIGURE') lb.close();
  });
  lb.addEventListener('keydown', e => {
    const s = { ArrowLeft: L === 'en' ? -1 : 1, ArrowRight: L === 'en' ? 1 : -1 }[e.key];
    if (s) {
      e.preventDefault();
      turnBox(s);
    }
  });

  /* ---------- النصوص واللغة ---------- */
  $$('[data-en]').forEach(e => {
    e.dataset.ar = e.innerHTML;
  });
  $$('[data-en-label]').forEach(e => {
    e.dataset.arLabel = e.getAttribute('aria-label');
  });
  function paint() {
    const en = L === 'en',
      h = document.documentElement;
    h.lang = L;
    h.dir = en ? 'ltr' : 'rtl';
    $$('[data-en]').forEach(e => {
      e.innerHTML = en ? e.dataset.en : e.dataset.ar;
    });
    $$('[data-en-label]').forEach(e => e.setAttribute('aria-label', en ? e.dataset.enLabel : e.dataset.arLabel));
    const b = $('#lang');
    b.textContent = en ? 'ع' : 'EN';
    b.lang = en ? 'ar' : 'en';
    b.setAttribute('aria-label', en ? 'ع: التبديل إلى العربية' : 'EN: Switch to English');
    document.title = en ? 'Kanaf chalet | Furnished chalet for daily rent' : 'شاليه كنف | شاليه مفروش للإيجار اليومي';
    const city = en ? C.cityEn || C.city : C.city;
    $('#kind').textContent = (en ? 'Furnished chalet for daily rent' : 'شاليه مفروش للإيجار اليومي') + (has(city) ? (en ? ', ' : '، ') + city : '');
    const cost = $('#price');
    cost.hidden = !has(C.priceFrom);
    cost.textContent = '';
    if (has(C.priceFrom)) cost.append(el('b', '', en ? 'From SAR ' + C.priceFrom : 'من ' + C.priceFrom + ' ريال'), en ? ' per night' : ' لليلة');
    pans.forEach(p => {
      $('.all', p).textContent = tr(W.all) + ' (' + ALL.length + ')';
    });
    names();
    const q = $('#quick');
    q.textContent = '';
    QUICK.forEach(r => {
      const li = el('li'),
        w = el('div');
      w.append(el('b', '', r[1 + i() * 2]), el('span', '', r[2 + i() * 2]));
      li.append(icon(r[0]), w);
      q.append(li);
    });
    const s = $('#sheet');
    s.textContent = '';
    sheet().forEach(r => {
      const d = el('div');
      d.append(el('dt', '', r[i() * 2]), el('dd', '', r[1 + i() * 2]));
      s.append(d);
    });
    const map = /^https:\/\//.test(C.mapUrl || ''),
      place = map || has(city);
    $('#place').hidden = !place;
    $('#bar a[href="#place"]').hidden = !place;
    $('#where').textContent = city || '';
    $('#map').hidden = !map;
    if (map) $('#map').href = C.mapUrl;
    const n = $('#links');
    n.textContent = '';
    if (has(C.whatsapp)) {
      const a = link(el('a', '', en ? 'WhatsApp' : 'واتساب'));
      a.href = 'https://wa.me/' + String(C.whatsapp).replace(/\D/g, '');
      n.append(a);
    }
    if (/^https:\/\//.test(C.instagram || '')) {
      const a = link(el('a', '', en ? 'Instagram' : 'إنستقرام'));
      a.href = C.instagram;
      n.append(a);
    }
    $('#legal').textContent = has(C.licence) ? (en ? 'Licence no. ' : 'رقم الترخيص ') + C.licence : '';
    syncs = [];
    drawTabs();
    if (sPh.getAttribute('src')) {
      drawPins();
      sPh.alt = tr(SHOTS[shot].alt);
    }
    drawAsk();
    drawCard();
    drawDock();
    if (reel.children.length) fillBox();
    if (cal) cal.lang(L);
    sync();
  }
  const sync = () => syncs.forEach(f => f());
  D.on(sync);
  let cal = null;
  $('#lang').onclick = () => {
    L = L === 'ar' ? 'en' : 'ar';
    paint();
    fit();
    if (swipe.matches) slide(cur);
  };
  paint();
  cal = D.Calendar($('#cal'), { lang: L, wide: () => innerWidth >= 1180 || (innerWidth >= 700 && innerWidth < 1000) });
  first.observe(stage);

  /* قسم الصفحة الحالي في القائمة، والشريط السفلي يختفي عند بطاقة الاستفسار */
  const spy = new IntersectionObserver(
    q =>
      q.forEach(e => {
        if (e.isIntersecting) $$('#bar nav a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id));
      }),
    { rootMargin: '-40% 0px -55% 0px' },
  );
  $$('main>section').forEach(s => spy.observe(s));
  new IntersectionObserver(q => dock.classList.toggle('off', q[0].isIntersecting || q[0].boundingClientRect.top < 0)).observe(card);
  addEventListener('scroll', () => $('#bar').classList.toggle('line', scrollY > 8), { passive: true });
  /* زر الأعلى يظهر بعد ما يختفي شريط السؤال، عشان ما يتكرر الزر نفسه مرتين */
  new IntersectionObserver(q => $('#bar .btn').classList.toggle('rest', q[0].isIntersecting)).observe(ask);
})();
