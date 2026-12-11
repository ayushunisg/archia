/* ---------------------------------------------------------------------------------------------
   GOOGLE_FORM: newsletter sign-ups and contact messages are sent from the page to one Google Form.
   Its answers land in a Google Sheet in the team's Drive. Visitors never leave the page.
   FORM_ID is the long id in the form's link (…/forms/d/e/FORM_ID/viewform); the entry numbers come from
   the form's "Get pre-filled link". The form must accept answers without sign-in.
   --------------------------------------------------------------------------------------------- */
const GOOGLE_FORM = {
  id: "1FAIpQLSd2KVoZK4VcboPqbIbQ1XONCsjoPKbiY0gzRTYsG2qLi0O1mg",  // form "Archia website", answers in the Sheet "Archia website (Responses)"
  type: "entry.1793760625", name: "entry.1960262469", email: "entry.186375570", message: "entry.1960625572",
};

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

/* the form service can take half a minute: the button shows a spinner meanwhile and ignores further clicks */
function busy(btn, on) {
  if (on) { btn.dataset.label = btn.innerHTML; btn.innerHTML = `<span class="spin" aria-hidden="true"></span>${t("c.sending")}`; }
  else if (btn.dataset.label) { btn.innerHTML = btn.dataset.label; delete btn.dataset.label; }
  btn.disabled = on; btn.setAttribute("aria-busy", String(on));
}

/* Google answers without CORS headers, so the reply can't be read: a request that reaches Google counts as sent,
   a network failure or a timeout as not sent. */
async function sendForm(fields) {
  const body = new URLSearchParams();
  for (const k of ["type", "name", "email", "message"]) if (fields[k]) body.append(GOOGLE_FORM[k], fields[k]);
  await fetch(`https://docs.google.com/forms/d/e/${GOOGLE_FORM.id}/formResponse`, {
    method: "POST", mode: "no-cors", body,
    signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined,
  });
}

/* confirmation pop-up with a close cross, after a sign-up or a message */
function confirmDone(kind) {
  const d = document.getElementById("done");
  if (!d) return;
  document.getElementById("done-title").textContent = t(`ok.${kind}.title`);
  document.getElementById("done-body").textContent = t(`ok.${kind}.body`);
  document.querySelectorAll("dialog[open]").forEach((o) => o !== d && o.close());
  d.showModal();
}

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
  const btn = nlForm.querySelector("button");
  if (btn.disabled) return;
  busy(btn, true); nlMsg.className = "nl-msg"; nlMsg.textContent = "";
  try {
    await sendForm({ type: "Newsletter", email });
    nlForm.reset(); nlMsg.textContent = ""; confirmDone("nl");
  } catch (err) {
    nlMsg.className = "nl-msg err"; nlMsg.textContent = t("nl.fail");
  } finally { busy(btn, false); }
});
document.getElementById("newsletter")?.addEventListener("close", () => { nlMsg.textContent = ""; nlForm.email.removeAttribute("aria-invalid"); });

/* ---------- contact form: sent from the page, forwarded to the team by email ---------- */
const cForm = document.getElementById("contact-form");
const cMsg = document.getElementById("contact-msg");
cForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (cForm._honey.value) return;
  let bad = null;
  ["name", "email", "message"].forEach((n) => {
    const f = cForm[n];
    const ok = f.value.trim() && (n !== "email" || EMAIL_RE.test(f.value.trim()));
    ok ? f.removeAttribute("aria-invalid") : f.setAttribute("aria-invalid", "true");
    if (!ok && !bad) bad = f;
  });
  if (bad) { cMsg.className = "form-msg err"; cMsg.textContent = t("c.bad"); bad.focus(); return; }
  const btn = cForm.querySelector("button");
  if (btn.disabled) return;
  busy(btn, true); cMsg.className = "form-msg"; cMsg.textContent = "";
  try {
    await sendForm({ type: "Contact", name: cForm.name.value.trim(), email: cForm.email.value.trim(), message: cForm.message.value.trim() });
    cForm.reset(); cMsg.className = "form-msg"; cMsg.textContent = ""; confirmDone("c");
  } catch (err) {
    cMsg.className = "form-msg err"; cMsg.textContent = t("c.fail");
  } finally { busy(btn, false); }
});
