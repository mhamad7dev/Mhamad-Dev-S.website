const $ = s => document.querySelector(s);
const app = $("#app"), root = document.documentElement;
let lang = "ar";
let q = "", cat = "";
let deferredInstallPrompt = null, visitCount = null, visitsMessage = "";
try { lang = localStorage.getItem("lang") || "ar"; } catch (e) {}

const L = x => (x && !Array.isArray(x) && typeof x === "object") ? x[lang] : x;
const T = k => UI[lang][k];
const IC = {
  sun: '<svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon: '<svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
  l: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>',
  r: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  tg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  gh: '<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>'
};
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const card = p => `
<article class="card proj">
  <img src="${p.img}" alt="${p.title}" loading="lazy" decoding="async"${p.fit ? ` style="object-fit:${p.fit};object-position:center"` : ""}>
  <div class="pb">
    <h3>${p.title}</h3>
    <p>${L(p.desc)}</p>
    <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
    <div class="btns">
      ${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener" data-live="${p.live}" data-t="${p.title}">${T("open")}</a>` : `<span class="note">${T("nolive")}</span>`}
      <a class="btn ghost" href="${p.code}" target="_blank" rel="noopener">${T("code")}</a>
    </div>
  </div>
</article>`;

const swipe = () => `
<div class="car">
  <button class="arr glass" data-d="-1" aria-label="left">${IC.l}</button>
  <button class="arr glass" data-d="1" aria-label="right">${IC.r}</button>
  <div class="swipe">${PROJECTS.map(card).join("")}</div>
  <div class="dots glass">${PROJECTS.map(() => "<i></i>").join("")}</div>
</div>
<p class="hint">${T("hint")}</p>`;

const suggest = () => `<div class="card sg glass"><b>${T("suggest_t")}</b><small>${T("suggest_s")}</small><a class="btn" href="${SITE.dm}" target="_blank" rel="noopener">${T("suggest_b")}</a></div>`;
const mediaLinks = (t, className = "btn") =>
  `${t.reel ? `<a class="${className}" href="${t.reel}" target="_blank" rel="noopener">${T("reel")}</a>` : ""}${t.post ? `<a class="${className}" href="${t.post}" target="_blank" rel="noopener">${T("post")}</a>` : ""}`;
const ACC = [["sage", "#9bbfa9"], ["gold", "#d8c39a"], ["blue", "#8fb4de"], ["orange", "#f0a35e"]];
const accRow = () => `<div class="acc"><span>${T("color")}</span>${ACC.map(([name, color]) => `<button type="button" data-accent="${name}" style="--c:${color}" class="${root.dataset.accent === name ? "on" : ""}" aria-label="${name}"></button>`).join("")}</div>`;
const installRow = () => `<button type="button" class="inst" id="inst">${T("install")}</button>`;
const latest = () => {
  const t = TUTORIALS[TUTORIALS.length - 1];
  if (!t) return "";
  return `<section class="view"><div class="card latest glass"><span class="lbl">${T("latest")}</span><b>${L(t.title)}</b><small>${L(t.desc)}</small>
<div class="btns"><a class="btn" href="#learn/${t.id}">${T("start")}</a>${mediaLinks(t, "btn ghost")}</div></div></section>`;
};
const quiz = t => t.quiz ? `<div class="quiz glass"><b>${T("quiz")}</b>${t.quiz.map((item, i) => `<div class="qz" data-a="${item.a}"><p>${i + 1}. ${L(item.q)}</p><div class="qo">${L(item.o).map((option, j) => `<button type="button" class="qb" data-j="${j}">${esc(option)}</button>`).join("")}</div></div>`).join("")}<p class="qs" aria-live="polite"></p></div>` : "";
const rmState = () => {
  try {
    const saved = JSON.parse(localStorage.getItem("roadmap-progress") || "[]");
    return Array.isArray(saved) ? saved.filter(cat => ROADMAP.some(step => step.cat === cat)) : [];
  } catch (e) {
    return [];
  }
};
const rmCta = () => `<section class="view"><a class="rmcta glass" href="#roadmap"><b>${T("rm_t")}</b><small>${T("rm_cta")}</small></a></section>`;
const roadmapStep = (step, index, done) => {
  const tutorials = TUTORIALS.filter(t => t.cat === step.cat);
  return `<div class="rs glass${done ? " done" : ""}" data-k="${step.cat}"><span class="rn">${index + 1}</span><div class="rb"><b>${L(step.title)}</b><small>${L(step.desc)}</small><span class="rt">${L(step.time)}</span><div class="rl">${tutorials.length ? tutorials.map(t => `<a href="#learn/${t.id}">${L(t.title)}</a>`).join("") : `<em>${T("rm_soon")}</em>`}</div><button type="button" class="rd">${done ? T("rm_undo") : T("rm_done")}</button></div></div>`;
};
const roadmap = () => {
  const done = rmState();
  return `<section class="view"><h2>${T("rm_t")}</h2><p class="mu">${T("rm_sub")}</p>
