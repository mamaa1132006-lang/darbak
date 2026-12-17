/* ══════════════════════════════════════════════════════════
   دربك للنقل — الجافاسكربت المشتركة (css/style.css واحد لكل الصفحات)
   1) ثوابت وأدوات · 2) البيانات · 3) عرض المحتوى (الرئيسية)
   4) الموجّه · 5) فلترة الأسطول · 6) الأسئلة الشائعة
   7) القائمة الجانبية · 8) اللغة (القاموس في js/i18n.js) (القاموس في js/i18n.js) · 9) صفحة الحجز
   ══════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════
   دربك للنقل — الجافاسكربت (منظّمة في أقسام)
   1) ثوابت وأدوات · 2) البيانات · 3) عرض المحتوى
   4) الموجّه بين الصفحات · 5) فلترة الأسطول · 6) الأسئلة الشائعة · 7) القائمة الجانبية · 8) اللغة (القاموس في js/i18n.js)
   ══════════════════════════════════════════════════════════ */

/* ── 1) ثوابت وأدوات ── */
var WA_NUMBER = "966546301944";
function waLink(msg){ return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg); }
var WA_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" style="fill:currentColor;vertical-align:-3px"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.2c-.3.8-1.7 1.6-2.4 1.6-.6.1-1.4.2-4.6-1-3.9-1.6-6.4-5.5-6.6-5.8-.2-.3-1.6-2.1-1.6-4s.9-2.8 1.3-3.2c.4-.4.8-.5 1-.5h.8c.2 0 .6-.1.9.7l1.3 3.1c.1.3.1.6-.1.9l-.6.9-.6.6c.7 1.2 1.6 2 2.7 2.6l.9-.9c.3-.3.6-.2.9-.1l3 1.5c.3.2.5.3.6.5 0 .1 0 .7-.4 1.3z"/></svg>';
var ICONS = {
  plane: '<svg class="ic" viewBox="0 0 24 24"><path d="M3 11l18-6-6 16-2.5-6.5L6 12z"/></svg>',
  swap:  '<svg class="ic" viewBox="0 0 24 24"><path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/></svg>',
  pin:   '<svg class="ic" viewBox="0 0 24 24"><path d="M12 21s-7-5.3-7-11a7 7 0 0 1 14 0c0 5.7-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>'
};

/* ── 2) البيانات (نفس بيانات الموقع الأصلي) ── */
var ROUTES = [
  "من مطار جدة إلى مكة والعكس",
  "من جدة إلى مكة والعكس",
  "من مطار الطائف إلى مكة والعكس",
  "من مكة إلى محطة القطار والعكس",
  "من الطائف إلى مكة والعكس",
  "من مطار المدينة إلى مكة والعكس",
  "من مطار الرياض إلى مكة والعكس",
  "من الرياض إلى مكة والعكس",
  "من الدمام إلى الرياض والعكس",
  "من أبها إلى مكة والعكس",
  "من ينبع إلى المدينة والعكس",
  "مسار مخصص"
];

var ROUTE_PAGES = {
  "من مطار جدة إلى مكة والعكس": "/jeddah-to-makkah/",
  "من جدة إلى مكة والعكس": "/jeddah-to-makkah/",
  "من مطار الطائف إلى مكة والعكس": "/taif-airport-transfer/",
  "من الطائف إلى مكة والعكس": "/taif-airport-transfer/",
  "من مطار الرياض إلى مكة والعكس": "/riyadh-transport/",
  "من الرياض إلى مكة والعكس": "/riyadh-transport/",
  "من الدمام إلى الرياض والعكس": "/dammam-transport/",
  "من أبها إلى مكة والعكس": "/abha-transport/",
  "من ينبع إلى المدينة والعكس": "/yanbu-transport/"
};

function routeLabel(ar){
  var i = ROUTES.indexOf(ar);
  return i > -1 ? ROUTES_EN[i] : ar;
}

var FLEET = [
  {name:"Toyota Camry 2026",          ar:"تويوتا كامري",   desc:"سيارة فاخرة للأفراد",     cat:"sedan", tag:"سيدان",       img:"assets/camry.jpg"},
  {name:"Land Cruiser 2026",          ar:"لاند كروزر",     desc:"سيارة دفع رباعي فاخرة",   cat:"suv",   tag:"دفع رباعي",   img:"assets/land-cruiser.jpg"},
  {name:"Mercedes S-Class 2026",      ar:"مرسيدس S-Class", desc:"الفخامة القصوى",          cat:"sedan", tag:"سيدان فاخرة", img:"assets/mercedes-s-class.jpg"},
  {name:"Lexus LS 2026",              ar:"لكزس LS",        desc:"سيارة فاخرة مريحة",       cat:"sedan", tag:"سيدان",       img:"assets/lexus-ls.jpg"},
  {name:"Toyota Hiace 2026",          ar:"تويوتا هايس",    desc:"فان للعائلات والمجموعات", cat:"van",   tag:"فان",         img:"assets/hiace.jpg"},
  {name:"GMC Yukon 2026",             ar:"جي إم سي يوكن",  desc:"سيارة عائلية فاخرة",      cat:"suv",   tag:"عائلية",      img:"assets/gmc-yukon.jpg"},
  {name:"Hyundai Staria 2026",        ar:"هيونداي ستاريا", desc:"مساحة واسعة وراحة",       cat:"van",   tag:"فان",         img:"assets/hyundai-staria.jpg"},
  {name:"Ford Taurus 2026",           ar:"فورد توروس",     desc:"سيارة أنيقة ومريحة",      cat:"sedan", tag:"سيدان",       img:"assets/ford-taurus.jpg"},
  {name:"Lexus LX 570 2026",          ar:"لكزس LX 570",    desc:"قمة الفخامة والراحة",     cat:"suv",   tag:"دفع رباعي",   img:"assets/lexus-lx-570.jpg"},
  {name:"Mercedes-Benz V-Class 2026", ar:"مرسيدس V-Class", desc:"فان فاخر للإيجار",        cat:"van",   tag:"فان فاخر",    img:"assets/mercedes-v-class.jpg"},
  {name:"Toyota Crown 2026",          ar:"تويوتا كراون",   desc:"أناقة يابانية",           cat:"sedan", tag:"سيدان",       img:"assets/toyota-crown.jpg"}
];


