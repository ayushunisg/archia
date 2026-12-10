/* ---------------------------------------------------------------------------------------------
   Settings. Fill these in before publishing.
   CONTACT_EMAIL: where contact messages (and, without an endpoint, newsletter sign-ups) go.
   NEWSLETTER_ENDPOINT: a form endpoint that accepts a POST with an "email" field
   (for example Formspree, Buttondown or Mailchimp). Leave empty to use email instead.
   --------------------------------------------------------------------------------------------- */
const CONTACT_EMAIL = "ayush.gaidhani@gmail.com";
const NEWSLETTER_ENDPOINT = "";

const ADRS = [
  ["0001", "Service-based architecture with event-driven integration, plug-in edges and a financial data pipeline", "architecture-style"],
  ["0002", "Service decomposition and boundaries", "service-decomposition"],
  ["0003", "Plug-in (microkernel) extension points at the edges", "plug-in-extension-points"],
  ["0004", "A database per service, no shared tables, row-level security inside", "database-per-service"],
  ["0005", "Accounting imports run as asynchronous jobs on dedicated workers", "import-workers"],
  ["0006", "API contracts: per-service OpenAPI, external vs internal APIs, contract tests", "api-contracts"],
  ["0007", "Resilience: timeouts, retries, circuit breakers, bulkheads and fallbacks", "resilience"],
  ["0008", "Consent lives in marketplace; matching uses only permitted fields", "consent-and-permitted-field-matching"],
  ["0009", "AI only explains deterministic results; advisory has no data access", "ai-explains-deterministic-results"],
  ["0010", "Import job leasing, recovery and idempotency", "import-recovery-and-idempotency"],
  ["0011", "Consistency model: strong inside a service, guaranteed-eventual across services", "consistency-model"],
  ["0012", "Driving architecture characteristics", "driving-architecture-characteristics"],
  ["0013", "Billing: one-off company unlock fee, lender success fee, signed quotes", "billing-and-sme-charging"],
  ["0014", "Archia never holds or moves loan money", "no-loan-money-flow"],
  ["0015", "Money and financial calculation rules", "money-and-financial-calculations"],
  ["0016", "Authentication: Keycloak (OIDC + MFA) with tokens kept in the BFF", "authentication"],
  ["0017", "Tenant isolation: database per service, scoped queries and row-level security", "tenant-isolation"],
  ["0018", "One Next.js web app as backend-for-frontend; portals as route groups", "web-app-and-bff"],
  ["0019", "Organization types, fiduciary delegation and referral attribution", "organization-types-and-delegation"],
  ["0020", "KYB outsourced through a plug-in in identity; pilot loan cap", "kyb-outsourced-via-port"],
  ["0021", "Matching neutrality and explainable ranking", "matching-neutrality"],
  ["0022", "Retain offer data for the rate benchmark", "offer-data-for-rate-benchmark"],
  ["0023", "Event-driven integration: transactional outbox, RabbitMQ, idempotent inbox", "event-driven-integration"],
  ["0024", "Deployment: Docker Compose for demos; managed Kubernetes in Switzerland/EU for the pilot", "deployment"],
  ["0025", "Pipes-and-filters pipeline from imported ledger to assessment", "financial-data-pipeline"],
  ["0026", "Freeze permitted fields as a published profile at publication", "published-profile-snapshots"],
  ["0027", "Context tokens and service-to-service trust", "context-tokens-and-service-trust"],
  ["0028", "Local audit in every service plus a central, tamper-evident audit log", "central-audit-log"],
  ["0029", "Observability: OpenTelemetry across HTTP and messages, without sensitive data", "observability"],
  ["0030", "Monorepo, contracts folder, technical-only shared libraries", "repository-and-shared-libraries"],
  ["0031", "Data lifecycle: retention, deletion and anonymization across services", "data-lifecycle-and-deletion"],
  ["0032", "One-off unlock payment, payment gateway port and partner identity check", "unlock-payment-and-identity-check"],
  ["0033", "Public landing page and guided, register-backed onboarding", "public-front-door-and-guided-onboarding"],
  ["0034", "Market simulation for the demo", "market-simulation-for-the-demo"],
];
const REPO = "https://github.com/VanvikTOR03/credsort/blob/main/docs/adr/";
const t = (k) => window.archiaI18n.t(k);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/* ---------- documentation: ADR list ---------- */
const adrList = document.getElementById("adr-list");
if (adrList) adrList.innerHTML = ADRS.map(([n, title, slug]) =>
  `<li><a href="${REPO}${n}-${slug}.md" target="_blank" rel="noopener"><span class="n">${n}</span><span>${title}</span></a></li>`).join("");

