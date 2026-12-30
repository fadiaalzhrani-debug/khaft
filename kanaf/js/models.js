/* التصاميم السابقة: زر في أعلى صفحاتها يفتحها جنب بعض ومعها الموقع الحالي.
   الموقع الحالي (index.html) ما يستخدم هذا الملف. */
(function () {
  'use strict';
  if (window.KANAF && window.KANAF.modelsBar === false) return;
  const slot = document.querySelector('.mslot'); if (!slot) return;
  const here = document.documentElement.dataset.model || 'sitara', up = '../';
  const M = [
    ['home', 'الموقع', 'الموقع العقاري الحالي', 'index.html'],
    ['sitara', 'الستارة', 'تنسحب وتكشف الصالة، والإضاءة بيدك', 'models/sitara.html'],
    ['film', 'الفيلم', 'ستة مشاهد، والحجز تذكرة سينما', 'models/film.html'],
    ['kashida', 'الكشيدة', 'الكلمة تمتد وتفتح نافذة على الغرفة', 'models/kashida.html'],
    ['khayt', 'الخيط', 'خيط واحد يلف على قطع البيت', 'models/khayt.html'],
    ['mujassam', 'المجسّم', 'بيت ثلاثي الأبعاد تلفه بإصبعك', 'models/mujassam.html']
  ];
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const b = el('button', 'mbar'); b.type = 'button'; b.lang = 'ar'; b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-label', 'شوف كل النماذج'); b.append(el('i'), el('span', '', 'النماذج')); slot.append(b);

  let d = null;
  function build() {
    d = el('dialog', 'mdl'); d.dir = 'rtl'; d.lang = 'ar'; d.setAttribute('aria-label', 'نماذج موقع كنف');
    const top = el('div', 'mdl-top'), x = el('button', 'mdl-x'); x.type = 'button'; x.setAttribute('aria-label', 'إغلاق'); x.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg>'; x.onclick = () => d.close();
    top.append(el('strong', '', 'اضغط على النموذج وادخل'), x);
    const row = el('div', 'mdl-row');
    M.forEach(([k, name, line, href]) => {
      const a = el('a'); a.href = up + href; if (k === here) { a.setAttribute('aria-current', 'page'); a.addEventListener('click', e => { e.preventDefault(); d.close(); }); }
      const i = el('img'); i.src = up + 'images/m-' + k + '.webp'; i.alt = ''; i.width = 600; i.height = 1040; const s = el('span'); s.append(el('b', '', name), el('em', '', k === here ? 'أنت هنا' : line)); a.append(i, s); row.append(a);
    });
    d.append(top, row); document.body.append(d); d.addEventListener('click', e => { if (e.target === d) d.close(); });
  }
  b.onclick = () => { if (!d) build(); d.showModal(); const c = d.querySelector('[aria-current]'); if (c && innerWidth <= 800) c.scrollIntoView({ block: 'nearest', inline: 'center' }); };

  if (!document.querySelector('link[href*="IBM+Plex+Sans+Arabic"]')) { const l = el('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@500;600;700&display=swap'; document.head.append(l); }
  const s = el('style'); s.textContent = `
.mslot{display:contents}
.mbar{display:flex;align-items:center;gap:9px;min-height:46px;padding:0 17px;border:0;border-radius:99px;background:#fff;color:#23151f;font:600 16px/1 "IBM Plex Sans Arabic",system-ui,sans-serif;cursor:pointer;box-shadow:0 3px 16px rgba(20,8,18,.18);flex:none}
.mbar i{width:18px;height:15px;background:repeating-linear-gradient(90deg,#23151f 0 2px,transparent 2px 4px)}
.mbar:focus-visible,.mdl :focus-visible{outline:3px solid #b98a92;outline-offset:3px}
.mdl{width:100vw;height:100vh;height:100dvh;max-width:none;max-height:none;margin:0;border:0;padding:clamp(14px,2vw,30px);background:#23151f;color:#fff;font:500 17px/1.5 "IBM Plex Sans Arabic",system-ui,sans-serif;overflow:hidden}
.mdl[open]{display:flex;flex-direction:column;gap:clamp(12px,1.6vw,22px)}.mdl::backdrop{background:#23151f}
.mdl-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex:none}.mdl-top strong{font-size:clamp(20px,2vw,30px);line-height:1.4}
.mdl-x{width:50px;height:50px;border:0;border-radius:50%;background:#fff;color:#23151f;display:grid;place-items:center;cursor:pointer;flex:none}.mdl-x svg{width:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round}
.mdl-row{flex:1;min-height:0;display:flex;gap:clamp(8px,1vw,16px)}
.mdl a{position:relative;flex:1 1 0;min-width:0;border-radius:clamp(20px,2vw,32px);overflow:hidden;color:#23151f;text-decoration:none;transition:flex-grow .7s cubic-bezier(.2,.8,.2,1)}
.mdl a img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%;transition:transform 1.1s cubic-bezier(.2,.8,.2,1)}
.mdl a span{position:absolute;inset:10px 10px auto;background:#fff;border-radius:clamp(13px,1.3vw,22px);padding:13px 17px 12px;display:grid;gap:1px}.mdl b{font-size:clamp(20px,1.7vw,27px);line-height:1.35}.mdl em{font-style:normal;font-size:16px;line-height:1.5}
@media(min-width:801px) and (hover:hover){.mdl a:hover,.mdl a:focus-visible{flex-grow:1.55}.mdl a:hover img{transform:scale(1.04)}}
@media(max-width:1020px){.mbar{width:44px;min-height:44px;padding:0;justify-content:center;box-shadow:0 2px 12px rgba(20,8,18,.18)}.mbar span{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}}
@media(max-width:800px){.mdl{padding-inline:0}.mdl-top{padding-inline:18px}.mdl-row{overflow-x:auto;scroll-snap-type:x mandatory;padding-inline:14vw;gap:14px;scrollbar-width:none}.mdl-row::-webkit-scrollbar{display:none}.mdl a{flex:0 0 72vw;scroll-snap-align:center;border-radius:28px}}
@media(prefers-reduced-motion:reduce){.mdl a,.mdl a img{transition:none}}
@media print{.mbar{display:none}}`;
  document.head.append(s);
})();