/* صور ويب متجاوبة لصور الأسطول (نفس الصور، أحجام أصغر للجوال) */
function carSrcset(img){
  var stem = img.replace(/^.*\//, "").replace(/\.jpg$/, "");
  var top = (stem === "hiace") ? "1080" : "1280";
  return "/assets/" + stem + "-640.webp 640w, /assets/" + stem + "-960.webp 960w, /assets/" + stem + "-" + top + ".webp " + top + "w";
}

/* ── 3) عرض المحتوى ── */
if (document.getElementById("routesGrid")) document.getElementById("routesGrid").innerHTML = ROUTES.map(function(r, i){
  var ic = (i === ROUTES.length - 1) ? ICONS.pin : (r.indexOf("مطار") > -1 ? ICONS.plane : ICONS.swap);
  return '<article class="card route' + (i === ROUTES.length - 1 ? ' route-custom' : '') + '">' +
    '<div class="r-top"><span class="icon-box">' + ic + '</span><h3>' + r + '</h3></div>' +
    '<p>سيارة VIP حديثة 2026 مع سائق محترف — السعر متفق عليه مسبقًا.</p>' +
    '<div class="r-actions">' +
      '<a class="r-book" href="/booking.html?route=' + encodeURIComponent(r) + '">احجز الآن</a>' +
    (ROUTE_PAGES[r] ? '<a class="r-book" href="' + ROUTE_PAGES[r] + '">تفاصيل المسار</a>' : '') +
      '<a class="r-wa" target="_blank" rel="noopener" href="' + waLink("مرحبًا، أرغب بحجز رحلة: " + r) + '">واتساب</a>' +
    '</div></article>';
}).join("");

if (document.getElementById("fleetGrid")) document.getElementById("fleetGrid").innerHTML = FLEET.map(function(c){
  return '<article class="card car" data-cat="' + c.cat + '">' +
    '<div class="photo"><img src="' + c.img + '" srcset="' + carSrcset(c.img) + '" sizes="(max-width: 640px) calc(50vw - 23px), (max-width: 1180px) 33vw, 360px" width="1600" height="1142" alt="' + c.ar + ' 2026 — ' + c.desc + '" loading="lazy" decoding="async" /></div>' +
    '<div class="c-body"><span class="c-tag">' + c.tag + '</span>' +
    '<h3>' + c.name + '</h3><p>' + c.desc + ' · مع سائق محترف</p>' +
    '<a class="book-link" href="/booking.html?car=' + encodeURIComponent(c.name) + '">احجز هذه السيارة ←</a>' +
    '</div></article>';
}).join("");

/* ── 4) الموجّه: الصفحة الرئيسية فقط (#/home) ──
   الحجز صفحة مستقلة حقيقية منفصلة (booking.html) تُفتح برابط مباشر من كل أزرار الحجز،
   ورابط الفنادق #/hotels محفوظ لصفحتها المنفصلة القادمة */
var PAGES = {
  home:   {el:"page-home",   title:"دربك للنقل VIP 2026 | سفر فاخر بين جدة ومكة والمدينة مع سائق خاص",
           desc:"دربك للنقل — نقل VIP وسائق خاص 2026 في جميع أنحاء المملكة العربية السعودية: جدة ومكة والمدينة والطائف والرياض والدمام وأبها وينبع والمطارات، توصيل مطار جدة، سيارات فاخرة حديثة، حجز فوري عبر واتساب، خدمة 24/7."},
  "jeddah-to-makkah": {title:"توصيل مطار جدة إلى مكة 2026 | نقل VIP مع سائق خاص — دربك",
           desc:"توصيل مطار جدة إلى مكة مع دربك — سيارة VIP 2026 مع سائق خاص، استقبال في المطار ومتابعة الرحلات، حجز فوري عبر واتساب، خدمة 24/7."},
  "makkah-to-madinah": {title:"النقل بين مكة والمدينة 2026 | سيارات VIP مع سائق — دربك",
           desc:"النقل بين مكة والمدينة مع دربك — سيارات VIP 2026 مع سائق خاص، رحلة مريحة بين الحرمين، حجز فوري عبر واتساب، خدمة 24/7."},
  "taif-airport-transfer": {title:"توصيل مطار الطائف إلى مكة 2026 | نقل VIP مع سائق — دربك",
           desc:"توصيل مطار الطائف إلى مكة مع دربك — سيارة VIP 2026 مع سائق خاص للعائلات والمجموعات، استقبال في المطار، حجز عبر واتساب، خدمة 24/7."},
  "fleet": {title:"أسطول سيارات VIP 2026 جدة مكة المدينة | دربك للنقل",
           desc:"أسطول سيارات دربك — 11 سيارة VIP موديل 2026 مع سائق خاص في جميع أنحاء المملكة: جدة ومكة والمدينة والطائف والرياض والدمام وأبها وينبع، سيدان ودفع رباعي وفان عائلي، حجز فوري عبر واتساب."},
  "hajj-umrah-transport": {title:"خدمات الحج والعمرة 2026 | نقل VIP مكة المدينة — دربك",
           desc:"خدمات الحج والعمرة دربك — نقل الحجاج والمعتمرين 2026 بسيارات VIP مع سائق خاص بين مكة والمدينة والمطارات، حجز عبر واتساب، خدمة 24/7."},
  "hotels": {title:"حجز فنادق مكة والمدينة 2026 مع توصيل VIP | دربك للنقل",
           desc:"فنادق دربك: احجز إقامتك في أفضل فنادق مكة المكرمة والمدينة المنورة القريبة من الحرم لعام 2026 مع خدمة الاستقبال والتوصيل بسيارات VIP خاصة من دربك."},
  "booking": {title:"حجز نقل VIP 2026 | جدة مكة المدينة مع سائق خاص — دربك",
           desc:"حجز رحلة دربك — احجز نقل VIP 2026 مع سائق خاص في جميع أنحاء المملكة: جدة ومكة والمدينة والطائف والرياض والدمام وأبها وينبع والمطارات، عبّئ النموذج وسيصلك التأكيد عبر واتساب، خدمة 24/7."},
  "jeddah-airport-guide": {title:"دليل النقل من مطار جدة إلى مكة 2026: الصالات والمسافة والوقت — دربك",
           desc:"يبدأ معظم زوار مكة رحلتهم من مطار الملك عبدالعزيز الدولي في جدة، وأول سؤال يخطر في بال المسافر بعد الهبوط هو: كيف أصل إلى مكة بأسرع طريق وأكثره راحة؟ هذا…"},
  "makkah-madinah-compare": {title:"مكة إلى المدينة: قطار أم سيارة أم باص؟ مقارنة كاملة 2026 — دربك",
           desc:"بعد أداء العمرة في مكة، يتوجه كثير من الزوار إلى المدينة المنورة لزيارة المسجد النبوي. والسؤال الذي يتكرر دائماً: ما أفضل وسيلة للنقل بين مكة والمدينة —…"},
  "taif-roads": {title:"أفضل طريق من الطائف إلى مكة: الهدا أم السيل؟ — دربك",
           desc:"من يسافر من الطائف إلى مكة يجد نفسه أمام سؤال شهير: أي طريق أسلك — طريق الهدا أم طريق السيل؟ الطريقان يصلان إلى مكة، لكنهما يختلفان في المسافة والطبيعة…"},
  "makkah-hotels-guide": {title:"دليل فنادق مكة القريبة من الحرم 2026 — دربك",
           desc:"اختيار الفندق في مكة هو أحد أهم قرارات رحلة العمرة، لأن موقع الفندق يحدد كم ستمشي كل يوم، وكم سترتاح بين الصلوات، وكم سيكون يومك مريحاً أو متعباً. والخبر…"},
  "madinah-hotels-guide": {title:"دليل فنادق المدينة القريبة من المسجد النبوي 2026 — دربك",
           desc:"بعد أيام العمرة في مكة، يتوجه كثير من الزوار إلى المدينة المنورة، حيث المسجد النبوي والسكينة التي لا توصف. واختيار الفندق في المدينة لا يقل أهمية عن…"},
  "book-umrah-transfer": {title:"كيف تحجز نقل عمرة من المطار إلى الفندق؟ خطوة بخطوة — دربك",
           desc:"وصلت إلى مطار جدة لأداء العمرة، وخرجت من الصالة، فوجدت أمامك عشرات الخيارات: سيارات أجرة، وباصات، وسيارات خاصة. كيف تحجز نقل عمرة من المطار إلى الفندق…"},
  "jeddah-makkah-time": {title:"كم تستغرق الرحلة من جدة إلى مكة؟ المسافة والوقت والطريق — دربك",
           desc:"تبلغ المسافة بين مدينة جدة ومكة المكرمة نحو 90 إلى 100 كيلومتر، حسب نقطة الانطلاق داخل جدة والطريق الذي يسلكه السائق. فإذا انطلقت من مطار الملك عبدالعزيز…"},
  "hajj-transport": {title:"النقل في موسم الحج: كيف تختار سيارتك وماذا تتوقع؟ — دربك",
           desc:"موسم الحج ليس كأي وقت آخر في مكة. في أيام معدودة يجتمع في المدينة ملايين الحجاج من كل أنحاء العالم، فتمتلئ الطرق والفنادق والمواصلات، وتتغير حركة السير…"},
  "vip-fleet-guide": {title:"أسطول سيارات VIP: أي سيارة تناسب عائلتك؟ — دربك",
           desc:"عندما تحجز نقلاً خاصاً من مطار جدة إلى مكة، أو من مكة إلى المدينة، فإن أول سؤال يخطر ببالك هو: أي سيارة أختار؟ فالسيارة المناسبة لشخصين ليست هي المناسبة…"},
  "umrah-transfer-step-by-step": {title:"نقل المعتمرين خطوة بخطوة 2026: من المطار إلى الفندق | دربك للنقل",
           desc:"نقل المعتمرين من مطار جدة إلى فندقك في مكة خطوة بخطوة: الاستقبال في صالة الوصول، متابعة رحلتك، اختيار السيارة المناسبة، ووقت الطريق، مع حجز عبر واتساب وسعر يُتفق عليه مسبقًا بدون رسوم خفية."},
  "choose-car-with-driver": {title:"كيف تختار سيارة مع سائق لعائلتك 2026؟ سيدان أم دفع رباعي أم فان | دربك للنقل",
           desc:"سيارة مع سائق لعائلتك في جميع أنحاء المملكة — جدة ومكة والمدينة والطائف والرياض والدمام وأبها وينبع: كيف تختار بين السيدان والدفع الرباعي والفان حسب عدد الركاب والحقائب وطول الطريق، من أسطول دربك المكوّن من 11 سيارة خاصة مع سائق."},
  "jeddah-terminals": {title:"دليل صالات مطار جدة: من أي صالة يخرج سائقك؟ — دربك",
           desc:"مطار الملك عبدالعزيز الدولي في جدة هو البوابة الجوية الأولى لزوار مكة المكرمة، لكن كثيراً من المسافرين يتفاجؤون عند الوصول: المطار ليس صالة واحدة، بل ثلاث…"},
  "miqat-taif": {title:"ميقات الإحرام على طريق الطائف ومكة: وادي محرم وقرن المنازل — دربك",
           desc:"الميقات هو المكان الذي حدده الشرع لمن أراد الحج أو العمرة ليحرم منه، فلا يجوز لمن يريد النسك أن يتجاوزه دون إحرام. والطائف لها خصوصية في هذا الباب: فهي…"},
  "ziyarat-makkah-madinah": {title:"زيارات مكة والمدينة: الأماكن التي تستحق التوقف في طريقك — دربك",
           desc:"كثير من الزوار يرون الرحلة بين مكة والمدينة مجرد انتقال: سيارة تقلك من فندق إلى فندق. لكن الحقيقة أن الطريق بين المدينتين، والمدينتين نفسيهما، مليئة…"},
  "jeddah-airport-makkah-transfer": {title:"توصيل مطار جدة إلى مكة: كم يستغرق الطريق وكيف تحجز سيارة خاصة؟ 2026 | دربك للنقل",
           desc:"توصيل مطار جدة إلى مكة بسيارة خاصة مع سائق: كم يستغرق الطريق، وأين يستقبلك السائق، وكيف تحجز استقبال مطار مريحًا لعائلتك مع دربك للنقل على مدار الساعة."},
  "makkah-madinah-journey-guide": {title:"النقل بين مكة والمدينة: دليل الرحلة والخيارات للعائلة والمعتمرين 2026 | دربك للنقل",
           desc:"النقل بين مكة والمدينة بسيارة خاصة مع سائق: المسافة والوقت، وخيارات القطار والباص، وكيف تخطط رحلة العائلة والمعتمرين بين الحرمين براحة مع دربك للنقل."},
  "taif-airport-vs-jeddah": {title:"توصيل مطار الطائف إلى مكة: متى تختاره بدل مطار جدة؟ 2026 | دربك للنقل",
           desc:"توصيل مطار الطائف إلى مكة بسيارة خاصة مع سائق: متى يكون مطار الطائف خيارًا أفضل من مطار جدة، والمسافة والطريقان والميقات، وكيف تحجز مع دربك للنقل."},
  "articles": {title:"مقالات وأدلة دربك للنقل 2026 | أدلة السفر بين جدة ومكة والمدينة — دربك",
           desc:"أدلة دربك للنقل: النقل من مطار جدة إلى مكة، مكة إلى المدينة، الطائف، فنادق الحرم، الحج والعمرة، والنقل بين مدن المملكة — الرياض والدمام وأبها وينبع — نصائح عملية ومسافات وأوقات تقريبية."},
  "contact": {title:"تواصل معنا | دربك للنقل",
           desc:"تواصل مع فريق دربك للنقل على مدار الساعة: واتساب +966546301944، البريد الإلكتروني majidmohammed1545@gmail.com، إنستغرام @darbak212 وتيك توك @darbak87."},
  "faq": {title:"الأسئلة الشائعة | دربك للنقل",
           desc:"إجابات واضحة عن أكثر ما يسأل عنه مسافرونا: الحجز عبر واتساب، تعديل الرحلة وإلغاؤها، الاستقبال في المطار، السيارة المناسبة لعائلتك، وخدمة الحج والعمرة."},
  "privacy-policy": {title:"سياسة الخصوصية | دربك للنقل",
           desc:"سياسة خصوصية دربك للنقل: البيانات التي نجمعها عند الحجز عبر واتساب، وكيف نستخدمها، وحقوقك في حذف بياناتك."},
  "notfound": {title:"الصفحة غير موجودة | دربك للنقل",
           desc:"الصفحة التي تبحث عنها غير موجودة في موقع دربك للنقل. انتقل إلى الرئيسية أو احجز رحلتك أو تصفح الأسطول والفنادق، أو تواصل معنا عبر واتساب."},
  "saudi-arabia-transport": {title:"النقل بين مدن المملكة 2026 | سيارة VIP مع سائق في السعودية — دربك",
           desc:"النقل بين مدن المملكة مع دربك — سيارة VIP 2026 مع سائق خاص في جميع أنحاء السعودية: الرياض والدمام وأبها وينبع وتبوك والعلا، حجز عبر واتساب، خدمة 24/7."},
  "riyadh-transport": {title:"النقل في الرياض ومطار الملك خالد 2026 | سيارة VIP مع سائق — دربك",
           desc:"النقل في الرياض مع دربك — توصيل مطار الملك خالد وسيارة VIP 2026 مع سائق خاص في الرياض وبين الرياض ومكة والمدينة وجدة، حجز عبر واتساب، خدمة 24/7."},
  "dammam-transport": {title:"النقل في الدمام والخبر ومطار الملك فهد 2026 | سيارة VIP مع سائق — دربك",
           desc:"النقل في الدمام والخبر مع دربك — توصيل مطار الملك فهد وسيارة VIP 2026 مع سائق خاص في المنطقة الشرقية وبين الدمام والرياض والأحساء، حجز عبر واتساب، خدمة 24/7."},
  "abha-transport": {title:"النقل في أبها ومطار أبها 2026 | سيارة VIP مع سائق في عسير — دربك",
           desc:"النقل في أبها مع دربك — توصيل مطار أبها الدولي وسيارة VIP 2026 مع سائق خاص في عسير وخميس مشيط وبين أبها وجدة ومكة، حجز عبر واتساب، خدمة 24/7."},
  "yanbu-transport": {title:"النقل في ينبع 2026 | سيارة VIP مع سائق إلى المدينة وجدة — دربك",
           desc:"النقل في ينبع مع دربك — سيارة VIP 2026 مع سائق خاص بين ينبع والمدينة المنورة وجدة ومكة، توصيل مطار ينبع، حجز عبر واتساب، خدمة 24/7."},
  "terms-of-service": {title:"شروط الخدمة | دربك للنقل",
           desc:"شروط خدمة دربك للنقل: الحجز والتأكيد عبر واتساب، السعر والدفع، التعديل والإلغاء، ومسؤوليات المسافر ودربك."},
};
var pendingScroll = "";   /* قسم في الرئيسية مطلوب التمرير إليه بعد فتحها */
var firstRender   = true; /* أول عرض عند فتح الموقع: بدون نقل التركيز */

/* مفتاح الصفحة من مسار الرابط (للصفحات المستقلة غير الرئيسية) */
function pageKeyFromPath(){
  var p = location.pathname.replace(/\/+$/, "") || "/";
  var map = {"/":"home", "/jeddah-to-makkah":"jeddah-to-makkah",
    "/makkah-to-madinah":"makkah-to-madinah", "/taif-airport-transfer":"taif-airport-transfer",
    "/fleet":"fleet", "/hajj-umrah-transport":"hajj-umrah-transport",
    "/hotels":"hotels", "/hotels.html":"hotels",
    "/booking.html":"booking", "/book.html":"booking",
    "/articles/jeddah-airport-guide":"jeddah-airport-guide",
    "/articles/makkah-madinah-compare":"makkah-madinah-compare",
    "/articles/taif-roads":"taif-roads",
    "/articles/makkah-hotels-guide":"makkah-hotels-guide",
    "/articles/madinah-hotels-guide":"madinah-hotels-guide",
    "/articles/book-umrah-transfer":"book-umrah-transfer",
    "/articles/jeddah-makkah-time":"jeddah-makkah-time",
    "/articles/hajj-transport":"hajj-transport",
    "/articles/vip-fleet-guide":"vip-fleet-guide",
    "/articles/jeddah-terminals":"jeddah-terminals",
    "/articles/miqat-taif":"miqat-taif",
    "/articles/ziyarat-makkah-madinah":"ziyarat-makkah-madinah",
    "/articles/jeddah-airport-makkah-transfer":"jeddah-airport-makkah-transfer",
    "/articles/makkah-madinah-journey-guide":"makkah-madinah-journey-guide",
    "/articles/taif-airport-vs-jeddah":"taif-airport-vs-jeddah",
    "/articles/umrah-transfer-step-by-step":"umrah-transfer-step-by-step",
    "/articles/choose-car-with-driver":"choose-car-with-driver",
    "/saudi-arabia-transport":"saudi-arabia-transport",
    "/riyadh-transport":"riyadh-transport",
    "/dammam-transport":"dammam-transport",
    "/abha-transport":"abha-transport",
    "/yanbu-transport":"yanbu-transport",
    "/articles":"articles",
    "/contact":"contact",
    "/faq":"faq",
    "/privacy-policy":"privacy-policy",
    "/terms-of-service":"terms-of-service", "/404.html":"notfound"};
  if (document.getElementById("page-404")) return "notfound";
  return map[p] || "home";
}

function currentPage(){
  var h = location.hash.replace(/^#\/?/, "").split("/")[0];
  return PAGES[h] ? h : "home";
}

function renderPage(){
  if (!document.getElementById("page-home")) return;
  var name = currentPage();
  Object.keys(PAGES).forEach(function(k){
    var el = document.getElementById(PAGES[k].el);
    if (!el) return;
    var on = (k === name);
    el.classList.toggle("active", on);
    el.hidden = !on;
    el.setAttribute("aria-hidden", on ? "false" : "true");
  });
  document.querySelectorAll("[data-nav]").forEach(function(a){
    a.classList.toggle("on", a.getAttribute("data-nav") === name);
  });
  var en = (typeof currentLang !== "undefined" && currentLang === "en" && typeof PAGES_EN !== "undefined" && PAGES_EN[name]);
  document.title = en ? PAGES_EN[name].title : PAGES[name].title;
  document.getElementById("metaDesc").setAttribute("content", en ? PAGES_EN[name].desc : PAGES[name].desc);
  if (name === "home" && pendingScroll) {
    var target = document.getElementById(pendingScroll);
    pendingScroll = "";
    if (target) { target.scrollIntoView({behavior:"smooth"}); return; }
  }
  window.scrollTo(0, 0);
  if (!firstRender) {
    var pageEl = document.getElementById(PAGES[name].el);
    var title = pageEl.querySelector(".page-title");
    if (title) title.focus({preventScroll:true});
  }
  firstRender = false;
}

window.addEventListener("hashchange", renderPage);

/* روابط أقسام الرئيسية: تمرير داخل الصفحة إن وُجد القسم،
   وإلا الانتقال إلى darbak.site.html#القسم */
document.querySelectorAll("[data-scroll]").forEach(function(a){
  a.addEventListener("click", function(e){
    e.preventDefault();
    var id = a.getAttribute("data-scroll");
    var target = document.getElementById(id);
    if (target) { target.scrollIntoView({behavior:"smooth"}); return; }
    location.href = "/#" + id;
  });
});

/* ── 5) فلترة الأسطول ── */
var filterBtns = document.querySelectorAll(".filters button");
filterBtns.forEach(function(btn){
  btn.addEventListener("click", function(){
    filterBtns.forEach(function(b){ b.classList.remove("on"); });
    btn.classList.add("on");
    var f = btn.getAttribute("data-filter");
    document.querySelectorAll(".car").forEach(function(card){
      card.classList.toggle("hide", f !== "all" && card.getAttribute("data-cat") !== f);
    });
  });
});

/* ── 6) الأسئلة الشائعة: سؤال واحد مفتوح فقط في كل مرة ── */
var faqItems = document.querySelectorAll(".faq details");
faqItems.forEach(function(item){
  item.addEventListener("toggle", function(){
    if (!item.open) return;
    faqItems.forEach(function(other){
      if (other !== item) other.open = false;
    });
  });
});

/* ── 7) القائمة الجانبية: فتح وإغلاق ── */
var drawer    = document.getElementById("sideDrawer");
var overlay   = document.getElementById("drawerOverlay");
var menuBtn   = document.getElementById("menuBtn");
var drawerBtn = document.getElementById("drawerClose");
function setDrawer(open){
  if (!open && drawer.contains(document.activeElement)) menuBtn.focus();
  drawer.classList.toggle("open", open);
  overlay.classList.toggle("show", open);
  drawer.inert = !open;
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  document.body.style.overflow = open ? "hidden" : "";
  if (open) {
    var hdr = document.querySelector("header.site");
    if (hdr) drawer.style.top = (Math.max(0, hdr.getBoundingClientRect().bottom) + 10) + "px";
    drawerBtn.focus();
  }
}
if (menuBtn) menuBtn.addEventListener("click", function(){ setDrawer(!drawer.classList.contains("open")); });
drawerBtn.addEventListener("click", function(){ setDrawer(false); });
overlay.addEventListener("click", function(){ setDrawer(false); });
document.addEventListener("keydown", function(e){ if (e.key === "Escape" && drawer.classList.contains("open")) setDrawer(false); });
drawer.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click", function(){ setDrawer(false); });
});

