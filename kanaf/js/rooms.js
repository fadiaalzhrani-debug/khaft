/* الصور ومقاساتها، والجولة داخل كل غرفة.
   كل نقطة في الجولة: الاسم، الشرح، بالإنجليزي، مركز المشهد س وص، عرضه وارتفاعه (نسب من الصورة)، واسم الصورة */
window.KANAF_PICS = {
  living: { w: 2536, h: 3500, s: [700, 1200, 1800, 2600] },
  dining: { w: 2475, h: 3462, s: [700, 1200, 1800] },
  tv: { w: 1149, h: 1413, s: [700, 1100] },
  bed: { w: 2503, h: 2421, s: [700, 1200, 1800] },
  master: { w: 2485, h: 2763, s: [700, 1200, 1800, 2400] },
  tub: { w: 2532, h: 3448, s: [700, 1200, 1800, 2600] },
  twin: { w: 2351, h: 2603, s: [700, 1200, 1800] },
  single: { w: 1033, h: 1052, s: [700] },
};
window.KANAF_TOUR = [
  {
    t: ["الصالة", "Living room"],
    n: ["الصالة", "Living room"],
    s: [
      ["الجلسة", "كنبة بثلاثة مقاعد وكنبة بمقعدين حول الطاولات.", "Seating", "A three-seat and a two-seat sofa around the tables.", 0.5, 0.56, 1.002, 0.496, "living"],
      ["الستارة", "ستارة طويلة، والإضاءة مخفية فوقها في السقف.", "Curtain", "A long curtain, lit by a light hidden in the ceiling.", 0.24, 0.33, 0.495, 0.304, "living"],
      ["اللوحة", "لوحة بإطار أسود بين الكنبتين.", "Artwork", "A black-framed print between the sofas.", 0.6, 0.39, 0.366, 0.223, "living"],
      ["الطاولات", "ثلاث طاولات فوق سجادة منقوشة.", "Tables", "Three tables on a patterned rug.", 0.34, 0.74, 0.539, 0.263, "living"],
    ],
  },
  {
    t: ["السفرة", "Dining"],
    n: ["السفرة", "Dining"],
    s: [
      ["الطاولة", "طاولة وأربعة كراسي.", "Table", "A table and four chairs.", 0.481, 0.789, 1.017, 0.411, "dining"],
      ["الإنارة", "إنارة معلقة فوق الطاولة.", "Lamp", "A pendant lamp above the table.", 0.597, 0.147, 0.486, 0.247, "dining"],
      ["اللوحة", "لوحة كبيرة بدوائر بارزة.", "Artwork", "A large print with raised circles.", 0.238, 0.27, 0.486, 0.452, "dining"],
      ["الخزانة", "خزانة خشب بإضاءة مخفية تحت السطح.", "Cabinet", "A wood cabinet with a light hidden under its top.", 0.956, 0.584, 0.398, 0.247, "dining"],
    ],
  },
  {
    t: ["التلفزيون", "TV corner"],
    n: ["ركن التلفزيون", "TV corner"],
    s: [
      ["الشاشة", "شاشة مثبتة داخل الجدار.", "Screen", "A screen set into the wall.", 0.632, 0.503, 0.606, 0.347, "tv"],
      ["الجدار", "جدار أبيض قائم بذاته، وحافته دائرية.", "Wall", "A freestanding white wall with a rounded edge.", 0.643, 0.393, 0.844, 0.717, "tv"],
      ["الرفوف", "رفوف خشب مضيئة.", "Shelves", "Lit wooden shelves.", 0.324, 0.555, 0.325, 0.347, "tv"],
      ["الأرضية", "أرضية بنقشة خشب متعرجة.", "Floor", "A chevron wood-pattern floor.", 0.556, 0.832, 0.974, 0.324, "tv"],
    ],
  },
  {
    t: ["الغرفة الرئيسية", "Main bedroom"],
    n: ["الغرفة الرئيسية", "Main bedroom"],
    s: [
      ["السرير", "سرير مزدوج برأس منجّد.", "Bed", "A double bed with an upholstered headboard.", 0.409, 0.498, 0.912, 0.639, "bed"],
      ["مع الحوض", "الحوض داخل الغرفة، على بعد خطوات من السرير.", "Tub", "The bathtub is in the room, a few steps from the bed.", 0.512, 0.533, 1.036, 0.667, "master"],
      ["الرف", "رف داخل الجدار بإضاءة مخفية.", "Niche", "A niche in the wall with a hidden light.", 0.898, 0.373, 0.361, 0.32, "master"],
      ["الستارة", "ستارة طويلة وإضاءة مخفية حول السقف.", "Curtain", "A long curtain, with a light hidden around the ceiling.", 0.807, 0.148, 0.468, 0.548, "bed"],
    ],
  },
  {
    t: ["الحوض", "Bathtub"],
    n: ["حوض الاستحمام", "Bathtub"],
    s: [
      ["الحوض", "حوض أبيض قائم بذاته داخل الغرفة الرئيسية.", "Bathtub", "A white freestanding tub inside the main bedroom.", 0.377, 0.852, 0.797, 0.353, "tub"],
      ["الإنارة", "إنارة من الخوص فوق الحوض.", "Lamp", "A woven lamp above the tub.", 0.259, 0.099, 0.474, 0.187, "tub"],
      ["الخلاط", "خلاط أرضي أسود.", "Tap", "A black floor-standing tap.", 0.119, 0.696, 0.28, 0.291, "tub"],
      ["الحامل", "حامل من الخشب على حافة الحوض.", "Tray", "A wooden tray across the tub.", 0.269, 0.852, 0.453, 0.177, "tub"],
    ],
  },
  {
    t: ["غرفة السريرين", "Twin bedroom"],
    n: ["غرفة السريرين", "Twin bedroom"],
    s: [
      ["السريران", "سريران مفردان بمخدات كبيرة.", "Beds", "Two single beds with large cushions.", 0.5, 0.706, 1.216, 0.618, "twin"],
      ["المرآة", "مرآة طويلة فوق رف بأدراج.", "Mirror", "A tall mirror above a shelf with drawers.", 0.595, 0.316, 0.351, 0.412, "twin"],
      ["الإضاءة", "إضاءة مخفية فوق لوح خشب، خلف رأس السرير.", "Light", "A light hidden above the wood panel, behind the headboard.", 0.47, 0.429, 0.903, 0.536, "single"],
      ["الستارة", "ستارة طويلة من السقف إلى الأرض.", "Curtain", "A long curtain from ceiling to floor.", 0.878, 0.338, 0.459, 0.618, "twin"],
    ],
  },
];
