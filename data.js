/* ============ كل محتوى الموقع هون - عدّل هون بس ============ */
/* كل نص مكتوب بلغتين: { ar: "...", en: "..." } */

const UI = {
  ar: {
    nav_home: "الرئيسية", nav_projects: "مشاريعي", nav_learn: "شروحات برمجية",
    projects: "مشاريعي", see: "شوف مشاريعي", learn: "شروحات برمجية",
    open: "فتح المشروع", code: "الكود على GitHub", nolive: "بدون رابط مباشر",
    hint: "اسحب يمين لعرض باقي المشاريع", back: "العودة إلى الشروحات",
    try: "جرّب بنفسك", search: "ابحث بالشروحات...", openTab: "فتح بتبويب جديد", latest: "آخر شرح", start: "ابدأ الشرح", suggest_t: "عندك فكرة لشرح؟", suggest_s: "احكيلي شو بدك تتعلم وبنزلو بمنشور جاي", suggest_b: "اقترح شرح", chan_t: "انضم لقناتي على تيليغرام", chan_s: "مشاريع جديدة مع الديمو والكود أول بأول", chan_b: "انضم للقناة", prev: "الشرح السابق", next: "الشرح التالي", all: "الكل", none: "ما في نتائج", new: "جديد", reel: "شوف الريل", share: "مشاركة", copy: "نسخ", copied: "تم النسخ ✓",
    nav_contact: "تواصل معي", contact: "تواصل معي", contact_btn: "تواصل معي",
    contact_sub: "حابب نحكي أو تتابع شغلي؟ هدول روابطي:"
  },
  en: {
    nav_home: "Home", nav_projects: "Projects", nav_learn: "Coding tutorials",
    projects: "My projects", see: "View my projects", learn: "Coding tutorials",
    open: "Open project", code: "Code on GitHub", nolive: "No live link",
    hint: "Swipe to see more projects", back: "Back to tutorials",
    try: "Try it yourself", search: "Search tutorials...", openTab: "Open in new tab", latest: "Latest tutorial", start: "Start tutorial", suggest_t: "Have an idea for a tutorial?", suggest_s: "Tell me what you want to learn and I will cover it in a coming post", suggest_b: "Suggest a tutorial", chan_t: "Join my Telegram channel", chan_s: "New projects with live demo and code, first hand", chan_b: "Join the channel", prev: "Previous tutorial", next: "Next tutorial", all: "All", none: "No results", new: "New", reel: "Watch the reel", share: "Share", copy: "Copy", copied: "Copied ✓",
    nav_contact: "Contact", contact: "Contact me", contact_btn: "Contact me",
    contact_sub: "Want to talk or follow my work? Here are my links:"
  }
};

const SITE = {
  name: "Mohamed Adel",
  role: "Front-end Developer & Designer",
  bio: {
    ar: "بصمّم وبطوّر مواقع جذابة بتتجاوب مع كل أنواع الشاشات. عم تعلّم الباك إند باستمرار (APIs وربط المواقع بقواعد البيانات)، وخطتي الجاية تصميم برامج أندرويد متكاملة.",
    en: "I design and build attractive websites that adapt to every screen size. I'm continuously learning back-end (APIs and connecting sites to databases), and my next goal is building complete Android apps."
  },
  photo: "assets/me.webp",
  instagram: "https://www.instagram.com/mhamad.adil.dev",
  github: "https://github.com/mhamad7dev",
  telegram: "https://t.me/Mhamad7Dev",
  dm: "https://ig.me/m/mhamad.adil.dev" // زر "اقترح شرح" بيفتح رسائل الإنستا
};

/* صفحة التواصل: icon = tg أو gh أو ig. لإضافة رابط انسخ كتلة { ... } */
const CONTACT = [
  { icon: "tg", title: { ar: "قناتي على تيليغرام", en: "My Telegram channel" }, handle: "@Mhamad7Dev", url: "https://t.me/Mhamad7Dev" },
  { icon: "gh", title: { ar: "حسابي على GitHub", en: "My GitHub" }, handle: "@mhamad7dev", url: "https://github.com/mhamad7dev" },
  { icon: "ig", title: { ar: "حسابي على إنستغرام", en: "My Instagram" }, handle: "@mhamad.adil.dev", url: SITE.instagram }
];

/* لإضافة مشروع: انسخ كتلة { ... } وحطها بآخر القائمة (لا تنسى الفاصلة).
   إذا ما في رابط مباشر خلّي live: "" */
const PROJECTS = [
  {
    title: "Advanced Weather Dashboard",
    desc: {
      ar: "لوحة طقس متطورة: توقعات بالساعة وللأسبوع، جودة الهواء، حركة الشمس، وبحث عن أي مدينة.",
      en: "An advanced weather dashboard: hourly and weekly forecasts, air quality, sun movement, and search for any city."
    },
    img: "assets/weather-dashboard.webp",
    tags: ["Dashboard", "API"],
    live: "https://mhamad7dev.github.io/Advanced-Weather-Dashboard-/",
    code: "https://github.com/mhamad7dev/Advanced-Weather-Dashboard-"
  },
  {
    title: "Weather App",
    desc: {
      ar: "تطبيق طقس سريع بتصميم مناسب للموبايل: الطقس الحالي، الساعات الجاية، وتوقعات الأسبوع.",
      en: "A fast, mobile-friendly weather app: current conditions, the next few hours, and a weekly forecast."
    },
    img: "assets/weather-app.webp",
    tags: ["Responsive", "API"],
    live: "https://mhamad7dev.github.io/Weather-App/",
    code: "https://github.com/mhamad7dev/Weather-App"
  },
  {
    title: "3D Portfolio",
    desc: {
      ar: "موقع بورتفوليو بكيبورد ثلاثي الأبعاد تفاعلي، مبني بـ TypeScript وبيدعم العربي والإنجليزي.",
      en: "An interactive portfolio with a 3D keyboard, built with TypeScript and supporting Arabic and English."
    },
    img: "assets/3d-portfolio.webp",
    fit: "contain", // بيعرض الصورة كاملة بدون قص
    tags: ["TypeScript", "3D"],
    live: "",
    code: "https://github.com/mhamad7dev/3D-PORTFOLIO"
  }
];

