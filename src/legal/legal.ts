/**
 * Legal texts (Impressum, Datenschutzerklärung). Plain data, no React. The German text is binding; the English
 * text is a courtesy translation. Update both when the app starts to use analytics, ads, accounts or payments
 * (docs/legal.md).
 */

/** A section is its heading followed by its paragraphs. */
export type LegalSection = readonly [heading: string, ...paragraphs: string[]];
export interface LegalDoc {
  title: string;
  sections: LegalSection[];
}
const doc = (title: string, sections: LegalSection[]): LegalDoc => ({ title, sections });
export type LegalId = 'impressum' | 'datenschutz' | 'haftungsausschluss';

/**
 * Who runs this deployment. Build variables, never source: every fork supplies its own (docs/legal.md).
 * Read on each call so tests can stub them.
 */
export function operator() {
  const e = import.meta.env;
  const name = e.VITE_OPERATOR_NAME?.trim() ?? '';
  const street = e.VITE_OPERATOR_STREET?.trim() ?? '';
  const city = e.VITE_OPERATOR_CITY?.trim() ?? '';
  const email = e.VITE_OPERATOR_EMAIL?.trim() ?? '';
  // optional second contact channel next to the email (§ 5 DDG); only https links, so a typo can never become a javascript: URL
  const contact = e.VITE_OPERATOR_CONTACT_URL?.trim() ?? '';
  const contactUrl = /^https:\/\/\S+$/.test(contact) ? contact : '';
  return {
    name,
    street,
    city,
    email,
    contactUrl,
    configured: Boolean(name && street && city && email),
  };
}
type Operator = ReturnType<typeof operator>;

/** Extra Impressum line for the contact form, empty when none is configured. */
const contactForm = (o: Operator, label: string) =>
  o.contactUrl ? `\n${label}: ${o.contactUrl}` : '';

const impressumDe = (o: Operator) =>
  doc('Impressum', [
    ['Angaben gemäß § 5 DDG', `${o.name}\n${o.street}\n${o.city}\nDeutschland`],
    ['Kontakt', `E-Mail: ${o.email}${contactForm(o, 'Kontaktformular')}`],
    ['Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV', `${o.name}, ${o.street}, ${o.city}`],
    [
      'Bildnachweise',
      'Die Wortfotos stammen von Pixabay und stehen unter der Pixabay-Inhaltslizenz. Die Urheber der einzelnen Fotos sind auf der Seite „Image credits“ genannt.',
    ],
    [
      'Schriftarten',
      'Die App verwendet die Schriften Fredoka, Plus Jakarta Sans und Vazirmatn unter der SIL Open Font License 1.1. Urheberrechtsvermerke und Lizenztexte stehen auf der Seite „Image credits“.',
    ],
  ]);

const impressumEn = (o: Operator) =>
  doc('Legal notice (Impressum)', [
    ['Information according to § 5 DDG', `${o.name}\n${o.street}\n${o.city}\nGermany`],
    ['Contact', `Email: ${o.email}${contactForm(o, 'Contact form')}`],
    ['Responsible for the content according to § 18 (2) MStV', `${o.name}, ${o.street}, ${o.city}`],
    [
      'Image credits',
      'The word photos come from Pixabay and are used under the Pixabay Content License. The authors of the individual photos are named on the “Image credits” page.',
    ],
    [
      'Fonts',
      'The app uses the fonts Fredoka, Plus Jakarta Sans and Vazirmatn under the SIL Open Font License 1.1. Copyright notices and licence texts are on the “Image credits” page.',
    ],
  ]);