/* ── 8) زر تغيير اللغة: عربي ⇄ English ──
   يبدّل اتجاه الصفحة (RTL/LTR) ونصوص الواجهة كلها عبر قاموس ترجمة،
   دون تغيير بيانات التواصل أو أسماء المسارات والسيارات. */
var currentLang = "ar";
var I18N_REV = {};
Object.keys(I18N).forEach(function(k){ I18N_REV[I18N[k]] = k; });

function swapTexts(dict){
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(function(n){
    var key = n.nodeValue.trim();
    if (dict[key]) n.nodeValue = dict[key];
  });
}
function applyLang(lang){
  if (lang === currentLang) return;
  swapTexts(lang === "en" ? I18N : I18N_REV);
  currentLang = lang;
  document.documentElement.lang = (lang === "en") ? "en" : "ar";
  document.documentElement.dir  = (lang === "en") ? "ltr" : "rtl";
  document.getElementById("langLabel").textContent = (lang === "en") ? "عربي" : "EN";
  document.getElementById("langToggle").setAttribute("aria-label",
    (lang === "en") ? "عربي — التبديل إلى العربية" : "EN — Switch language to English");
  var fNameEl = document.getElementById("fName");
  if (fNameEl) fNameEl.setAttribute("placeholder",
    (lang === "en") ? "e.g. Mohammed Abdullah" : "مثال: محمد عبدالله");
  var fPickupEl = document.getElementById("fPickupNote");
  if (fPickupEl) fPickupEl.setAttribute("placeholder",
    (lang === "en") ? "e.g. Main hotel gate, Al Aziziyah district" : "مثال: بوابة الفندق الرئيسية، حي العزيزية");
  ["fFromCustom","fToCustom"].forEach(function(id){
    var el = document.getElementById(id);
    if (el) el.setAttribute("placeholder",
      (lang === "en") ? "Type the city or route name" : "اكتب اسم المدينة أو المسار");
  });
  /* ترجمة عنوان الصفحة ووصفها: الرئيسية عبر الموجّه، وباقي الصفحات عبر مسار الرابط */
  var _name = document.getElementById("page-home") ? currentPage() : pageKeyFromPath();
  if (PAGES[_name] && PAGES_EN[_name]) {
    document.title = (lang === "en") ? PAGES_EN[_name].title : PAGES[_name].title;
    var _md = document.getElementById("metaDesc");
    if (_md) _md.setAttribute("content", (lang === "en") ? PAGES_EN[_name].desc : PAGES[_name].desc);
  }
  /* صفحة الحجز: ترجمة شريط المسار المختار وملخص الرحلة مع اللغة */
  if (typeof window.setRouteChip === "function") window.setRouteChip();
  if (typeof window.updateBookSummary === "function") window.updateBookSummary();
  if (typeof window.updateLocUI === "function") window.updateLocUI();
}
var _lt = document.getElementById("langToggle");
if (_lt) _lt.addEventListener("click", function(){
  applyLang(currentLang === "ar" ? "en" : "ar");
});

