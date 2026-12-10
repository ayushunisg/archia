/* English is the text in index.html. German replaces it for every element with a data-i18n key.
   Swiss spelling: "ss" instead of "ß". */
(function () {
  const DE = {
    "skip": "Zum Inhalt springen",
    "nav.how": "So funktioniert's",
    "nav.offer": "Für Unternehmen und Kreditgeber",
    "nav.docs": "Dokumentation",
    "nav.team": "Unser Team",
    "nav.contact": "Kontakt",

    "hero.badge": "In Entwicklung · MVP",
    "hero.title": "Firmenkredite, <em>einfach</em> und <em>transparent</em>.",
    "hero.lead": "Ein Profil. Angebote passender Kreditgeber, direkt im Vergleich.",
    "hero.cta": "Mehr erfahren",

    "how.eyebrow": "So funktioniert's",
    "how.title": "Von den Buchhaltungsdaten zum besten Angebot",
    "how.sub": "Schweizer KMU fragen meist eine oder zwei Banken an, ohne zu wissen, welchen Zins sie erwarten können. Kreditgeber wiederum prüfen Anfragen, die nie zu ihrem Portfolio passen. Archia macht aus den Buchhaltungsdaten eines Unternehmens ein standardisiertes Finanzierungsprofil.",
    "how.s1": "Buchhaltung verbinden",
    "how.s1d": "bexio, Abacus, Banana, Excel, ein Geschäftsbericht oder Ihre Treuhand.",
    "how.s2": "Bewertung und Profil",
    "how.s2d": "Eine vorläufige Einschätzung mit den Faktoren, die sie bestimmen.",
    "how.s3": "Angebote anfragen",
    "how.s3d": "Ihr vollständiges Profil sehen nur passende Kreditgeber.",
    "how.s4": "Kreditgeber senden Angebote",
    "how.s4d": "Zuerst anonym, verglichen nach Gesamtkosten.",
    "how.s5": "Freischalten und wählen",
    "how.s5d": "Einmal CHF 190 zahlen, Namen der Kreditgeber sehen, eines wählen.",
    "how.s6": "Auszahlung",
    "how.s6d": "Der Kreditgeber zahlt direkt aus und bestätigt es.",
    "how.s7": "14 Tage Frist",
    "how.s7d": "Zeit, ein Problem zu melden, bevor der Abschluss endgültig ist.",
    "how.f1": "Wir berühren nie Kreditgelder",
    "how.f1d": "Kreditgeber zahlen direkt an das Unternehmen aus.",
    "how.f2": "Einmalig CHF 190 pro Anfrage",
    "how.f2d": "Registrierung kostenlos. Die Gebühr deckt die Identitätsprüfung.",
    "how.f3": "Gebühren beeinflussen nie das Ranking",
    "how.f3d": "Das Matching nutzt nur das Profil, das das Unternehmen freigibt.",

    "offer.eyebrow": "Zwei Seiten, ein Marktplatz",
    "offer.title": "Für Unternehmen und Kreditgeber",
    "offer.co": "Für Unternehmen",
    "offer.co1": "Unternehmen im Handelsregister finden, Zahlen aus jeder Quelle ergänzen und eine vorläufige Einschätzung erhalten.",
    "offer.co2": "Bewertungssimulator: Sehen Sie, wie tiefere Kosten oder weniger Schulden die Einschätzung verändern.",
    "offer.co3": "Das vollständige Profil nur mit passenden Kreditgebern teilen und die Freigabe jederzeit beenden.",
    "offer.co4": "Angebote nach <b>Gesamtkosten</b> vergleichen, inklusive aller Gebühren.",
    "offer.co5": "<b>Registrierung kostenlos.</b> Einmalig CHF 190 pro Anfrage, um die Namen der Kreditgeber freizuschalten.",
    "offer.le": "Für Kreditgeber",
    "offer.le1": "Nur Unternehmen sehen, die zu den eigenen Kriterien passen.",
    "offer.le2": "Standardisierte, geprüfte Zahlen statt PDF-Stapel.",
    "offer.le3": "Mit eigenen Kriterien auf das vollständige Profil filtern.",
    "offer.le4": "Einfacher Angebotsprozess, Auszahlungsbestätigung und eine klare Pipeline.",
    "offer.le5": "Eine <b>Erfolgsgebühr</b> nur, wenn ein Kredit ausbezahlt wird.",

    "docs.eyebrow": "Dokumentation",
    "docs.title": "So ist Archia gebaut",
    "docs.sub": "Eine servicebasierte Architektur mit ereignisgesteuerter Integration, gewählt für Vertraulichkeit, Datenintegrität und Weiterentwicklung. Die vollständige Dokumentation liegt auf GitHub.",
    "docs.status": "Status: MVP in Entwicklung",
    "docs.st1": "Lokal funktionsfähig und getestet",
    "docs.st1d": "Alle Services, der durchgängige Kreditprozess und die Web-App für Unternehmen, Kreditgeber, Treuhänder und Betreiber.",
    "docs.st2": "In der Demo simuliert",
    "docs.st2d": "Das Handelsregister (fiktive Unternehmen) und alle Datenquellen ausser dem bexio-Adapter. Die Marktsimulation läuft nur im Browser.",
    "docs.st3": "Noch nicht getestet",
    "docs.st3d": "Das Docker-Compose-Deployment, RabbitMQ, die Keycloak-Anmeldung, die Live-Verbindung zu bexio, ein echter Zahlungsanbieter und Identitätspartner.",
    "docs.st4": "Vor echten Daten",
    "docs.st4d": "Der KI-Anbieter braucht einen Auftragsverarbeitungsvertrag und eine Prüfung der Region. Bis dahin nur Demodaten.",
    "docs.arch": "Architektur",
    "docs.broker": "Message Broker",
    "docs.key": "Tauscht Ereignisse über den Message Broker aus",
    "docs.svc": "Service",
    "docs.resp": "Aufgabe",
    "docs.r1": "Organisationen, Mitglieder, Verifizierung, Treuhand-Delegation, kurzlebige Kontext-Tokens",
    "docs.r2": "Buchhaltungsverbindungen (bexio, Demodaten) und Importe im Hintergrund",
    "docs.r3": "Finanzdaten-Pipeline: Zuordnung, Kennzahlen, Scorecard, Bewertungssimulator",
    "docs.r4": "Kreditanfragen, Einwilligung, eingefrorene veröffentlichte Profile, Matching, Angebote, Auszahlung und Streitfälle",
    "docs.r5": "Preisbücher, signierte Gebührenofferten, Belastungen genau wie offeriert, die Freischaltzahlung des Unternehmens",
    "docs.r6": "Verständliche Erklärungen und der Assistent für Unternehmen; Antworten mit erfundenen Zahlen werden verworfen",
    "docs.r7": "Benachrichtigungen in der App ohne Finanzwerte",
    "docs.r8": "Manipulationssicheres (hash-verkettetes) Aktivitätsprotokoll",
    "docs.props": "Wichtige Eigenschaften",
    "docs.propsd": "Eine Datenbank pro Service, Row-Level-Security für jede Mandantentabelle, Transactional Outbox und idempotente Inbox, Geldbeträge als exakte Dezimalzahlen, Verträge in der CI generiert und geprüft.",
    "docs.stack": "Tech-Stack",
    "docs.lib": "Dokumentationsbibliothek",
    "docs.en": "Alle Dokumente liegen auf GitHub und sind auf Englisch.",
    "docs.g1": "Überblick und Design",
    "docs.g2": "Architektursichten",
    "docs.g3": "Architekturentscheidungen (ADR)",
    "docs.g4": "Lokal ausführen",
    "docs.run": "Voraussetzungen: Python 3.11+ und Node.js 20+. Für die lokale Entwicklung braucht es kein Docker.",
    "docs.repo": "Repository auf GitHub ansehen",

    "team.eyebrow": "Unser Team",
    "team.title": "Die Menschen hinter Archia",
    "team.sub": "Ein Studierendenteam aus dem FinTech Certificate Programme der Universität St. Gallen (HSG).",

    "contact.eyebrow": "Kontakt",
    "contact.title": "Sprechen wir miteinander",
    "contact.sub": "Fragen zu Archia, Interesse als Kreditgeber oder Pilotunternehmen, oder möchten Sie mehr über das Projekt wissen? Schreiben Sie uns.",
    "contact.name": "Name",
    "contact.email": "E-Mail",
    "contact.msg": "Nachricht",
    "contact.send": "Nachricht senden",
    "contact.note": "Öffnet Ihr E-Mail-Programm mit der ausgefüllten Nachricht.",

    "foot.privacy": "Datenschutzerklärung",
    "foot.contact": "Kontakt",

    "nl.title": "Bleiben Sie informiert",
    "nl.sub": "Archia ist noch in Entwicklung. Hinterlassen Sie Ihre E-Mail-Adresse, und wir melden uns, wenn der Pilot startet und es Neuigkeiten gibt.",
    "nl.cta": "Abonnieren",
    "nl.fine": "Nur Neuigkeiten, kein Spam. Jederzeit abbestellbar.",
    "nl.keep": "Oder auf dieser Seite weiterlesen ↓",
    "nl.ok": "Danke! Wir halten Sie auf dem Laufenden.",
    "nl.mail": "Ihr E-Mail-Programm öffnet sich. Senden Sie die E-Mail, um sich anzumelden.",
    "nl.bad": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    "nl.fail": "Das hat nicht geklappt. Bitte versuchen Sie es nochmals.",

    "pp.title": "Datenschutzerklärung",
    "pp.body": `<p><b>Wer wir sind.</b> Archia ist ein Studierendenprojekt des FinTech Certificate Programme der Universität St. Gallen (HSG) und befindet sich in Entwicklung. Kontakt: <a href="mailto:ayush.gaidhani@gmail.com" data-email>ayush.gaidhani@gmail.com</a>.</p>
<p><b>Was wir erheben.</b> Nur was Sie uns senden: Ihre E-Mail-Adresse, wenn Sie Neuigkeiten abonnieren, und Ihren Namen, Ihre E-Mail-Adresse und Nachricht, wenn Sie uns kontaktieren. Wir nutzen diese Angaben nur, um Ihnen Neuigkeiten zu senden oder zu antworten, und wir verkaufen oder teilen sie nicht.</p>
<p><b>Abmeldung und Ihre Rechte.</b> Sie können sich jederzeit abmelden. Nach dem Schweizer Datenschutzgesetz (revDSG) können Sie Auskunft, Berichtigung oder Löschung Ihrer Daten verlangen. Schreiben Sie uns an die obige Adresse.</p>
<p><b>Hosting.</b> Diese Website wird auf GitHub Pages betrieben. GitHub kann technische Daten wie Ihre IP-Adresse protokollieren, um den Dienst zu betreiben und zu schützen. Das Hintergrundfoto wird von Unsplash geladen, das dabei Ihre IP-Adresse erhält. Die Schriften werden von dieser Website geladen.</p>
<p><b>Kein Tracking.</b> Wir verwenden keine Cookies und keine Analyse-Tools. Ihre Sprachwahl wird nur in Ihrem eigenen Browser gespeichert.</p>
<p><b>Die Archia-App.</b> Die App ist nicht live. Ihr Datenschutz ist in der Projektdokumentation auf GitHub beschrieben.</p>
<p class="muted">Stand: Dezember 2026</p>`,
  };
  const EN_MSG = {
    "nl.ok": "Thank you! We'll keep you posted.",
    "nl.mail": "Your email app is opening. Send the email to subscribe.",
    "nl.bad": "Please enter a valid email address.",
    "nl.fail": "That didn't work. Please try again.",
  };
  const ATTR = { en: { menu: "Menu", close: "Close", lang: "Language" }, de: { menu: "Menü", close: "Schliessen", lang: "Sprache" } };
  const TITLE = { en: "Archia · Business loans, made simple and transparent", de: "Archia · Firmenkredite, einfach und transparent" };

  const en = new Map();
  let lang = "en";

  function apply(next) {
    lang = next === "de" ? "de" : "en";
    document.documentElement.lang = lang;
    document.title = TITLE[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (!en.has(el)) en.set(el, el.innerHTML);
      el.innerHTML = lang === "de" && DE[k] != null ? DE[k] : en.get(el);
    });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    document.querySelector(".menu-btn")?.setAttribute("aria-label", ATTR[lang].menu);
    document.querySelectorAll(".x").forEach((b) => b.setAttribute("aria-label", ATTR[lang].close));
    document.querySelector(".lang")?.setAttribute("aria-label", ATTR[lang].lang);
    try { localStorage.setItem("archia-lang", lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent("langchange"));
  }

  window.archiaI18n = {
    t: (k) => (lang === "de" ? DE[k] : EN_MSG[k]) || k,
    get lang() { return lang; },
    apply,
  };

  let saved = null;
  try { saved = localStorage.getItem("archia-lang"); } catch (e) {}
  const start = saved || ((navigator.language || "").toLowerCase().startsWith("de") ? "de" : "en");
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => apply(b.dataset.lang)));
    apply(start);
  });
})();