const datenschutzDe = (o: Operator) =>
  doc('Datenschutzerklärung', [
    [
      '1. Verantwortlicher',
      `Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) ist: ${o.name}, ${o.street}, ${o.city}, Deutschland, E-Mail: ${o.email}.`,
    ],
    [
      '2. Kurzfassung',
      'Lingoat benötigt kein Konto und setzt weder Tracking noch Analyse- oder Werbedienste ein. Ihr Lernfortschritt bleibt auf Ihrem Gerät. Personenbezogene Daten werden nur technisch bedingt beim Aufruf der Seite und, wenn Sie ein Problem melden, in dem dafür nötigen Umfang verarbeitet.',
    ],
    [
      '3. Hosting und Server-Logfiles (Cloudflare)',
      'Die Website wird bei Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (Cloudflare Workers und Cloudflare R2) betrieben. Beim Aufruf verarbeitet Cloudflare technisch notwendige Daten, insbesondere Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, den Browsertyp und die übertragene Datenmenge. Die Daten werden in Server- und Anwendungsprotokollen zur Sicherheit und zum stabilen Betrieb gespeichert.',
      'Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem sicheren und zuverlässigen Betrieb). Mit Cloudflare besteht ein Vertrag zur Auftragsverarbeitung. Eine Übermittlung in die USA stützt sich auf den Angemessenheitsbeschluss der EU-Kommission zum EU-US Data Privacy Framework und auf Standardvertragsklauseln. Die Schriftarten werden von unserem eigenen Server ausgeliefert; es werden keine Schriftarten von Google geladen.',
    ],
    [
      '4. Speicherung auf Ihrem Gerät (localStorage)',
      'Lingoat speichert Ihren Lernfortschritt (XP, Serie, Sterne, Fehler, Tagesziel) und Ihre Einstellungen (Design, Ton, Sprachausgabe) im localStorage Ihres Browsers. Diese Daten verlassen Ihr Gerät nicht und werden nicht an uns übertragen. Sie sind für die von Ihnen gewünschte Funktion der App unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG); eine Einwilligung ist daher nicht erforderlich. Sie können die Daten jederzeit im Profil zurücksetzen, exportieren oder über die Browsereinstellungen löschen.',
      'Wir verwenden keine Cookies zu Werbe- oder Analysezwecken.',
    ],
    [
      '5. „Problem melden“ (Cloudflare Turnstile und GitHub)',
      'Wenn Sie im Spiel „Problem melden“ öffnen, wird Cloudflare Turnstile von challenges.cloudflare.com geladen, um automatisierten Missbrauch zu verhindern. Dabei verarbeitet Cloudflare Ihre IP-Adresse und Browserdaten und kann Informationen auf Ihrem Gerät speichern oder abrufen; das ist für den von Ihnen ausdrücklich gewünschten Meldedienst erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Rechtsgrundlage der Verarbeitung ist Art. 6 Abs. 1 lit. f DSGVO. Ohne Öffnen des Dialogs wird Turnstile nicht geladen.',
      'Beim Absenden wird Ihre Meldung an unseren Server gesendet und dort automatisch als öffentliches „Issue“ im öffentlichen GitHub-Repository dieses Projekts angelegt (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). Die Meldung enthält die Art des Problems, Stufe, Einheit, Aktivität, Spiel, Element, App-Version und Ihre optionale Notiz (höchstens 200 Zeichen). Ihre IP-Adresse wird nicht an GitHub weitergegeben, sie dient nur der Missbrauchsabwehr und der Begrenzung der Anzahl von Meldungen. Bitte schreiben Sie keine personenbezogenen Daten in die Notiz: Sie ist für jedermann sichtbar. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO (Verbesserung der Inhalte); die Meldung ist freiwillig. Die Issues bleiben gespeichert, bis wir sie löschen.',
    ],
    [
      '6. Sprachausgabe',
      'Die Vorlesefunktion nutzt die Sprachausgabe Ihres Browsers oder Betriebssystems. Einige Browser verwenden dafür Online-Stimmen ihres Herstellers; dabei kann der vorzulesende Text an diesen übermittelt werden. Wir erhalten keine Daten.',
    ],
    [
      '7. Externe Links',
      'Links zu Pixabay und GitHub öffnen Seiten Dritter. Sobald Sie diese aufrufen, gilt deren Datenschutzerklärung.',
      ...(o.contactUrl
        ? [
            'Das im Impressum verlinkte Kontaktformular betreibt Online-Impressum (Clear-Media, Europaring 90, 53757 Sankt Augustin), der Dienst, der unsere Impressumsadresse bereitstellt. Wenn Sie es nutzen, verarbeitet der Anbieter Ihren Namen, Ihre E-Mail-Adresse und Ihre Nachricht und stellt sie uns zu; dafür gilt seine Datenschutzerklärung. Die Nutzung ist freiwillig, Sie können uns auch per E-Mail schreiben. Wir verarbeiten Ihre Nachricht nur, um sie zu beantworten (Art. 6 Abs. 1 lit. f DSGVO), und löschen sie, wenn die Anfrage erledigt ist und keine Aufbewahrungspflichten entgegenstehen.',
          ]
        : []),
    ],
    [
      '8. Ihre Rechte',
      'Sie haben das Recht auf Auskunft (Art. 15 DSGVO), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18), Datenübertragbarkeit (Art. 20) und Widerspruch gegen die Verarbeitung auf Grundlage berechtigter Interessen (Art. 21). Wenden Sie sich dazu an ' +
        o.email +
        '. Außerdem können Sie sich bei einer Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel bei der Berliner Beauftragten für Datenschutz und Informationsfreiheit, Alt-Moabit 59–61, 10555 Berlin.',
      'Die Bereitstellung personenbezogener Daten ist weder gesetzlich noch vertraglich vorgeschrieben. Eine automatisierte Entscheidungsfindung oder ein Profiling findet nicht statt.',
    ],
  ]);