/* لإضافة شرح: انسخ كتلة { ... } وغيّر المحتوى.
   id: اسم قصير بالإنجليزي بدون مسافات (بيظهر برابط الصفحة)
   demo: مثال حي بـ HTML (اختياري)   |   img: صورة توضيحية من مجلد assets (اختياري)
   steps: الخطوات   |   code: الكود (بدون ترجمة)
   cat: التصنيف (CSS / JavaScript / ...) بيطلع تلقائياً كأزرار فلترة
   isNew: true بتطلع شارة "جديد"   |   reel: رابط الريل على إنستغرام (بيظهر زر "شوف الريل")
   controls: (اختياري) سلايدرات "جرّب بنفسك". id بيتحوّل لمتغير CSS (--id) على الـ demo،
             وبتكتب {id} جوا الكود وبيتبدّل بالقيمة الحالية. div: لتقسيم القيمة (15 ← 0.15) */
const TUTORIALS = [
  {
    id: "glass-border",
    cat: "CSS", reel: "",
    title: { ar: "كيف تعمل بوردر من زجاج", en: "How to make a glass border" },
    desc: { ar: "تأثير Glassmorphism بـ CSS فقط", en: "A Glassmorphism effect with CSS only" },
    demo: '<div class="demo blobs"><div class="glass-demo">Glass</div></div>',
    img: "",
    steps: {
      ar: [
        "حط العنصر فوق خلفية فيها ألوان أو صورة، لأن الزجاج بيحتاج شي يبيّن من وراه.",
        "اعمل خلفية شبه شفافة باستخدام rgba.",
        "أضف backdrop-filter مع blur لتغبيش اللي ورا العنصر.",
        "حط بوردر رفيع شبه شفاف وظل خفيف."
      ],
      en: [
        "Place the element over a colorful background or image, because glass needs something to show through.",
        "Give it a semi-transparent background using rgba.",
        "Add backdrop-filter with blur to blur what's behind the element.",
        "Add a thin semi-transparent border and a soft shadow."
      ]
    },
    controls: [
      { id: "blur", label: { ar: "التغبيش", en: "Blur" }, min: 0, max: 30, value: 12, unit: "px" },
      { id: "op", label: { ar: "الشفافية", en: "Opacity" }, min: 0, max: 60, value: 15, div: 100 },
      { id: "rad", label: { ar: "تدوير الزوايا", en: "Radius" }, min: 0, max: 40, value: 20, unit: "px" }
    ],
    code: ".glass {\n  background: rgba(255, 255, 255, {op});\n  backdrop-filter: blur({blur});\n  -webkit-backdrop-filter: blur({blur});\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  border-radius: {rad};\n  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);\n}"
  },
  {
    id: "gradient-text",
    cat: "CSS", reel: "",
    title: { ar: "كيف تعمل نص بألوان متدرجة", en: "How to make gradient text" },
    desc: { ar: "تلوين الخط بتدرج بدل لون واحد", en: "Color your text with a gradient instead of one color" },
    demo: '<div class="demo" style="background:#101a17"><div class="grad-demo">Gradient</div></div>',
    img: "",
    steps: {
      ar: [
        "حط التدرج كخلفية للنص باستخدام linear-gradient.",
        "قصّ الخلفية على شكل الحروف بـ background-clip: text.",
        "خلّي لون الخط شفاف حتى يبيّن التدرج."
      ],
      en: [
        "Set the gradient as the text background using linear-gradient.",
        "Clip the background to the letter shapes with background-clip: text.",
        "Make the text color transparent so the gradient shows through."
      ]
    },
    controls: [
      { id: "ang", label: { ar: "زاوية التدرج", en: "Angle" }, min: 0, max: 360, value: 90, unit: "deg" }
    ],
    code: ".title {\n  background: linear-gradient({ang}, #9bbfa9, #d8c39a);\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}"
  },
  {
    id: "copy-button",
    cat: "JavaScript", isNew: true, reel: "",
    title: { ar: "كيف تعمل زر نسخ بـ JavaScript", en: "How to make a copy button with JavaScript" },
    desc: { ar: "نسخ نص للحافظة بضغطة زر", en: "Copy text to the clipboard with one click" },
    demo: '<div class="demo" style="background:#101a17"><button class="btn" onclick="navigator.clipboard&&navigator.clipboard.writeText(\'Hello!\');this.textContent=\'Copied ✓\'">Copy</button></div>',
    img: "",
    steps: {
      ar: [
        "اختار الزر بـ querySelector.",
        "اسمع لحدث الضغط click.",
        "استعمل navigator.clipboard.writeText لنسخ النص.",
        "غيّر نص الزر لتبيّن للزائر إنو انتسخ."
      ],
      en: [
        "Select the button with querySelector.",
        "Listen for the click event.",
        "Use navigator.clipboard.writeText to copy the text.",
        "Change the button text so the visitor knows it was copied."
      ]
    },
    code: "const btn = document.querySelector('#copy');\n\nbtn.addEventListener('click', async () => {\n  await navigator.clipboard.writeText('Hello!');\n  btn.textContent = 'Copied ✓';\n});"
  }
];