<div class="rmbar glass"><span>${T("rm_prog")}</span><div class="rmtrack"><i style="width:${done.length / ROADMAP.length * 100}%"></i></div><b>${done.length}/${ROADMAP.length}</b></div>
<div class="rm">${ROADMAP.map((step, i) => roadmapStep(step, i, done.includes(step.cat))).join("")}</div></section>`;
};
const channel = () => `<section class="view"><div class="chan"><span class="ico">${IC.tg}</span><div class="tx"><b>${T("chan_t")}</b><small>${T("chan_s")}</small></div><a class="btn" href="${SITE.telegram}" target="_blank" rel="noopener">${T("chan_b")}</a></div></section>`;
const tnav = t => {
  const i = TUTORIALS.indexOf(t), p = TUTORIALS[i - 1], n = TUTORIALS[i + 1];
  if (!p && !n) return "";
  const a = (x, k) => x ? `<a class="tnav glass ${k}" href="#learn/${x.id}"><small>${T(k)}</small><b>${L(x.title)}</b></a>` : "<span></span>";
  return `<div class="tnavs">${a(p, "prev")}${a(n, "next")}</div>`;
};
const cats = () => [...new Set(TUTORIALS.map(t => t.cat).filter(Boolean))];
const list = () => {
  const r = TUTORIALS.filter(t => (!cat || t.cat === cat) && JSON.stringify([t.title, t.desc, t.cat]).toLowerCase().includes(q.trim().toLowerCase()));
  return r.length ? r.map(t => `<a class="card tut" href="#learn/${t.id}"><span class="th"><b>${L(t.title)}</b>${t.isNew ? `<em class="new">${T("new")}</em>` : ""}</span><small>${L(t.desc)}</small>${t.cat ? `<span class="tag">${t.cat}</span>` : ""}</a>`).join("") : `<p class="mu">${T("none")}</p>`;
};
const chips = () => [["", T("all")], ...cats().map(c => [c, c])].map(([v, n]) => `<button class="chip glass${v === cat ? " on" : ""}" data-c="${v}">${n}</button>`).join("");

const tutorial = t => `
<section class="view">
  <a class="back" href="#learn">${T("back")}</a>
  <h2>${L(t.title)}</h2>
  <p class="mu">${L(t.desc)}</p>
  <div class="acts">${mediaLinks(t)}<button class="btn ghost" id="share">${T("share")}</button></div>
  ${t.demo || ""}
  ${t.controls ? `<div class="play glass"><b>${T("try")}</b>${t.controls.map(c => `<label><span>${L(c.label)}</span><input type="range" id="c-${c.id}" min="${c.min}" max="${c.max}" value="${c.value}"><output id="v-${c.id}"></output></label>`).join("")}</div>` : ""}
  ${t.img ? `<img class="tut-img" src="${t.img}" alt="${L(t.title)}">` : ""}
  <ol>${L(t.steps).map(s => `<li>${s}</li>`).join("")}</ol>
  <div class="code"><button class="copy glass" id="copy">${T("copy")}</button><pre><code id="code">${esc(t.code)}</code></pre></div>
  ${quiz(t)}
  ${tnav(t)}
  ${suggest()}
</section>`;

const views = {
  home: () => `