const datenschutzEn = (o: Operator) =>
  doc('Privacy policy (Datenschutzerklärung)', [
    [
      '1. Controller',
      `The controller under the General Data Protection Regulation (GDPR) is: ${o.name}, ${o.street}, ${o.city}, Germany, email: ${o.email}.`,
    ],
    [
      '2. In short',
      'Lingoat needs no account and uses no tracking, analytics or advertising services. Your learning progress stays on your device. Personal data is processed only as technically necessary when you open the site and, if you report a problem, to the extent needed for that.',
    ],
    [
      '3. Hosting and server logs (Cloudflare)',
      'The website runs on Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA (Cloudflare Workers and Cloudflare R2). When you open it, Cloudflare processes technically necessary data, in particular your IP address, date and time, the requested address, the browser type and the amount of data sent. The data is kept in server and application logs for security and stable operation.',
      'The legal basis is Art. 6 (1) (f) GDPR (legitimate interest in secure and reliable operation). A data processing agreement exists with Cloudflare. Transfers to the USA rely on the European Commission’s adequacy decision for the EU-US Data Privacy Framework and on standard contractual clauses. Fonts are served from our own server; no Google fonts are loaded.',
    ],
    [
      '4. Storage on your device (localStorage)',
      'Lingoat stores your learning progress (XP, streak, stars, mistakes, daily goal) and your settings (theme, sound, speech) in your browser’s localStorage. This data does not leave your device and is not sent to us. It is strictly necessary for the app function you asked for (§ 25 (2) no. 2 TDDDG), so no consent is needed. You can reset or export it in the profile at any time, or delete it in your browser settings.',
      'We do not use cookies for advertising or analytics.',
    ],
    [
      '5. “Report a problem” (Cloudflare Turnstile and GitHub)',
      'When you open “Report a problem” in a game, Cloudflare Turnstile is loaded from challenges.cloudflare.com to prevent automated abuse. Cloudflare then processes your IP address and browser data and may store or read information on your device; this is necessary for the reporting service you explicitly asked for (§ 25 (2) no. 2 TDDDG). The legal basis is Art. 6 (1) (f) GDPR. Turnstile is not loaded unless you open the dialog.',
      'When you send the report, it goes to our server and is created automatically as a public issue in this project’s public GitHub repository (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA). The report contains the problem type, level, unit, activity, game, item, app version and your optional note (at most 200 characters). Your IP address is not passed to GitHub; it is used only to prevent abuse and limit the number of reports. Please do not write personal data in the note: everyone can read it. The legal basis is Art. 6 (1) (f) GDPR (improving the content); reporting is voluntary. Issues stay stored until we delete them.',
    ],
    [
      '6. Text to speech',
      'The read-aloud feature uses the speech synthesis of your browser or operating system. Some browsers use online voices of their vendor, in which case the text to be read may be sent to that vendor. We receive no data.',
    ],
    [
      '7. External links',
      'Links to Pixabay and GitHub open third-party sites. Their privacy policies apply once you visit them.',
      ...(o.contactUrl
        ? [
            'The contact form linked in the legal notice is run by Online-Impressum (Clear-Media, Europaring 90, 53757 Sankt Augustin), the service that provides our legal-notice address. If you use it, the provider processes your name, email address and message and passes them on to us; its privacy policy applies. Using it is voluntary; you can also email us. We process your message only to answer it (Art. 6 (1) (f) GDPR) and delete it once the request is dealt with, unless a retention duty applies.',
          ]
        : []),
    ],
    [
      '8. Your rights',
      `You have the right of access (Art. 15 GDPR), rectification (Art. 16), erasure (Art. 17), restriction of processing (Art. 18), data portability (Art. 20) and objection to processing based on legitimate interests (Art. 21). Contact ${o.email} for this. You may also lodge a complaint with a supervisory authority (Art. 77 GDPR), for example the Berlin Commissioner for Data Protection and Freedom of Information (Berliner Beauftragte für Datenschutz und Informationsfreiheit), Alt-Moabit 59–61, 10555 Berlin.`,
      'Providing personal data is neither legally nor contractually required. There is no automated decision-making or profiling.',
    ],
  ]);