/* ---------- contact email everywhere ---------- */
function fillEmails() {
  document.querySelectorAll("[data-email]").forEach((a) => { a.href = "mailto:" + CONTACT_EMAIL; a.textContent = CONTACT_EMAIL; });
}
fillEmails();
document.addEventListener("langchange", fillEmails);

/* ---------- header: solid after the hero (always solid on the docs page), menu, current section ---------- */
const bar = document.querySelector(".bar");
const hero = document.querySelector(".hero");
const menuBtn = document.querySelector(".menu-btn");
if (hero) {
  const onScroll = () => bar.classList.toggle("solid", window.scrollY > hero.offsetHeight - 90);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}
menuBtn.addEventListener("click", () => {
  const open = !bar.classList.contains("open");
  bar.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => {
  bar.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
}));
const navLinks = [...document.querySelectorAll('.nav a[href^="#"]')];
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    navLinks.forEach((a) => a.getAttribute("href") === "#" + e.target.id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((s) => spy.observe(s));
if (hero) new IntersectionObserver(([e]) => { if (e.isIntersecting) navLinks.forEach((a) => a.removeAttribute("aria-current")); }, { threshold: .5 }).observe(hero);

/* ---------- reveal on scroll ---------- */
const revealables = document.querySelectorAll(".sec h2, .sec .sub, .flow, .chips-row, .vs-col, .tile, .person, .cform, .stat, .journey, .arch, .built > div, .shot, .lib");
const rv = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("in"); rv.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
revealables.forEach((el) => {
  const sibs = [...el.parentElement.children];
  el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 60 + "ms";
  el.classList.add("reveal"); rv.observe(el);
});

/* ---------- dialogs: newsletter (Learn more), privacy policy, screenshots ---------- */
const lightbox = document.getElementById("lightbox");
document.addEventListener("click", (e) => {
  const opener = e.target.closest("[data-open]");
  if (opener) {
    const d = document.getElementById(opener.dataset.open);
    if (d && !d.open) d.showModal();
    return;
  }
  const shot = e.target.closest("[data-shot]");
  if (shot && lightbox) {
    const img = lightbox.querySelector("img");
    img.src = shot.dataset.shot; img.alt = shot.querySelector("img").alt;
    lightbox.showModal(); return;
  }
  const closer = e.target.closest("[data-close]");
  if (closer) closer.closest("dialog").close();
});
document.querySelectorAll("dialog").forEach((d) => d.addEventListener("click", (e) => {
  if (e.target !== d) return;
  const r = d.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
}));
lightbox?.querySelector("img").addEventListener("click", () => lightbox.close());

const nlForm = document.getElementById("nl-form");
const nlMsg = document.getElementById("nl-msg");
nlForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = nlForm.email;
  const email = input.value.trim();
  if (!EMAIL_RE.test(email)) {
    input.setAttribute("aria-invalid", "true"); nlMsg.className = "nl-msg err"; nlMsg.textContent = t("nl.bad"); input.focus(); return;
  }
  input.removeAttribute("aria-invalid");
  if (!NEWSLETTER_ENDPOINT) {
    const subject = encodeURIComponent("Archia updates: subscribe");
    const body = encodeURIComponent("Please send Archia updates to: " + email);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    nlMsg.className = "nl-msg"; nlMsg.textContent = t("nl.mail"); return;
  }
  try {
    const res = await fetch(NEWSLETTER_ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(nlForm) });
    if (!res.ok) throw new Error(String(res.status));
    nlForm.reset(); nlMsg.className = "nl-msg"; nlMsg.textContent = t("nl.ok");
  } catch (err) {
    nlMsg.className = "nl-msg err"; nlMsg.textContent = t("nl.fail");
  }
});
document.getElementById("newsletter")?.addEventListener("close", () => { nlMsg.textContent = ""; nlForm.email.removeAttribute("aria-invalid"); });

/* ---------- contact form: opens the visitor's email app ---------- */
const cForm = document.getElementById("contact-form");
cForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  let bad = null;
  ["name", "email", "message"].forEach((n) => {
    const f = cForm[n];
    const ok = f.value.trim() && (n !== "email" || EMAIL_RE.test(f.value.trim()));
    ok ? f.removeAttribute("aria-invalid") : f.setAttribute("aria-invalid", "true");
    if (!ok && !bad) bad = f;
  });
  if (bad) { bad.focus(); return; }
  const subject = encodeURIComponent("Archia: message from " + cForm.name.value.trim());
  const body = encodeURIComponent(cForm.message.value.trim() + "\n\n" + cForm.name.value.trim() + "\n" + cForm.email.value.trim());
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});

