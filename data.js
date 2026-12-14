const UI = {
  ar: {
    nav_home: "الرئيسية", nav_projects: "مشاريعي", nav_learn: "شروحات برمجية",
    projects: "مشاريعي", see: "شوف مشاريعي", learn: "شروحات برمجية",
    open: "فتح المشروع", code: "الكود على GitHub", nolive: "بدون رابط مباشر",
    hint: "اسحب يمين لعرض باقي المشاريع", back: "العودة إلى الشروحات",
    try: "جرّب بنفسك", search: "ابحث بالشروحات...", openTab: "فتح بتبويب جديد", latest: "آخر شرح", start: "شوف الشرح", suggest_t: "عندك فكرة لشرح؟", suggest_s: "احكيلي شو بدك تتعلم وبنزلو بمنشور جاي", suggest_b: "اقترح شرح", chan_t: "انضم لقناتي على تيليغرام", chan_s: "مشاريع جديدة مع الديمو والكود أول بأول", chan_b: "انضم للقناة", prev: "الشرح السابق", next: "الشرح التالي", all: "الكل", none: "ما في نتائج", new: "جديد", reel: "شوف الريل", share: "مشاركة", copy: "نسخ", copied: "تم النسخ ✓",
    nav_contact: "تواصل معي", contact: "تواصل معي", contact_btn: "تواصل معي",
    post: "شوف البوست",
    contact_sub: "عندك فكرة مشروع أو عم تواجه مشكلة بمشروعك ؟ تواصل معي لنشتغل على مشروعك سوا ونحول فكرتك لموقع جذاب للأنظار. هدول روابطي:"
  },
  en: {
    nav_home: "Home", nav_projects: "Projects", nav_learn: "Coding tutorials",
    projects: "My projects", see: "View my projects", learn: "Coding tutorials",
    open: "Open project", code: "Code on GitHub", nolive: "No live link",
    hint: "Swipe to see more projects", back: "Back to tutorials",
    try: "Try it yourself", search: "Search tutorials...", openTab: "Open in new tab", latest: "Latest tutorial", start: "View tutorial", suggest_t: "Have an idea for a tutorial?", suggest_s: "Tell me what you want to learn and I will cover it in a coming post", suggest_b: "Suggest a tutorial", chan_t: "Join my Telegram channel", chan_s: "New projects with live demo and code, first hand", chan_b: "Join the channel", prev: "Previous tutorial", next: "Next tutorial", all: "All", none: "No results", new: "New", reel: "Watch the reel", share: "Share", copy: "Copy", copied: "Copied ✓",
    nav_contact: "Contact", contact: "Contact me", contact_btn: "Contact me",
    post: "View post",
    contact_sub: "Do you have a project idea, or are you facing a problem in your project? Get in touch with me so we can work on it together and transform your idea into an eye-catching website. Here are my links:"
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
  dm: "https://ig.me/m/mhamad.adil.dev"
};

/* صفحة التواصل: icon = tg أو gh أو ig. لإضافة رابط انسخ كتلة { ... } */
const CONTACT = [
  { icon: "tg", title: { ar: "قناتي على تيليغرام", en: "My Telegram channel" }, handle: "@Mhamad7Dev", url: "https://t.me/Mhamad7Dev" },
  { icon: "gh", title: { ar: "حسابي على GitHub", en: "My GitHub" }, handle: "@mhamad7dev", url: "https://github.com/mhamad7dev" },
  { icon: "ig", title: { ar: "حسابي على إنستغرام", en: "My Instagram" }, handle: "@mhamad.adil.dev", url: SITE.instagram }
];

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
    fit: "contain",
    tags: ["TypeScript", "3D"],
    live: "",
    code: "https://github.com/mhamad7dev/3D-PORTFOLIO"
  },
  {
    title: "Front-end Portfolio",
    desc: {
      ar: "موقع بورتفوليو بسيط وجميل، مبني بـ HTML و CSS و JavaScript.  يعرض المشاريع بشكل جذاب وبتجاوب مع جميع احجام الشاشات. يمكنك اخذه والتدرب عليه او تطوره او بأن تضيف لمساتك الخاصة عليه",
      en: "A simple and beautiful portfolio website, built with HTML, CSS, and JavaScript. It showcases projects in an attractive way and adapts to all screen sizes. You can take it and practice on it, develop it, or add your own touches to it."
    },
    img: "assets/Simple portfolio.webp",
    fit: "contain",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    live: "https://mhamad7dev.github.io/Simple-Front-End-Portfolio/",
    code: "https://github.com/mhamad7dev/Simple-Front-End-Portfolio"
  },
  {
  title: "Clock Project",
    desc: {
      ar: "مشروع ساعة رقمية بتصميم جذاب، مبني بـ HTML و CSS و JavaScript, يعرض الوقت الحالي بشكل دقيق وجميل ويتجاوب مع كل الشاشات. يمكنك اخذه وتطويره او اضافة لمساتك الخاصة عليه",
      en: "A digital clock project with an attractive design, built with HTML, CSS, and JavaScript. It displays the current time accurately and beautifully, adapting to all screen sizes. You can take it and develop it or add your own touches to it."
    },
    img: "assets/Simple Clock Project.webp",
    fit: "contain",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    live: "https://mhamad7dev.github.io/Digital-Clock/",
    code: "https://github.com/mhamad7dev/Digital-Clock"
  },
];