<section class="hero">
  <div class="avatar"><img src="${SITE.photo}" alt="${SITE.name}"></div>
  <h1 class="nm" aria-label="${SITE.name}"><span class="nm-t" aria-hidden="true">${[...SITE.name].map((ch, i) => ch === " " ? '<span class="sp"> </span>' : `<span class="ch" style="--k:${i}">${ch}</span>`).join("")}</span><span class="nm-box" aria-hidden="true"><i></i><i></i><i></i><i></i></span></h1>
  <p class="role">${SITE.role}</p>
  <p class="bio">${L(SITE.bio)}</p>
  <div class="btns">
    <a class="btn" href="#projects">${T("see")}</a>
    <a class="btn ghost" href="#learn">${T("learn")}</a>
  </div>
  <div class="soc"><a class="glass" href="${SITE.instagram}" target="_blank" rel="noopener">${IC.ig}Instagram</a><a class="glass" href="${SITE.github}" target="_blank" rel="noopener">${IC.gh}GitHub</a><a class="glass" href="#contact">${IC.chat}${T("contact_btn")}</a></div>
</section>
${latest()}
${rmCta()}
<section class="view"><h2>${T("projects")}</h2>${swipe()}</section>
${channel()}`,
  projects: () => `<section class="view"><h2>${T("projects")}</h2>${swipe()}</section>${channel()}`,
  contact: () => `<section class="view"><h2>${T("contact")}</h2><p class="mu">${T("contact_sub")}</p>
<div class="cl-list">${CONTACT.map(c => `<a class="glass cl" href="${c.url}" target="_blank" rel="noopener"><span class="ico glass">${IC[c.icon]}</span><span class="tx"><b>${L(c.title)}</b><small>${c.handle}</small></span><span class="go">↗</span></a>`).join("")}</div></section>`,
  learn: () => `<section class="view"><h2>${T("learn")}</h2>
