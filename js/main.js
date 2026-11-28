/* Talampaya Trail Run · interacción */
(() => {
  "use strict";
  const D = window.TTR;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fmt = n => n.toLocaleString("es-AR");

  /* ---------- Año ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Nav: fondo, progreso, menú, sección activa ---------- */
  const nav = $("#nav"), bar = $("#progress"), burger = $("#burger"), links = $("#navLinks"), fab = $("#fab");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    links.classList.toggle("is-open", !open);
    document.body.style.overflow = open ? "" : "hidden";
  });
  links.addEventListener("click", e => {
    if (e.target.closest("a") && links.classList.contains("is-open")) burger.click();
  });
  const navMap = new Map($$("a[href^='#']", links).map(a => [a.getAttribute("href").slice(1), a]));
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      const a = navMap.get(en.target.id);
      if (a && en.isIntersecting) { navMap.forEach(x => x.classList.remove("is-current")); a.classList.add("is-current"); }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) secObs.observe(s); });

  /* ---------- Reveal al scrollear ---------- */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); revObs.unobserve(en.target); } });
  }, { threshold: .15, rootMargin: "0px 0px -6% 0px" });
  const observeReveal = root => $$(".reveal", root).forEach((el, i) => {
    el.style.transitionDelay = (el.parentElement.children.length > 1 ? Math.min(i % 4, 3) * 80 : 0) + "ms";
    revObs.observe(el);
  });

  /* ---------- Cuenta regresiva ---------- */
  const target = new Date(D.raceDate).getTime();
  const cd = Object.fromEntries($$("[data-cd]").map(b => [b.dataset.cd, b]));
  const tick = () => {
    let s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    const m = Math.floor(s / 60); s -= m * 60;
    cd.d.textContent = String(d).padStart(3, "0");
    cd.h.textContent = String(h).padStart(2, "0");
    cd.m.textContent = String(m).padStart(2, "0");
    cd.s.textContent = String(s).padStart(2, "0");
  };
  tick(); setInterval(tick, 1000);

  /* ---------- Distancias ---------- */
  const tabs = $("#raceTabs");
  D.races.forEach((r, i) => {
    const b = document.createElement("button");
    b.className = "race-tab reveal";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-selected", i === 0 ? "true" : "false");
    b.innerHTML = `<b>${r.short}</b><span>${r.tag}</span>`;
    b.addEventListener("click", () => selectRace(i));
    tabs.appendChild(b);
  });

  const animNum = (el, to, dur = 900) => {
    if (reduce) { el.textContent = fmt(to); return; }
    const from = parseFloat(el.dataset.v || 0) || 0, t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(step);
    };
    el.dataset.v = to;
    requestAnimationFrame(step);
  };

  // Perfil de altimetría: genera una curva suave a partir de puntos de control
  const svg = $("#profileSvg"), line = $("#profileLine"), area = $("#profileArea"), marks = $("#profileMarks"), axis = $("#profileAxis");
  const W = 600, H = 140;
  function drawProfile(r) {
    const pts = r.profile, min = Math.min(...pts) - 20, max = Math.max(...pts) + 20;
    const xy = pts.map((v, i) => [i / (pts.length - 1) * W, H - (v - min) / (max - min) * (H - 10) - 4]);
    let d = `M${xy[0][0]},${xy[0][1]}`;
    for (let i = 1; i < xy.length; i++) {
      const [x0, y0] = xy[i - 1], [x1, y1] = xy[i], cx = (x0 + x1) / 2;
      d += ` C${cx},${y0} ${cx},${y1} ${x1},${y1}`;
    }
    line.setAttribute("d", d);
    area.setAttribute("d", d + ` L${W},${H} L0,${H}Z`);
    marks.innerHTML = "";
    axis.innerHTML = "";
    r.marks.forEach(([km, label]) => {
      const x = km / r.km * W;
      const idx = Math.round(km / r.km * (pts.length - 1));
      const y = xy[Math.min(idx, xy.length - 1)][1];
      marks.insertAdjacentHTML("beforeend", `<g class="profile__mark"><line x1="${x}" x2="${x}" y1="${y}" y2="${H}"/><circle cx="${x}" cy="${y}" r="4"/></g>`);
      const pct = Math.min(92, Math.max(8, km / r.km * 100));
      axis.insertAdjacentHTML("beforeend", `<span style="left:${pct}%">${label} · km ${km}</span>`);
    });
    $("#profileRange").textContent = `${fmt(Math.min(...pts))} – ${fmt(Math.max(...pts))} msnm`;
    svg.classList.remove("is-drawn");
    const len = line.getTotalLength ? line.getTotalLength() : 2000;
    svg.style.setProperty("--len", Math.ceil(len * 3));
    void svg.getBoundingClientRect();
    requestAnimationFrame(() => svg.classList.add("is-drawn"));
  }

  const img = $("#raceImg");
  let current = -1;
  function selectRace(i) {
    if (i === current) return;
    current = i;
    const r = D.races[i];
    $$(".race-tab", tabs).forEach((t, j) => t.setAttribute("aria-selected", j === i ? "true" : "false"));
    img.classList.add("is-swapping");
    const pre = new Image();
    pre.src = r.img;
    const swap = () => { img.src = r.img; img.alt = r.alt; img.classList.remove("is-swapping"); };
    pre.decode ? pre.decode().then(swap, swap) : (pre.onload = swap);
    $("#raceName").textContent = r.name;
    $("#raceDesc").textContent = r.desc;
    $("#raceLevel").textContent = r.level;
    $("#stStart").textContent = r.start;
    $("#stCut").textContent = r.cut;
    $("#racePrice").textContent = "$ " + fmt(r.price);
    animNum($("#stKm"), r.km);
    animNum($("#stDp"), r.dplus);
    drawProfile(r);
  }

  // Dibuja el primer perfil cuando el panel entra en pantalla
  const panelObs = new IntersectionObserver(([en]) => {
    if (en.isIntersecting) { selectRace(0); panelObs.disconnect(); }
  }, { threshold: .25 });
  panelObs.observe($("#racePanel"));

  /* ---------- Contadores del parque ---------- */
  const cntObs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, to = +el.dataset.countup, suf = el.dataset.suffix || "", sep = el.dataset.sep;
      cntObs.unobserve(el);
      if (reduce) { el.textContent = (sep ? fmt(to) : to) + suf; return; }
      const t0 = performance.now(), dur = 1800;
      const step = now => {
        const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4), v = Math.round(to * e);
        el.textContent = (sep ? fmt(v) : v) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }, { threshold: .6 });
  $$("[data-countup]").forEach(el => cntObs.observe(el));

  /* ---------- Recorrido (carrusel arrastrable) ---------- */
  const rail = $("#routeRail"), dots = $("#routeDots");
  D.spots.forEach((s, i) => {
    rail.insertAdjacentHTML("beforeend", `
      <article class="spot">
        <img src="${s.img}" alt="${s.alt}" loading="lazy" draggable="false">
        <span class="spot__n">${String(i + 1).padStart(2, "0")}</span>
        <div class="spot__body">
          ${s.km ? `<span class="spot__km">${s.km}</span>` : ""}
          <h3>${s.name}</h3>
          <p>${s.text}</p>
        </div>
      </article>`);
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Ir a ${s.name}`);
    b.addEventListener("click", () => goSpot(i));
    dots.appendChild(b);
  });
  const spots = $$(".spot", rail);
  const goSpot = i => {
    i = Math.max(0, Math.min(spots.length - 1, i));
    rail.scrollTo({ left: spots[i].offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft), behavior: reduce ? "auto" : "smooth" });
  };
  const activeSpot = () => {
    const x = rail.scrollLeft;
    let best = 0, bd = Infinity;
    spots.forEach((s, i) => { const d = Math.abs(s.offsetLeft - rail.offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft) - x); if (d < bd) { bd = d; best = i; } });
    return best;
  };
  const syncDots = () => { const a = activeSpot(); $$("button", dots).forEach((b, i) => b.classList.toggle("is-on", i === a)); };
  rail.addEventListener("scroll", () => requestAnimationFrame(syncDots), { passive: true });
  syncDots();
  $("#routePrev").addEventListener("click", () => goSpot(activeSpot() - 1));
  $("#routeNext").addEventListener("click", () => goSpot(activeSpot() + 1));
  rail.addEventListener("keydown", e => {
    if (e.key === "ArrowRight") { e.preventDefault(); goSpot(activeSpot() + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goSpot(activeSpot() - 1); }
  });
  // Arrastrar con mouse
  let drag = null;
  rail.addEventListener("pointerdown", e => {
    if (e.pointerType !== "mouse") return;
    drag = { x: e.clientX, left: rail.scrollLeft, moved: false };
    rail.classList.add("is-drag");
  });
  addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 3) drag.moved = true;
    rail.scrollLeft = drag.left - dx;
  });
  addEventListener("pointerup", () => {
    if (!drag) return;
    rail.classList.remove("is-drag");
    const moved = drag.moved; drag = null;
    if (moved) goSpot(activeSpot());
  });

  /* ---------- Galería + lightbox ---------- */
  const grid = $("#galleryGrid");
  D.gallery.forEach((g, i) => {
    const b = document.createElement("button");
    b.className = "g-item reveal";
    b.setAttribute("aria-label", `Ampliar foto: ${g.alt}`);
    b.innerHTML = `<img src="${g.thumb}" alt="${g.alt}" loading="lazy">`;
    b.addEventListener("click", () => openLb(i));
    grid.appendChild(b);
  });
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCap");
  let lbi = 0, lastFocus = null;
  const showLb = i => {
    lbi = (i + D.gallery.length) % D.gallery.length;
    const g = D.gallery[lbi];
    lbImg.src = g.full; lbImg.alt = g.alt;
    lbCap.textContent = `${g.alt} · Foto: ${g.credit}`;
  };
  const openLb = i => { lastFocus = document.activeElement; showLb(i); lb.hidden = false; document.body.style.overflow = "hidden"; $("#lbClose").focus(); };
  const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; lastFocus && lastFocus.focus(); };
  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => showLb(lbi - 1));
  $("#lbNext").addEventListener("click", () => showLb(lbi + 1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowRight") showLb(lbi + 1);
    if (e.key === "ArrowLeft") showLb(lbi - 1);
  });
  // Swipe en el lightbox
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) showLb(lbi + (dx < 0 ? 1 : -1));
  });

  /* ---------- Precios ---------- */
  const prices = $("#prices"), today = Date.now();
  D.prices.forEach(p => {
    const from = new Date(p.from).getTime(), to = new Date(p.to).getTime() + 864e5;
    const state = today >= to ? "is-past" : today >= from ? "is-current" : "";
    const tag = state === "is-past" ? "Cerrada" : state === "is-current" ? "Vigente" : "Próximamente";
    prices.insertAdjacentHTML("beforeend", `
      <div class="price reveal ${state}">
        <span class="price__tag">${tag}</span>
        <h4>${p.name}</h4>
        <p class="price__dates">${p.label}</p>
        <ul>${D.races.map(r => `<li><span>${r.short}</span><b>$ ${fmt(Math.round(r.price * p.factor / 500) * 500)}</b></li>`).join("")}</ul>
      </div>`);
  });
  // Si ninguna etapa está vigente, destacamos la primera que viene
  if (!$(".price.is-current", prices)) {
    const next = $$(".price", prices).find(p => !p.classList.contains("is-past"));
    if (next) next.classList.add("is-current");
  }


  /* ---------- Formulario de inscripción ---------- */
  const form = $("#regform");
  if (form) {
    const chips = $("#distChips");
    D.races.forEach(r => chips.insertAdjacentHTML("beforeend",
      `<label><input type="radio" name="distancia" value="${r.short}" required><span><b>${r.short}</b><em>${r.name.replace(/^Circuito /, "").replace(/ · .*/, "")}</em></span></label>`));
    // Pasos activos según la parte del formulario en foco
    const stepsLi = $$(".form-steps li");
    $$("fieldset", form).forEach((fs, i) => fs.addEventListener("focusin", () => stepsLi.forEach((li, j) => li.classList.toggle("is-on", j <= i))));
    if (stepsLi[0]) stepsLi[0].classList.add("is-on");

    const msg = $("#regMsg");
    const age = v => {
      const b = new Date(v), n = new Date();
      let a = n.getFullYear() - b.getFullYear();
      if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--;
      return a;
    };
    const clearBad = el => { if (el && el.classList) el.classList.toggle("is-invalid", false); };
    form.addEventListener("input", e => {
      clearBad(e.target);
      clearBad(e.target.closest(".f-check"));
      clearBad(e.target.closest(".f-chips"));
    });

    form.addEventListener("submit", async e => {
      e.preventDefault();
      msg.className = "regform__msg"; msg.textContent = "";
      let first = null;
      $$("input,select,textarea", form).forEach(el => {
        if (el.type === "radio") return;
        const bad = !el.checkValidity();
        const box = el.type === "checkbox" ? el.closest(".f-check") : el;
        box.classList.toggle("is-invalid", bad);
        if (bad && !first) first = el;
      });
      if (!form.distancia.value) { chips.classList.add("is-invalid"); first = first || chips.querySelector("input"); }
      if (form.nacimiento.value && age(form.nacimiento.value) < 16) {
        form.nacimiento.classList.add("is-invalid"); first = first || form.nacimiento;
        msg.textContent = "La edad mínima para participar es 16 años (a confirmar en el reglamento).";
      }
      if (first) {
        msg.classList.add("is-err");
        if (!msg.textContent) msg.textContent = "Revisá los campos marcados en rojo.";
        first.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        setTimeout(() => first.focus({ preventScroll: true }), 400);
        return;
      }
      const data = new FormData(form);
      data.set("ddjj_aceptada", "SI");
      data.set("imagen", form.imagen.checked ? "SI" : "NO");
      data.set("fecha_envio", new Date().toLocaleString("es-AR"));
      const btn = $("button[type=submit]", form);
      btn.disabled = true; btn.textContent = "Enviando…";
      try {
        if (D.formEndpoint) {
          await fetch(D.formEndpoint, { method: "POST", mode: "no-cors", body: new URLSearchParams(data) });
        } else {
          console.info("Modo prueba: formulario sin conectar", Object.fromEntries(data));
          await new Promise(r => setTimeout(r, 600));
        }
        const esc = v => String(v).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
        form.innerHTML = `<div class="regform__done">
          <h3>¡Listo, ${esc(data.get("nombre"))}!</h3>
          <p>Recibimos tu inscripción a la distancia <b>${esc(data.get("distancia"))}</b> y tu declaración jurada.</p>
          <p>Te vamos a escribir a <b>${esc(data.get("email"))}</b> con los datos de pago y los próximos pasos.</p>
          ${D.formEndpoint ? "" : '<p class="tbc-note">Modo prueba: el formulario todavía no está conectado, así que estos datos no se guardaron.</p>'}
        </div>`;
        form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
      } catch (err) {
        btn.disabled = false; btn.textContent = "Enviar inscripción";
        msg.classList.add("is-err");
        msg.textContent = "No pudimos enviar el formulario. Probá de nuevo en unos minutos.";
      }
    });
  }

  /* ---------- Créditos ---------- */
  $("#credits").innerHTML = D.credits.map(c =>
    `<li><a href="${c.page}" target="_blank" rel="noopener">${c.title}</a>, ${c.author}, <a href="${c.licenseUrl}" target="_blank" rel="noopener">${c.license}</a></li>`).join("");

  observeReveal(document);

  /* ---------- Evolución: scroll narrativo ---------- */
  const evo = $("#evolucion"), track = $("#evoTrack"), evoSvg = $(".evo__svg"), evoBar = $("#evoBar");
  const figs = $$(".evo__fig"), steps = $$("#evoSteps li");
  // Prepara el trazo de cada figura para "dibujarse"
  figs.forEach(g => $$("path,circle", g).forEach(p => {
    const L = p.getTotalLength ? p.getTotalLength() : 400;
    p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.dataset.len = L;
  }));
  const figStart = [0.0, 0.22, 0.48, 0.72];
  function evoUpdate() {
    const r = evo.getBoundingClientRect(), vh = innerHeight;
    const total = r.height - vh;
    const p = Math.min(1, Math.max(0, -r.top / total));
    const stage = track.parentElement.getBoundingClientRect();
    const tw = evoSvg.getBoundingClientRect().width;
    // Centra en pantalla la figura que se está dibujando
    const centers = [380, 800, 1380, 1960], scale = tw / 2400;
    let cx = centers[0];
    for (let i = 0; i < figStart.length; i++) {
      const a = figStart[i], b = i < figStart.length - 1 ? figStart[i + 1] : 1;
      if (p >= a) cx = i < centers.length - 1 ? centers[i] + (centers[i + 1] - centers[i]) * Math.min(1, Math.max(0, (p - (b - .07)) / .07)) : centers[i];
    }
    const minX = Math.min(0, stage.width - tw);
    const x = Math.max(minX, Math.min(0, stage.width / 2 - cx * scale));
    track.style.transform = `translate3d(${x}px,-50%,0)`;
    evoBar.style.transform = `scaleX(${p})`;
    let active = 0;
    figStart.forEach((s, i) => { if (p >= s) active = i; });
    figs.forEach(g => {
      const st = +g.dataset.step, s0 = figStart[st];
      const local = Math.min(1, Math.max(0, (p - s0 + .1) / .16));
      g.classList.toggle("is-on", st === active);
      $$("path,circle", g).forEach(el => { el.style.strokeDashoffset = el.dataset.len * (1 - local); });
    });
    steps.forEach((li, i) => { li.classList.toggle("is-active", i === active); li.classList.toggle("is-past", i < active); });
  }

  /* ---------- Parallax + barra de progreso + fab ---------- */
  const parallax = $$("[data-parallax]");
  const hero = $("#hero");
  let ticking = false;
  function onScroll() {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle("is-solid", y > 40);
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
    fab.classList.toggle("is-on", y > hero.offsetHeight * .8 && !isNear("#inscripcion") && !isNear("#contacto"));
    if (!reduce) {
      parallax.forEach(el => {
        const box = el.parentElement.getBoundingClientRect();
        if (box.bottom < 0 || box.top > innerHeight) return;
        el.style.transform = `translate3d(0,${(box.top) * -+el.dataset.parallax}px,0)`;
      });
    }
    evoUpdate();
    ticking = false;
  }
  const isNear = sel => { const r = $(sel).getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Botones magnéticos (solo mouse) ---------- */
  if (!reduce && matchMedia("(hover:hover)").matches) {
    $$(".magnetic").forEach(b => {
      b.addEventListener("mousemove", e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px,${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      b.addEventListener("mouseleave", () => { b.style.transform = ""; });
    });
  }
})();
