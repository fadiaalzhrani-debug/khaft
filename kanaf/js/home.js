/* صفحة كنف: حركة الواجهة والغرف، المواصفات، التوفر، ومعرض الصور */
(function () {
  'use strict';
  const C = window.KANAF || {},
    D = window.KanafDates,
    S = D.S,
    $ = (s, p) => (p || document).querySelector(s),
    $$ = (s, p) => [...(p || document).querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches,
    img = k => 'images/photos/' + k + '.webp';
  const el = (t, c, x) => {
    const e = document.createElement(t);
    if (c) e.className = c;
    if (x != null) e.textContent = x;
    return e;
  };
  // احتياط لو السطر اللي يشغّل الخطوط في رأس الصفحة انمنع
  const fonts = $('#fonts'),
    fontsOn = () => (fonts.media = 'all');
  if (fonts && fonts.media !== 'all') fonts.sheet ? fontsOn() : fonts.addEventListener('load', fontsOn);
  let L = 'ar';
  const i = () => (L === 'en' ? 1 : 0),
    tr = p => p[i()];

  /* صور المعرض بالترتيب، ووصف كل صورة */
  const SHOTS = {
    living: ['الصالة: كنبتان وثلاث طاولات وستارة طويلة', 'Living room: two sofas, three tables and a long curtain'],
    dining: ['السفرة: طاولة وأربعة كراسي تحت إنارة معلقة', 'Dining: a table and four chairs under a pendant lamp'],
    tv: ['ركن التلفزيون: شاشة داخل جدار أبيض', 'TV corner: a screen set into a white wall'],
    master2: ['الغرفة الرئيسية: سرير مزدوج والحوض جنب الستارة', 'Main bedroom: a double bed, with the bathtub by the curtain'],
    master: ['الغرفة الرئيسية من الجهة الثانية', 'Main bedroom from the other side'],
    tub: ['حوض الاستحمام بخلاط أرضي وإنارة من الخوص', 'Bathtub with a floor tap and a woven lamp'],
    twin: ['غرفة السريرين: مرآة طويلة وستارة', 'Twin bedroom: a tall mirror and a curtain'],
    single: ['سرير مفرد برأس منجّد ولوح خشب خلفه', 'Single bed with an upholstered headboard and a wood panel'],
  };
  const ALL = Object.keys(SHOTS);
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
      ['الاستحمام', 'حوض قائم داخل الغرفة الرئيسية', 'Bathtub', 'Freestanding, inside the main bedroom'],
      ['الجلوس', 'كنبة بثلاثة مقاعد وكنبة بمقعدين', 'Seating', 'A three-seat and a two-seat sofa'],
      ['السفرة', 'طاولة وأربعة كراسي', 'Dining', 'A table and four chairs'],
      ['التكييف', 'سبليت في الصالة وغرفتي النوم', 'Cooling', 'Split units in the living room and both bedrooms'],
      ['التلفزيون', 'مثبت داخل الجدار', 'Television', 'Set into the wall'],
      ['الإضاءة', 'مخفية على الجدران وإنارات معلقة', 'Lighting', 'Concealed wall lights and pendant lamps'],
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

  /* ---------- الحركة: الاسم ينزل خلف الكنب مع التمرير، والكلمات تطلع من خلف الأثاث ---------- */
  const hero = $('#hero'),
    word = $('.word svg'),
    cast = $('.cast'),
    lifts = new Set();
  let queued = 0;
  const move = () => {
    queued = 0;
    const h = hero.offsetHeight,
      v = innerHeight;
    if (scrollY < h) {
      const d = Math.max(0, scrollY) * 0.22;
      word.style.transform = cast.style.transform = d ? 'translate3d(0,' + d.toFixed(1) + 'px,0)' : '';
    }
    lifts.forEach(e => {
      const r = e.parentElement.getBoundingClientRect(),
        p = Math.max(-0.5, Math.min(1, (r.top + r.height * 0.45 - v / 2) / (v * 0.6)));
      e.style.transform = 'translate3d(0,' + (p * 2.6).toFixed(2) + '%,0)';
    });
  };
  if (!calm) {
    const near = new IntersectionObserver(q => q.forEach(e => lifts[e.isIntersecting ? 'add' : 'delete']($('.lift', e.target))), {
      rootMargin: '10% 0px',
    });
    $$('.pic').forEach(p => near.observe(p));
    const ask = () => queued || (queued = requestAnimationFrame(move));
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    ask();
    // عمق خفيف مع الماوس: الجدار أبعد من الكنب
    if (matchMedia('(hover:hover) and (min-width:1024px)').matches) {
      const far = $('.wall'),
        nearBy = $('.sofas');
      let x = 0,
        y = 0,
        X = 0,
        Y = 0,
        on = 0;
      const ease = () => {
        x += (X - x) * 0.07;
        y += (Y - y) * 0.07;
        far.style.transform = 'translate3d(' + (-x * 7).toFixed(2) + 'px,' + (-y * 3).toFixed(2) + 'px,0)';
        nearBy.style.transform = 'translate3d(' + (x * 9).toFixed(2) + 'px,' + Math.abs(y * 5).toFixed(2) + 'px,0)';
        on = Math.abs(X - x) + Math.abs(Y - y) > 0.004 ? requestAnimationFrame(ease) : 0;
      };
      hero.addEventListener('pointermove', e => {
        X = e.clientX / innerWidth - 0.5;
        Y = e.clientY / innerHeight - 0.5;
        on = on || requestAnimationFrame(ease);
      });
    }
    // الإنارة تتأرجح إذا انلمست
    $$('.lamp').forEach((l, n) => {
      const go = () => l.classList.add('swing');
      l.addEventListener('animationend', () => l.classList.remove('swing'));
      l.addEventListener('pointerenter', go);
      l.addEventListener('pointerdown', go);
      if (!n) setTimeout(go, 900);
    });
  }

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
    card: has(C.priceFrom) ? ['اسأل عن التوفر', 'Ask about availability'] : ['اسأل عن التوفر والسعر', 'Ask about availability and price'],
    stay: ['المدة', 'Stay'],
    name: ['الاسم', 'Name'],
    note: ['ملاحظة', 'Note'],
    notePh: ['وقت الوصول أو أي طلب', 'Arrival time, or any request'],
    opt: ['اختياري', 'Optional'],
    dates: ['اختر التواريخ', 'Choose dates'],
    of: [' من ', ' of '],
    fits: ['يتسع إلى ', 'Sleeps '],
    book: ['احجز من ', 'Book on '],
    or: ['أو اسأل أولًا', 'Or ask first'],
    fine: [
      'الواتساب للأسئلة، والحجز والدفع من منصة حجز مرخصة.',
      'WhatsApp is for questions. Booking and payment happen on a licensed booking platform.',
    ],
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
  const card = $('#card'),
    dock = $('#dock');
  let syncs = [];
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
    const a = link(el('a', 'btn'));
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
        const b = link(el('a', 'btn', tr(W.book) + tr(n)));
        b.href = C[k];
        w.append(b);
      });
      w.append(el('p', '', tr(W.or)));
      card.append(w);
      a.classList.add('ghost');
    }
    card.append(a);
    if (!P.length) card.append(el('p', 'fine', tr(W.fine)));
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
  function fillBox() {
    reel.textContent = '';
    ALL.forEach(k => {
      const f = el('figure'),
        m = el('img');
      m.loading = 'lazy';
      m.src = img(k);
      m.alt = tr(SHOTS[k]);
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
    $('.box-top b').textContent = tr(SHOTS[ALL[n]]);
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
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-k]');
    if (b) openBox(b.dataset.k);
  });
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
  let cal = null;
  const sync = () => syncs.forEach(f => f());
  function paint() {
    const en = L === 'en',
      h = document.documentElement;
    h.lang = L;
    h.dir = en ? 'ltr' : 'rtl';
    $$('[data-en]').forEach(e => {
      e.innerHTML = en ? e.dataset.en : e.dataset.ar;
    });
    $$('[data-en-label]').forEach(e => e.setAttribute('aria-label', en ? e.dataset.enLabel : e.dataset.arLabel));
    $$('.lang').forEach((b, n) => {
      b.textContent = n ? (en ? 'العربية' : 'English') : en ? 'ع' : 'EN';
      b.lang = en ? 'ar' : 'en';
      if (!n) b.setAttribute('aria-label', en ? 'ع: التبديل إلى العربية' : 'EN: Switch to English');
    });
    document.title = en ? 'Kanaf chalet | Furnished chalet for daily rent' : 'شاليه كنف | شاليه مفروش للإيجار اليومي';
    const city = en ? C.cityEn || C.city : C.city,
      cost = has(C.priceFrom) ? (en ? 'From SAR ' + C.priceFrom + ' per night' : 'من ' + C.priceFrom + ' ريال لليلة') : '';
    // المدينة ثم السعر تحت العنوان، لو انكتبت
    const p = $('#price'),
      line = [has(city) && city, cost].filter(Boolean);
    p.hidden = !line.length;
    p.textContent = '';
    line.forEach(t => p.append(el('span', '', t)));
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
    drawCard();
    drawDock();
    if (reel.children.length) fillBox();
    if (cal) cal.lang(L);
    sync();
  }
  D.on(sync);
  $$('.lang').forEach(
    b =>
      (b.onclick = () => {
        L = L === 'ar' ? 'en' : 'ar';
        paint();
      }),
  );
  paint();
  cal = D.Calendar($('#cal'), { lang: L, wide: () => innerWidth >= 1180 || (innerWidth >= 700 && innerWidth < 900) });

  /* الشريط العلوي يبيّض بعد الواجهة، وقسم الصفحة الحالي في القائمة، والشريط السفلي بين الواجهة وبطاقة السؤال */
  const bar = $('#bar'),
    seen = { hero: true, dates: false, card: false },
    docks = () => dock.classList.toggle('off', seen.hero || seen.card || (seen.dates && !ready()));
  new IntersectionObserver(
    q => {
      seen.hero = q[q.length - 1].isIntersecting;
      bar.classList.toggle('on', !seen.hero);
      docks();
    },
    { rootMargin: '-76px 0px 0px' },
  ).observe(hero);
  new IntersectionObserver(q => {
    const e = q[q.length - 1];
    seen.card = e.isIntersecting || e.boundingClientRect.top < 0;
    docks();
  }).observe(card);
  // جنب التقويم الشريط ما له داعي إلا بعد اختيار التواريخ، وقتها يصير زر الإرسال
  new IntersectionObserver(
    q => {
      seen.dates = q[q.length - 1].isIntersecting;
      docks();
    },
    { rootMargin: '0px 0px -50% 0px' },
  ).observe($('#dates'));
  D.on(docks);
  docks();
  const spy = new IntersectionObserver(
    q =>
      q.forEach(e => {
        if (e.isIntersecting) $$('#bar nav a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id));
      }),
    { rootMargin: '-40% 0px -55% 0px' },
  );
  $$('main>section').forEach(s => spy.observe(s));
})();