/* ---------- the sky: a star-trail time-lapse over the mountain ----------
   Stars turn around a celestial pole above the frame. Each star is drawn as an arc whose tail fades,
   so the trails grow in as the "exposure" starts and then keep turning. Now and then a shooting star. */
(function sky() {
  const canvas = document.querySelector(".sky");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TINTS = ["255,255,255", "255,255,255", "233,226,255", "201,182,255", "214,228,255"];
  let w = 0, h = 0, dpr = 1, pole = { x: 0, y: 0 }, stars = [], running = false, last = 0, t0 = 0, raf = 0;
  let meteor = null, nextMeteor = 4000;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    pole = { x: w * 0.66, y: -h * 0.08 };
    const far = Math.hypot(Math.max(pole.x, w - pole.x), h - pole.y);
    const count = Math.round(Math.min(900, (w * h) / 2400));
    stars = Array.from({ length: count }, () => {
      const r = Math.sqrt(Math.random()) * far * 1.05 + 4;
      const big = Math.random() < 0.08;
      return {
        r, a: Math.random() * Math.PI * 2,
        size: big ? 1.1 + Math.random() * 0.9 : 0.35 + Math.random() * 0.6,
        alpha: big ? 0.75 + Math.random() * 0.25 : 0.25 + Math.random() * 0.45,
        tint: TINTS[(Math.random() * TINTS.length) | 0],
        tw: Math.random() * Math.PI * 2,
      };
    });
  }

  function draw(now) {
    const dt = Math.min(now - last, 50); last = now;
    const age = (now - t0) / 1000;
    const speed = 0.045;                                     // radians per second
    const trail = still ? 0.12 : Math.min(0.5, 0.04 + age * 0.06); // trails grow in like a long exposure
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    for (const s of stars) {
      if (!still) s.a += speed * dt / 1000;
      const tw = 0.82 + 0.18 * Math.sin(now / 900 + s.tw);
      const segs = 5;
      for (let i = 0; i < segs; i++) {
        const a1 = s.a - trail * (1 - i / segs), a2 = s.a - trail * (1 - (i + 1) / segs);
        ctx.beginPath();
        ctx.arc(pole.x, pole.y, s.r, a1, a2);
        ctx.strokeStyle = `rgba(${s.tint},${(s.alpha * ((i + 1) / segs) ** 2 * 0.7).toFixed(3)})`;
        ctx.lineWidth = s.size;
        ctx.stroke();
      }
      const x = pole.x + Math.cos(s.a) * s.r, y = pole.y + Math.sin(s.a) * s.r;
      if (x < -4 || x > w + 4 || y < -4 || y > h + 4) continue;
      ctx.beginPath();
      ctx.arc(x, y, s.size * 0.9, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.tint},${(s.alpha * tw).toFixed(3)})`;
      ctx.fill();
    }
    if (!still) {
      nextMeteor -= dt;
      if (!meteor && nextMeteor <= 0) {
        const ang = Math.PI * (0.12 + Math.random() * 0.12);
        meteor = { x: w * (0.35 + Math.random() * 0.55), y: h * (0.02 + Math.random() * 0.2), vx: -Math.cos(ang), vy: Math.sin(ang), life: 0, dur: 900 + Math.random() * 500, len: 140 + Math.random() * 120 };
        nextMeteor = 6000 + Math.random() * 7000;
      }
      if (meteor) {
        meteor.life += dt;
        const p = meteor.life / meteor.dur, d = p * 520;
        const hx = meteor.x + meteor.vx * d, hy = meteor.y + meteor.vy * d;
        const tx = hx - meteor.vx * meteor.len * Math.min(1, p * 3), ty = hy - meteor.vy * meteor.len * Math.min(1, p * 3);
        const fade = Math.sin(Math.PI * Math.min(p, 1));
        const g = ctx.createLinearGradient(hx, hy, tx, ty);
        g.addColorStop(0, `rgba(255,255,255,${0.95 * fade})`); g.addColorStop(0.3, `rgba(201,182,255,${0.5 * fade})`); g.addColorStop(1, "rgba(201,182,255,0)");
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.stroke();
        if (p >= 1) meteor = null;
      }
    }
    if (running && !still) raf = requestAnimationFrame(draw);
  }

  function start() { if (running) return; running = true; last = performance.now(); raf = requestAnimationFrame(draw); }
  function stop() { running = false; cancelAnimationFrame(raf); }

  resize();
  t0 = performance.now(); last = t0;
  draw(t0);
  requestAnimationFrame(() => canvas.classList.add("on"));
  if (still) return;
  let rt; window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (!running) draw(performance.now()); }, 150); });
  let inView = true;
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView && !document.hidden ? start() : stop(); }).observe(canvas);
  document.addEventListener("visibilitychange", () => (document.hidden || !inView ? stop() : start()));
})();