<input class="search glass" id="q" type="search" placeholder="${T("search")}" value="${esc(q)}">
${cats().length > 1 ? `<div class="chips">${chips()}</div>` : ""}
<div class="tl">${list()}</div>${suggest()}</section>`,
  roadmap
};

function setLang(l) {
  lang = l;
  root.lang = l;
  root.dir = l === "ar" ? "rtl" : "ltr";
  $("#lang").textContent = l === "ar" ? "EN" : "ع";
  $("#nav").innerHTML = ["home", "projects", "learn", "roadmap", "contact"].map(k => `<a href="#${k}">${T("nav_" + k)}</a>`).join("") + accRow() + installRow();
  paintVisits();
}

function copyText(txt, btn, back = T("copy")) {
  const done = () => { btn.textContent = T("copied"); setTimeout(() => { btn.textContent = back; }, 1500); };
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = txt; ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) {}
    ta.remove(); done();
  };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(txt).then(done, fallback);
  else fallback();
}

function initTutorial(t) {
  const demo = $(".demo"), code = $("#code");
  if (t.rating) {
    const card = demo && demo.querySelector("[data-emoji-rating]");
    if (card) {
      const emoji = card.querySelector(".emoji-rating-emoji");
      const comment = card.querySelector(".emoji-rating-comment");
      const rating = card.querySelector(".emoji-rating-input");
      const update = () => {
        const index = Number(rating.value) - 1;
        emoji.textContent = t.rating.emojis[index];
        comment.textContent = L(t.rating.comments)[index];
        rating.setAttribute("aria-label", lang === "ar" ? "قيّم تجربتك" : "Rate your experience");
      };
      rating.addEventListener("input", update);
      update();
    }
  }
  if (t.controls) {
    const upd = () => {
      let out = t.code;
      t.controls.forEach(c => {
        const v = +($("#c-" + c.id).value / (c.div || 1)).toFixed(2) + (c.unit || "");
        if (demo) demo.style.setProperty("--" + c.id, v);
        $("#v-" + c.id).textContent = v;
        out = out.split("{" + c.id + "}").join(v);
      });
      code.textContent = out;
    };
    t.controls.forEach(c => { $("#c-" + c.id).oninput = upd; });
    upd();
  }
  document.querySelectorAll(".qz").forEach(question => question.querySelectorAll(".qb").forEach(button => {
    button.onclick = () => {
      if (question.classList.contains("done")) return;
      question.classList.add("done");
      const correct = Number(button.dataset.j) === Number(question.dataset.a);
      button.classList.add(correct ? "ok" : "bad");
      if (correct) question.dataset.score = "1";
      else question.querySelector(`.qb[data-j="${question.dataset.a}"]`).classList.add("ok");
      const questions = [...document.querySelectorAll(".qz")];
      if (questions.every(item => item.classList.contains("done"))) {
        $(".qs").textContent = `${T("score")} ${questions.filter(item => item.dataset.score).length}/${questions.length}`;
      }
    };
  }));
  $("#copy").onclick = () => copyText(code.textContent, $("#copy"));
  $("#share").onclick = () => {
    if (navigator.share) navigator.share({ title: L(t.title), url: location.href }).catch(() => {});
    else copyText(location.href, $("#share"), T("share"));
  };
}

let nameT;
function initName() {
  clearInterval(nameT);
  const h = $(".nm");
  if (!h) return;
  const chars = [...h.querySelectorAll(".ch")], box = h.querySelector(".nm-box");

  const metrics = () => {
    const nr = h.getBoundingClientRect();
    h.style.setProperty("--tw", nr.width + "px");
    chars.forEach(c => c.style.setProperty("--x", c.getBoundingClientRect().left - nr.left + "px"));
  };
  metrics();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(metrics);
  addEventListener("resize", metrics);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let busy = false;
  const place = i => {
    const hr = h.getBoundingClientRect(), r = chars[i].getBoundingClientRect();
    box.style.cssText = `left:${r.left - hr.left - 3}px;top:${r.top - hr.top + r.height * 0.14}px;width:${r.width + 6}px;height:${r.height * 0.72}px`;
    chars.forEach((x, j) => x.classList.toggle("on", j === i));
  };
  const sweep = async () => {
    if (busy || !document.body.contains(h)) return;
    busy = true; h.classList.add("run");
    for (let i = 0; i < chars.length; i++) { place(i); await new Promise(r => setTimeout(r, 170)); }
    h.classList.remove("run"); chars.forEach(x => x.classList.remove("on"));
    busy = false;
  };
  setTimeout(sweep, 1100);
  nameT = setInterval(sweep, 7000);
  h.addEventListener("touchstart", sweep, { passive: true });
  h.addEventListener("mouseenter", sweep);
}

// بحث وفلترة الشروحات
function initLearn() {
  const qi = $("#q");
  if (!qi) return;
  const upd = () => { $(".tl").innerHTML = list(); reveal(); };
  qi.oninput = () => { q = qi.value; upd(); };
  document.querySelectorAll(".chip").forEach(b => b.onclick = () => {
    cat = b.dataset.c;
    document.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b));
    upd();
  });
}

// ظهور العناصر واحد ورا التاني (بيشتغل لما العنصر يدخل الشاشة)
const io = new IntersectionObserver(es => {
  es.filter(e => e.isIntersecting).forEach((e, j) => {
    e.target.style.setProperty("--dl", j * 85 + "ms");
    e.target.classList.add("in");
    io.unobserve(e.target);
  });
}, { threshold: 0.05 });

function reveal() {
  io.disconnect();
  document.querySelectorAll(".hero, .view, .cl-list, .swipe, .soc, .tl").forEach(g =>
    [...g.children].forEach(el => {
      if (el.matches(".car, .soc, .cl-list, .swipe, .tl")) return;
      el.classList.add("rv");
      io.observe(el);
    }));
}

// شريط تقدم القراءة بصفحات الشروحات
const prog = document.createElement("div");
prog.id = "prog";
document.body.appendChild(prog);
const updProg = () => {
  const m = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (m > 0 ? Math.min(100, scrollY / m * 100) : 0) + "%";
};
addEventListener("scroll", updProg, { passive: true });
addEventListener("resize", updProg);

app.addEventListener("click", e => {
  const button = e.target.closest(".rd");
  if (!button) return;
  const step = button.closest(".rs");
  step.classList.toggle("done");
  button.textContent = step.classList.contains("done") ? T("rm_undo") : T("rm_done");
  const completed = [...document.querySelectorAll(".rs.done")].map(item => item.dataset.k);
  $(".rmtrack i").style.width = completed.length / ROADMAP.length * 100 + "%";
  $(".rmbar b").textContent = `${completed.length}/${ROADMAP.length}`;
  try { localStorage.setItem("roadmap-progress", JSON.stringify(completed)); } catch (error) {}
});

function render() {
  const [p, id] = (location.hash.slice(1) || "home").split("/");
  const t = p === "learn" && TUTORIALS.find(x => x.id === id);
  app.innerHTML = t ? tutorial(t) : (views[p] || views.home)();
  reveal();
  prog.style.opacity = t ? 1 : 0;
  updProg();
  if (t) initTutorial(t);
  initLearn();
  initName();
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("on", a.hash === "#" + p));
  $("#nav").classList.remove("open");
  scrollTo(0, 0);
  initCar();
}

// انتقال زجاجي بين الصفحات: تغبيش ثم إظهار الصفحة الجديدة
// حتى لو index.html قديم: بننشئ طبقة التغبيش ونضيف كلاس الزجاج للمنيو تلقائياً
const veil = $("#veil") || document.body.appendChild(Object.assign(document.createElement("div"), { id: "veil" }));
$("#nav").classList.add("glass");
let vt;
function route() {
  veil.classList.add("on");
  clearTimeout(vt);
  vt = setTimeout(() => { render(); track(); veil.classList.remove("on"); }, 280);
}

function paintVisits() {
  let counter = $("#vc");
  if (!counter) {
    counter = document.createElement("span");
    counter.id = "vc";
    $("footer").appendChild(counter);
  }
  counter.textContent = ` · ${visitCount !== null ? `${visitCount} ${T("visitors")}` : T(visitsMessage || (SITE.stats ? "visits_enable" : "visits_disabled"))}`;
}

function track() {
  if (window.goatcounter && window.goatcounter.count) {
    window.goatcounter.count({ path: "/" + (location.hash.slice(1) || "home") });
  }
}

function initStats() {
  paintVisits();
  if (!SITE.stats) return;
  if (location.hostname === "localhost" || location.hostname === "127.0.0.1") {
    visitsMessage = "visits_publish";
    paintVisits();
    return;
  }
  if (!document.querySelector("script[data-goatcounter]")) {
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://gc.zgo.at/count.js";
    script.dataset.goatcounter = `https://${SITE.stats}.goatcounter.com/count`;
    script.dataset.goatcounterSettings = '{"no_onload":true}';
    script.onload = track;
    document.head.appendChild(script);
  }
  fetch(`https://${SITE.stats}.goatcounter.com/counter/TOTAL.json`)
    .then(response => {
      if (!response.ok) throw new Error(`Visitor counter request failed: ${response.status}`);
      return response.json();
    })
    .then(data => {
      visitCount = data.count_unique ?? data.count ?? "0";
      visitsMessage = "";
      paintVisits();
    })
    .catch(error => {
      console.error("Could not load the public visitor count", error);
      visitsMessage = "visits_enable";
      paintVisits();
    });
}