/* تشغيل الموجّه عند فتح الصفحة */
renderPage();

/* يعمل هذا القسم فقط في booking.html */
(function(){
  if (!document.getElementById("bookForm")) return;
/* ── 9) صفحة الحجز: قائمة السيارات · تعبئة الاختيار القادم من الرئيسية (route/car) · إرسال الحجز عبر واتساب ── */

var CARS = ["Toyota Camry 2026","Land Cruiser 2026","Mercedes S-Class 2026","Lexus LS 2026","Toyota Hiace 2026","GMC Yukon 2026","Hyundai Staria 2026","Ford Taurus 2026","Lexus LX 570 2026","Mercedes-Benz V-Class 2026","Toyota Crown 2026"];
var carSel = document.getElementById("fCar");
carSel.innerHTML = '<option value="">اختر السيارة</option>' + CARS.map(function(c){ return '<option>' + c + '</option>'; }).join("");

var params = new URLSearchParams(location.search);
var route = params.get("route") || "";
var car = params.get("car") || "";
function setRouteChip(){
  if (!route) return;
  var chip = document.getElementById("routeChip");
  chip.textContent = (currentLang === "en" ? "Selected route from the homepage: " : "المسار المختار من الرئيسية: ")
    + (currentLang === "en" ? routeLabel(route) : route);
  chip.classList.add("show");
}
if (route) setRouteChip();
window.setRouteChip = setRouteChip;
if (car) carSel.value = car;

/* صورة السيارة أعلى النموذج + ملخص الرحلة المباشر — صور الأسطول الموجودة فقط */
var bookImg = document.getElementById("bookCarImg");
function carImgFor(name){
  var found = null;
  FLEET.forEach(function(c){ if (c.name === name) found = c; });
  return found ? found.img : "assets/mercedes-s-class.jpg";
}
function updateBookPhoto(){
  if (!bookImg) return;
  var v = carSel.value;
  bookImg.src = carImgFor(v);
  bookImg.srcset = carSrcset(carImgFor(v));
  bookImg.sizes = "(max-width: 896px) calc(100vw - 36px), 804px";
  bookImg.alt = (v || "مرسيدس S-Class 2026") + " — سيارة فاخرة للحجز مع دربك";
}
var sumIds = {sumFrom:"fFrom", sumTo:"fTo", sumDate:"fDate", sumTime:"fTime", sumCar:"fCar", sumPax:"fPax"};
/* مسار مخصص: مدينة غير مدرجة يكتبها الزائر بنفسه */
function cityValue(selId, customId){
  var sel = document.getElementById(selId);
  if (!sel) return "";
  if (sel.value === "__custom__") {
    var inp = document.getElementById(customId);
    return inp ? inp.value.trim() : "";
  }
  return sel.value;
}
function toggleCustom(selId, customId){
  var sel = document.getElementById(selId), inp = document.getElementById(customId);
  if (!sel || !inp) return;
  var show = sel.value === "__custom__";
  inp.hidden = !show;
  if (show) inp.focus();
}
function updateSummary(){
  Object.keys(sumIds).forEach(function(sumId){
    var el = document.getElementById(sumId);
    var src = document.getElementById(sumIds[sumId]);
    if (!el || !src) return;
    var val = src.value;
    if (sumId === "sumFrom") val = cityValue("fFrom", "fFromCustom");
    if (sumId === "sumTo") val = cityValue("fTo", "fToCustom");
    el.textContent = val ? (currentLang === "en" ? (I18N[val] || val) : val) : "—";
  });
}
window.updateBookSummary = updateSummary;
["fFrom","fTo","fDate","fTime","fCar","fPax"].forEach(function(id){
  var el = document.getElementById(id);
  if (el) el.addEventListener("change", function(){ updateSummary(); updateBookPhoto(); });
});
[["fFrom","fFromCustom"],["fTo","fToCustom"]].forEach(function(pair){
  var sel = document.getElementById(pair[0]), inp = document.getElementById(pair[1]);
  if (sel) sel.addEventListener("change", function(){ toggleCustom(pair[0], pair[1]); updateSummary(); });
  if (inp) inp.addEventListener("input", updateSummary);
});
updateSummary();
updateBookPhoto();

/* موقع الالتقاط الاختياري: يُطلب فقط عند ضغط الزر، ويُرفق رابطه برسالة واتساب فقط */
var pickupLoc = null, locState = "idle", locErrKind = "";
function locText(ar, en){ return currentLang === "en" ? en : ar; }
function renderLoc(){
  var btn = document.getElementById("locBtn"), btnText = document.getElementById("locBtnText"),
      status = document.getElementById("locStatus"), actions = document.getElementById("locActions");
  if (!btn || !status) return;
  btn.disabled = (locState === "loading");
  btn.classList.toggle("loc-ok", locState === "ok");
  if (actions) actions.hidden = (locState !== "ok");
  if (locState === "loading") {
    btnText.textContent = locText("جارٍ تحديد موقعك…", "Locating you…");
    status.textContent = locText("اسمح للمتصفح بالوصول إلى موقعك عشان نحدده.", "Please allow the browser to access your location.");
    status.className = "loc-status";
  } else if (locState === "ok") {
    btnText.textContent = locText("تم إرفاق موقعك", "Your location is attached");
    status.textContent = locText("تم تحديد موقعك وسيُرفق رابطه مع رسالة الحجز. تقدر تحدّثه أو تزيله في أي وقت قبل الإرسال.",
      "Your location is set and its link will be attached to the booking message. You can update or remove it any time before sending.");
    status.className = "loc-status loc-status-ok";
  } else if (locState === "err") {
    btnText.textContent = locText("إرسال موقعي الحالي", "Send my current location");
    status.textContent = (locErrKind === "denied")
      ? locText("ما قدرنا نوصل لموقعك لأن إذن الموقع مرفوض. فعّل إذن الموقع من إعدادات المتصفح ثم جرّب مرة ثانية، أو اكتب مكان الالتقاط في الخانة تحت — وحجزك يكمل طبيعي بدون الموقع.",
          "We could not access your location because permission was denied. Enable location permission in your browser settings and try again, or type your pickup place in the box below — your booking works fine without it.")
      : locText("ما قدرنا نحدد موقعك الآن. جرّب مرة ثانية، أو اكتب مكان الالتقاط في الخانة تحت — وحجزك يكمل طبيعي بدون الموقع.",
          "We could not determine your location right now. Try again, or type your pickup place in the box below — your booking works fine without it.");
    status.className = "loc-status loc-status-err";
  } else {
    btnText.textContent = locText("إرسال موقعي الحالي", "Send my current location");
    status.textContent = "";
    status.className = "loc-status";
  }
}
window.updateLocUI = renderLoc;
function requestLoc(){
  if (!("geolocation" in navigator)) { locState = "err"; locErrKind = "other"; renderLoc(); return; }
  locState = "loading"; renderLoc();
  navigator.geolocation.getCurrentPosition(function(pos){
    pickupLoc = { lat: pos.coords.latitude.toFixed(6), lng: pos.coords.longitude.toFixed(6) };
    locState = "ok"; renderLoc();
  }, function(err){
    pickupLoc = null; locState = "err";
    locErrKind = (err && err.code === 1) ? "denied" : "other";
    renderLoc();
  }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 });
}
var locBtnEl = document.getElementById("locBtn");
if (locBtnEl) locBtnEl.addEventListener("click", requestLoc);
var locUpdEl = document.getElementById("locUpdate");
if (locUpdEl) locUpdEl.addEventListener("click", requestLoc);
var locRemEl = document.getElementById("locRemove");
if (locRemEl) locRemEl.addEventListener("click", function(){
  pickupLoc = null; locState = "idle"; renderLoc();
});
renderLoc();

document.getElementById("bookForm").addEventListener("submit", function(e){
  e.preventDefault();
  var v = function(id){ return document.getElementById(id).value.trim(); };
  var name = v("fName"), phone = v("fPhone"),
      from = cityValue("fFrom", "fFromCustom"), to = cityValue("fTo", "fToCustom"),
      date = v("fDate"), time = v("fTime"), pax = v("fPax"), carVal = v("fCar"), type = v("fType");
  var err = document.getElementById("formErr");
  var customEmpty = (v("fFrom") === "__custom__" && !from) || (v("fTo") === "__custom__" && !to);
  if (customEmpty) {
    err.textContent = (currentLang === "en")
      ? "Please type your custom city or route before sending."
      : "فضلاً اكتب اسم المدينة أو المسار المخصص قبل الإرسال.";
    err.style.display = "block";
    var emptyInp = (v("fFrom") === "__custom__" && !from)
      ? document.getElementById("fFromCustom") : document.getElementById("fToCustom");
    if (emptyInp) { emptyInp.focus(); emptyInp.scrollIntoView({behavior:"smooth", block:"center"}); }
    return;
  }
  err.textContent = (currentLang === "en")
    ? "Please complete the required fields: name, mobile number, departure and arrival cities, and trip date and time."
    : "فضلاً أكمل الحقول الأساسية: الاسم، رقم الجوال، مدينة الانطلاق والوصول، وتاريخ ووقت الرحلة.";
  if (!name || !phone || !from || !to || !date || !time) {
    err.style.display = "block";
    err.scrollIntoView({behavior:"smooth", block:"center"});
    return;
  }
  err.style.display = "none";
  var lines = [
    "طلب حجز جديد — دربك للنقل",
    "——————————",
    "الاسم الكامل: " + name,
    "رقم الجوال: " + phone,
    "من مدينة: " + from,
    "إلى مدينة: " + to,
    "تاريخ الرحلة: " + date,
    "وقت الرحلة: " + time,
    "عدد المسافرين: " + pax,
    "نوع السيارة: " + (carVal || "غير محدد"),
    "نوع الرحلة: " + type
  ];
  if (route) lines.push("المسار المطلوب: " + route);
  var pickupNote = v("fPickupNote");
  if (pickupNote) lines.push("مكان الالتقاط: " + pickupNote);
  if (pickupLoc) lines.push("موقع الالتقاط: https://www.google.com/maps?q=" + pickupLoc.lat + "," + pickupLoc.lng);
  window.open(waLink(lines.join("\n")), "_blank");
});
})();