/** Names no operator, so it shows even when the operator details are not configured. */
const HAFTUNG: { de: LegalDoc; en: LegalDoc } = {
  de: doc('Haftungsausschluss und KI-Hinweis', [
    [
      'Inhalte werden mit KI erstellt',
      'Die Lerninhalte von Lingoat (Wörter, Übersetzungen, Beispielsätze, Dialoge, Grammatikerklärungen, Hinweise und Aufgaben) werden mit Hilfe von künstlicher Intelligenz erstellt. Sie sind nicht durchgehend von Muttersprachlerinnen und Muttersprachlern oder anderen Fachleuten geprüft.',
    ],
    [
      'Fehler sind möglich',
      'KI-Inhalte können Fehler enthalten, zum Beispiel falsche oder unnatürliche Formulierungen, Rechtschreib- und Grammatikfehler, ungenaue Übersetzungen oder falsche Erklärungen. Wir übernehmen keine Gewähr für Richtigkeit, Vollständigkeit und Aktualität. Prüfen Sie Wichtiges in einem Wörterbuch, einem Lehrbuch oder mit einer Lehrkraft.',
    ],
    [
      'Nur zum Lernen',
      'Lingoat ersetzt weder einen Sprachkurs noch eine Prüfungsvorbereitung. Wir sichern weder Lernerfolg noch das Bestehen einer Prüfung oder den Erwerb eines Zertifikats zu. Die Zuordnung zu Niveaustufen (GER) ist eine Orientierung, keine offizielle Einstufung. Verwenden Sie Inhalte der App nicht ohne fachkundige Prüfung für Verträge, Behördenschreiben oder andere wichtige Zwecke.',
    ],
    [
      'Haftung',
      'Lingoat wird kostenlos angeboten. Wir haften nicht für Schäden, die aus der Nutzung der Inhalte oder dem Vertrauen auf sie entstehen, es sei denn, wir handeln vorsätzlich oder grob fahrlässig. Unberührt bleibt die Haftung für Schäden an Leben, Körper und Gesundheit, nach dem Produkthaftungsgesetz und in allen Fällen, in denen das Gesetz zwingend eine Haftung vorsieht. Für Inhalte externer Seiten, auf die wir verweisen, sind deren Betreiber verantwortlich.',
    ],
    [
      'Fehler gefunden?',
      'Öffnen Sie im Spiel „Problem melden“. So können wir den Fehler korrigieren.',
    ],
  ]),
  en: doc('Disclaimer and AI notice', [
    [
      'Content is created with AI',
      'The learning content of Lingoat (words, translations, example sentences, dialogues, grammar explanations, hints and exercises) is created with the help of artificial intelligence. It has not been consistently checked by native speakers or other experts.',
    ],
    [
      'Mistakes are possible',
      'AI content can contain mistakes, for example wrong or unnatural wording, spelling and grammar errors, inaccurate translations or wrong explanations. We give no warranty for correctness, completeness or up-to-dateness. Check anything important in a dictionary, a textbook or with a teacher.',
    ],
    [
      'For learning only',
      'Lingoat is no substitute for a language course or exam preparation. We do not promise learning success, passing an exam or earning a certificate. The assignment to CEFR levels is a guide, not an official placement. Do not use content from the app for contracts, letters to authorities or other important purposes without expert review.',
    ],
    [
      'Liability',
      'Lingoat is offered free of charge. We are not liable for damage arising from the use of, or reliance on, the content, unless we act intentionally or with gross negligence. Liability for injury to life, body or health, under the Product Liability Act, and in all cases where the law mandatorily provides for liability remains unaffected. The operators of external sites we link to are responsible for their own content.',
    ],
    ['Found a mistake?', 'Open “Report a problem” in a game. That is how we can fix it.'],
  ]),
};

const NOTICE: Record<'de' | 'en', LegalDoc> = {
  de: doc('Rechtliche Angaben fehlen', [
    [
      'Nicht konfiguriert',
      'Für diese Installation sind keine Betreiberangaben hinterlegt. Setzen Sie beim Build die Variablen VITE_OPERATOR_NAME, VITE_OPERATOR_STREET, VITE_OPERATOR_CITY und VITE_OPERATOR_EMAIL (siehe docs/legal.md) und prüfen Sie die Texte für Ihren Betrieb.',
    ],
  ]),
  en: doc('Legal details missing', [
    [
      'Not configured',
      'No operator details are set for this installation. Set the build variables VITE_OPERATOR_NAME, VITE_OPERATOR_STREET, VITE_OPERATOR_CITY and VITE_OPERATOR_EMAIL (see docs/legal.md) and review the texts for your own setup.',
    ],
  ]),
};

/** The documents for this deployment; a notice instead when the operator details are not configured. */
export function getLegal(id: LegalId): { de: LegalDoc; en: LegalDoc } {
  if (id === 'haftungsausschluss') return HAFTUNG;
  const o = operator();
  if (!o.configured) return NOTICE;
  return id === 'impressum'
    ? { de: impressumDe(o), en: impressumEn(o) }
    : { de: datenschutzDe(o), en: datenschutzEn(o) };
}
