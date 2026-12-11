/* English is the text in the HTML. German replaces it for every element with a data-i18n key.
   Swiss spelling: "ss" instead of "ß". */
(function () {
  const EN_EXTRA = {
    "pp.body": `<p><b>Who we are.</b> Archia is a student project of the FinTech Certificate Programme at the University of St. Gallen (HSG), in development. You can reach us through the contact form on this website.</p>
<p><b>What we collect.</b> Only what you send us: your email if you subscribe, and your name, email and message if you contact us. We use it only to send updates or reply. We never sell it.</p>
<p><b>How forms are sent.</b> The contact form and newsletter sign-up are delivered to our inbox by FormSubmit (formsubmit.co), which processes the data only to forward it.</p>
<p><b>Your rights.</b> Unsubscribe any time. Under the Swiss Federal Act on Data Protection (nFADP) you can ask us to show, correct or delete your data.</p>
<p><b>Hosting.</b> This website runs on GitHub Pages; GitHub may log technical data such as your IP address. The background photo loads from Unsplash, which receives your IP address. Fonts are served from this site.</p>
<p><b>No tracking.</b> No cookies, no analytics. Your language choice is saved only in your browser.</p>
<p class="muted">Last updated: December 2026</p>`,
  };
  const DE = {
    "skip": "Zum Inhalt springen",
    "badge": "In Entwicklung",
    "nav.how": "So funktioniert's",
    "nav.why": "Warum wir",
    "nav.team": "Unser Team",
    "nav.contact": "Kontakt",
    "nav.docs": "Dokumentation",

    "hero.title": "Firmenkredite, <em>einfach</em> und <em>transparent</em>.",
    "hero.lead": "Ein Unternehmensprofil, mehrere Kreditangebote. Vergleichen Sie Konditionen transparent und wählen Sie die beste Finanzierung.",
    "hero.cta": "Mehr erfahren",

    "how.title": "In vier Schritten zur passenden Finanzierung",
    "how.s1": "Verbinden", "how.s1d": "Buchhaltungsdaten sicher verknüpfen",
    "how.s2": "Profil", "how.s2d": "Standardisierte Finanzübersicht erstellen",
    "how.s3": "Angebote", "how.s3d": "Konditionen von Kreditgebern erhalten",
    "how.s4": "Wählen", "how.s4d": "Das optimale Angebot abschliessen",
    "how.c1": "Kostenlose Registrierung",
    "how.c2": "Einmalig CHF 190 für die Identitätsprüfung (KYC)",
    "how.c3": "Kreditprüfung und Auszahlung erfolgen direkt über den Kreditgeber – Archia agiert als unabhängige Vermittlungsplattform.",

    "why.title": "Einmal erfassen statt bei jeder Bank neu anfragen",
    "why.old": "Der übliche Weg",
    "why.o1": "Einzelgespräche mit mehreren Banken führen",
    "why.o2": "Unternehmensdaten und Kennzahlen mehrfach aufbereiten",
    "why.o3": "Fehlende Markttransparenz bei Zinssätzen und Gebühren",
    "why.o4": "Langwierige Abstimmungsprozesse über mehrere Wochen",
    "why.new": "Mit",
    "why.n1": "Finanzdaten einmalig strukturiert erfassen",
    "why.n2": "Angebote qualifizierter Kreditgeber erhalten",
    "why.n3": "Konditionen direkt vergleichen und die beste Option wählen",
    "why.t1": "Wettbewerbsfähige Konditionen", "why.t1d": "Mehrere Angebote im direkten Vergleich.",
    "why.t2": "Volle Datenhoheit", "why.t2d": "Sie bestimmen, welche Kreditgeber Einblick erhalten.",
    "why.t3": "Schweizer Datenhaltung", "why.t3d": "Hosting und Verarbeitung ausschliesslich in der Schweiz.",
    "why.t4": "Maximale Kostentransparenz", "why.t4d": "Vergleich auf Basis der effektiven Gesamtkosten inklusive aller Gebühren.",
    "why.t5": "Unabhängiges Ranking", "why.t5d": "Keine Beeinflussung der Reihenfolge durch Provisionen.",
    "why.t6": "Klare Kostenstruktur", "why.t6d": "Kostenlose Registrierung, einmalig CHF 190 für die KYC-Prüfung.",

    "team.title": "Das Team hinter Archia",
    "team.sub": "FinTech Certificate Programme, Universität St. Gallen (HSG)",

    "contact.title": "Kontakt aufnehmen",
    "contact.sub": "Sie vertreten ein KMU, sind Kreditgeber oder möchten mehr über unser Pilotprogramm erfahren? Schreiben Sie uns – wir melden uns zeitnah per E-Mail bei Ihnen.",
    "c.bad": "Bitte füllen Sie alle Felder aus und prüfen Sie die E-Mail-Adresse.",
    "c.sending": "Wird gesendet …",
    "c.ok": "Vielen Dank! Ihre Nachricht ist bei uns eingegangen. Wir melden uns zeitnah per E-Mail.",
    "c.fail": "Das hat nicht geklappt. Bitte versuchen Sie es gleich nochmals.",
    "contact.name": "Name",
    "contact.email": "E-Mail",
    "contact.msg": "Nachricht",
    "contact.send": "Nachricht senden",

    "foot.privacy": "Datenschutzerklärung",

    "nl.title": "Bleiben Sie informiert",
    "nl.sub": "Archia befindet sich im Aufbau. Wir informieren Sie, sobald das Pilotprogramm startet.",
    "nl.cta": "Abonnieren",
    "nl.fine": "Kein Spam. Abmeldung jederzeit möglich.",
    "nl.keep": "Oder weiterscrollen ↓",
    "nl.ok": "Vielen Dank! Wir halten Sie auf dem Laufenden.",
    "nl.bad": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    "nl.fail": "Das hat nicht geklappt. Bitte versuchen Sie es gleich nochmals.",
    "ok.nl.title": "Anmeldung erfolgreich",
    "ok.nl.body": "Vielen Dank! Wir informieren Sie per E-Mail, sobald das Pilotprogramm startet.",
    "ok.c.title": "Nachricht erhalten",
    "ok.c.body": "Vielen Dank! Ihre Nachricht ist bei uns eingegangen. Wir melden uns zeitnah per E-Mail.",

    /* documentation page */
    "d.back": "Zurück zur Startseite",
    "d.home": "Startseite",
    "d.nav.arch": "Architektur",
    "d.nav.ui": "UI und UX",
    "d.nav.lib": "Alle Dokumente",
    "d.ar.title": "Acht Services, eine Web-App",
    "d.s1": "Konten, Rollen", "d.s2": "Importe", "d.s3": "Bewertung", "d.s4": "Matching, Angebote", "d.s5": "Gebühren, Zahlung",
    "d.s6": "KI-Assistent", "d.s7": "Benachrichtigungen", "d.s8": "manipulationssicheres Protokoll",
    "docs.broker": "Message Broker",
    "docs.key": "Tauscht Ereignisse über den Broker aus",
    "d.props": "Eingebaute Sicherungen",
    "d.p1": "Eine Datenbank pro Service", "d.p2": "Row-Level-Security", "d.p3": "Outbox und Inbox", "d.p4": "Exakte Dezimalarithmetik", "d.p5": "API-Verträge in der CI geprüft",
    "d.stack": "Tech-Stack",
    "d.ui.title": "Aufbau und Gestaltung der App",
    "d.brand": "Marke", "d.c1": "Primärfarbe", "d.c2": "Bogen", "d.c3": "Dunkel", "d.c4": "Hell", "d.c5": "Neutral", "d.titles": "Titel", "d.body": "Fliesstext",
    "d.ux": "UX-Prinzipien (Don Norman)", "d.screens": "Screens",
    "d.pr1": "Sichtbarkeit", "d.pr1d": "Sie sehen jederzeit, wo Sie stehen: «Schritt 2 von 3», ein Fortschrittsbalken und oben eine Zurück-Schaltfläche.",
    "d.pr2": "Feedback", "d.pr2d": "Eine Auswahl wird mit einem Häkchen bestätigt, Schaltflächen zeigen einen Ladeindikator, Speichern wird quittiert.",
    "d.pr3": "Einschränkungen", "d.pr3d": "«Weiter» bleibt deaktiviert, bis ein Schritt vollständig ist. Beträge formatieren sich selbst.",
    "d.pr4": "Mapping", "d.pr4d": "«Zurück» links, «Weiter» rechts – in jedem Schritt.",
    "d.pr5": "Konsistenz", "d.pr5d": "Dieselben Karten, Kopfzeilen und Schaltflächen in jedem Ablauf.",
    "d.pr6": "Affordanz", "d.pr6d": "Links sind unterstrichen, Karten heben sich beim Überfahren mit der Maus an, die Ablagezone ist gestrichelt.",
    "d.pr7": "Fehlervermeidung", "d.pr7d": "Suche im Handelsregister statt Abtippen, Prüfung bereits bei der Eingabe, «Speichern und später fortfahren».",
    "d.pr8": "Wiedererkennen statt Erinnern", "d.pr8d": "Wenige Buchstaben eingeben und das Unternehmen aus der Liste wählen.",
    "d.pr9": "Mentales Modell", "d.pr9d": "Die Screens folgen der realen Arbeitsreihenfolge: Unternehmen, Login, Betrag, Finanzzahlen, Einreichen.",
    "d.ui.sub": "Demodaten. Klicken Sie auf einen Screen, um ihn zu vergrössern.",
    "d.ui1": "Startseite", "d.ui2": "Unternehmen finden", "d.ui3": "Kreditanfrage", "d.ui4": "Unternehmensübersicht", "d.ui5": "Angebote im Vergleich",
    "d.lib.title": "Alles auf GitHub",
    "docs.en": "Alle Dokumente sind auf Englisch.",
    "docs.g1": "Überblick und Design",
    "docs.g2": "Architektursichten",
    "docs.g3": "Architekturentscheidungen (ADR)",
    "docs.repo": "Auf GitHub ansehen",

    "pp.body": `<p><b>Wer wir sind.</b> Archia ist ein Studierendenprojekt des FinTech Certificate Programme der Universität St. Gallen (HSG) und in Entwicklung. Sie erreichen uns über das Kontaktformular auf dieser Website.</p>
<p><b>Was wir erheben.</b> Nur was Sie uns senden: Ihre E-Mail-Adresse, wenn Sie abonnieren, und Name, E-Mail und Nachricht, wenn Sie uns schreiben. Wir nutzen diese Angaben nur für Neuigkeiten oder Antworten und verkaufen sie nie.</p>
<p><b>Wie Formulare gesendet werden.</b> Kontaktformular und Newsletter-Anmeldung werden über FormSubmit (formsubmit.co) in unser Postfach weitergeleitet; FormSubmit verarbeitet die Daten nur dafür.</p>
<p><b>Ihre Rechte.</b> Jederzeit abbestellbar. Nach dem Schweizer Datenschutzgesetz (DSG) können Sie Auskunft, Berichtigung oder Löschung verlangen.</p>
<p><b>Hosting.</b> Diese Website läuft auf GitHub Pages; GitHub kann technische Daten wie Ihre IP-Adresse protokollieren. Das Hintergrundfoto wird von Unsplash geladen, das dabei Ihre IP-Adresse erhält. Die Schriften werden von dieser Website geladen.</p>
<p><b>Kein Tracking.</b> Keine Cookies, keine Analyse. Ihre Sprachwahl bleibt nur in Ihrem Browser.</p>
<p class="muted">Stand: Dezember 2026</p>`,
  };
  const EN_MSG = {
    "nl.ok": "Thank you! We'll keep you posted.",
    "c.bad": "Please fill in every field and check the email address.",
    "c.sending": "Sending …",
    "c.ok": "Thank you! Your message reached us. We'll reply by email.",
    "c.fail": "That didn't work. Please try again in a moment.",
    "nl.bad": "Please enter a valid email address.",
    "nl.fail": "That didn't work. Please try again in a moment.",
    "ok.nl.title": "Subscription successful",
    "ok.nl.body": "Thank you! We'll let you know by email when the pilot opens.",
    "ok.c.title": "Message received",
    "ok.c.body": "Thank you! Your message has reached us. We'll reply by email.",
  };
  const ATTR = { en: { menu: "Menu", close: "Close", lang: "Language" }, de: { menu: "Menü", close: "Schliessen", lang: "Sprache" } };
  /* aria-label, placeholder and alt texts: data-i18n-attr="attribute|English|German" */
  const isDocs = document.body.classList.contains("docs");
  const TITLE = isDocs
    ? { en: "Documentation · Archia", de: "Dokumentation · Archia" }
    : { en: "Archia · Business loans, made simple and transparent", de: "Archia · Firmenkredite, einfach und transparent" };

  const en = new Map();
  let lang = "en";

  function apply(next) {
    lang = next === "de" ? "de" : "en";
    document.documentElement.lang = lang;
    document.title = TITLE[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (!en.has(el)) en.set(el, el.innerHTML.trim() || EN_EXTRA[k] || "");
      el.innerHTML = lang === "de" && DE[k] != null ? DE[k] : en.get(el);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((spec) => {
        const [attr, enText, deText] = spec.split("|");
        el.setAttribute(attr, lang === "de" ? deText : enText);
      });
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
