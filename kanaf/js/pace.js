/* جهاز بطيء؟ نخفف دقة الرسم درجة درجة بدل ما تتقطع الحركة.
   لو التخفيف ما فرق (مثل وضع توفير الطاقة اللي يثبّت 30 إطار) نرجع الدقة ونوقف. */
window.Pace = function (apply) {
  let q = 1, prev = 0, skip = 24, done = false; const g = [];
  return function (gap) {                                   // الوقت بين إطارين، بالملّي ثانية
    if (done || gap > 250) return; if (skip) { skip--; return; }
    if (g.push(gap) < 36) return;
    const mid = g.sort((a, b) => a - b)[18]; g.length = 0; skip = 8;
    if (prev && mid > prev * .9) { q /= .72; apply(q); done = true; }
    else if (mid < 26) prev = 0;
    else if (q < .45) done = true;
    else { prev = mid; q *= .72; apply(q); }
  };
};