const TUTORIALS = [
  {
    id: "glass-border",
    cat: "CSS",
    post: "", // حط رابط البوست هون، أو اتركه فاضي
    reel: "", // حط رابط الريل هون، أو اتركه فاضي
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
    cat: "CSS",
    post: "", // حط رابط البوست هون، أو اتركه فاضي
    reel: "", // حط رابط الريل هون، أو اتركه فاضي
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
    cat: "JavaScript", isNew: true,
    post: "", // حط رابط البوست هون، أو اتركه فاضي
    reel: "", // حط رابط الريل هون، أو اتركه فاضي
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
  },
  {
    id: "emoji-rating",
    isNew: true,
    post: "https://www.instagram.com/p/DgiVS_BmpKV/?gwpx=MXF1N3JvNzRiNmoxYw==",
    reel: "",
    title: { ar: "كيف تعمل تقييم بالإيموجي", en: "How to make an emoji rating slider" },
    desc: {
      ar: "سلايدر تفاعلي يغيّر الإيموجي والتعليق حسب التقييم.",
      en: "An interactive slider that changes the emoji and comment based on the rating."
    },
    demo: '<div class="demo emoji-rating-demo"><div class="emoji-rating-card" data-emoji-rating><div class="emoji-rating-emoji" aria-hidden="true">😍</div><p class="emoji-rating-comment" aria-live="polite">ممتاز</p><input class="emoji-rating-input" type="range" min="1" max="5" step="1" value="5" aria-label="قيّم تجربتك"></div></div>',
    rating: {
      emojis: ["😠", "😞", "😳", "😊", "😍"],
      comments: {
        ar: ["سيئ جدًا", "سيئ", "مقبول", "جيد", "ممتاز"],
        en: ["Very Bad", "Bad", "Okay", "Good", "Super"]
      }
    },
    steps: {
      ar: [
        "أنشئ بطاقة للتقييم، وضع بداخلها مكانًا للإيموجي والتعليق.",
        "أضف input من النوع range بقيم من 1 إلى 5.",
        "نسّق المعاينة ببطاقة وخلفية متدرجة، وخلي السلايدر واضحًا للزائر.",
        "في JavaScript، اختر عناصر البطاقة ومصفوفتي الإيموجي والتعليقات.",
        "عند تحريك السلايدر، استخدم قيمته لاختيار الإيموجي والتعليق المناسبين."
      ],
      en: [
        "Create a rating card with an emoji and a comment inside it.",
        "Add a range input with values from 1 to 5.",
        "Style the preview with a card and gradient background, and make the slider easy to use.",
        "In JavaScript, select the card elements and define the emoji and comment arrays.",
        "When the slider moves, use its value to choose the matching emoji and comment."
      ]
    },
    code: `<div class="emoji-rating-demo">
  <div class="emoji-rating-card" data-emoji-rating>
    <div class="emoji-rating-emoji" aria-hidden="true">😍</div>
    <p class="emoji-rating-comment" aria-live="polite">Super</p>
    <input class="emoji-rating-input" type="range"
      min="1" max="5" step="1" value="5"
      aria-label="Rate your experience">
  </div>
</div>

<style>
.emoji-rating-demo {
  display: grid;
  place-items: center;
  min-height: 330px;
  padding: 24px;
  background: linear-gradient(95deg, #1e7ea0, #4d96c7);
}
.emoji-rating-card {
  display: grid;
  justify-items: center;
  gap: 12px;
  width: min(100%, 570px);
  min-height: 230px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 24px;
  background: rgba(255, 255, 255, 0.12);
  color: white;
}
.emoji-rating-emoji { font-size: 5rem; }
.emoji-rating-comment { font-size: 1.5rem; font-weight: 700; }
.emoji-rating-input { width: 85%; accent-color: white; }
</style>

<script>
const card = document.querySelector("[data-emoji-rating]");
const emoji = card.querySelector(".emoji-rating-emoji");
const comment = card.querySelector(".emoji-rating-comment");
const rating = card.querySelector(".emoji-rating-input");

const emojis = ["😠", "😞", "😳", "😊", "😍"];
const comments = ["Very Bad", "Bad", "Okay", "Good", "Super"];

function update() {
  const index = Number(rating.value) - 1;
  emoji.textContent = emojis[index];
  comment.textContent = comments[index];
}

rating.addEventListener("input", update);
update();
</script>`
  },
  {
    id: "grayscale-hover-gallery",
    cat: "CSS", isNew: true,
    post: "https://www.instagram.com/p/DgaIvDbEYBp/?fqnt=ZmVhMWE0bTNiNXVj",
    reel: "", 
    title: { ar: "كيف تعمل معرض صور يتلوّن عند المرور", en: "How to make a grayscale hover gallery" },
    desc: {
      ar: "حوّل الصور من أبيض وأسود إلى ألوان وكبّرها عند تمرير المؤشر.",
      en: "Turn grayscale images into color and enlarge them on hover."
    },
    demo: '<div class="demo hover-gallery-demo"><div class="hover-gallery"><img src="assets/flower 1.webp" alt="Flower 1" tabindex="0"><img src="assets/flower 2.webp" alt="Flower 2" tabindex="0"><img src="assets/flower 3.webp" alt="Flower 3" tabindex="0"><img src="assets/flower 4.webp" alt="Flower 4" tabindex="0"></div></div>',
    steps: {
      ar: [
        "المعاينة فيها أربع صور جاهزة لتجربة التأثير.",
        "استخدم CSS Grid بأربعة أعمدة متساوية حتى تبقى كل صورة داخل الحاوية.",
        "ابدأ بتطبيق filter: grayscale(100%) لتحويل الصور إلى أبيض وأسود.",
        "أضف transition حتى يصير التغيير ناعمًا.",
        "عند hover أو focus، أزل التدرّج الرمادي وكبّر الصورة بـ transform: scale(1.2).",
        "استخدم position و z-index حتى تظهر الصورة المكبّرة فوق الصور المجاورة.",
        "على الشاشات الصغيرة، غيّر الشبكة إلى عمودين."
      ],
      en: [
        "The preview has four images ready for trying the effect.",
        "Use CSS Grid with four equal columns to keep every image inside the container.",
        "Start with filter: grayscale(100%) to turn the images black and white.",
        "Add transition to make the change smooth.",
        "On hover or focus, remove the grayscale filter and enlarge the image with transform: scale(1.2).",
        "Use position and z-index to bring the enlarged image above its neighbors.",
        "On small screens, change the grid to two columns."
      ]
    },
    code: `.hover-gallery {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  align-items: center;
  gap: 14px;
}

.hover-gallery img {
  position: relative;
  width: 100%;
  min-width: 0;
  height: clamp(110px, 22vw, 190px);
  object-fit: cover;
  border: 2px solid whitesmoke;
  border-radius: 12px;
  filter: grayscale(100%);
  transition: filter 0.4s ease, transform 0.4s ease;
  cursor: pointer;
}

.hover-gallery img:hover,
.hover-gallery img:focus {
  filter: grayscale(0%);
  transform: scale(1.2);
  z-index: 1;
}

@media (max-width: 560px) {
  .hover-gallery {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
  }
  .hover-gallery img {
    height: clamp(110px, 35vw, 145px);
  }
}`
  }
];