try { root.dataset.theme = localStorage.getItem("theme") || "dark"; } catch (e) { root.dataset.theme = "dark"; }
try { root.dataset.accent = localStorage.getItem("accent") || "sage"; } catch (e) { root.dataset.accent = "sage"; }
$("#theme").innerHTML = IC.sun + IC.moon;
$("#theme").onclick = event => {
  const t = root.dataset.theme === "dark" ? "light" : "dark";
  const applyTheme = () => {
    root.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch (e) {}
  };
  if (document.startViewTransition) {
    const button = event.currentTarget.getBoundingClientRect();
    root.style.setProperty("--theme-origin", `${event.clientX || button.left + button.width / 2}px ${event.clientY || button.top + button.height / 2}px`);
    document.startViewTransition(applyTheme);
  } else {
    applyTheme();
  }
};
$("#lang").onclick = () => {
  const l = lang === "ar" ? "en" : "ar";
  setLang(l);
  try { localStorage.setItem("lang", l); } catch (e) {}
  render();
};
$("#menu").onclick = () => $("#nav").classList.toggle("open");
$("#nav").onclick = async e => {
  const installButton = e.target.closest("#inst");
  if (installButton) {
    if (!deferredInstallPrompt) {
      window.alert(T("install_hint"));
      return;
    }
    const prompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    try {
      await prompt.prompt();
      await prompt.userChoice;
    } catch (error) {
      console.error("App installation prompt failed", error);
    }
    return;
  }
  const button = e.target.closest("[data-accent]");
  if (button) {
    root.dataset.accent = button.dataset.accent;
    try { localStorage.setItem("accent", button.dataset.accent); } catch (error) {}
    document.querySelectorAll(".acc [data-accent]").forEach(item => item.classList.toggle("on", item === button));
    return;
  }
  $("#nav").classList.remove("open");
};
function initCar() {
  document.querySelectorAll(".car").forEach(car => {
    const sw = car.querySelector(".swipe"), cards = [...sw.children];
    const dots = [...car.querySelectorAll(".dots i")], [bl, br] = car.querySelectorAll(".arr");
    const upd = () => {
      const max = sw.scrollWidth - sw.clientWidth, p = Math.abs(sw.scrollLeft), rtl = root.dir === "rtl";
      const mid = sw.getBoundingClientRect().left + sw.clientWidth / 2;
      let best = 0, bd = 1e9;
      cards.forEach((el, i) => {
        const r = el.getBoundingClientRect(), d = Math.abs(r.left + r.width / 2 - mid);
        if (d < bd) { bd = d; best = i; }
      });
      if (p <= 2) best = 0; else if (p >= max - 2) best = cards.length - 1;
      dots.forEach((d, i) => d.classList.toggle("on", i === best));
      bl.classList.toggle("off", rtl ? p >= max - 2 : p <= 2);
      br.classList.toggle("off", rtl ? p <= 2 : p >= max - 2);
    };
    car.querySelectorAll(".arr").forEach(b => b.onclick = () => sw.scrollBy({ left: b.dataset.d * (cards[0].offsetWidth + 14), behavior: "smooth" }));
    dots.forEach((d, i) => d.onclick = () => cards[i].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }));
    sw.addEventListener("scroll", upd, { passive: true });
    upd();
  });
}

