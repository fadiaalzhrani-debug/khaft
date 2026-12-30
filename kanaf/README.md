# موقع شاليه كنف

موقع ثابت (HTML وCSS وJavaScript) بدون خطوة بناء، ويشتغل على GitHub Pages مباشرة. كل شيء داخل مجلد `kanaf/` ومستقل عن بقية المستودع.

## أول شيء: معلومات الشاليه

كلها في ملف واحد: [`config.js`](config.js). أي خانة فاضية ما تظهر للزائر.

| الخانة | وش تسوي |
| --- | --- |
| `whatsapp` | الرقم اللي توصله الاستفسارات، بصيغة `9665XXXXXXXX` |
| `licence` | رقم ترخيص وزارة السياحة، يظهر أسفل الصفحة |
| `gathern` و`airbnb` | روابط الإعلان. أول ما ينحط الرابط يظهر زر «احجز من جاذر إن» |
| `city`، `mapUrl`، `checkIn`، `checkOut`، `priceFrom`، `instagram` | تظهر في الصفحة الرئيسية |
| `modelsBar` | زر «النماذج». اكتب `false` بعد اعتماد نموذج واحد |

## النماذج الخمسة

| النموذج | الملف | الفكرة |
| --- | --- | --- |
| الستارة | `index.html` | ستارة تنسحب على صورة الصالة، وإضاءة تتحكم فيها. عربي وإنجليزي |
| الفيلم | `models/film.html` | ستة مشاهد بشريط تسحبه، والحجز تذكرة |
| الكشيدة | `models/kashida.html` | الكلمة تمتد وتفتح نافذة على الغرفة |
| الخيط | `models/khayt.html` | خيط واحد يلف على أثاث البيت |
| المجسّم | `models/mujassam.html` | البيت ثلاثي الأبعاد، والشمس بيد الزائر |

لاعتماد نموذج غير الستارة: ينقل محتواه إلى `index.html` مع حذف `../` من الروابط، ويصير `modelsBar: false`.

## الملفات المشتركة

- `js/booking.js` و`css/booking.css`: التقويم ورسالة الواتساب.
- `js/models.js`: معرض النماذج. صوره `images/m-*.webp`.
- `js/stage.js` و`js/glow.js`: الستارة والإضاءة (WebGL). لو المتصفح ما يدعمها تظهر الصور عادية.
- `js/mujassam.min.js`: مبني من `src/mujassam.js` مع مكتبة three.js 0.188.0 (رخصة MIT). إعادة البناء:

```bash
npm i three@0.188.0 esbuild
npx esbuild kanaf/src/mujassam.js --bundle --minify --format=iife --target=es2020 --legal-comments=eof --outfile=kanaf/js/mujassam.min.js
```

## الصور

- `images/original/`: الصور الأصلية كما وصلت.
- `images/*.webp`: نسخ الموقع، مقصوصة ومضبوطة الألوان، والمقاس الصغير ينتهي بـ `-s`.
- **صور للموقع فقط، ما تنرفع في إعلانات جاذر إن أو Airbnb:** `living-off` و`living-night` (إضاءة محسوبة على صورة الصالة)، و`tvwall` (الشاشة مطفية)، و`c-*` (قطع أثاث مقصوصة).

## المعاينة على الجهاز

```bash
python3 -m http.server 8080
```

ثم افتح `http://localhost:8080/kanaf/`.

## النشر

بعد دمج الفرع في `main` يصير الموقع على `https://khafet.com/kanaf/`. الدمج يشغّل بناء تطبيق خافت أيضًا، فينتظر موافقة صاحب المستودع.
