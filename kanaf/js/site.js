/* كنف: نموذج الستارة. الحركة، الجولة، المعرض، اللغة */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const C = window.KANAF || {}, body = document.body, root = document.documentElement;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, phone = () => innerWidth <= 800;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ss = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const NIGHT = '#221722', DAYBG = '#ece4dc'; let lang = 'ar';

  /* ---------- المعرض والأيقونات ---------- */
  const PH = [
    ['living', 1200, 1600, 'الصالة', 'Living room', 36], ['tub', 1200, 1600, 'الحوض', 'Bathtub', 34], ['dining', 1200, 1600, 'السفرة', 'Dining table', 40], ['master', 1200, 1220, 'الغرفة الرئيسية', 'Main bedroom', 46],
    ['majlis', 1200, 1000, 'الجلسة قبل السجادة', 'The room before the rug', 40], ['twin', 1200, 1600, 'غرفة السريرين', 'Twin room', 60], ['tvwall', 700, 1050, 'جدار التلفزيون', 'TV wall', 50], ['master-tub', 1200, 1000, 'السرير والحوض', 'Bed and bathtub', 72], ['single', 1010, 945, 'رأس السرير', 'Headboard light', 42]];
  const folds = $('#folds');
  PH.forEach(([f, w, h, ar, en, fx], i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.i = i; b.innerHTML = `<img src="../images/${f}-s.webp" srcset="../images/${f}-s.webp 640w, ../images/${f}.webp ${w}w" sizes="(max-width:800px) 80vw, 46vw" width="${w}" height="${h}" loading="lazy" style="object-position:${fx}% 50%"><span></span>`; folds.append(b); });
  const I = {
    sofa: '<path d="M8 26v-7a5 5 0 0 1 5-5h22a5 5 0 0 1 5 5v7"/><path d="M8 24a4 4 0 0 0-4 4v9h40v-9a4 4 0 0 0-8 0v3H12v-3a4 4 0 0 0-4-4z"/><path d="M24 14v17M9 37v4M39 37v4"/>',
    table: '<path d="M4 22h40"/><path d="M10 22 7 42M38 22l3 20"/><path d="M24 4v5"/><path d="M15 16a9 8 0 0 1 18 0z"/><path d="M15 42v-9a4 4 0 0 1 8 0M25 33a4 4 0 0 1 8 0v9"/>',
    coffee: '<path d="M10 20h24v9a11 11 0 0 1-11 11h-2a11 11 0 0 1-11-11z"/><path d="M34 23h3a5 5 0 0 1 0 10h-4"/><path d="M17 6c-3 3 3 5 0 8M25 6c-3 3 3 5 0 8"/><path d="M7 44h30"/>',
    tv: '<path d="M10 4v40h22a8 8 0 0 0 8-8V12a8 8 0 0 0-8-8z"/><rect x="14" y="17" width="21" height="13"/><path d="M18 4v9M25 4v9M32 4v9M18 34v10M25 34v10M32 34v10"/>',
    bed: '<path d="M5 40V18a6 6 0 0 1 6-6h26a6 6 0 0 1 6 6v22"/><path d="M5 34h38"/><path d="M9 34v-5a5 5 0 0 1 5-5h20a5 5 0 0 1 5 5v5"/><path d="M13 24v-3a2 2 0 0 1 2-2h6v5M27 24v-5h6a2 2 0 0 1 2 2v3"/>',
    tub: '<path d="M4 20c8 5 26 6 40-4-1 14-6 24-14 24H18C10 40 5 32 4 20z"/><path d="M14 20V9a4 4 0 0 1 8 0v2"/><path d="M11 20h6"/>',
    twin: '<path d="M4 40V21a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v19M26 40V21a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v19"/><path d="M4 33h18M26 33h18"/><path d="M9 26h8M31 26h8"/><path d="M24 6v8"/>',
    air: '<path d="M4 10h40v13H8a4 4 0 0 1-4-4z"/><path d="M10 18h28"/><path d="M14 29c-3 4 3 6 0 11M24 29c-3 4 3 6 0 11M34 29c-3 4 3 6 0 11"/>',
    drape: '<path d="M3 6h42"/><path d="M8 6c2 14-3 24 0 36M15 6c2 14-3 24 0 36M22 6c2 14-3 24 0 36M29 6c2 14-3 24 0 36M36 6c2 14-3 24 0 36"/><path d="M8 42h7M22 42h7"/>',
    light: '<path d="M4 14h40"/><path d="M4 14v-6h40v6"/><path d="M10 20v5M17 20v10M24 20v15M31 20v10M38 20v5"/>'
  };
  const HAS = [['sofa', 'صالة بكنبتين وثلاث طاولات', 'Living room with two sofas and three tables'], ['table', 'سفرة لأربعة', 'Dining table for four'], ['coffee', 'ركن قهوة برفوف مضيئة', 'Coffee corner with lit shelves'], ['tv', 'تلفزيون داخل جدار منحنٍ', 'Television in a curved wall'], ['bed', 'غرفة رئيسية بسرير كبير', 'Main bedroom with a large bed'], ['tub', 'حوض استحمام مستقل', 'Freestanding bathtub'], ['twin', 'غرفة بسريرين منفصلين', 'Room with two separate beds'], ['air', 'تكييف في الصالة وغرف النوم', 'Air conditioning in the living room and bedrooms'], ['drape', 'ستائر من السقف إلى الأرض', 'Ceiling to floor curtains'], ['light', 'إضاءة مخفية خلف الستائر والأسرّة', 'Hidden lighting behind curtains and beds']];
  const has = $('#has'); HAS.forEach(([k, ar, en]) => { const li = document.createElement('li'); li.innerHTML = '<svg viewBox="0 0 48 48" aria-hidden="true">' + I[k].replace(/<(path|rect|circle|ellipse)/g, '<$1 pathLength="1"') + '</svg>'; const s = document.createElement('span'); s.dataset.ar = ar; s.dataset.en = en; li.append(s); has.append(li); });

  /* ---------- اللغة ---------- */
  $$('[data-en]').forEach(e => { if (!e.dataset.ar) e.dataset.ar = e.innerHTML; }); $$('[data-en-label]').forEach(e => { e.dataset.arLabel = e.getAttribute('aria-label'); }); $$('[data-en-alt]').forEach(e => { e.dataset.arAlt = e.alt; });
  const legal = $('#legal'), links = $('#links'), facts = $('#facts'); let bk;
  function setLang(l) {
    lang = l; const en = l === 'en'; root.lang = l; root.dir = en ? 'ltr' : 'rtl';
    $$('[data-en]').forEach(e => { e.innerHTML = en ? e.dataset.en : e.dataset.ar; }); $$('[data-en-label]').forEach(e => e.setAttribute('aria-label', en ? e.dataset.enLabel : e.dataset.arLabel)); $$('[data-en-alt]').forEach(e => { e.alt = en ? e.dataset.enAlt : e.dataset.arAlt; });
    $$('button', folds).forEach((b, i) => { const n = PH[i][en ? 4 : 3]; $('span', b).textContent = n; $('img', b).alt = n; });
    const lb = $('#lang'); lb.textContent = en ? 'عربي' : 'EN'; lb.lang = en ? 'ar' : 'en'; lb.setAttribute('aria-label', en ? 'عربي: التبديل إلى العربية' : 'EN: Switch to English');
    document.title = en ? 'Kanaf | A chalet lit to your mood' : 'كنف | شاليه بإضاءة على مزاجك';
    const city = en ? (C.cityEn || C.city) : C.city; legal.textContent = [en ? 'Kanaf' : 'كنف', city, C.licence && (en ? 'Licence no. ' : 'رقم الترخيص ') + C.licence].filter(Boolean).join(en ? ' · ' : ' · ');
    links.textContent = ''; [['mapUrl', 'الموقع على الخريطة', 'Map'], ['gathern', 'جاذر إن', 'Gathern'], ['airbnb', 'Airbnb', 'Airbnb'], ['instagram', 'إنستقرام', 'Instagram']].forEach(([k, a, e]) => { if (/^https:\/\//.test(C[k] || '')) { const x = document.createElement('a'); x.href = C[k]; x.target = '_blank'; x.rel = 'noopener'; x.textContent = en ? e : a; links.append(x); } });
    facts.textContent = ''; [['city', 'المكان', 'Where', city], ['checkIn', 'الدخول', 'Check-in', C.checkIn], ['checkOut', 'الخروج', 'Check-out', C.checkOut], ['priceFrom', 'الليلة من', 'Per night from', C.priceFrom && C.priceFrom + (en ? ' SAR' : ' ريال')]].forEach(([, a, e, v]) => { if (!v) return; const d = document.createElement('div'), t = document.createElement('dt'), q = document.createElement('dd'); t.textContent = en ? e : a; q.textContent = v; d.append(t, q); facts.append(d); }); facts.hidden = !facts.children.length;
    if (bk) bk.lang(l); else bk = KanafBooking($('#booking'), { lang: l });
    if (S) { S.mirror = en; layout(); } onScroll();
  }
  $('#lang').onclick = () => { const y = scrollY; setLang(lang === 'ar' ? 'en' : 'ar'); scrollTo(0, y); try { localStorage.setItem('kanaf-lang', lang); } catch (e) { } };

  /* ---------- المسرح ---------- */
  const hero = $('#hero'), wand = $('#wand'), cord = $('#cord'), pull = $('#pull'), end = $('#end'), cv = $('#stage');
  const S = window.Stage ? Stage(cv, { room: '../images/living-off.webp', maps: '../images/living-maps.webp', logo: KANAF_LOGO }) : null;
  /* متصفح بدون WebGL: نفس المفاتيح تبدّل بين صور جاهزة */
  function flat() {
    if (flat.on) return; flat.on = 1; if (S) S.stop(); const pic = document.createElement('div'); pic.id = 'stage'; cv.replaceWith(pic); root.classList.add('no-stage'); body.classList.add('open', 'night'); body.classList.remove('shut'); const bs = $$('.plate [data-l]'), sun = $('#sun');
    const show = () => { const day = sun.getAttribute('aria-pressed') === 'true', lit = bs.some(b => b.getAttribute('aria-pressed') === 'true'); root.classList.toggle('lit', !day && lit); root.classList.toggle('dim', !day && !lit); body.classList.toggle('night', !day); title(!day); };
    [...bs, sun].forEach(b => { b.onclick = () => { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); show(); }; }); bs.forEach(b => b.setAttribute('aria-pressed', 'true')); sun.setAttribute('aria-pressed', 'false'); show();
  }
  const title = n => { const h = $('h1', hero); h.dataset.ar = n ? 'الليلة في كنف' : 'اليوم في كنف'; h.dataset.en = n ? 'Tonight, in Kanaf' : 'Today, in Kanaf'; h.textContent = lang === 'en' ? h.dataset.en : h.dataset.ar; };
  cv.addEventListener('webglcontextlost', flat);
  let open = false, OPEN = .56, scene = 'hero', timers = [];
  const LAMP = [431 / 1200, 487 / 1600];
  function layout() {
    if (!S || flat.on) return; const W = cv.clientWidth, H = hero.clientHeight, F = cv.clientHeight, m = phone(), en = S.mirror;
    OPEN = m ? .90 : .56; S.folds = m ? 9 : Math.round(clamp(W / 70, 14, 26));
    if (m) { S.box = [0, 0, W, Math.max(H * .70, H - 300)]; S.focus = [.45, .47]; S.fade = 1; } else { const w = W * .60; S.box = [en ? W - w : 0, 0, w, H]; S.focus = [.42, .43]; S.fade = 0; }
    S.resize(W, F); S.target = scene === 'end' ? S.target : open ? OPEN : 0; if (!S.running && S.ready) S.settle();
  }
  const setLights = (a, b, c) => { S.lightT = [a, b, c]; $$('.plate [data-l]').forEach((e, i) => e.setAttribute('aria-pressed', String(!!S.lightT[i]))); };
  const setNight = n => { title(n); S.nightT = n ? 1 : 0; S.setBg(n ? NIGHT : DAYBG); body.classList.toggle('night', n); $('#sun').setAttribute('aria-pressed', String(!n)); $('meta[name=theme-color]').content = n ? NIGHT : DAYBG; };
  function openIt(first) {
    if (open || !S) return; open = true; S.target = OPEN; S.wordT = 0; body.classList.add('open'); body.classList.remove('shut'); timers.forEach(clearTimeout);
    if (first !== false) timers = [[350, 1, 0, 0], [900, 1, 1, 0], [1500, 1, 1, 1]].map(([t, ...l]) => setTimeout(() => setLights(...l), still ? 0 : t));
  }
  function shutIt() { open = false; S.target = 0; S.wordT = 1; body.classList.remove('open'); body.classList.add('shut'); }
  if (S) {
    $$('.plate [data-l]').forEach(b => { b.onclick = () => { const i = +b.dataset.l, v = S.lightT[i] ? 0 : 1; timers.forEach(clearTimeout); S.lightT[i] = v; b.setAttribute('aria-pressed', String(!!v)); body.classList.add('pulled'); }; });
    $('#sun').onclick = () => { setNight(S.nightT === 0); body.classList.add('pulled'); };
    /* سحب الستارة */
    let g = null, lx = 0;
    const frac = x => clamp(S.mirror ? 1 - x / S.W : x / S.W, 0, 1);
    hero.addEventListener('pointerdown', e => { if (e.button || e.target.closest('.plate,a,#pull,.hero-text p,h1')) return; const f = frac(e.clientX), near = Math.abs(f - S.edge) * S.W < 90; if (open && !near && !e.target.closest('#wand')) return; g = { x: e.clientX, y: e.clientY, off: f - S.edge, id: e.pointerId, moved: false, v: 0 }; });
    addEventListener('pointermove', e => {
      const dx = e.clientX - lx; lx = e.clientX;
      if (scene === 'hero' && e.pointerType === 'mouse') { S.poke(e.clientX, dx); S.parT = [clamp((e.clientX / innerWidth - .5) * -.018, -.01, .01), clamp((e.clientY / innerHeight - .5) * -.018, -.01, .01)]; }
      if (!g || e.pointerId !== g.id) return;
      if (!g.moved) { if (Math.abs(e.clientX - g.x) < 7) return; if (Math.abs(e.clientY - g.y) > Math.abs(e.clientX - g.x) * 1.4) { g = null; return; } g.moved = true; S.grab = true; hero.classList.add('drag'); try { hero.setPointerCapture(g.id); } catch (_) { } if (!open) S.wordT = .5; }
      const f = clamp(frac(e.clientX) - (open || g.keep ? g.off : 0), 0, .97); g.v = f - S.target; S.target = f; S.poke(e.clientX, dx);
    });
    const up = e => { if (!g || e.pointerId !== g.id) return; const was = g; g = null; S.grab = false; hero.classList.remove('drag'); if (!was.moved) { if (!open) openIt(); return; } hero.dataset.dragged = Date.now(); if (open ? S.target > OPEN * .45 || was.v > .02 : S.target > .13 || was.v > .01) { const o = open; open = false; openIt(!o); } else shutIt(); };
    addEventListener('pointerup', up); addEventListener('pointercancel', up);
    wand.onclick = e => { if (e.detail === 0) (open ? shutIt : openIt)(); };
    wand.onkeydown = e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); ((e.key === 'ArrowRight') !== S.mirror ? openIt : shutIt)(); } };
  }
  /* سلك المصباح: حبل بفيزياء بسيطة */
  const N = 9, rope = Array.from({ length: N }, () => ({ x: 0, y: 0, px: 0, py: 0 })); let hold = null, seg = 10, armed = true;
  function ropeStep(ax, ay, len, dt) {
    seg = len / (N - 1); const p = rope; if (!p[0].init) { p.forEach((q, i) => { q.x = q.px = ax; q.y = q.py = ay + seg * i; }); p[0].init = 1; }
    if (Math.abs(p[0].x - ax) > 200) p.forEach((q, i) => { q.x = q.px = ax; q.y = q.py = ay + seg * i; });
    for (let i = 1; i < N; i++) { const q = p[i], vx = (q.x - q.px) * .985, vy = (q.y - q.py) * .985; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + 1500 * dt * dt; }
    p[0].x = ax; p[0].y = ay; if (hold) { const q = p[N - 1]; const dx = hold.x - ax, dy = hold.y - ay, d = Math.hypot(dx, dy), m = len * 1.62, k = d > m ? m / d : 1; q.x = ax + dx * k; q.y = ay + dy * k; }
    const it = hold ? 5 : 14; for (let k = 0; k < it; k++) for (let i = 0; i < N - 1; i++) { const a = p[i], b = p[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - seg) / d; const wa = i === 0 ? 0 : .5, wb = (hold && i + 1 === N - 1) ? 0 : (i === 0 ? 1 : .5); a.x += dx * f * wa; a.y += dy * f * wa; b.x -= dx * f * wb; b.y -= dy * f * wb; }
    const e = p[N - 1]; return Math.hypot(e.x - ax, e.y - ay) / len;
  }
  function click() { const on = S.lightT.some(Boolean); timers.forEach(clearTimeout); if (on) setLights(0, 0, 0); else setLights(1, 1, 1); body.classList.add('pulled'); }
  if (S) {
    const pt = e => { const b = hero.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; };
    pull.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); pull.setPointerCapture(e.pointerId); hold = pt(e); hold.sy = hold.y; armed = true; });
    pull.addEventListener('pointermove', e => { if (hold) { const q = pt(e); hold.x = q.x; hold.y = q.y; } });
    const rel = () => { if (!hold) return; if (armed && Math.abs(hold.y - hold.sy) < 8) click(); hold = null; }; pull.addEventListener('pointerup', rel); pull.addEventListener('pointercancel', () => { hold = null; });
    pull.onclick = e => { if (e.detail === 0) click(); };
    S.onframe = (s, dt) => {
      if (scene !== 'hero') return; const ex = (s.mirror ? 1 - s.edge : s.edge) * s.W;
      wand.style.transform = 'translate3d(' + (s.mirror ? Math.min(ex, s.W - 4) : Math.max(ex, 4)) + 'px,0,0)';
      const [lx2, ly] = s.toScreen(LAMP[0], LAMP[1]); const len = phone() ? 62 : 104; const st = ropeStep(lx2, ly, len, Math.min(dt, .022));
      if (hold && armed && st > 1.34) { armed = false; click(); }
      const p = rope; let d = 'M' + p[0].x.toFixed(1) + ' ' + p[0].y.toFixed(1); for (let i = 1; i < N; i++) d += 'L' + p[i].x.toFixed(1) + ' ' + p[i].y.toFixed(1); cord.firstElementChild.setAttribute('d', d);
      const q = p[N - 1]; cord.lastElementChild.setAttribute('cx', q.x); cord.lastElementChild.setAttribute('cy', q.y); pull.style.transform = `translate3d(${q.x}px,${q.y}px,0)`;
      const vis = open && (s.mirror ? lx2 > ex + 26 : lx2 < ex - 26); cord.style.opacity = vis ? '' : 0; pull.style.visibility = vis ? '' : 'hidden';
    };
    body.classList.add('shut'); setNight(true); layout();
    /* تنفتح لحالها: على النت السريع بعد 3 ثواني من فتح الصفحة، وعلى البطيء بعد ثانية ونصف من ظهور الستارة */
    S.load.then(() => { layout(); if (still) { openIt(); S.settle(); } S.start(); cv.classList.add('on'); setTimeout(() => { const c = $('#cloth'); if (c) c.remove(); }, 900); timers.push(setTimeout(() => { if (!open && !S.grab && scrollY < 40) openIt(); }, still ? 0 : Math.max(1500, 3000 - performance.now()))); }).catch(flat);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { layout(); onScroll(); }, 120); });
  } else flat();

  /* ---------- الجولة ---------- */
  const tour = $('#tour'), figs = $$('.frames figure', tour), arts = $$('.says article', tour), marks = $$('.marks img', tour), moon = $('#moon');
  const SKY = [[138, 90, 98], [76, 60, 96], [36, 27, 48], [18, 13, 24]];
  function tourAt(vh) {
    const r = tour.getBoundingClientRect(), p = clamp(-r.top / (r.height - vh), 0, 1), f = p * 2.999, q1 = ss(.62, 1.12, f), q2 = ss(1.62, 2.12, f), pos = q1 + q2;
    figs[1].style.setProperty('--p', q1.toFixed(4)); figs[2].style.setProperty('--p', q2.toFixed(4));
    figs.forEach((g, i) => { g.firstElementChild.style.transform = `scale(${1.12 - .10 * clamp(pos - i + 1, 0, 1) + .05 * clamp(pos - i, 0, 1)})`; });
    arts.forEach((a, i) => { const d = pos - i, o = clamp(1 - Math.abs(d) * 2.2, 0, 1); a.style.opacity = o; a.style.transform = `translateY(${-d * 70}px)`; a.style.visibility = o ? 'visible' : 'hidden'; });
    marks.forEach((m, i) => { const d = pos - i, o = clamp(1 - Math.abs(d) * 1.8, 0, 1); m.style.transform = `scale(${.4 + .6 * o}) rotate(${d * -26}deg)`; m.style.opacity = o; });
    const k = clamp(pos + clamp((f - 2.4) / .6, 0, 1) * .9, 0, 2.999), i = Math.floor(k), t = k - i, a = SKY[i], b = SKY[Math.min(i + 1, 3)]; tour.style.backgroundColor = `rgb(${a.map((v, j) => Math.round(v + (b[j] - v) * t)).join()})`;
    const u = .06 + p * .88, W = innerWidth, H = vh * .36, x = lang === 'en' ? u : 1 - u, y = (1 - u) * (1 - u) * 116 + 2 * (1 - u) * u * -86 + u * u * 116; moon.style.transform = `translate3d(${(10 + 580 * x) / 600 * W}px,${y / 120 * H}px,0)`;
  }

  /* ---------- الضوء ---------- */
  const lightSec = $('#light'); let glow = null, glowTried = false;
  function glowNear(on) { if (on && !glowTried) { glowTried = true; glow = window.Glow && Glow($('#glow'), '../images/tub.webp', lightSec); if (!glow) { $('#glow').style.background = '#120d18 url(../images/tub.webp) center/cover'; $('#glow').classList.add('on'); } } if (!glow) return; if (on) { glow.resize(); glow.start(); } else glow.stop(); }

  /* ---------- التمرير ---------- */
  let tick = false, tubAsked = false; const bar = $('#bar'), heroBits = $$('.hero-text>*'), DAWN = [[0, 18, 13, 24], [.26, 43, 33, 56], [.52, 124, 97, 112]];   // أول ألوان تدرج #morning
  const dawn = p => { const i = p < DAWN[1][0] ? 0 : 1, a = DAWN[i], b = DAWN[i + 1], t = clamp((p - a[0]) / (b[0] - a[0]), 0, 1); return `rgb(${[1, 2, 3].map(j => Math.round(a[j] + (b[j] - a[j]) * t)).join()})`; };
  function onScroll() {
    tick = false; const vh = innerHeight, y = scrollY, er = end.getBoundingClientRect(), lr = lightSec.getBoundingClientRect(), tr = tour.getBoundingClientRect(), mr = $('#morning').getBoundingClientRect();
    const inHero = y < hero.offsetHeight - 70, inEnd = er.top < vh; body.classList.toggle('at-hero', inHero);
    body.classList.toggle('at-dark', (tr.top <= 40 && tr.bottom > 40) || (lr.top <= 40 && lr.bottom > 40) || (mr.top <= 40 && mr.top > -mr.height * .30)); body.classList.toggle('at-end', er.top < vh * .55);
    if (tr.top < vh && tr.bottom > 0) tourAt(vh); if (!tubAsked && tr.top < vh * .5) { tubAsked = true; new Image().src = '../images/tub.webp'; }
    bar.style.setProperty('--bar', tr.top <= 40 && tr.bottom > 40 ? tour.style.backgroundColor : mr.top <= 40 ? dawn((40 - mr.top) / mr.height) : '#120d18');
    if (y < hero.offsetHeight) heroBits.forEach(e => { const r = e.getBoundingClientRect(); e.style.opacity = y < 8 ? '' : clamp((r.top - 62) / 50, 0, 1); });
    glowNear(lr.top < vh * 1.05 && lr.bottom > -40);
    if (!S || !S.ready || flat.on) return;
    if (inEnd) {
      if (scene !== 'end') { scene = 'end'; S.box = [0, 0, S.W, Math.max(cv.clientHeight, S.W * .62)]; S.focus = [.44, .36]; S.fade = 0; S.parT = [0, 0]; }
      const q = clamp((vh - er.top) / (er.height * .60), 0, 1); S.target = (1 - ss(.18, .92, q)) * .97; S.wordT = q > .75 ? 1 : 0; S.nightT = 1 - .15 * (1 - q); S.lightT = [1, 1, 1]; $('.end-in').classList.toggle('show', q > .90); S.start();
    } else if (y < hero.offsetHeight) {
      if (scene === 'end') { scene = 'hero'; const n = body.classList.contains('night'); S.nightT = n ? 1 : 0; layout(); S.target = open ? OPEN : 0; S.wordT = open ? 0 : 1; }
      if (!open && y > 30) openIt(); S.start();
    } else { S.stop(); if (scene === 'end') { scene = 'hero'; const n = body.classList.contains('night'); S.nightT = n ? 1 : 0; layout(); S.target = open ? OPEN : 0; S.wordT = open ? 0 : 1; } }
  }
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (S) S.stop(); if (glow) glow.stop(); } else onScroll(); });

  /* ---------- الثنيات والصورة المكبرة ---------- */
  const setOn = i => $$('button', folds).forEach((b, j) => b.classList.toggle('on', j === i)); setOn(0);
  folds.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || phone()) return; const b = e.target.closest('button'); if (b) setOn(+b.dataset.i); });
  folds.addEventListener('focusin', e => { const b = e.target.closest('button'); if (b) setOn(+b.dataset.i); });
  const box = $('#box'), bi = $('img', box), bc = $('figcaption', box); let cur = 0;
  const show = i => { cur = (i + PH.length) % PH.length; const p = PH[cur]; bi.src = `../images/${p[0]}.webp`; bi.width = p[1]; bi.height = p[2]; bi.alt = bc.textContent = p[lang === 'en' ? 4 : 3]; };
  folds.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (!phone() && !b.classList.contains('on')) { setOn(+b.dataset.i); return; } show(+b.dataset.i); box.showModal(); };
  $('.x', box).onclick = () => box.close(); $('.pv', box).onclick = () => show(cur - 1); $('.nx', box).onclick = () => show(cur + 1); box.onclick = e => { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); };
  box.onkeydown = e => { const f = lang === 'en' ? 1 : -1; if (e.key === 'ArrowRight') show(cur + f); if (e.key === 'ArrowLeft') show(cur - f); };
  let sx = null; box.addEventListener('pointerdown', e => { sx = e.clientX; }); box.addEventListener('pointerup', e => { if (sx != null && Math.abs(e.clientX - sx) > 50) show(cur + ((e.clientX > sx) === (lang === 'ar') ? 1 : -1)); sx = null; });

  /* ---------- ظهور العناصر ---------- */
  $$('.big,.gloss,#morning article>div,#morning figure,#rooms h2,#house h2,#book h2').forEach(e => e.classList.add('rise'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px', threshold: .05 }); $$('.rise,.has').forEach(e => io.observe(e));

  let saved = 'ar'; try { saved = localStorage.getItem('kanaf-lang') || 'ar'; } catch (e) { }
  setLang(saved === 'en' ? 'en' : 'ar');
})();
