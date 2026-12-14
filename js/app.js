/* Albanna menu site — vanilla JS, no build step. */
(() => {
  "use strict";
  const D = window.ALBANNA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const store = {
    get(k, d) { try { const v = localStorage.getItem("albanna_" + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("albanna_" + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------------- i18n ---------------- */
  const T = {
    en: {
      "nav.menu": "Menu", "nav.story": "Since 1953", "nav.visit": "Visit", "nav.reserve": "Reserve",
      "cart.btn": "Order", "cart.title": "Your order",
      "hero.since": "In Town<br>Since 1953", "hero.title": "From Sawfar to the world",
      "hero.lead": "The family snack on the old Sawfar road. Same fire, same garlic, same family, since 1953.",
      "hero.cta": "See the menu", "hero.info": "Main Road, Sawfar · Since 1953",
      "menu.kicker": "the menu", "menu.title": "Spin the tray.", "menu.tray": "Tray", "menu.list": "Full menu",
      "menu.help": "↻ drag the tray", "menu.search": "Search the menu", "menu.popular": "★ Popular only",
      "menu.add": "Add to order", "menu.popTag": "Popular", "menu.prev": "Previous dish", "menu.next": "Next dish",
      "menu.hint": "or drag the tray", "menu.none": "Nothing here… yet.",
      "story.kicker": "since 1953", "story.title": "Body is aging. Our soul remains.",
      "story.p1": "Every bite tells a story. It began in <strong>1953</strong> with a passionate chef, <strong>Rafeh Albanna</strong>, whose love for quality, flavour and warm hospitality laid the foundation for a family legacy.",
      "story.p2": "Today the next generations keep his recipes alive, refreshed with a modern twist. From our family to yours, this is more than a meal. It's Sawfar.",
      "story.sig": "Rafeh Albanna", "story.sigsub": "Founder, 1953", "story.drag": "drag the prints →", "story.shuffle": "Shuffle",
      "st.1": "the year it started", "st.2": "years in Sawfar", "st.3": "dishes & sides", "st.4": "family",
      "res.kicker": "pull up a chair", "res.title": "Sit with the family.", "res.h": "Reserve a table", "res.p": "Pick a time. We confirm on WhatsApp.",
      "res.date": "Date", "res.time": "Time", "res.guests": "Guests", "res.name": "Your name", "res.note": "Anything we should know?", "res.send": "Send on WhatsApp",
      "fb.h": "How was it?", "fb.p": "Tell the family. Every message is read.", "fb.rate": "Your rating", "fb.dish": "What did you eat?", "fb.msg": "Your message", "fb.send": "Send feedback", "fb.any": "— pick a dish —",
      "visit.kicker": "come up the mountain", "visit.title": "Find us in Sawfar.", "visit.cap": "Open, even in the snow.", "visit.dir": "Directions", "visit.call": "Call us",
      "foot.p": "From our family to yours · Sawfar, Mount Lebanon · Since 1953",
      "c.empty": "Your tray is empty.", "c.emptyCta": "Pick something", "c.pickup": "Pickup", "c.delivery": "Delivery", "c.dine": "Dine in",
      "c.name": "Your name", "c.addr": "Delivery address", "c.table": "Table number", "c.notes": "Notes (no pickles, extra garlic…)",
      "c.total": "Total", "c.send": "Send order on WhatsApp", "c.fine": "Your order opens in WhatsApp. Prices in LL; $ is approximate.", "c.added": "Added to your order",
      "c.clear": "Clear", "c.rate": "≈ at {r} LL/$",
      "wa.hello": "Hello Albanna! New order from the website:", "wa.total": "Total", "wa.type": "Order type", "wa.name": "Name", "wa.addr": "Address", "wa.table": "Table", "wa.notes": "Notes",
      "wa.res": "Hello Albanna! I'd like to reserve a table.", "wa.date": "Date", "wa.time": "Time", "wa.guests": "Guests",
      "wa.fb": "Hello Albanna! Feedback from the website:", "wa.rating": "Rating", "wa.dish": "Dish",
      "marquee": ["1953 CHICKEN", "TAWOUK", "FAROUJ", "SANASEL", "MAKANEK", "ARAYESS", "AR:من صوفر للعالم"]
    },
    ar: {
      "nav.menu": "المنيو", "nav.story": "من ١٩٥٣", "nav.visit": "زورونا", "nav.reserve": "احجز",
      "cart.btn": "طلبات", "cart.title": "طلبيتك",
      "hero.since": "بالضيعة<br>من ١٩٥٣", "hero.title": "من صوفر للعالم",
      "hero.lead": "سناك العيلة على طريق صوفر القديم. نفس النار، نفس التوم، نفس العيلة، من سنة ١٩٥٣.",
      "hero.cta": "شوف المنيو", "hero.info": "الطريق العام، صوفر · من ١٩٥٣",
      "menu.kicker": "المنيو", "menu.title": "دوّر الصينية.", "menu.tray": "الصينية", "menu.list": "المنيو كامل",
      "menu.help": "↻ اسحب الصينية", "menu.search": "فتّش بالمنيو", "menu.popular": "★ الأكثر طلباً",
      "menu.add": "زيد عالطلب", "menu.popTag": "الأكثر طلباً", "menu.prev": "الصحن السابق", "menu.next": "الصحن التالي",
      "menu.hint": "أو اسحب الصينية", "menu.none": "ما في شي هون… بعد.",
      "story.kicker": "من ١٩٥٣", "story.title": "الجسم بيكبر، بس الروح باقية.",
      "story.p1": "كل لقمة إلها قصة. بلّشت سنة <strong>١٩٥٣</strong> مع شيف شغوف، <strong>رافع البنا</strong>، يلّي حبّه للجودة والطعمة والضيافة بنى إرث العيلة.",
      "story.p2": "اليوم الأجيال الجديدة عم تكمّل وصفاته، بلمسة جديدة. من عيلتنا لعيلتكن، هيدي مش بس أكلة. هيدي صوفر.",
      "story.sig": "رافع البنا", "story.sigsub": "المؤسس، ١٩٥٣", "story.drag": "← اسحب الصور", "story.shuffle": "خربطها",
      "st.1": "سنة البداية", "st.2": "سنة بصوفر", "st.3": "صنف بالمنيو", "st.4": "عيلة وحدة",
      "res.kicker": "تفضّلوا", "res.title": "اقعدوا مع العيلة.", "res.h": "احجز طاولة", "res.p": "اختار الوقت، ومنأكّدلك عالواتساب.",
      "res.date": "التاريخ", "res.time": "الساعة", "res.guests": "عدد الأشخاص", "res.name": "اسمك", "res.note": "في شي لازم نعرفه؟", "res.send": "ابعت عالواتساب",
      "fb.h": "كيف كانت؟", "fb.p": "خبّر العيلة. منقرا كل رسالة.", "fb.rate": "تقييمك", "fb.dish": "شو أكلت؟", "fb.msg": "رسالتك", "fb.send": "ابعت رأيك", "fb.any": "— اختار صحن —",
      "visit.kicker": "اطلعوا عالجبل", "visit.title": "لاقونا بصوفر.", "visit.cap": "فاتحين، حتى بالتلج.", "visit.dir": "الطريق", "visit.call": "اتصل",
      "foot.p": "من عيلتنا لعيلتكن · صوفر، جبل لبنان · من ١٩٥٣",
      "c.empty": "صينيتك فاضية.", "c.emptyCta": "اختار شي", "c.pickup": "استلام", "c.delivery": "توصيل", "c.dine": "بالمحل",
      "c.name": "اسمك", "c.addr": "عنوان التوصيل", "c.table": "رقم الطاولة", "c.notes": "ملاحظات (بلا كبيس، زيادة توم…)",
      "c.total": "المجموع", "c.send": "ابعت الطلب عالواتساب", "c.fine": "الطلب بيفتح بالواتساب. الأسعار بالليرة، والدولار تقريبي.", "c.added": "انزاد عالطلب",
      "c.clear": "امسح", "c.rate": "≈ على سعر {r} ل.ل/$",
      "wa.hello": "مرحبا البنا! طلب جديد من الموقع:", "wa.total": "المجموع", "wa.type": "نوع الطلب", "wa.name": "الاسم", "wa.addr": "العنوان", "wa.table": "الطاولة", "wa.notes": "ملاحظات",
      "wa.res": "مرحبا البنا! بدي احجز طاولة.", "wa.date": "التاريخ", "wa.time": "الساعة", "wa.guests": "عدد الأشخاص",
      "wa.fb": "مرحبا البنا! رأيي من الموقع:", "wa.rating": "التقييم", "wa.dish": "الصحن",
      "marquee": ["AR:دجاج ١٩٥٣", "AR:طاووق", "AR:فروج", "AR:سناسل", "AR:مقانق", "AR:عرايس", "AR:من صوفر للعالم"]
    }
  };
  const SIZE_AR = { Medium: "وسط", Large: "كبير" };
  let lang = store.get("lang", (navigator.language || "").startsWith("ar") ? "ar" : "en");
  let cur = store.get("cur", "ll");
  const t = (k) => (T[lang][k] ?? T.en[k] ?? k);
  const nm = (it) => (lang === "ar" ? it.ar : it.n);
  const sz = (s) => (lang === "ar" ? SIZE_AR[s] || s : s);
  const fmt = (ll) => {
    if (cur === "usd") return "$" + (ll / D.usdRate).toFixed(2);
    return ll.toLocaleString("en-US") + (lang === "ar" ? " ل.ل" : " LL");
  };

  /* ---------------- toast ---------------- */
  let toastT;
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("on");
    clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 1800);
  }

  /* ---------------- loader ---------------- */
  function runLoader() {
    const L = $("#loader");
    let seen = false; try { seen = sessionStorage.getItem("albanna_seen") === "1"; } catch (e) {}
    if (reduce || seen) { L.remove(); return; }
    try { sessionStorage.setItem("albanna_seen", "1"); } catch (e) {}
    const yEl = $("#loaderYear"), now = new Date().getFullYear(), t0 = performance.now(), dur = 1100;
    const tick = (ts) => {
      const p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      yEl.textContent = Math.round(1953 + (now - 1953) * e);
      if (p < 1) requestAnimationFrame(tick);
      else setTimeout(() => { L.classList.add("out"); setTimeout(() => L.remove(), 950); }, 260);
    };
    requestAnimationFrame(tick);
    setTimeout(() => L.isConnected && L.remove(), 4000); // safety
  }

  /* ---------------- apply language ---------------- */
  function splitWords(el) {
    const txt = el.textContent.trim();
    el.innerHTML = txt.split(/\s+/).map((w, i) => `<span class="w" style="--i:${i}">${w}</span>`).join(" ");
  }
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    $$("[data-split]").forEach(splitWords);
    $$("[data-addr]").forEach((el) => (el.textContent = D.address[lang]));
    buildCats(); buildStats(); buildPile(false); buildDishSelect();
    renderAll();
  }
  function applyCur() {
    $$("[data-cur]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cur === cur));
    renderAll();
  }
  function renderAll() { renderDetail(false); renderList(); renderCart(); }

  /* ---------------- static links ---------------- */
  function links() {
    $$("[data-tel]").forEach((a) => (a.href = "tel:" + D.phone));
    $$("[data-wa]").forEach((a) => (a.href = "https://wa.me/" + D.whatsapp));
    $$("[data-maps]").forEach((a) => (a.href = D.maps));
    $$("[data-ig]").forEach((a) => (a.href = D.instagram));
    $$("[data-tt]").forEach((a) => (a.href = D.tiktok));
    $$("[data-year]").forEach((s) => (s.textContent = new Date().getFullYear()));
  }

  /* ---------------- marquee ---------------- */
  function buildMarquee() {
    const words = t("marquee");
    const one = words.map((w) => w.startsWith("AR:") ? `<span class="ar" lang="ar">${w.slice(3)}</span><span><i>✺</i></span>` : `<span>${w}</span><span><i>✺</i></span>`).join("");
    $("#marquee").innerHTML = one + one + one + one;
  }

  /* ---------------- draggable stickers ---------------- */
  function dragify(el, { onStart, bounds } = {}) {
    let sx, sy, ox, oy, id = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      id = e.pointerId; el.setPointerCapture(id); el.classList.add("dragging");
      const r = el.getBoundingClientRect(), pr = el.offsetParent.getBoundingClientRect();
      sx = e.clientX; sy = e.clientY; ox = r.left - pr.left; oy = r.top - pr.top;
      el.style.left = ox + "px"; el.style.top = oy + "px"; el.style.right = "auto"; el.style.bottom = "auto";
      onStart && onStart(el);
    });
    el.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      let x = ox + e.clientX - sx, y = oy + e.clientY - sy;
      if (bounds) { const b = bounds(); x = Math.max(b.x0, Math.min(b.x1 - el.offsetWidth, x)); y = Math.max(b.y0, Math.min(b.y1 - el.offsetHeight, y)); }
      el.style.left = x + "px"; el.style.top = y + "px";
    });
    const end = (e) => { if (e.pointerId !== id) return; id = null; el.classList.remove("dragging"); };
    el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  }

  /* ---------------- menu state ---------------- */
  const cats = D.categories;
  let ci = 0, active = 0, rot = 0, target = 0, step = 20, raf = 0;
  const pick = {}; // key cat|idx -> {s, q}
  const pk = (c, i) => pick[c + "|" + i] || (pick[c + "|" + i] = { s: 0, q: 1 });
  const itemPrice = (it, s) => (it.s ? it.s[s][1] : it.p);

  function buildCats() {
    $("#cats").innerHTML = cats.map((c, i) =>
      `<button class="cat" role="tab" type="button" aria-selected="${i === ci}" data-ci="${i}"><span class="n">${c.items.length}</span>${lang === "ar" ? c.ar : c.en}</button>`).join("");
  }
  $("#cats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-ci]"); if (!b) return;
    setCat(+b.dataset.ci);
    if (document.querySelector(".menu").classList.contains("is-list")) {
      const h = document.getElementById("lc-" + cats[ci].id); h && h.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    }
  });

  function setCat(i, spinIn = true) {
    ci = i; active = 0;
    $$("#cats [data-ci]").forEach((b) => b.setAttribute("aria-selected", +b.dataset.ci === ci));
    buildTray();
    rot = spinIn && !reduce ? -160 : 0; target = 0;
    loop(); renderDetail(true);
  }

  /* ---------------- tray ---------------- */
  const tray = $("#tray"), platesEl = $("#plates");
  let plateEls = [];
  const mqMobile = matchMedia("(max-width:900px)");
  const anchor = () => (mqMobile.matches ? -90 : lang === "ar" ? 0 : 180);

  function bottleSVG() {
    return `<svg class="bottle" viewBox="0 0 60 150" aria-hidden="true"><path d="M22 4h16v22c0 6 12 12 12 26v86a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8V52c0-14 12-20 12-26z" fill="#FBB040" stroke="#231F20" stroke-width="4"/><rect x="20" y="0" width="20" height="10" rx="2" fill="#231F20"/><circle cx="30" cy="92" r="17" fill="#fff" stroke="#231F20" stroke-width="3"/><text x="30" y="98" text-anchor="middle" font-family="Marhey" font-weight="700" font-size="13" fill="#231F20">البنا</text><path d="M16 58v70" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>`;
  }

  function buildTray() {
    const c = cats[ci], n = c.items.length; step = 360 / n;
    platesEl.innerHTML = c.items.map((it, i) =>
      `<div class="plate" role="option" aria-selected="false" data-i="${i}" id="pl-${i}"><span lang="ar">${it.ar}</span>${it.pop ? '<em class="pdot" aria-hidden="true">★</em>' : ""}</div>`).join("");
    plateEls = $$(".plate", platesEl);
    const ringStr = (c.ring || "ALBANNA • ").repeat(3);
    $("#ringText").textContent = ringStr;
    $("#ringText").setAttribute("textLength", String(2 * Math.PI * 132 - 4));
    $("#ringText").setAttribute("lengthAdjust", "spacingAndGlyphs");
    $("#trayHero").innerHTML = c.img ? `<img src="${c.img}" alt="" class="${c.id === "sandwiches" ? "wrap" : ""}">` : bottleSVG();
    sizePlates();
  }
  function sizePlates() {
    const Dm = tray.offsetWidth || 600, n = cats[ci].items.length, R = Dm * 0.385;
    const s = Math.max(58, Math.min(Dm * 0.135, (2 * Math.PI * R / n) * 0.86));
    plateEls.forEach((p) => p.style.setProperty("--s", s + "px"));
    layout();
  }
  function layout() {
    const Dm = tray.offsetWidth, c = Dm / 2, R = Dm * 0.385, a0 = anchor();
    plateEls.forEach((p, i) => {
      const ang = a0 + i * step - rot, rad = ang * Math.PI / 180;
      let d = ((i * step - rot) % 360 + 540) % 360 - 180; d = Math.abs(d) / step;
      const sc = 1 + 0.24 * Math.max(0, 1 - d);
      p.style.transform = `translate(${c + R * Math.cos(rad)}px,${c + R * Math.sin(rad)}px) scale(${sc})`;
      p.style.zIndex = d < 0.5 ? 3 : 1;
    });
    $("#ring").style.transform = `rotate(${-rot}deg)`;
    const n = plateEls.length, idx = ((Math.round(rot / step) % n) + n) % n;
    if (idx !== active) { active = idx; renderDetail(true); }
    plateEls.forEach((p, i) => { const on = i === active; p.classList.toggle("on", on); p.setAttribute("aria-selected", on); });
    tray.setAttribute("aria-activedescendant", "pl-" + active);
  }
  function loop() {
    cancelAnimationFrame(raf);
    const f = () => {
      const diff = target - rot;
      rot = Math.abs(diff) < 0.02 ? target : rot + diff * (reduce ? 1 : 0.14);
      layout();
      if (rot !== target) raf = requestAnimationFrame(f);
    };
    raf = requestAnimationFrame(f);
  }
  function go(delta) { target = Math.round(target / step) * step + delta * step; loop(); }
  function goTo(i) {
    const n = plateEls.length, cur = ((Math.round(target / step) % n) + n) % n;
    let d = i - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n; go(d);
  }

  // drag to spin
  (() => {
    let id = null, last = 0, moved = 0, vel = 0, lastT = 0, downPlate = null;
    const angOf = (e) => { const r = tray.getBoundingClientRect(); return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180 / Math.PI; };
    tray.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      id = e.pointerId; tray.setPointerCapture(id); last = angOf(e); moved = 0; vel = 0; lastT = performance.now();
      downPlate = e.target.closest(".plate"); cancelAnimationFrame(raf); target = rot;
    });
    tray.addEventListener("pointermove", (e) => {
      if (e.pointerId !== id) return;
      const a = angOf(e); let da = a - last; if (da > 180) da -= 360; if (da < -180) da += 360; last = a;
      moved += Math.abs(da); if (moved > 3) tray.classList.add("dragging");
      const now = performance.now(); vel = -da / Math.max(8, now - lastT) * 16; lastT = now;
      rot -= da; target = rot; layout();
    });
    const end = (e) => {
      if (e.pointerId !== id) return; id = null; tray.classList.remove("dragging");
      if (moved <= 3 && downPlate) { goTo(+downPlate.dataset.i); return; }
      target = Math.round((rot + vel * 8) / step) * step; loop();
    };
    tray.addEventListener("pointerup", end); tray.addEventListener("pointercancel", end);
    let acc = 0, wt = 0;
    tray.addEventListener("wheel", (e) => {
      if (mqMobile.matches) return;
      e.preventDefault(); acc += e.deltaY + e.deltaX;
      const now = performance.now();
      if (Math.abs(acc) > 45 && now - wt > 140) { go(acc > 0 ? 1 : -1); acc = 0; wt = now; }
    }, { passive: false });
    tray.addEventListener("keydown", (e) => {
      const fwd = ["ArrowDown", "ArrowRight"], back = ["ArrowUp", "ArrowLeft"];
      if (fwd.includes(e.key)) { e.preventDefault(); go(lang === "ar" && e.key === "ArrowRight" ? -1 : 1); }
      else if (back.includes(e.key)) { e.preventDefault(); go(lang === "ar" && e.key === "ArrowLeft" ? 1 : -1); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); addCurrent(); }
    });
  })();

  /* ---------------- detail panel ---------------- */
  function renderDetail(anim) {
    const c = cats[ci], it = c.items[active], st = pk(ci, active), n = c.items.length;
    const big = nm(it), small = lang === "ar" ? it.n : it.ar;
    const desc = lang === "ar" ? (it.da || it.d) : it.d;
    const sizes = it.s ? it.s.map((s, i) => `<button type="button" class="size" data-size="${i}" aria-pressed="${st.s === i}"><small>${sz(s[0])}</small><b>${fmt(s[1])}</b></button>`).join("")
      : `<div class="size" aria-pressed="true"><small>${lang === "ar" ? "السعر" : "Price"}</small><b>${fmt(it.p)}</b></div>`;
    const el = $("#detail");
    el.className = "detail" + (anim && !reduce ? " swap" : "");
    el.innerHTML = `
      <div class="detail__count" style="--i:0">${String(active + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}</div>
      <h3 class="detail__name display${big.length > 13 ? " long" : ""}" style="--i:1">${big}</h3>
      <p class="detail__ar" style="--i:2;${lang === "ar" ? "font-family:'Hello Sunny';font-weight:400;letter-spacing:.03em" : ""}" lang="${lang === "ar" ? "en" : "ar"}" dir="${lang === "ar" ? "ltr" : "rtl"}">${small}</p>
      <div class="detail__tags" style="--i:3">${it.pop ? `<span class="tag tag--pop">★ ${t("menu.popTag")}</span>` : ""}<span class="tag">${lang === "ar" ? c.ar : c.en}</span></div>
      ${desc ? `<p class="detail__desc" style="--i:4">${desc}</p>` : ""}
      ${lang === "en" && it.ing ? `<p class="detail__ing" style="--i:5">${it.ing.join("  /  ")}</p>` : ""}
      <div class="sizes" style="--i:6">${sizes}</div>
      <div class="detail__buy" style="--i:7">
        <div class="qty"><button type="button" data-q="-1" aria-label="Less">−</button><output aria-live="polite">${st.q}</output><button type="button" data-q="1" aria-label="More">+</button></div>
        <button type="button" class="btn btn--ink" data-add><svg><use href="#i-bag"/></svg>${t("menu.add")} · ${fmt(itemPrice(it, st.s) * st.q)}</button>
      </div>
      <div class="detail__nav" style="--i:8">
        <button type="button" class="arrow arrow--prev" data-go="-1" aria-label="${t("menu.prev")}"><svg width="22" height="22"><use href="#i-arrow"/></svg></button>
        <button type="button" class="arrow arrow--next" data-go="1" aria-label="${t("menu.next")}"><svg width="22" height="22"><use href="#i-arrow"/></svg></button>
        <span class="hint">${t("menu.hint")}</span>
      </div>`;
    const hero = $("#trayHero").firstElementChild;
    if (anim && hero && !reduce) { hero.style.animation = "none"; void hero.offsetWidth; hero.style.animation = ""; }
  }
  $("#detail").addEventListener("click", (e) => {
    const st = pk(ci, active);
    const s = e.target.closest("[data-size]"); if (s) { st.s = +s.dataset.size; renderDetail(false); return; }
    const q = e.target.closest("[data-q]"); if (q) { st.q = Math.max(1, Math.min(20, st.q + +q.dataset.q)); renderDetail(false); return; }
    const g = e.target.closest("[data-go]"); if (g) { go(+g.dataset.go * (lang === "ar" ? 1 : 1)); return; }
    if (e.target.closest("[data-add]")) addCurrent();
  });
  function addCurrent() { const st = pk(ci, active); addToCart(ci, active, st.s, st.q); st.q = 1; renderDetail(false); }

  /* ---------------- list view ---------------- */
  let popOnly = false;
  function renderList() {
    const q = ($("#q").value || "").trim().toLowerCase();
    let html = "";
    cats.forEach((c, cIdx) => {
      const items = c.items.map((it, i) => ({ it, i })).filter(({ it }) =>
        (!popOnly || it.pop) && (!q || (it.n + " " + it.ar + " " + it.d + " " + (it.da || "")).toLowerCase().includes(q)));
      if (!items.length) return;
      html += `<div class="lcat" id="lc-${c.id}"><h3>${lang === "ar" ? c.ar : c.en}</h3></div><div class="lgrid">`;
      html += items.map(({ it, i }) => {
        const desc = lang === "ar" ? (it.da || it.d) : it.d;
        const btns = it.s ? it.s.map((s, k) => `<button class="add" type="button" data-addl="${cIdx}|${i}|${k}">${sz(s[0])} · ${fmt(s[1])}<i aria-hidden="true">+</i></button>`).join("")
          : `<button class="add" type="button" data-addl="${cIdx}|${i}|0">${fmt(it.p)}<i aria-hidden="true">+</i></button>`;
        return `<article class="litem"><h4>${nm(it)} ${it.pop ? `<span class="tag tag--pop">★</span>` : ""}</h4><span class="ar2" lang="${lang === "ar" ? "en" : "ar"}" dir="auto">${lang === "ar" ? it.n : it.ar}</span>${desc ? `<p>${desc}</p>` : ""}<div class="row">${btns}</div></article>`;
      }).join("");
      html += `</div>`;
    });
    $("#listBody").innerHTML = html || `<p class="empty">${t("menu.none")}</p>`;
  }
  $("#q").addEventListener("input", renderList);
  $("#popOnly").addEventListener("click", (e) => { popOnly = !popOnly; e.currentTarget.setAttribute("aria-pressed", popOnly); e.currentTarget.classList.toggle("btn--ink", popOnly); renderList(); });
  $("#listBody").addEventListener("click", (e) => {
    const b = e.target.closest("[data-addl]"); if (!b) return;
    const [c, i, s] = b.dataset.addl.split("|").map(Number); addToCart(c, i, s, 1);
  });
  $$("[data-view]").forEach((b) => b.addEventListener("click", () => {
    const list = b.dataset.view === "list";
    $(".menu").classList.toggle("is-list", list);
    $$("[data-view]").forEach((x) => x.setAttribute("aria-pressed", x === b));
    if (!list) requestAnimationFrame(sizePlates);
  }));

  /* ---------------- cart ---------------- */
  let cart = store.get("cart", []); // [{c,i,s,q}]
  let otype = store.get("otype", "pickup");
  const form = store.get("form", { name: "", addr: "", table: "", notes: "" });
  cart = cart.filter((l) => cats[l.c] && cats[l.c].items[l.i]);
  const lineIt = (l) => cats[l.c].items[l.i];
  const lineName = (l) => { const it = lineIt(l); return nm(it) + (it.s ? ` (${sz(it.s[l.s][0])})` : ""); };
  const linePrice = (l) => itemPrice(lineIt(l), l.s) * l.q;
  const total = () => cart.reduce((a, l) => a + linePrice(l), 0);
  const count = () => cart.reduce((a, l) => a + l.q, 0);
  function saveCart() { store.set("cart", cart); store.set("otype", otype); store.set("form", form); }

  function addToCart(c, i, s, q) {
    const ex = cart.find((l) => l.c === c && l.i === i && l.s === s);
    ex ? (ex.q += q) : cart.push({ c, i, s, q });
    saveCart(); renderCart(); toast(`${t("c.added")} · ${lineName({ c, i, s, q })}`);
    $$(".cartbtn,.mbar .primary").forEach((b) => { b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump"); });
  }
  function renderCart() {
    const n = count();
    $$("[data-count]").forEach((el) => { el.textContent = n; el.classList.toggle("has", n > 0); });
    const body = $("#cartBody"), ft = $("#cartFt");
    if (!cart.length) {
      body.innerHTML = `<div class="drawer__empty"><img src="assets/img/bag.webp" alt="" width="830" height="623"><p class="hand" style="font-size:1.5rem">${t("c.empty")}</p><a class="btn" href="#menu" data-close>${t("c.emptyCta")}</a></div>`;
      ft.innerHTML = ""; return;
    }
    body.innerHTML = cart.map((l, k) => `<div class="line"><div><b>${lineName(l)}</b><small>${fmt(itemPrice(lineIt(l), l.s))}</small></div><div class="lp">${fmt(linePrice(l))}</div>
      <div class="qty"><button type="button" data-cq="${k}|-1" aria-label="Less">−</button><output>${l.q}</output><button type="button" data-cq="${k}|1" aria-label="More">+</button></div></div>`).join("") +
      `<div class="otype" role="group">${["pickup", "delivery", "dine"].map((o) => `<button type="button" data-ot="${o}" aria-pressed="${otype === o}">${t("c." + o)}</button>`).join("")}</div>
      <div class="field"><label for="cName">${t("c.name")}</label><input id="cName" data-f="name" autocomplete="name" value="${esc(form.name)}"></div>
      ${otype === "delivery" ? `<div class="field"><label for="cAddr">${t("c.addr")}</label><input id="cAddr" data-f="addr" autocomplete="street-address" value="${esc(form.addr)}"></div>` : ""}
      ${otype === "dine" ? `<div class="field"><label for="cTable">${t("c.table")}</label><input id="cTable" data-f="table" inputmode="numeric" value="${esc(form.table)}"></div>` : ""}
      <div class="field"><label for="cNotes">${t("c.notes")}</label><textarea id="cNotes" data-f="notes">${esc(form.notes)}</textarea></div>
      <button class="btn btn--white btn--sm" type="button" data-clear>${t("c.clear")}</button>`;
    const usd = cur === "ll" ? `<small style="opacity:.7">≈ $${(total() / D.usdRate).toFixed(2)}</small>` : "";
    ft.innerHTML = `<div class="total"><span>${t("c.total")} ${usd}</span><b>${fmt(total())}</b></div>
      <button class="btn btn--ink" type="button" data-send><svg><use href="#i-wa"/></svg>${t("c.send")}</button>
      <p class="fine">${t("c.fine")} ${t("c.rate").replace("{r}", D.usdRate.toLocaleString("en-US"))}</p>`;
  }
  function esc(s) { return String(s || "").replace(/[&<>"]/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[m])); }
  const drawer = $("#drawer"), scrim = $("#scrim");
  let lastFocus = null;
  function openCart() { lastFocus = document.activeElement; drawer.classList.add("on"); scrim.classList.add("on"); drawer.setAttribute("aria-hidden", "false"); $("#closeCart").focus(); }
  function closeCart() { drawer.classList.remove("on"); scrim.classList.remove("on"); drawer.setAttribute("aria-hidden", "true"); lastFocus && lastFocus.focus && lastFocus.focus(); }
  $$("[data-open-cart]").forEach((b) => b.addEventListener("click", openCart));
  $("#closeCart").addEventListener("click", closeCart); scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("on")) closeCart(); });
  drawer.addEventListener("click", (e) => {
    const q = e.target.closest("[data-cq]");
    if (q) { const [k, d] = q.dataset.cq.split("|").map(Number); cart[k].q += d; if (cart[k].q <= 0) cart.splice(k, 1); saveCart(); renderCart(); return; }
    const o = e.target.closest("[data-ot]"); if (o) { otype = o.dataset.ot; saveCart(); renderCart(); return; }
    if (e.target.closest("[data-clear]")) { cart = []; saveCart(); renderCart(); return; }
    if (e.target.closest("[data-close]")) { closeCart(); return; }
    if (e.target.closest("[data-send]")) sendOrder();
  });
  drawer.addEventListener("input", (e) => { const f = e.target.dataset.f; if (f) { form[f] = e.target.value; saveCart(); } });

  function wa(text) { window.open("https://wa.me/" + D.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener"); }
  function sendOrder() {
    const lines = cart.map((l) => `• ${l.q}× ${lineName(l)} — ${fmt(linePrice(l))}`);
    const msg = [t("wa.hello"), "", ...lines, "", `${t("wa.total")}: ${fmt(total())}`, `${t("wa.type")}: ${t("c." + otype)}`];
    if (form.name) msg.push(`${t("wa.name")}: ${form.name}`);
    if (otype === "delivery" && form.addr) msg.push(`${t("wa.addr")}: ${form.addr}`);
    if (otype === "dine" && form.table) msg.push(`${t("wa.table")}: ${form.table}`);
    if (form.notes) msg.push(`${t("wa.notes")}: ${form.notes}`);
    wa(msg.join("\n"));
  }

  /* ---------------- story pile ---------------- */
  const PRINTS = [
    ["a-6", "The shop counter", "عالكونتوار"], ["a-5sd", "The boys of the shop", "شباب المحل"], ["a-5a", "The old kitchen", "المطبخ القديم"],
    ["a-3", "The kitchen crew", "فريق المطبخ"], ["a-4", "Made by hand", "شغل إيدين"], ["a-4asdd", "A cake for the big day", "قالب للمناسبة"],
    ["a-4zd", "Sawfar in the snow", "صوفر بالتلج"], ["a-2fg", "Young hands at the oven", "إيدين صغار عالفرن"],
    ["a-2vku", "The next generation", "الجيل الجديد"], ["a-1", "Family portrait", "صورة العيلة"]
  ];
  let z = 10, seed = 7;
  const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  function buildPile(reshuffle) {
    const pile = $("#pile");
    if (!pile.querySelector(".print")) {
      PRINTS.forEach(([f, en, ar], i) => {
        const el = document.createElement("figure");
        el.className = "print" + (i % 4 === 0 ? " tape" : "");
        el.innerHTML = `<img src="assets/archive/${f}.webp" alt="" loading="lazy" decoding="async"><span></span>`;
        el.dataset.k = i; pile.appendChild(el);
        dragify(el, { onStart: (p) => { p.style.zIndex = ++z; p.style.transform = "rotate(0deg) scale(1.04)"; },
          bounds: () => ({ x0: -40, y0: -30, x1: pile.clientWidth + 40, y1: pile.clientHeight + 30 }) });
        el.addEventListener("pointerup", () => { el.style.transform = `rotate(${el.dataset.r}deg)`; });
      });
      reshuffle = true;
    }
    const prints = $$(".print", pile), COLS = 4, ROWS = 3;
    const slots = Array.from({ length: COLS * ROWS }, (_, k) => k).sort(() => rnd() - 0.5);
    prints.forEach((el, n) => {
      const [, en, ar] = PRINTS[+el.dataset.k];
      el.querySelector("span").textContent = lang === "ar" ? ar : en;
      el.querySelector("img").alt = en;
      if (reshuffle) {
        const W = pile.clientWidth || 700, H = pile.clientHeight || 600, w = el.offsetWidth || 230, h = w * 0.95;
        const r = (rnd() * 14 - 7).toFixed(1), slot = slots[n], cx = slot % COLS, cy = Math.floor(slot / COLS);
        el.dataset.r = r; el.style.setProperty("--r", r + "deg");
        el.style.left = (cx * Math.max(10, W - w) / (COLS - 1) + rnd() * 24 - 12) + "px";
        el.style.top = (cy * Math.max(10, H - h - 50) / (ROWS - 1) + rnd() * 20 - 10) + "px";
        el.style.transform = `rotate(${r}deg)`; el.style.zIndex = ++z;
      }
    });
  }
  $("#shuffle").addEventListener("click", () => buildPile(true));

  /* ---------------- stats ---------------- */
  function buildStats() {
    const years = new Date().getFullYear() - 1953, items = cats.reduce((a, c) => a + c.items.length, 0);
    $("#stats").innerHTML = [["1953", "st.1"], [years, "st.2"], [items, "st.3"], ["1", "st.4"]]
      .map(([v, k]) => `<div class="stat"><b data-to="${v}">${v}</b><span>${t(k)}</span></div>`).join("");
  }

  /* ---------------- forms ---------------- */
  function buildDishSelect() {
    $("#fbDish").innerHTML = `<option value="">${t("fb.any")}</option>` + cats.map((c) =>
      `<optgroup label="${lang === "ar" ? c.ar : c.en}">${c.items.map((it) => `<option>${nm(it)}</option>`).join("")}</optgroup>`).join("");
  }
  let rating = 0;
  $("#rate").innerHTML = [1, 2, 3, 4, 5].map((n) => `<button type="button" role="radio" aria-checked="false" aria-label="${n} / 5" data-r="${n}"><img src="assets/img/icon.webp" alt="" width="499" height="477"></button>`).join("");
  $("#rate").addEventListener("click", (e) => {
    const b = e.target.closest("[data-r]"); if (!b) return; rating = +b.dataset.r;
    $$("#rate button").forEach((x) => { const on = +x.dataset.r <= rating; x.classList.toggle("on", on); x.setAttribute("aria-checked", +x.dataset.r === rating); });
  });
  const today = new Date(); $("#rDate").min = today.toISOString().slice(0, 10); $("#rDate").value = today.toISOString().slice(0, 10);
  $("#resForm").addEventListener("submit", (e) => {
    e.preventDefault();
    wa([t("wa.res"), "", `${t("wa.date")}: ${$("#rDate").value}`, `${t("wa.time")}: ${$("#rTime").value}`, `${t("wa.guests")}: ${$("#rGuests").value}`,
      `${t("wa.name")}: ${$("#rName").value}`, $("#rNote").value ? `${t("wa.notes")}: ${$("#rNote").value}` : ""].filter(Boolean).join("\n"));
  });
  $("#fbForm").addEventListener("submit", (e) => {
    e.preventDefault();
    wa([t("wa.fb"), "", rating ? `${t("wa.rating")}: ${"★".repeat(rating)}${"☆".repeat(5 - rating)}` : "", $("#fbDish").value ? `${t("wa.dish")}: ${$("#fbDish").value}` : "", $("#fbMsg").value].filter(Boolean).join("\n"));
  });

  /* ---------------- toggles ---------------- */
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => { lang = b.dataset.lang; store.set("lang", lang); applyLang(); requestAnimationFrame(sizePlates); }));
  $$("[data-cur]").forEach((b) => b.addEventListener("click", () => { cur = b.dataset.cur; store.set("cur", cur); applyCur(); }));

  /* ---------------- nav highlight ---------------- */
  if ("IntersectionObserver" in window) {
    const navLinks = $$(".nav a");
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) navLinks.forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["menu", "story", "reserve", "visit"].forEach((id) => { const s = document.getElementById(id); s && io.observe(s); });
    // pause videos off-screen
    const vio = new IntersectionObserver((es) => es.forEach((en) => { const v = en.target; en.isIntersecting ? v.play().catch(() => {}) : v.pause(); }));
    $$("video").forEach((v) => { if (reduce) { v.removeAttribute("autoplay"); v.pause(); } else vio.observe(v); });
  }

  /* ---------------- init ---------------- */
  links();
  buildTray();
  applyLang();
  applyCur();
  setCat(0, false);
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { sizePlates(); }, 120); });
  mqMobile.addEventListener && mqMobile.addEventListener("change", sizePlates);
})();