/* ── 10) «من نحن» رحلة تمرير: خط ذهبي يمتلئ ومحطات تُضاء بالترتيب ── */
(function(){
  var journey = document.getElementById("aboutJourney");
  if (!journey) return;
  var stations = journey.querySelectorAll(".j-station");
  var bead = document.createElement("span");
  bead.className = "j-bead"; bead.setAttribute("aria-hidden", "true");
  journey.appendChild(bead);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    journey.style.setProperty("--jp", "1");
    stations.forEach(function(s){ s.classList.add("on"); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add("on"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -18% 0px", threshold: 0.25 });
  stations.forEach(function(s){ io.observe(s); });
  var ticking = false;
  function update(){
    ticking = false;
    var r = journey.getBoundingClientRect();
    var mid = window.innerHeight * 0.62;
    var p = (mid - r.top) / Math.max(r.height, 1);
    p = Math.min(1, Math.max(0, p));
    journey.style.setProperty("--jp", p.toFixed(4));
  }
  function onScroll(){
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
})();

/* ── 11) حركات حسب نوع الصفحة: رئيسية / مسارات / مقالات / فهرس مقالات ── */
(function(){
  var path = window.location.pathname;
  var routes = ["jeddah-to-makkah","makkah-to-madinah","taif-airport-transfer","hajj-umrah-transport","saudi-arabia-transport","riyadh-transport","dammam-transport","abha-transport","yanbu-transport","umrah-pilgrim-transport","madinah-airport-transfer"];
  var type = null;
  routes.forEach(function(r){ if (path.indexOf("/" + r + "/") !== -1) type = "route"; });
  if (/\/articles\/[^/]+\//.test(path)) type = "article";
  if (/\/articles\/?$/.test(path)) type = "articles";
  if (path === "/" || path === "/index.html") type = "home";
  var subs = {"fleet":"fleet","hotels":"hotels","booking.html":"booking","contact":"contact","faq":"faq","privacy-policy":"legal","terms-of-service":"legal","404.html":"notfound"};
  Object.keys(subs).forEach(function(k){ if (path.indexOf("/" + k) !== -1) type = subs[k]; });
  if (!type) return;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("fx-" + type);
  if (["fleet","hotels","booking","contact","faq","legal","notfound"].indexOf(type) !== -1) document.documentElement.classList.add("fx-sub");
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (e.isIntersecting) { e.target.classList.add("fx-in"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  var pending = [];
  function reveal(selector, variant, staggerStep){
    document.querySelectorAll(selector).forEach(function(el, i){
      el.classList.add("fx-rv");
      if (variant) el.classList.add(typeof variant === "function" ? variant(i) : variant);
      if (staggerStep) el.style.transitionDelay = ((i % 6) * staggerStep) + "ms";
      io.observe(el);
      pending.push(el);
    });
  }
  /* شبكة أمان للتمرير السريع: ما تجاوزه الزائر يظهر فورًا */
  var sweepTick = false;
  function sweep(){
    sweepTick = false;
    var limit = window.innerHeight * 0.94;
    pending = pending.filter(function(el){
      if (el.classList.contains("fx-in")) return false;
      if (el.getBoundingClientRect().top < limit) { el.classList.add("fx-in"); io.unobserve(el); return false; }
      return true;
    });
  }
  window.addEventListener("scroll", function(){
    if (!sweepTick) { sweepTick = true; requestAnimationFrame(sweep); }
  }, { passive: true });
  /* الإخفاء يبدأ من هنا فقط: بلا JS أو عند فشل السكربت قبل هذه النقطة يبقى المحتوى ظاهرًا */
  document.documentElement.classList.add("fx-reveal-on");
  window.addEventListener("load", sweep);
  setTimeout(sweep, 1200);
  reveal(".g-box", null, 55); /* صناديق المحطات: مكوّن مشترك واحد لكل الصفحات */
  if (type === "route") {
    var heroWrap = document.querySelector(".page-hero .wrap");
    if (heroWrap) {
      var road = document.createElement("div");
      road.className = "fx-road"; road.setAttribute("aria-hidden", "true");
      road.innerHTML = "<i></i><i></i>";
      heroWrap.appendChild(road);
    }
    reveal(".grid-why .why", null, 70);
    reveal(".steps .step", null, 90);
    document.querySelectorAll(".steps").forEach(function(el){ io.observe(el); });
    reveal(".grid-fleet .car", function(i){ return i % 2 ? "fx-rv-r" : "fx-rv-l"; }, 60);
    reveal(".grid-routes .route", "fx-rv-s", 60);
    reveal(".articles-grid .article-card", "fx-rv-s", 60);
    document.querySelectorAll(".sec-head").forEach(function(el){ io.observe(el); });
  }
  if (type === "article") {
    var bar = document.createElement("div");
    bar.className = "fx-progress"; bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var ticking = false;
    function updateBar(){
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    }
    window.addEventListener("scroll", function(){
      if (!ticking) { ticking = true; requestAnimationFrame(updateBar); }
    }, { passive: true });
    window.addEventListener("resize", updateBar, { passive: true });
    updateBar();
    reveal(".article > h2", null, 0);
    reveal(".article .related", "fx-rv-s", 0);
    var tocLinks = {};
    document.querySelectorAll(".toc a[href^='#']").forEach(function(a){
      tocLinks[a.getAttribute("href").slice(1)] = a;
    });
    var spy = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (!e.isIntersecting) return;
        Object.keys(tocLinks).forEach(function(k){ tocLinks[k].classList.remove("fx-cur"); });
        var link = tocLinks[e.target.id];
        if (link) link.classList.add("fx-cur");
      });
    }, { rootMargin: "-15% 0px -70% 0px" });
    Object.keys(tocLinks).forEach(function(id){
      var sec = document.getElementById(id);
      if (sec) spy.observe(sec);
    });
  }
  if (type === "articles") {
    reveal(".articles-grid .article-card", "fx-rv-s", 70);
  }
  if (type === "home") {
    document.querySelectorAll("main section:not(#about) .sec-head").forEach(function(el){ io.observe(el); });
    reveal("#routes .route", function(i){ return i % 2 ? "fx-rv-t2" : "fx-rv-t"; }, 70);
    reveal(".grid-why .why", null, 80);
    var grids = document.querySelectorAll(".grid-why");
    if (grids[1]) {
      var stepsGrid = grids[1];
      stepsGrid.classList.add("fx-steps-grid"); io.observe(stepsGrid);
      var stepsSec = stepsGrid.closest("section");
      if (stepsSec) stepsSec.classList.add("fx-book-steps");
      var bead = document.createElement("span");
      bead.className = "fx-step-bead"; bead.setAttribute("aria-hidden", "true");
      stepsGrid.appendChild(bead);
      var ticking2 = false;
      function updateSteps(){
        ticking2 = false;
        var r = stepsGrid.getBoundingClientRect();
        var mid = window.innerHeight * 0.62;
        var p = (mid - r.top) / Math.max(r.height, 1);
        p = Math.min(1, Math.max(0, p));
        stepsGrid.style.setProperty("--bp", p.toFixed(4));
      }
      window.addEventListener("scroll", function(){
        if (!ticking2) { ticking2 = true; requestAnimationFrame(updateSteps); }
      }, { passive: true });
      window.addEventListener("resize", updateSteps, { passive: true });
      updateSteps();
    }
    reveal("#fleet .car", "fx-rv-s", 55);
    reveal("#services .svc", "fx-rv-slow", 110);
    var svcGrid = document.querySelector("#services .grid-svc");
    if (svcGrid) io.observe(svcGrid);
    reveal("section:not(#routes) .grid-routes .route", "fx-rv-s", 60);
    var mainSec = null;
    document.querySelectorAll("main section .sec-head h2").forEach(function(h){
      var t = h.textContent.trim();
      if (t === "مساراتنا الرئيسية" || t === "Our Main Routes") mainSec = h.closest("section");
    });
    if (mainSec) {
      mainSec.classList.add("fx-main-routes");
      var mWrap = mainSec.querySelector(".wrap");
      var mGrid = document.createElement("div");
      mGrid.className = "fx-main-grid";
      var mLinks = [
        ["/booking.html?route=" + encodeURIComponent("من مطار جدة إلى مكة والعكس"), "/jeddah-to-makkah/", "تفاصيل المسار"],
        ["/booking.html?route=" + encodeURIComponent("من مكة إلى المدينة المنورة"), "/makkah-to-madinah/", "تفاصيل المسار"],
        ["/booking.html?route=" + encodeURIComponent("من الطائف إلى مكة والعكس"), "/taif-airport-transfer/", "تفاصيل المسار"],
        ["/booking.html", "https://wa.me/966546301944", "واتساب"]
      ];
      var mHeads = Array.prototype.slice.call(mWrap.querySelectorAll(":scope > h3"));
      mHeads.forEach(function(h3, i){
        var card = document.createElement("article");
        card.className = "fx-ticket";
        var road = document.createElement("div");
        road.className = "fx-ticket-road"; road.setAttribute("aria-hidden", "true");
        road.innerHTML = "<i></i><i></i>";
        var p = h3.nextElementSibling;
        mWrap.insertBefore(card, h3);
        card.appendChild(h3);
        card.appendChild(road);
        if (p && p.tagName === "P") card.appendChild(p);
        var actions = document.createElement("div");
        actions.className = "fx-ticket-actions";
        var link = mLinks[i] || mLinks[3];
        actions.innerHTML = '<a class="fx-ticket-book" href="' + link[0] + '">احجز الآن</a>' +
          '<a class="fx-ticket-more" href="' + link[1] + '">' + link[2] + "</a>";
        card.appendChild(actions);
        mGrid.appendChild(card);
      });
      mWrap.appendChild(mGrid);
      reveal(".fx-main-grid .fx-ticket", "fx-rv-s", 80);
    }
    reveal("main .sec > .wrap > h3", null, 0);
    reveal("#faq details", null, 45);
  }
  if (["fleet","hotels","booking","contact","faq","legal","notfound"].indexOf(type) !== -1) {
    document.querySelectorAll(".sec-head").forEach(function(el){ io.observe(el); });
    reveal(".grid-routes .route", "fx-rv-s", 60);
    reveal(".grid-why .why", null, 80);
    reveal("main .sec > .wrap > h3", null, 0);
    reveal(".faq details", null, 45);
    if (type === "fleet") reveal(".grid-fleet .car", function(i){ return i % 2 ? "fx-rv-r" : "fx-rv-l"; }, 55);
    if (type === "hotels") {
      reveal(".hotel-card", "fx-rv-s", 65);
      document.querySelectorAll(".hotel-group h2").forEach(function(el){ io.observe(el); });
    }
    if (type === "booking") {
      reveal(".steps .step", null, 90);
      document.querySelectorAll(".steps").forEach(function(el){ io.observe(el); });
      reveal(".calc", "fx-rv-s", 0);
      reveal(".book-card", "fx-rv-s", 0);
      reveal(".field", null, 40);
    }
    if (type === "contact") reveal(".contact-cards .card", "fx-rv-s", 70);
    if (type === "legal") {
      var legalLinks = {};
      document.querySelectorAll(".legal-toc a[href^='#']").forEach(function(a){
        legalLinks[a.getAttribute("href").slice(1)] = a;
      });
      var legalSpy = new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if (!e.isIntersecting) return;
          Object.keys(legalLinks).forEach(function(k){ legalLinks[k].classList.remove("fx-cur"); });
          document.querySelectorAll(".legal-box.fx-cur").forEach(function(b){ b.classList.remove("fx-cur"); });
          var link = legalLinks[e.target.id];
          if (link) link.classList.add("fx-cur");
          e.target.classList.add("fx-cur");
        });
      }, { rootMargin: "-15% 0px -70% 0px" });
      Object.keys(legalLinks).forEach(function(id){
        var sec = document.getElementById(id);
        if (sec) legalSpy.observe(sec);
      });
    }
  }
  var umrahFlow = document.querySelector(".umrah-flow");
  if (umrahFlow) {
    var uTick = false;
    function umrahFill(){
      uTick = false;
      var r = umrahFlow.getBoundingClientRect();
      var p = (window.innerHeight * 0.62 - r.top) / Math.max(1, r.height);
      umrahFlow.style.setProperty("--umrah-p", Math.min(1, Math.max(0, p)).toFixed(4));
    }
    window.addEventListener("scroll", function(){
      if (!uTick) { uTick = true; requestAnimationFrame(umrahFill); }
    }, { passive: true });
    window.addEventListener("resize", umrahFill, { passive: true });
    umrahFill();
    var stationSpy = new IntersectionObserver(function(entries){
      entries.forEach(function(e){ e.target.classList.toggle("fx-on", e.isIntersecting || e.boundingClientRect.top < window.innerHeight * 0.62); });
    }, { rootMargin: "-20% 0px -55% 0px" });
    umrahFlow.querySelectorAll(".umrah-box").forEach(function(b){ stationSpy.observe(b); });
  }

})();
