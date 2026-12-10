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
    "hero.lead": "Ein Profil, mehrere Angebote. Vergleichen und das beste wählen.",
    "hero.cta": "Mehr erfahren",

    "how.title": "In vier Schritten zum besten Angebot",
    "how.s1": "Verbinden", "how.s1d": "Ihre Buchhaltung",
    "how.s2": "Profil", "how.s2d": "ein Standardprofil",
    "how.s3": "Angebote", "how.s3d": "Kreditgeber reichen Angebote ein",
    "how.s4": "Wählen", "how.s4d": "das beste Angebot",
    "how.c1": "Kostenlose Registrierung",
    "how.c2": "CHF 190 einmalig, für die Identitätsprüfung (KYC)",
    "how.c3": "Kreditgeber prüfen und zahlen aus, wir vermitteln nur",

    "why.title": "Nie mehr bei jeder Bank alles neu erklären",
    "why.old": "Der übliche Weg",
    "why.o1": "Von Bank zu Bank gehen",
    "why.o2": "Immer wieder alles erklären",
    "why.o3": "Kein Gefühl für einen fairen Zins",
    "why.o4": "Wochenlanges Hin und Her",
    "why.new": "Mit Archia",
    "why.n1": "Zahlen nur einmal erfassen",
    "why.n2": "Kreditgeber reichen Angebote ein",
    "why.n3": "Vergleichen und das beste Angebot wählen",
    "why.t1": "Kein Lowball-Angebot", "why.t1d": "Mehrere Angebote statt nur eines.",
    "why.t2": "Datenschutz zuerst", "why.t2d": "Sie entscheiden, wer Ihre Daten sieht.",
    "why.t3": "Schweizer Datenschutz", "why.t3d": "Ihre Daten bleiben in der Schweiz.",
    "why.t4": "Volle Transparenz", "why.t4d": "Vergleich nach Gesamtkosten, alle Gebühren inklusive.",
    "why.t5": "Neutrales Ranking", "why.t5d": "Gebühren ändern nie die Reihenfolge.",
    "why.t6": "Keine versteckten Kosten", "why.t6d": "Kostenlos dabei, CHF 190 einmalig.",

    "team.title": "Die Menschen hinter Archia",
    "team.sub": "FinTech Certificate Programme, Universität St. Gallen (HSG)",

    "contact.title": "Sprechen wir miteinander",
    "contact.sub": "Kreditgeber, Pilotunternehmen oder einfach neugierig? Senden Sie uns eine Nachricht, wir antworten per E-Mail.",
    "c.bad": "Bitte füllen Sie alle Felder aus und prüfen Sie die E-Mail-Adresse.",
    "c.sending": "Wird gesendet …",
    "c.ok": "Danke! Ihre Nachricht ist bei uns angekommen. Wir melden uns per E-Mail.",
    "c.fail": "Das hat nicht geklappt. Bitte versuchen Sie es nochmals.",
    "contact.name": "Name",
    "contact.email": "E-Mail",
    "contact.msg": "Nachricht",
    "contact.send": "Nachricht senden",

    "foot.privacy": "Datenschutzerklärung",

    "nl.title": "Bleiben Sie informiert",
    "nl.sub": "Wir bauen noch. Erfahren Sie als Erste, wenn der Pilot startet.",
    "nl.cta": "Abonnieren",
    "nl.fine": "Kein Spam. Jederzeit abbestellbar.",
    "nl.keep": "Oder weiterscrollen ↓",
    "nl.ok": "Danke! Wir halten Sie auf dem Laufenden.",
        "nl.bad": "Bitte geben Sie eine gültige E-Mail-Adresse ein.",
    "nl.fail": "Das hat nicht geklappt. Bitte versuchen Sie es nochmals.",

    /* documentation page */
    "d.back": "Zurück zur Startseite",
    "d.home": "Startseite",
    "d.nav.status": "Status",
    "d.nav.journey": "Kreditablauf",
    "d.nav.arch": "Architektur",
    "d.nav.ui": "UI und UX",
    "d.nav.lib": "Alle Dokumente",
    "d.st.title": "Wo wir stehen",
    "d.st1": "Läuft lokal", "d.st1a": "8 Services", "d.st1b": "Ganzer Kreditablauf", "d.st1c": "Web-App, 4 Rollen",
    "d.st2": "Simuliert", "d.st2a": "Handelsregister", "d.st2b": "Datenquellen ausser bexio", "d.st2c": "Marktsimulation",
    "d.st3": "Noch nicht getestet", "d.st3a": "bexio live", "d.st3b": "Zahlung, ID-Prüfung",
    "d.st4": "Vor echten Daten", "d.st4a": "KI-Datenvertrag", "d.st4b": "Prüfung der Hosting-Region",
    "d.jr.title": "Von den Daten zur Auszahlung",
    "d.j1": "Verbinden", "d.j2": "Bewerten", "d.j3": "Anfragen", "d.j4": "Angebote", "d.j5": "Freischalten", "d.j6": "Auszahlung",
    "d.j7": "14 Tage", "d.j7d": "um Probleme zu melden",
    "d.who1": "Unternehmen: Schritte 1 bis 5", "d.who2": "Kreditgeber: Angebot und Auszahlung",
    "d.ar.title": "Acht Services, eine Web-App",
    "d.s1": "Konten, Rollen", "d.s2": "Importe", "d.s3": "Bewertung", "d.s4": "Matching, Angebote", "d.s5": "Gebühren, Zahlung",
    "d.s6": "KI-Assistent", "d.s7": "Hinweise", "d.s8": "fälschungssicheres Protokoll",
    "docs.broker": "Message Broker",
    "docs.key": "Tauscht Ereignisse über den Broker aus",
    "d.props": "Eingebaute Sicherungen",
    "d.p1": "Datenbank pro Service", "d.p2": "Row-Level-Security", "d.p3": "Outbox und Inbox", "d.p4": "Exakte Dezimalzahlen", "d.p5": "Verträge in der CI geprüft",
    "d.stack": "Tech-Stack",
    "d.ui.title": "Wie die App aussieht und warum",
    "d.brand": "Marke", "d.titles": "Titel", "d.body": "Fliesstext",
    "d.ux": "UX-Prinzipien (Don Norman)", "d.screens": "Screens",
    "d.pr1": "Sichtbarkeit", "d.pr1d": "Sie sehen immer, wo Sie sind: Schritt 2 von 3, ein Fortschrittsbalken, Zurück oben.",
    "d.pr2": "Feedback", "d.pr2d": "Auswahlen erhalten ein Häkchen, Buttons zeigen einen Spinner, Speichern wird bestätigt.",
    "d.pr3": "Einschränkungen", "d.pr3d": "Weiter bleibt aus, bis ein Schritt gültig ist. Beträge formatieren sich selbst.",
    "d.pr4": "Mapping", "d.pr4d": "Zurück links, Weiter rechts, in jedem Schritt.",
    "d.pr5": "Konsistenz", "d.pr5d": "Eine Karte, ein Header, dieselben Buttons in jedem Ablauf.",
    "d.pr6": "Affordanz", "d.pr6d": "Links sind unterstrichen, Karten heben sich beim Überfahren, die Ablagezone ist gestrichelt.",
    "d.pr7": "Fehlervermeidung", "d.pr7d": "Handelsregister-Suche statt Tippen, Prüfung beim Eingeben, Speichern und beenden.",
    "d.pr8": "Wiedererkennen statt Erinnern", "d.pr8d": "Ein paar Buchstaben tippen, das Unternehmen aus der Liste wählen.",
    "d.pr9": "Mentales Modell", "d.pr9d": "Die Screens folgen der echten Arbeitsreihenfolge: Unternehmen, Login, Betrag, Zahlen, Senden.",
    "d.ui.sub": "Demodaten. Zum Vergrössern auf einen Screen klicken.",
    "d.ui1": "Startseite", "d.ui2": "Unternehmen finden", "d.ui3": "Kreditanfrage", "d.ui4": "Übersicht Unternehmen", "d.ui5": "Angebote im Vergleich",
    "d.lib.title": "Alles auf GitHub",
    "docs.en": "Alle Dokumente sind auf Englisch.",
    "docs.g1": "Überblick und Design",
    "docs.g2": "Architektursichten",
    "docs.g3": "Architekturentscheidungen (ADR)",
    "docs.g4": "Lokal ausführen",
    "docs.repo": "Auf GitHub ansehen",

    "pp.body": `<p><b>Wer wir sind.</b> Archia ist ein Studierendenprojekt des FinTech Certificate Programme der Universität St. Gallen (HSG) und in Entwicklung. Sie erreichen uns über das Kontaktformular auf dieser Website.</p>
<p><b>Was wir erheben.</b> Nur was Sie uns senden: Ihre E-Mail-Adresse, wenn Sie abonnieren, und Name, E-Mail und Nachricht, wenn Sie uns schreiben. Wir nutzen das nur für Neuigkeiten oder Antworten. Wir verkaufen nichts.</p>
<p><b>Wie Formulare gesendet werden.</b> Kontaktformular und Newsletter-Anmeldung werden über FormSubmit (formsubmit.co) in unser Postfach weitergeleitet; FormSubmit verarbeitet die Daten nur dafür.</p>
<p><b>Ihre Rechte.</b> Jederzeit abbestellbar. Nach dem Schweizer Datenschutzgesetz (revDSG) können Sie Auskunft, Berichtigung oder Löschung verlangen.</p>
<p><b>Hosting.</b> Diese Website läuft auf GitHub Pages; GitHub kann technische Daten wie Ihre IP-Adresse protokollieren. Das Hintergrundfoto lädt von Unsplash, das Ihre IP-Adresse erhält. Die Schriften kommen von dieser Website.</p>
<p><b>Kein Tracking.</b> Keine Cookies, keine Analyse. Ihre Sprachwahl bleibt nur in Ihrem Browser.</p>
<p class="muted">Stand: Dezember 2026</p>`,
  };
  const EN_MSG = {
    "nl.ok": "Thank you! We'll keep you posted.",
    "c.bad": "Please fill in every field and check the email address.",
    "c.sending": "Sending …",
    "c.ok": "Thank you! Your message reached us. We'll reply by email.",
    "c.fail": "That didn't work. Please try again.",
    "nl.bad": "Please enter a valid email address.",
    "nl.fail": "That didn't work. Please try again.",
  };
  const ATTR = { en: { menu: "Menu", close: "Close", lang: "Language" }, de: { menu: "Menü", close: "Schliessen", lang: "Sprache" } };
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