// عرض صورة المشروع بحجم كبير
const lb = document.createElement("div");
lb.className = "lb";
lb.innerHTML = '<button class="glass" aria-label="close">✕</button><img alt="">';
document.body.appendChild(lb);
const closeLb = () => { lb.classList.remove("show"); document.body.style.overflow = ""; };
app.addEventListener("click", e => {
  const im = e.target.closest(".proj img");
  if (!im) return;
  const big = lb.querySelector("img");
  big.src = im.src; big.alt = im.alt;
  lb.classList.add("show");
  document.body.style.overflow = "hidden";
});
lb.onclick = closeLb;


const pv = document.createElement("div");
pv.className = "pv";
pv.innerHTML = '<div class="pvf glass"><div class="pvh"><b></b><a target="_blank" rel="noopener"></a><button class="glass" aria-label="close">✕</button></div><iframe title="preview" sandbox="allow-scripts allow-same-origin allow-forms allow-popups"></iframe></div>';
document.body.appendChild(pv);
const closePv = () => { pv.classList.remove("show"); pv.querySelector("iframe").src = "about:blank"; document.body.style.overflow = ""; };
app.addEventListener("click", e => {
  const b = e.target.closest("[data-live]");
  if (!b) return;
  e.preventDefault();
  const link = pv.querySelector("a");
  pv.querySelector("b").textContent = b.dataset.t;
  link.href = b.dataset.live; link.textContent = T("openTab") + " ↗";
  pv.querySelector("iframe").src = b.dataset.live;
  pv.classList.add("show");
  document.body.style.overflow = "hidden";
});
pv.onclick = e => { if (e.target === pv || e.target.closest("button")) closePv(); };
addEventListener("keydown", e => { if (e.key === "Escape") { closeLb(); closePv(); } });

addEventListener("hashchange", route);
addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredInstallPrompt = event;
  setLang(lang);
});
addEventListener("appinstalled", () => {
  deferredInstallPrompt = null;
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(error => console.error("Service worker registration failed", error));
}
initStats();
setLang(lang);
render();
