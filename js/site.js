{
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const cat = id => CATEGORIES.find(c => c.id === id);
  const inCat = id => SHOOTS.filter(s => s.cat === id);
  const pad = n => String(n).padStart(2, "0");
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  const img = (f, alt = "", o = {}) => `<img src="img/${f}${o.small ? "-s" : ""}.jpg" alt="${esc(alt)}" draggable="false"${o.lazy ? ' loading="lazy"' : ""}${o.pos ? ` style="object-position:${o.pos}"` : ""}>`;
  const arrow = `<svg viewBox="0 0 84 60" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M0 30h82M54 2l28 28-28 28"/></svg>`;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const name = `${STUDIO.line1} ${STUDIO.line2}`;
  const view = $("#view"), body = document.body;

  /* fixed parts */
  $("#logo").innerHTML = `<span class="mark"></span><span class="word"></span>`;
  $("#logo").setAttribute("aria-label", `${name}, home`);
  const mail = STUDIO.email && `<a href="mailto:${esc(STUDIO.email)}">${esc(STUDIO.email)}</a>`;
  const tel = STUDIO.phone && `<a href="tel:+${esc(STUDIO.whatsapp)}">${esc(STUDIO.phone)}</a>`;
  const ig = `https://www.instagram.com/${esc(STUDIO.instagram)}/`, wa = `https://wa.me/${esc(STUDIO.whatsapp)}`;
  const chat = `<a href="${wa}" target="_blank" rel="noopener">WhatsApp</a>`;
  const insta = `<a href="${ig}">@${esc(STUDIO.instagram)}</a>`;
  $("#menuFoot").innerHTML = `<span>${esc(STUDIO.city)}</span>${mail || tel || insta}`;
  $("#foot").innerHTML = `<div class="wrap">
    <a class="cta" href="#contact"><span><span class="label">Book a shoot</span><b>Let's make some pictures</b></span>${arrow}</a>
    <div class="cols">
      <nav aria-label="Pages"><span class="label">Pages</span><a href="#work">Work</a><a href="#studio">Studio</a><a href="#process">Process</a><a href="#contact">Contact</a></nav>
      <nav aria-label="Categories"><span class="label">Categories</span>${CATEGORIES.map(c => `<a href="#work-${c.id}">${esc(c.name)}</a>`).join("")}</nav>
      <address><span class="label">Studio</span>${esc(STUDIO.city)}</address>
      <div class="contact"><span class="label">Say hello</span>${mail}${tel}${chat}${insta}</div>
    </div>
    <div class="end"><span>© ${new Date().getFullYear()} ${esc(name)}</span><span>${CATEGORIES.map(c => esc(c.name)).join(" · ")}</span></div></div>`;
  $("#contactInfo").innerHTML = `<a class="send wa" href="${wa}" target="_blank" rel="noopener">Chat on WhatsApp</a>
    <dl class="lines">${mail && `<div><dt>Email</dt><dd>${mail}</dd></div>`}${tel && `<div><dt>Phone</dt><dd>${tel}</dd></div>`}<div><dt>Instagram</dt><dd>${insta}</dd></div><div><dt>Based in</dt><dd>${esc(STUDIO.city)}</dd></div><div><dt>We photograph and film</dt><dd>${CATEGORIES.map(c => esc(c.name)).join(", ")}</dd></div></dl>`;
  $("#f-type").innerHTML = [...CATEGORIES.map(c => c.name), "Something else"].map(n => `<option>${esc(n)}</option>`).join("");
  /* bookings go to WhatsApp with the message already written */
  $("#enquiry").addEventListener("submit", e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));
    const date = d.date ? new Date(d.date + "T12:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "not set yet";
    const text = `Hello Christone Pixel, my name is ${d.name}.\nShoot: ${d.type}\nDate: ${date}${d.phone ? `\nPhone: ${d.phone}` : ""}\n\n${d.message}`;
    const link = `${wa}?text=${encodeURIComponent(text)}`;
    $("#sent").innerHTML = `WhatsApp should now be open with your message ready. Press send there to reach us. If it didn't open, <a href="${esc(link)}" target="_blank" rel="noopener">open the chat here</a>.`;
    window.open(link, "_blank", "noopener");
  });

  /* overlays */
  const toggle = (which, on) => {
    const other = which === "menu" ? "search" : "menu";
    body.classList.remove(other + "-open"); $(`#${other}Btn`).setAttribute("aria-expanded", false);
    body.classList.toggle(which + "-open", on); $(`#${which}Btn`).setAttribute("aria-expanded", on);
    body.classList.toggle("locked", on);
    if (on && which === "search") { find(); setTimeout(() => $("#q").focus(), 60); }
  };
  const close = () => { toggle("menu", false); toggle("search", false); };
  for (const w of ["menu", "search"]) $(`#${w}Btn`).addEventListener("click", () => toggle(w, !body.classList.contains(w + "-open")));
  const find = () => {
    const q = $("#q").value.trim().toLowerCase();
    const r = SHOOTS.filter(s => [s.title, s.note, s.line, cat(s.cat).name].join(" ").toLowerCase().includes(q));
    $("#hits").innerHTML = r.map(s => `<a href="#shoot-${s.id}">${img(s.photos[0][0], "", { small: 1, pos: s.pos })}<span><b>${esc(s.title)}</b><small>${esc(cat(s.cat).name)}</small></span></a>`).join("") || `<p>No shoots match that. Try "portraits" or "speakers".</p>`;
  };
  $("#q").addEventListener("input", find);
  document.addEventListener("click", e => { const a = e.target.closest('a[href^="#"]'); if (a) { close(); if (a.hash === location.hash) scrollTo(0, 0); } });

  /* pages */
  const card = s => `<a class="card rv" href="#shoot-${s.id}"><div class="frame">${img(s.photos[0][0], s.photos[0][1], { pos: s.pos, lazy: 1 })}</div><div class="meta"><b>${esc(s.title)}</b><span>${esc(cat(s.cat).name)}</span></div></a>`;
  const prose = a => a.map(p => `<p>${esc(p)}</p>`).join("");
  const mark = `<span class="mark" aria-hidden="true"></span>`;

  const pages = {
    home: () => [name, `<section class="home" aria-label="Featured categories"><div class="slides">${CATEGORIES.map(c => `<div class="slide">${img(c.cover, "", { pos: c.pos })}</div>`).join("")}</div>
      <div class="cap"></div><div class="strip"><div class="track">${[0, 1, 2, 3, 4].map(k => CATEGORIES.map((c, i) => `<button data-n="${k * CATEGORIES.length + i}"${k === 2 ? "" : ' tabindex="-1" aria-hidden="true"'}>${esc(c.name)}</button>`).join("")).join("")}</div></div>
      <div class="home-foot"><div class="bar"><i style="width:${100 / CATEGORIES.length}%"></i></div><button class="pause" aria-label="Pause slideshow"></button><span class="num"></span></div></section>`, home],
    work: () => ["Work", `<div class="page"><div class="wrap"><div class="head"><h1 class="title" style="margin-top:0">Work</h1></div>
      <nav class="filters" aria-label="Filter"><a href="#work" aria-current="true">All ${SHOOTS.length}</a>${CATEGORIES.map(c => `<a href="#work-${c.id}">${esc(c.name)} ${inCat(c.id).length}</a>`).join("")}</nav>
      <div class="grid">${SHOOTS.map(card).join("")}</div></div></div>`],
    category: c => {
      const next = CATEGORIES[(CATEGORIES.indexOf(c) + 1) % CATEGORIES.length], list = inCat(c.id);
      return [c.name, `<div class="page"><div class="hero${c.tall ? " tall" : ""}">${img(c.cover, "", { pos: c.pos })}</div><div class="wrap"><div class="detail">
        <aside class="rail"><div>${mark}<h1>${esc(c.name)}</h1><p>${esc(c.line)}</p><dl><div><dt>Shoots</dt><dd>${list.length}</dd></div><div><dt>Photographs</dt><dd>${list.reduce((n, s) => n + s.photos.length, 0)}</dd></div></dl><a class="back" href="#work">← All work</a></div></aside>
        <div><div class="prose">${prose(c.text)}</div><div class="shoots">${list.map(s => `<a class="shoot rv" href="#shoot-${s.id}"><div class="frame">${img(s.photos[0][0], s.photos[0][1], { pos: s.pos, lazy: 1 })}</div><div><h2>${esc(s.title)}</h2><p>${esc(s.line)}</p><small>${plural(s.photos.length, "photograph")}</small></div></a>`).join("")}</div>
        <a class="next" href="#work-${next.id}"><span class="label">Next category</span><b>${esc(next.name)}</b></a></div></div></div></div>`];
    },
    shoot: s => {
      const c = cat(s.cat), next = SHOOTS[(SHOOTS.indexOf(s) + 1) % SHOOTS.length], many = s.photos.length > 1;
      return [s.title, `<div class="page"><div class="hero${s.tall ? " tall" : ""}">${img(s.photos[0][0], "", { pos: s.pos })}</div><div class="wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><a href="#work">Work</a><span>/</span><a href="#work-${c.id}">${esc(c.name)}</a><span>/</span><span class="here">${esc(s.title)}</span></nav>
        <div class="detail"><aside class="rail"><div>${mark}<h1>${esc(s.title)}</h1><p>${esc(s.note)}</p><dl><div><dt>Category</dt><dd>${esc(c.name)}</dd></div><div><dt>Photographs</dt><dd>${s.photos.length}</dd></div></dl><a class="back" href="#work-${c.id}">← All ${esc(c.name.toLowerCase())}</a></div></aside>
        <div><div class="prose"><p class="shoot-lede">${esc(s.line)}</p><p>${esc(s.text)}</p></div>
        <div class="gallery"><div class="stage"><div class="reel" tabindex="0" role="group" aria-label="Photographs">${s.photos.map(([f, a], i) => `<div>${img(f, a, { lazy: i > 0 })}</div>`).join("")}</div>${many ? `<button class="arrow prev" aria-label="Previous photograph"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M13 3 6 10l7 7"/></svg></button><button class="arrow fwd" aria-label="Next photograph"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3"><path d="m7 3 7 7-7 7"/></svg></button>` : ""}</div>
        ${many ? `<span class="count"></span><div class="thumbs">${s.photos.map(([f], i) => `<button aria-label="Photograph ${i + 1}">${img(f, "", { small: 1, pos: "50% 28%" })}</button>`).join("")}</div>` : ""}</div>
        <a class="next" href="#shoot-${next.id}"><span class="label">Next shoot</span><b>${esc(next.title)}</b></a></div></div></div></div>`, gallery];
    },
    studio: () => ["Studio", `<div class="page"><div class="wrap"><div class="head"><span class="label">Studio</span><h1 class="title">${esc(STUDIO.line1)}<br>${esc(STUDIO.line2)}</h1></div>
      <div class="two"><p class="lede">${esc(ABOUT.lede)}</p><div class="prose">${prose(ABOUT.text)}</div></div>
      <div class="duo">${ABOUT.photos.map((f, i) => `<figure class="rv">${img(f, "", { pos: i ? "50% 45%" : "50% 30%", lazy: 1 })}</figure>`).join("")}</div>
      <div class="two"><p class="lede">${esc(ABOUT.bookingTitle)}</p><div class="prose">${prose(ABOUT.booking)}</div></div></div></div>`],
    process: () => ["Process", `<div class="page"><div class="wrap"><div class="head"><h1 class="title" style="margin-top:0">Process</h1></div>
      <div class="two"><p class="lede">${esc(PROCESS.lede)}</p><div class="prose"><p>${esc(PROCESS.text)}</p></div></div>
      <ol class="steps">${PROCESS.steps.map(([h, p]) => `<li class="rv"><h2>${esc(h)}</h2><p>${esc(p)}</p></li>`).join("")}</ol></div></div>`]
  };

  let stop = () => {};

  /* home slideshow: autoplay, category strip, swipe, wheel and arrow keys */
  function home() {
    const N = CATEGORIES.length, root = $(".home"), track = $(".track"), cap = $(".cap"), slides = $$(".slide"), items = $$(".track button"), pause = $(".pause");
    let pos = 2 * N, timer, playing = !calm, lock = 0, x0 = null;
    const place = anim => {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      const w = Math.max(9.4 * rem, Math.min(innerWidth / 4.8, 18 * rem));
      track.style.setProperty("--w", w + "px");
      track.style.transition = anim ? "" : "none";
      track.style.transform = `translateX(${innerWidth / 2 - (pos + .5) * w}px)`;
      items.forEach((b, i) => b.classList.toggle("on", i === pos));
      if (!anim) track.offsetWidth;
    };
    const show = anim => {
      const i = pos % N, c = CATEGORIES[i];
      slides.forEach((s, k) => s.classList.toggle("on", k === i));
      cap.innerHTML = `<h1><a href="#work-${c.id}">${esc(c.name)}</a></h1><p>${esc(c.line)}</p>`;
      if (anim) { cap.classList.remove("swap"); cap.offsetWidth; cap.classList.add("swap"); }
      $(".bar i").style.transform = `translateX(${i * 100}%)`;
      $(".num").textContent = `${i + 1} / ${N}`;
      place(anim);
    };
    const go = n => {
      const step = n - pos;
      pos = 2 * N + ((pos % N) + N) % N; place(false);   // recentre unseen, so the strip never runs out
      pos += step; show(true); arm();
    };
    const arm = () => { clearInterval(timer); if (playing) timer = setInterval(() => document.hidden || body.classList.contains("locked") || go(pos + 1), 5500); };
    const icon = () => { pause.innerHTML = playing ? `<svg viewBox="0 0 12 14" fill="currentColor"><path d="M1 0h2v14H1zM9 0h2v14H9z"/></svg>` : `<svg viewBox="0 0 12 14" fill="currentColor"><path d="M1 0l11 7-11 7z"/></svg>`; pause.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow"); };
    pause.onclick = () => { playing = !playing; icon(); arm(); };
    track.onclick = e => { const b = e.target.closest("button"); if (!b) return; +b.dataset.n === pos ? location.hash = "work-" + CATEGORIES[pos % N].id : go(+b.dataset.n); };
    root.onpointerdown = e => x0 = e.clientX;
    root.onpointerup = e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) go(pos + (e.clientX < x0 ? 1 : -1)); x0 = null; };
    root.addEventListener("wheel", e => { const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY; if (Math.abs(d) < 12 || Date.now() < lock) return; lock = Date.now() + 900; go(pos + Math.sign(d)); }, { passive: true });
    const key = e => { if (body.classList.contains("locked")) return; if (e.key === "ArrowRight") go(pos + 1); if (e.key === "ArrowLeft") go(pos - 1); };
    const size = () => place(false);
    addEventListener("keydown", key); addEventListener("resize", size);
    icon(); show(false); arm();
    stop = () => { clearInterval(timer); removeEventListener("keydown", key); removeEventListener("resize", size); };
  }

  /* shoot gallery: a native swipeable scroller with arrows and thumbnails */
  function gallery() {
    const reel = $(".reel"), thumbs = $$(".thumbs button"), n = reel.children.length;
    if (n < 2) return;
    const at = () => Math.round(reel.scrollLeft / reel.clientWidth);
    const to = i => reel.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * reel.clientWidth, behavior: calm ? "auto" : "smooth" });
    const sync = () => { const i = at(); $(".count").textContent = `${i + 1} / ${n}`; thumbs.forEach((b, k) => k === i ? b.setAttribute("aria-current", "true") : b.removeAttribute("aria-current")); $(".prev").disabled = i === 0; $(".fwd").disabled = i === n - 1; };
    reel.addEventListener("scroll", sync, { passive: true });
    $(".prev").onclick = () => to(at() - 1); $(".fwd").onclick = () => to(at() + 1);
    thumbs.forEach((b, i) => b.onclick = () => to(i));
    const key = e => { if (body.classList.contains("locked")) return; if (e.key === "ArrowRight") { e.preventDefault(); to(at() + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); to(at() - 1); } };
    let cur = 0;
    reel.addEventListener("scrollend", () => cur = at());
    const turn = () => { reel.scrollTo({ left: cur * reel.clientWidth, behavior: "instant" }); sync(); };
    addEventListener("keydown", key); addEventListener("resize", turn); sync();
    stop = () => { removeEventListener("keydown", key); removeEventListener("resize", turn); };
  }

  /* router */
  const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); seen.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
  const route = () => {
    stop(); stop = () => {}; seen.disconnect(); close();
    const h = location.hash.slice(1) || "home", contact = h === "contact";
    const c = h.startsWith("work-") && cat(h.slice(5)), s = h.startsWith("shoot-") && SHOOTS.find(x => x.id === h.slice(6));
    const [title, html, after] = contact ? ["Contact", ""] : c ? pages.category(c) : s ? pages.shoot(s) : ["work", "studio", "process"].includes(h) ? pages[h]() : pages.home();
    const isHome = after === home;
    view.innerHTML = html;
    $("#contactPage").hidden = !contact;
    $("#foot").hidden = isHome; $(".cta").hidden = contact;
    body.classList.toggle("is-home", isHome); $(".nav").classList.remove("away");
    document.title = isHome ? name : `${title} | ${name}`;
    $$("#menu nav a").forEach(a => (a.hash === "#" + h || (a.hash === "#work" && (c || s))) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    scrollTo(0, 0); after?.();
    $$(".rv").forEach(e => seen.observe(e));
  };
  addEventListener("hashchange", route);
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  let last = 0;
  addEventListener("scroll", () => { const y = scrollY; if (Math.abs(y - last) > 6) { $(".nav").classList.toggle("away", y > 160 && y > last && !body.classList.contains("locked")); last = y; } }, { passive: true });
  route();
}
