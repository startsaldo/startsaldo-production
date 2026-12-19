import { shareMeta } from "@/components/structured-data";
import type { Lang } from "@/components/home-copy";
import { gmbhCopy } from "@/components/gmbh-copy";
import { einzelfirmaCopy } from "@/components/einzelfirma-copy";
import { payrollCopy } from "@/components/payroll-page";

export type ServiceSlug = "gmbh" | "einzelfirma" | "finanzbuchhaltung" | "lohnbuchhaltung" | "mwst" | "steuern" | "jahresabschluss" | "krypto" | "startups" | "schwyz" | "zug" | "hoefe" | "zuerich" | "luzern" | "aargau" | "st-gallen" | "bern" | "basel";
export type Person = "sarah" | "audelia" | "daniel";

/** Full years since a start month; keeps experience statements current without manual edits. */
export const yearsSince = (year: number, month: number, now: Date = new Date()) => now.getFullYear() - year - (now.getMonth() + 1 < month ? 1 : 0);
/** Audelia has worked in crypto and finance since September 2015. */
export const audeliaYears = (now?: Date) => yearsSince(2015, 9, now);

export type GmbhBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "link"; slug: ServiceSlug; label: string };

export type ServiceCopy = {
  intro?: string[];
  sections?: { title: string; blocks: GmbhBlock[] }[];
  menu: string;
  title: string;
  titleAccent: string;
  sub: string;
  points?: string[];
  blocksTitle: string;
  blocks: { title: string; description?: string; source?: { label: string; href: string }; items: string[] }[];
  taskTable?: { title: string; headers: [string, string]; rows: [string, string][]; note: string };
  processTitle: string;
  process: [string, string][];
  people: Person[];
  personText: string;
  faqTitle: string;
  faq: [string, string][];
  faqGuide?: { question: string; slug: string; label: string };
  faqDetails?: Record<string, { table?: { headers: [string, string]; rows: [string, string][] }; items?: string[]; guides?: { slug: string; label: string }[]; serviceLinks?: { slug: ServiceSlug; label: string }[] }>;
  faqSources?: { label: string; href: string }[];
  endTitle: string;
  endSub: string;
  metaTitle: string;
  metaDesc: string;
  /** Optional extra section (used by the start-ups page). */
  checklist?: { title: string; sub: string; items: string[] };
  /** Optional cost overview below the service cards (used by the formation page). */
  costs?: { title: string; sub: string; headers: string[]; rows: string[][]; notes: string[]; footnote: string };
};

/** Route paths per page and language. Kept literal so Link stays type-safe. */
export const servicePaths = {
  gmbh: { de: "/buchhaltung-gmbh", en: "/en/gmbh-accounting" },
  einzelfirma: { de: "/buchhaltung-einzelfirma", en: "/en/sole-proprietor-accounting" },
  finanzbuchhaltung: { de: "/finanzbuchhaltung", en: "/en/accounting" },
  lohnbuchhaltung: { de: "/lohnbuchhaltung", en: "/en/payroll" },
  mwst: { de: "/mwst", en: "/en/vat" },
  steuern: { de: "/steuern", en: "/en/tax" },
  jahresabschluss: { de: "/jahresabschluss", en: "/en/annual-accounts" },
  krypto: { de: "/krypto", en: "/en/crypto" },
  startups: { de: "/gruendung-startups", en: "/en/formation-startups" },
  schwyz: { de: "/buchhaltung-schwyz", en: "/en/accounting-schwyz" },
  zug: { de: "/buchhaltung-zug", en: "/en/accounting-zug" },
  hoefe: { de: "/buchhaltung-ausserschwyz", en: "/en/accounting-ausserschwyz" },
  zuerich: { de: "/buchhaltung-zuerich", en: "/en/accounting-zurich" },
  luzern: { de: "/buchhaltung-luzern", en: "/en/accounting-lucerne" },
  "aargau": { de: "/buchhaltung-aargau", en: "/en/accounting-aargau" },
  "st-gallen": { de: "/buchhaltung-st-gallen", en: "/en/accounting-st-gallen" },
  "bern": { de: "/buchhaltung-bern", en: "/en/accounting-bern" },
  "basel": { de: "/buchhaltung-basel", en: "/en/accounting-basel" },

} as const;

export const serviceOrder: ServiceSlug[] = ["gmbh", "einzelfirma", "finanzbuchhaltung", "lohnbuchhaltung", "mwst", "steuern", "jahresabschluss", "krypto", "startups", "schwyz", "zug", "hoefe", "zuerich", "luzern", "aargau", "st-gallen", "bern", "basel"];
/** Region pages: footer shows them as one compact line. */
export const regionOrder: ServiceSlug[] = ["schwyz", "zug", "hoefe", "zuerich", "luzern", "aargau", "st-gallen", "bern", "basel"];
/** Header menu: core services and formation; target groups and regions stay out. */
export const navOrder: ServiceSlug[] = serviceOrder.filter((s) => s !== "gmbh" && s !== "einzelfirma" && !regionOrder.includes(s));

const stdProcess = {
  de: [
    ["Erstgespräch", "Wir lernen Ihr Unternehmen, Ihre Abläufe und Ihre Fragen kennen."],
    ["Übernahme", "Wir übernehmen Ihre Unterlagen und richten alles sauber ein."],
    ["Laufend", "Sie senden uns Belege und Informationen über einen sicheren Proton-Freigabelink. Wir erledigen den Rest."],
    ["Termine im Griff", "Fristen behalten wir im Blick und melden uns rechtzeitig bei Ihnen."],
  ] as [string, string][],
  en: [
    ["Initial meeting", "We get to know your business, your processes and your questions."],
    ["Onboarding", "We take over your documents and set everything up properly."],
    ["Ongoing", "You send us receipts and information via a secure Proton share link. We do the rest."],
    ["Deadlines covered", "We keep track of deadlines and get in touch with you in good time."],
  ] as [string, string][],
};

const de = {
  processTitle: "So läuft die Zusammenarbeit",
  blocksTitle: "Was wir für Sie übernehmen",
};
const en = {
  processTitle: "How we work together",
  blocksTitle: "What we take care of",
};

export const services: Record<ServiceSlug, Record<Lang, ServiceCopy>> = {
  gmbh: gmbhCopy,
  einzelfirma: einzelfirmaCopy,
  finanzbuchhaltung: {
    de: {
      ...de,
      menu: "Finanzbuchhaltung",
      title: "Finanzbuchhaltung für Schweizer KMU und Start-ups",
      titleAccent: "Sauber gebucht, klar erklärt.",
      sub: "Von den laufenden Belegen bis zur Bankabstimmung.",
      points: [
        "Abgestimmte Konten und eine nachvollziehbare Übersicht über offene Kunden- und Lieferantenrechnungen.",
        "Bilanz und Erfolgsrechnung zeigen Ihnen, wo Ihr Unternehmen steht; aktuelle Auswertungen erhalten Sie auf Anfrage.",
        "Sie stellen Belege bereit, beantworten Rückfragen zu Geschäftsfällen und behalten Ihre Unternehmensentscheidungen in der Hand.",
        "Wir übernehmen die vereinbarten Buchungen, Kontenabstimmungen und Abschlüsse. Die Aufgabenteilung klären wir im Erstgespräch.",
      ],
      blocks: [
        { title: "Laufende Buchhaltung", items: ["Erfassung Ihrer Geschäftsfälle", "Bank- und Kontenabstimmungen", "Kassabuch und Spesen", "Digitale Ablage Ihrer Belege", "Verbuchung Ihrer Krypto-Transaktionen"] },
        { title: "Debitoren und Kreditoren", items: ["Verbuchung von Kunden- und Lieferantenrechnungen", "Übersicht über offene Posten", "Vorbereitung von Zahlungen", "Abstimmung der Konten"] },
        { title: "Abschlüsse", items: ["Monats- und Quartalsabschlüsse", "Jahresabschluss", "Abgrenzungen und Rückstellungen", "Übersichtliche Auswertungen"] },
        { title: "Aus einer Hand", items: ["MWST-Abrechnungen", "Steuererklärung Ihres Unternehmens", "Abstimmung mit der Lohnbuchhaltung", "Feste Ansprechpartnerin"] },
      ],
      process: stdProcess.de,
      people: ["audelia"],
      personText: "Audelia ist Sachbearbeiterin Rechnungswesen und bringt {audeliaYears} Jahre Erfahrung im Finanz- und Kryptosektor mit. Sie haben eine feste Ansprechpartnerin, die Ihre Zahlen kennt, Fragen verständlich beantwortet und den Austausch von Belegen so einfach wie möglich macht.",
      faqTitle: "Häufige Fragen zur Finanzbuchhaltung",
      faq: [
        ["Wie übermittle ich meine Belege?", "Am besten verschlüsselt über Proton – wir richten Ihnen den Zugang im Erstgespräch ein. Einzelne Belege ohne sensible Personaldaten können Sie uns auch per E-Mail senden."],
        ["Kann ich nur einen Teil auslagern?", "Ja. Sie können die ganze Buchhaltung oder einzelne Aufgaben an uns übergeben."],
      ],
      endTitle: "Bereit, die Buchhaltung abzugeben?",
      endSub: "Erzählen Sie uns in einem kostenlosen und unverbindlichen Gespräch, wie Ihr Unternehmen aufgestellt ist.",
      metaTitle: "Finanzbuchhaltung für Schweizer KMU und Start-ups | StartSaldo",
      metaDesc: "Laufende Buchhaltung, Debitoren, Kreditoren und Abschlüsse für KMU – Einzelfirmen, GmbHs und Start-ups. Persönlich betreut von StartSaldo.",
    },
    en: {
      ...en,
      menu: "Financial accounting",
      title: "Financial accounting for Swiss SMEs and start-ups",
      titleAccent: "Booked properly, explained clearly.",
      sub: "From day-to-day bookkeeping to bank reconciliations.",
      points: [
        "Reconciled accounts and a clear overview of outstanding customer and supplier invoices.",
        "Your balance sheet and income statement show where your business stands; up-to-date reports are available on request.",
        "You provide supporting documents, answer questions about business transactions and retain control of business decisions.",
        "We handle the agreed transaction postings, account reconciliations and closings. We clarify the division of tasks in the initial meeting.",
      ],
      blocks: [
        { title: "Ongoing bookkeeping", items: ["Posting your business transactions", "Bank and account reconciliations", "Cash book and expenses", "Digital filing of your supporting documents", "Recording crypto transactions"] },
        { title: "Accounts receivable and payable", items: ["Posting customer and supplier invoices", "Overview of outstanding invoices", "Preparing payments", "Account reconciliation"] },
        { title: "Closings", items: ["Monthly and quarterly closings", "Annual accounts", "Accruals and provisions", "Clear reports"] },
        { title: "All from one source", items: ["VAT returns", "Your company's tax return", "Reconciliation with payroll", "One fixed contact person"] },
      ],
      process: stdProcess.en,
      people: ["audelia"],
      personText: "Audelia is a trained accounting clerk with {audeliaYears} years of experience in finance and crypto. You have one fixed contact person who knows your figures, answers questions clearly and makes exchanging receipts as easy as possible.",
      faqTitle: "Frequently asked questions on accounting",
      faq: [
        ["How do I send my receipts?", "Ideally encrypted via Proton – we set up your access in the initial meeting. You can also send individual receipts without sensitive employee data by email."],
        ["Can I outsource only part of it?", "Yes. You can hand over all of your accounting or individual tasks."],
      ],
      endTitle: "Ready to hand over your accounting?",
      endSub: "Tell us about your business in a free, no-obligation conversation.",
      metaTitle: "Financial accounting for Swiss SMEs and start-ups | StartSaldo",
      metaDesc: "Bookkeeping, receivables, payables and closings for Swiss SMEs – sole proprietors, GmbHs and start-ups. Personally handled by StartSaldo.",
    },
  },
  lohnbuchhaltung: {
    de: {
      ...payrollCopy.de,
      menu: "Lohnbuchhaltung",
      blocks: payrollCopy.de.blocks.map((b) => ({ ...b, items: [...b.items] })),
      process: payrollCopy.de.process.map(([a, b]) => [a, b] as [string, string]),
      faq: payrollCopy.de.faq.map(([a, b]) => [a, b] as [string, string]),
      people: ["sarah"],
      faqGuide: { question: "Lohnt sich eine externe Lohnbuchhaltung auch für Kleinunternehmen?", slug: "lohnbuchhaltung-auslagern-kleinunternehmen", label: "Ratgeber: Lohnbuchhaltung auslagern" },
      faqDetails: { "Übernehmen Sie auch die Finanzbuchhaltung?": { serviceLinks: [{ slug: "finanzbuchhaltung", label: "Mehr zur Finanzbuchhaltung" }] } },
      metaTitle: "Lohnbuchhaltung für Schweizer KMU & Kleinbetriebe | StartSaldo",
      metaDesc: "Externe Lohnbuchhaltung für Kleinunternehmen, KMU und Start-ups: Lohnabrechnung, Sozialversicherungen, Quellensteuer und Lohnausweise. Persönlich betreut.",
    },
    en: {
      ...payrollCopy.en,
      menu: "Payroll",
      blocks: payrollCopy.en.blocks.map((b) => ({ ...b, items: [...b.items] })),
      process: payrollCopy.en.process.map(([a, b]) => [a, b] as [string, string]),
      faq: payrollCopy.en.faq.map(([a, b]) => [a, b] as [string, string]),
      people: ["sarah"],
      faqGuide: { question: "Is payroll outsourcing worthwhile for small businesses?", slug: "lohnbuchhaltung-auslagern-kleinunternehmen", label: "Guide: Payroll outsourcing in Switzerland" },
      faqDetails: { "Do you also do financial accounting?": { serviceLinks: [{ slug: "finanzbuchhaltung", label: "More about financial accounting" }] } },
      metaTitle: "Swiss payroll outsourcing for SMEs and start-ups | StartSaldo",
      metaDesc: "Outsource your Swiss payroll: monthly payslips, social insurance, withholding tax and salary certificates for SMEs and start-ups. Handled personally.",
    },
  },
  mwst: {
    de: {
      ...de,
      menu: "MWST",
      title: "MWST-Abrechnung für Schweizer KMU und Start-ups",
      titleAccent: "Fristgerecht und nachvollziehbar.",
      sub: "Von der Anmeldung bis zur periodischen Abrechnung mit der ESTV.",
      blocks: [
        { title: "Anmeldung und Abklärung", items: ["Abklärung der MWST-Pflicht", "Anmeldung bei der ESTV", "Wahl der Abrechnungsmethode", "Effektive Methode oder Saldosteuersatz"] },
        { title: "Periodische Abrechnung", items: ["Erstellung der MWST-Abrechnung", "Einreichung innert Frist", "Korrekte Berücksichtigung der Vorsteuer je nach Abrechnungsmethode", "Abstimmung mit der Buchhaltung"] },
        { title: "Jahresabstimmung", items: ["Umsatzabstimmung", "Korrekturen und Berichtigungen", "Vorbereitung auf Kontrollen", "Saubere Dokumentation"] },
        { title: "Beratung im Alltag", items: ["Fragen zu Steuersätzen", "Rechnungen mit korrekten Angaben", "Leistungen ins Ausland", "Verständliche Antworten"] },
      ],
      process: stdProcess.de,
      people: ["audelia"],
      personText: "Audelia ist Sachbearbeiterin Rechnungswesen mit {audeliaYears} Jahren Erfahrung im Finanzsektor. Bei MWST-Fragen müssen Sie nicht lange suchen: Ihre Ansprechpartnerin kennt Ihre Buchhaltung und sorgt dafür, dass die Abrechnung stimmt.",
      faqTitle: "Häufige Fragen zur MWST",
      faq: [
        ["Wann wird ein Unternehmen mehrwertsteuerpflichtig?", "Schweizer Unternehmen werden grundsätzlich ab einem massgebenden weltweiten Jahresumsatz von CHF 100'000 mehrwertsteuerpflichtig.\n\nDabei zählen nicht nur steuerbare Umsätze in der Schweiz, sondern auch steuerbefreite Leistungen wie Warenexporte sowie Auslandumsätze, die bei einer Erbringung in der Schweiz steuerbar wären.\n\nVon der Steuer ausgenommene Leistungen sowie Nicht-Entgelte, beispielsweise Spenden oder Subventionen, werden bei der Berechnung der Umsatzgrenze grundsätzlich nicht berücksichtigt."],
        ["Welche MWST-Abrechnungsmethode ist sinnvoll?", "Unternehmen können unter bestimmten Voraussetzungen zwischen der effektiven Abrechnungsmethode und der Saldosteuersatzmethode wählen.\n\nBei der effektiven Methode wird die geschuldete Mehrwertsteuer unter Berücksichtigung der abzugsberechtigten Vorsteuer berechnet.\n\nBei der Saldosteuersatzmethode wird der steuerbare Umsatz inklusive MWST mit einem von der ESTV bewilligten, branchenabhängigen Saldosteuersatz multipliziert. Die Vorsteuer wird dabei grundsätzlich nicht separat abgezogen.\n\nWichtig: Der Saldosteuersatz ist nicht der Steuersatz, der auf Kundenrechnungen ausgewiesen wird. Auf diesen gelten weiterhin die gesetzlichen MWST-Sätze.\n\nWelche Methode sich für Ihr Unternehmen besser eignet, hängt unter anderem von Ihrer Tätigkeit, Ihren Ausgaben und geplanten Investitionen ab."],
        ["Welche Fristen gelten bei der MWST-Abrechnung?", "Je nach Abrechnungsmethode und bewilligter Abrechnungsperiode gelten unterschiedliche Fristen:\n\nDie MWST-Abrechnung muss grundsätzlich innerhalb von 60 Tagen nach Ablauf der Abrechnungsperiode eingereicht und die geschuldete Steuer bezahlt werden.\n\nSeit dem 1. Januar 2025 ist unter bestimmten Voraussetzungen auch eine jährliche MWST-Abrechnung möglich. Während des Jahres sind dabei Ratenzahlungen zu leisten.\n\nZusätzlich müssen die eingereichten MWST-Abrechnungen im Rahmen des Jahresabschlusses überprüft und festgestellte Fehler fristgerecht korrigiert werden."],
        ["Was gilt bei Geschäften mit dem Ausland?", "Bei Auslandgeschäften kommt es darauf an, welche Leistung erbracht oder bezogen wird und wo sich der mehrwertsteuerrechtliche Leistungsort befindet.\n\nWarenexporte können bei entsprechendem Nachweis von der Schweizer Mehrwertsteuer befreit sein. Bei Dienstleistungen an ausländische Kunden ist der Leistungsort entscheidend.\n\nAuch der Bezug von Dienstleistungen aus dem Ausland kann steuerliche Folgen haben. Dazu gehören beispielsweise Software-Abonnemente, Online-Werbung oder Beratungsleistungen, bei denen unter bestimmten Voraussetzungen Bezugsteuer anfällt.\n\nFür nicht MWST-registrierte Unternehmen kann eine Bezugsteuerpflicht entstehen, wenn entsprechende Leistungen im Wert von mehr als CHF 10'000 pro Kalenderjahr bezogen werden."],
        ["Lohnt sich eine freiwillige MWST-Anmeldung?", "Auch Unternehmen, welche die Umsatzgrenze von CHF 100'000 noch nicht erreichen, können sich freiwillig der Mehrwertsteuerpflicht unterstellen.\n\nDies kann insbesondere bei hohen Anfangsinvestitionen, überwiegend geschäftlichen Kunden oder geplantem Unternehmenswachstum sinnvoll sein.\n\nDem möglichen Vorsteuerabzug stehen jedoch zusätzliche administrative Aufgaben und Abrechnungspflichten gegenüber.\n\nOb sich eine freiwillige Anmeldung lohnt, sollte deshalb individuell geprüft werden."],
        ["Welche Fehler sollten bei der MWST-Abrechnung vermieden werden?", "Eine sorgfältig geführte Finanzbuchhaltung erleichtert die MWST-Abrechnung und hilft, nachträgliche Korrekturen zu vermeiden."],
        ["Können Sie nur die MWST übernehmen?", "Ja. Sie können die MWST-Abrechnung einzeln oder zusammen mit der Buchhaltung an uns übergeben."],
      ],
      faqDetails: {"Welche Fristen gelten bei der MWST-Abrechnung?": {"table": {"headers": ["Abrechnungsmethode", "Übliche Abrechnungsperiode"], "rows": [["Effektive Methode", "Quartalsweise"], ["Saldosteuersatzmethode", "Halbjährlich"], ["Jährliche Abrechnung", "Auf Antrag und unter bestimmten Voraussetzungen"]]}}, "Welche Fehler sollten bei der MWST-Abrechnung vermieden werden?": {"items": ["Die massgebende Umsatzgrenze wird zu spät erkannt.", "Geschäftsfälle werden mit falschen MWST-Sätzen verbucht.", "Die Bezugsteuer auf ausländischen Dienstleistungen wird vergessen.", "Vorsteuern werden zu Unrecht oder nicht vollständig berücksichtigt.", "Auslandumsätze werden falsch deklariert.", "Private und geschäftliche Ausgaben werden nicht korrekt abgegrenzt.", "Abrechnungs- und Zahlungsfristen werden versäumt.", "Die jährliche MWST-Abstimmung wird nicht durchgeführt."]}},
      faqSources: [{"label": "ESTV – MWST-Steuerpflicht", "href": "https://www.estv.admin.ch/de/mwst-steuerpflicht"}, {"label": "ESTV – Saldosteuersätze und Pauschalsteuersätze", "href": "https://www.estv.admin.ch/de/mwst-saldosteuersaetze-pauschalsteuersaetze"}, {"label": "ESTV – Bezugsteuer", "href": "https://www.estv.admin.ch/de/steuerpflicht-bezugsteuer-mwst"}, {"label": "ESTV – Jahresabstimmung", "href": "https://www.estv.admin.ch/de/mwst-jahresabstimmung"}, {"label": "ESTV – Jährliche Abrechnung seit 2025", "href": "https://www.estv.admin.ch/de/mwst-jaehrliche-abrechnung-2025"}, {"label": "ESTV – Fristen und Fristverlängerung", "href": "https://www.estv.admin.ch/de/mwst-fristverlaengerung-einreichung-abrechnung"}],
      endTitle: "MWST abgeben und Ruhe haben?",
      endSub: "Wir schauen gemeinsam, was Ihr Unternehmen braucht.",
      metaTitle: "MWST-Abrechnung für Schweizer KMU und Start-ups | StartSaldo",
      metaDesc: "MWST-Anmeldung und Abrechnung mit der ESTV für Schweizer KMU – Einzelfirmen, GmbHs und Start-ups. Persönlich betreut, mit passender Abrechnungsmethode.",
    },
    en: {
      ...en,
      menu: "VAT",
      title: "VAT returns for Swiss SMEs and start-ups",
      titleAccent: "Accurate, timely and transparent.",
      sub: "From registration to periodic returns with the Federal Tax Administration.",
      blocks: [
        { title: "Registration and assessment", items: ["Checking whether you are liable for VAT", "Registration with the FTA", "Choice of settlement method", "Effective method or net tax rate"] },
        { title: "Periodic returns", items: ["Preparing the VAT return", "Filing on time", "Correct treatment of input tax according to the applicable accounting method", "Reconciliation with accounting"] },
        { title: "Annual reconciliation", items: ["Turnover reconciliation", "Corrections and adjustments", "Preparation for audits", "Clean documentation"] },
        { title: "Everyday advice", items: ["Questions on tax rates", "Invoices with correct details", "Services abroad", "Clear answers"] },
      ],
      process: stdProcess.en,
      people: ["audelia"],
      personText: "Audelia is a trained accounting clerk with {audeliaYears} years of experience in the financial sector. You don't have to search long for answers on VAT: your contact person knows your accounts and makes sure the return is correct.",
      faqTitle: "Frequently asked questions on VAT",
      faq: [
        ["When does a company become liable for VAT?", "Swiss companies generally become liable for VAT once their relevant worldwide annual turnover reaches CHF 100,000.\n\nThis includes not only taxable turnover in Switzerland, but also tax-exempt supplies such as exports of goods and turnover abroad that would be taxable if the supplies were made in Switzerland.\n\nSupplies excluded from VAT and amounts received that are not consideration for a supply, such as donations or subsidies, are generally not included when calculating the turnover threshold."],
        ["Which VAT accounting method is suitable?", "Subject to certain conditions, companies can choose between the effective accounting method and the net tax rate method.\n\nUnder the effective method, VAT due is calculated taking deductible input tax into account.\n\nUnder the net tax rate method, taxable turnover including VAT is multiplied by an industry-specific net tax rate approved by the Federal Tax Administration (FTA). Input tax is generally not deducted separately.\n\nImportant: The net tax rate is not the VAT rate shown on customer invoices. The statutory VAT rates continue to apply to those invoices.\n\nWhich method is more suitable for your company depends, among other things, on your activities, expenses and planned investments."],
        ["What deadlines apply to VAT returns?", "Different deadlines apply depending on the accounting method and the approved reporting period:\n\nThe VAT return must generally be filed and the tax due paid within 60 days of the end of the reporting period.\n\nSince 1 January 2025, annual VAT reporting has also been possible under certain conditions. Instalments must be paid during the year.\n\nIn addition, submitted VAT returns must be reviewed as part of the year-end closing process and any errors identified must be corrected within the applicable deadlines."],
        ["What applies to transactions with foreign countries?", "For cross-border transactions, the VAT treatment depends on the supply made or received and its place of supply for VAT purposes.\n\nExports of goods may be exempt from Swiss VAT if the relevant evidence is available. For services provided to foreign customers, the place of supply is decisive.\n\nReceiving services from abroad can also have tax consequences. Examples include software subscriptions, online advertising or consultancy services, which may be subject to acquisition tax under certain conditions.\n\nCompanies that are not registered for VAT may become liable for acquisition tax if they receive relevant services worth more than CHF 10,000 per calendar year."],
        ["Is voluntary VAT registration worthwhile?", "Companies that have not yet reached the turnover threshold of CHF 100,000 can also voluntarily register for VAT.\n\nThis may be worthwhile, particularly with high initial investments, predominantly business customers or planned company growth.\n\nHowever, potential input tax deductions come with additional administrative tasks and reporting obligations.\n\nWhether voluntary registration is worthwhile should therefore be assessed individually."],
        ["Which errors should be avoided when preparing VAT returns?", "Carefully maintained financial accounts make VAT reporting easier and help avoid subsequent corrections."],
        ["Can you take over VAT only?", "Yes. You can hand over the VAT return on its own or together with your accounting."],
      ],
      faqDetails: {"What deadlines apply to VAT returns?": {"table": {"headers": ["Accounting method", "Usual reporting period"], "rows": [["Effective method", "Quarterly"], ["Net tax rate method", "Half-yearly"], ["Annual reporting", "On application and subject to certain conditions"]]}}, "Which errors should be avoided when preparing VAT returns?": {"items": ["The relevant turnover threshold is recognised too late.", "Transactions are booked using incorrect VAT rates.", "Acquisition tax on services from abroad is overlooked.", "Input tax is deducted incorrectly or not fully taken into account.", "Turnover abroad is declared incorrectly.", "Private and business expenses are not properly separated.", "Filing and payment deadlines are missed.", "The annual VAT reconciliation is not carried out."]}},
      faqSources: [{"label": "FTA – VAT liability (German)", "href": "https://www.estv.admin.ch/de/mwst-steuerpflicht"}, {"label": "FTA – Net tax rates and flat tax rates (German)", "href": "https://www.estv.admin.ch/de/mwst-saldosteuersaetze-pauschalsteuersaetze"}, {"label": "FTA – Acquisition tax (German)", "href": "https://www.estv.admin.ch/de/steuerpflicht-bezugsteuer-mwst"}, {"label": "FTA – Annual reconciliation (German)", "href": "https://www.estv.admin.ch/de/mwst-jahresabstimmung"}, {"label": "FTA – Annual reporting since 2025 (German)", "href": "https://www.estv.admin.ch/de/mwst-jaehrliche-abrechnung-2025"}, {"label": "FTA – Deadlines and extensions (German)", "href": "https://www.estv.admin.ch/de/mwst-fristverlaengerung-einreichung-abrechnung"}],
      endTitle: "Hand over VAT and relax?",
      endSub: "Let's look together at what your business needs.",
      metaTitle: "VAT returns for Swiss SMEs and start-ups | StartSaldo",
      metaDesc: "VAT registration and FTA returns for Swiss SMEs – sole proprietors, GmbHs and start-ups. Personal support with a suitable VAT accounting method.",
    },
  },
  steuern: {
    de: {
      ...de,
      menu: "Steuern",
      title: "Steuererklärung für Schweizer KMU und Start-ups",
      titleAccent: "Vollständig und rechtzeitig eingereicht.",
      sub: "Wir erstellen die Steuererklärung Ihrer Firma auf Basis einer sauberen Buchhaltung.",
      points: [
        "GmbH und AG: Wir erstellen die Steuererklärung der Gesellschaft für Gewinn und Kapital – getrennt von der privaten Steuererklärung des Inhabers.",
        "Einzelfirmen: Das Geschäftsergebnis fliesst in die persönliche Steuererklärung des Inhabers ein. Wir erstellen diese einschliesslich der privaten Angaben.",
      ],
      blocks: [
        { title: "Steuererklärung", items: ["Ausfüllen der Steuererklärung", "Zusammenstellen der Beilagen", "Einreichung innert Frist", "Fristerstreckungen bei Bedarf"] },
        { title: "Vorbereitung", items: ["Abstimmung mit dem Jahresabschluss", "Aufstellung von Beteiligungen und Bankkonten der Firma", "Übersicht über abzugsfähige Aufwände", "Klare Liste der benötigten Unterlagen"] },
        { title: "Nach der Einreichung", items: ["Prüfung der Veranlagung", "Kontrolle der Steuerrechnungen", "Rückfragen der Steuerbehörde", "Planung von Vorauszahlungen"] },
      ],
      process: stdProcess.de,
      people: ["audelia"],
      personText: "Audelia ist Sachbearbeiterin Rechnungswesen mit {audeliaYears} Jahren Erfahrung im Finanzbereich. Weil wir Ihre Buchhaltung kennen, wird die Steuererklärung kein Extraprojekt. Sie erhalten eine klare Liste, was wir von Ihnen brauchen – den Rest erledigen wir.",
      faqTitle: "Häufige Fragen zur Steuererklärung",
      faq: [
        ["Welche Unterlagen brauchen Sie?", "Das hängt von Ihrer Situation ab. Sie erhalten von uns eine übersichtliche Liste."],
        ["Was, wenn die Frist knapp wird?", "Wir kümmern uns bei Bedarf um eine Fristerstreckung bei der Steuerbehörde."],
        ["Machen Sie die Steuererklärung auch ohne Buchhaltung?", "Sprechen Sie uns darauf an – wir klären im Erstgespräch, was in Ihrem Fall möglich ist."],
        ["Was gilt für Einzelunternehmen?", "Ein Einzelunternehmen ist keine eigene steuerpflichtige Person: Das Geschäftsergebnis fliesst in Ihre persönliche Steuererklärung ein. Wir bereiten die geschäftlichen Zahlen dafür vollständig auf."],
        ["Erstellen Sie auch private Steuererklärungen?", "Ja, für Inhaber von Einzelfirmen erstellen wir die Steuererklärung einschliesslich der privaten Angaben, da das Geschäftsergebnis direkt in die persönliche Steuererklärung einfliesst."],
      ],
      endTitle: "Die nächste Steuererklärung abgeben?",
      endSub: "Wir besprechen in einem kostenlosen und unverbindlichen Gespräch, was Sie brauchen.",
      metaTitle: "Steuererklärung für Schweizer KMU und Start-ups | StartSaldo",
      metaDesc: "Steuererklärung für KMU – Einzelfirmen, GmbHs und Start-ups: vorbereitet, ausgefüllt und fristgerecht eingereicht. Persönlich betreut von StartSaldo.",
    },
    en: {
      ...en,
      menu: "Taxes",
      title: "Tax returns for Swiss SMEs and start-ups",
      titleAccent: "Complete and filed on time.",
      sub: "We prepare your company's tax return based on clean accounts.",
      points: [
        "GmbHs and AGs: We prepare the company's corporate tax return for profit and capital – separate from the owner's personal tax return.",
        "Sole proprietors: The business result forms part of the owner's personal tax return. We prepare this return, including the personal details.",
      ],
      blocks: [
        { title: "Tax return", items: ["Completing the tax return", "Compiling the attachments", "Filing on time", "Deadline extensions if needed"] },
        { title: "Preparation", items: ["Reconciliation with the annual accounts", "Schedule of company shareholdings and bank accounts", "Overview of deductible expenses", "Clear list of required documents"] },
        { title: "After filing", items: ["Checking the assessment", "Checking tax invoices", "Queries from the tax office", "Planning advance payments"] },
      ],
      process: stdProcess.en,
      people: ["audelia"],
      personText: "Audelia is a trained accounting clerk with {audeliaYears} years of experience in finance. Because we know your accounts, the tax return is not an extra project. You get a clear list of what we need from you – we do the rest.",
      faqTitle: "Frequently asked questions on taxes",
      faq: [
        ["Which documents do you need?", "That depends on your situation. We give you a clear list."],
        ["What if the deadline is close?", "If needed, we request a deadline extension from the tax office."],
        ["Do you do tax returns without accounting?", "Just ask us – in the initial meeting we clarify what is possible in your case."],
        ["What applies to sole proprietorships?", "A sole proprietorship is not a separate taxable entity: the business result flows into your personal tax return. We prepare the business figures for it in full."],
        ["Do you also prepare personal tax returns?", "Yes, for sole proprietors we prepare the tax return including personal details, as the business result flows directly into the personal tax return."],
      ],
      endTitle: "Hand over your next tax return?",
      endSub: "Let's discuss what you need in a free, no-obligation conversation.",
      metaTitle: "Tax returns for Swiss SMEs and start-ups | StartSaldo",
      metaDesc: "Tax returns for Swiss SMEs – sole proprietors, GmbHs and start-ups: prepared, completed and filed on time. Personally handled by StartSaldo.",
    },
  },
  jahresabschluss: {
    de: {
      ...de,
      menu: "Jahresabschluss",
      title: "Jahresabschluss für Schweizer KMU und Start-ups",
      titleAccent: "Klar, korrekt und termingerecht.",
      sub: "Bilanz und Erfolgsrechnung, die Sie verstehen.",
      blocks: [
        { title: "Abschlussarbeiten", items: ["Abstimmung aller Konten", "Abgrenzungen und Rückstellungen", "Abschreibungen", "Inventar und Warenlager"] },
        { title: "Jahresrechnung", items: ["Bilanz und Erfolgsrechnung", "Anhang nach Obligationenrecht", "Unterlagen für die General- bzw. Gesellschafterversammlung (AG/GmbH)", "Vorbereitung für die Revision"] },
        { title: "Auswertung", items: ["Verständliche Erklärung Ihrer Zahlen", "Vergleich mit dem Vorjahr", "Grundlage für die Steuererklärung", "Hinweise für das neue Jahr"] },
      ],
      processTitle: "So entsteht Ihr Jahresabschluss",
      process: [
        ["Unterlagen und Termin", "Wir vereinbaren Umfang und Abschlusstermin. Sie stellen uns Buchhaltung, Vorjahresabschluss und die benötigten Nachweise bereit."],
        ["Konten abstimmen", "Wir prüfen Bankkonten, offene Kunden- und Lieferantenrechnungen sowie die Abstimmung mit Löhnen und MWST. Fehlende Angaben klären wir mit Ihnen."],
        ["Abschluss erstellen", "Wir buchen Abschreibungen, Abgrenzungen und Rückstellungen und erstellen Bilanz, Erfolgsrechnung sowie den erforderlichen Anhang."],
        ["Besprechen und übergeben", "Wir erklären Ihnen das Ergebnis und den Vorjahresvergleich. Sie erhalten die Abschlussunterlagen als Grundlage für die Steuererklärung und gegebenenfalls die Revision."],
      ],
      people: ["audelia"],
      personText: "Audelia (Sachbearbeiterin Rechnungswesen, seit 2015 im Finanzsektor) und Sarah (seit August 2002 in der Lohn- und Finanzbuchhaltung) erklären Ihnen Ihren Abschluss in verständlichen Worten – damit Sie wissen, wo Ihr Unternehmen steht.",
      faqTitle: "Häufige Fragen zum Jahresabschluss",
      faq: [
        ["Bis wann muss der Jahresabschluss fertig sein?", "Die Jahresrechnung einer GmbH oder AG muss innert sechs Monaten nach Geschäftsjahresende der General- bzw. Gesellschafterversammlung vorgelegt werden. Wir planen die Arbeiten rechtzeitig mit Ihnen."],
        ["Übernehmen Sie auch die Revision?", "Nein. Wir bereiten den Abschluss so vor, dass Ihre Revisionsstelle effizient prüfen kann."],
        ["Kann ich nur den Abschluss bei Ihnen machen?", "Ja. Auch wenn Sie die Buchhaltung unter dem Jahr selbst führen, übernehmen wir gerne den Abschluss."],
      ],
      endTitle: "Den nächsten Abschluss entspannt angehen?",
      endSub: "Erzählen Sie uns in einem kostenlosen und unverbindlichen Gespräch, was Sie brauchen.",
      metaTitle: "Jahresabschluss für Schweizer KMU und Start-ups | StartSaldo",
      metaDesc: "Jahresabschluss für Schweizer KMU – Einzelfirmen, GmbHs und Start-ups. Bilanz, Erfolgsrechnung und Anhang, persönlich betreut und verständlich erklärt.",
    },
    en: {
      ...en,
      menu: "Annual accounts",
      title: "Annual accounts for Swiss SMEs and start-ups",
      titleAccent: "Clear, correct and on time.",
      sub: "A balance sheet and income statement you understand.",
      blocks: [
        { title: "Closing work", items: ["Reconciliation of all accounts", "Accruals and provisions", "Depreciation", "Inventory and stock"] },
        { title: "Financial statements", items: ["Balance sheet and income statement", "Notes to the financial statements (Swiss Code of Obligations)", "Documents for the general meeting (AG) or shareholders' meeting (GmbH)", "Preparation for the audit"] },
        { title: "Review", items: ["Clear explanation of your figures", "Comparison with the previous year", "Basis for the tax return", "Pointers for the new year"] },
      ],
      processTitle: "How we prepare your annual accounts",
      process: [
        ["Documents and timing", "We agree on the scope and completion date. You provide your bookkeeping records, prior-year accounts and the supporting documents we need."],
        ["Reconcile accounts", "We review bank accounts, outstanding customer and supplier invoices, and reconciliations with payroll and VAT. We clarify missing information with you."],
        ["Prepare the accounts", "We post depreciation, accruals and provisions and prepare the balance sheet, income statement and any required notes."],
        ["Review and handover", "We explain the results and the comparison with the previous year. You receive the financial statements as a basis for the tax return and, where applicable, the audit."],
      ],
      people: ["audelia"],
      personText: "Audelia (accounting clerk, in the financial sector since 2015) and Sarah (in payroll and financial accounting since August 2002) explain your annual accounts in plain words – so you know where your business stands.",
      faqTitle: "Frequently asked questions on annual accounts",
      faq: [
        ["When must the annual accounts be ready?", "The accounts of a GmbH or AG must be presented to the general meeting (AG) or shareholders' meeting (GmbH) within six months of the financial year end. We plan the work with you in good time."],
        ["Do you also do the audit?", "No. We prepare the accounts so that your auditor can review them efficiently."],
        ["Can I just have the closing done by you?", "Yes. Even if you keep the books yourself during the year, we are happy to do the closing."],
      ],
      endTitle: "Approach your next closing with ease?",
      endSub: "Tell us what you need in a free, no-obligation conversation.",
      metaTitle: "Annual accounts for Swiss SMEs and start-ups | StartSaldo",
      metaDesc: "Annual accounts for Swiss SMEs – sole proprietors, GmbHs and start-ups. Balance sheet, income statement and notes, personally handled and clearly explained.",
    },
  },
  krypto: {
    de: {
      ...de,
      menu: "Krypto",
      title: "Krypto-Buchhaltung für Schweizer Unternehmen",
      titleAccent: "Spezialisiert auf Kryptowährungen.",
      sub: "Wir unterstützen KMU und Start-ups bei der buchhalterischen Verarbeitung von Kryptowährungen – von einzelnen Positionen bis zu umfangreichen Transaktionen.",
      blocks: [
        { title: "Krypto in der Buchhaltung", items: ["Verbuchung von Käufen, Verkäufen und Tauschgeschäften", "Abstimmung von Wallets und Börsenkonten", "Bewertung per Stichtag", "Saubere Dokumentation der Transaktionen"] },
        { title: "Krypto in den Firmensteuern", items: ["Ausweis in der Bilanz nach Obligationenrecht", "Bewertung per Bilanzstichtag", "Erträge aus Staking und Lending", "Klare Unterlagen für die Steuerbehörde"] },
        { title: "Abklärung Ihrer Situation", items: ["Steuerliche Einordnung von Krypto-Transaktionen im Unternehmen", "Auswirkungen auf Steuern und Sozialversicherungen", "Bewertung und Dokumentation am Bilanzstichtag", "Verständliche Antworten"] },
      ],
      process: stdProcess.de,
      people: ["audelia", "daniel"],
      personText: "Krypto ist eines unserer Spezialgebiete. Audelia bringt {audeliaYears} Jahre Erfahrung im Krypto- und Finanzbereich mit, Daniel ist unser Spezialist für Krypto und IT. Wir verstehen, wie Wallets, Börsen und Transaktionen funktionieren, und übersetzen das in eine saubere Buchhaltung und Steuererklärung. Ihre Buchhaltung führt Audelia; Daniel bringt sein Fachwissen zu Krypto und IT ein und erhält bei Krypto-Mandaten Einblick in Ihre Unterlagen, wenn das Mandat es erfordert.",
      faqTitle: "Häufige Fragen zu Krypto",
      faq: [
        ["Wie werden Kryptowährungen in der Firma verbucht?", "Sie werden in der Bilanz Ihrer Firma ausgewiesen und per Bilanzstichtag bewertet. Wir sorgen dafür, dass Buchhaltung und Steuererklärung übereinstimmen."],
        ["Können Sie auch grosse Transaktionsvolumina verarbeiten?", "Ja. Wir arbeiten mit Exporten aus Ihren Börsen und Wallets und bringen auch viele Transaktionen sauber in die Buchhaltung."],
        ["Welche Unterlagen brauchen Sie?", "Zum Beispiel Exporte Ihrer Börsen und Wallet-Adressen. Sie erhalten von uns eine klare Liste."],
      ],
      endTitle: "Krypto sauber abgerechnet?",
      endSub: "Erzählen Sie uns in einem kostenlosen und unverbindlichen Gespräch, womit Sie handeln.",
      metaTitle: "Krypto-Buchhaltung & Krypto-Steuern Schweiz | StartSaldo",
      metaDesc: "Buchhaltung und Steuererklärung für Krypto-Trading: Wallets, Börsen, Bewertung und Deklaration – spezialisiert und persönlich betreut von StartSaldo.",
    },
    en: {
      ...en,
      menu: "Crypto",
      title: "Crypto accounting for Swiss companies",
      titleAccent: "Specialised in cryptocurrencies.",
      sub: "We support SMEs and start-ups with the accounting treatment of cryptocurrencies – from individual positions to extensive transactions.",
      blocks: [
        { title: "Crypto in your accounts", items: ["Booking purchases, sales and swaps", "Reconciling wallets and exchange accounts", "Valuation at the reporting date", "Clean documentation of transactions"] },
        { title: "Crypto in your company taxes", items: ["Presentation in the balance sheet under Swiss law", "Valuation at the balance sheet date", "Income from staking and lending", "Clear documents for the tax office"] },
        { title: "Assessing your situation", items: ["Tax classification of crypto transactions in your company", "Impact on taxes and social insurance", "Valuation and documentation at the balance sheet date", "Clear answers"] },
      ],
      process: stdProcess.en,
      people: ["audelia", "daniel"],
      personText: "Crypto is one of our specialities. Audelia brings {audeliaYears} years of experience in crypto and finance, and Daniel is our crypto and IT specialist. We understand how wallets, exchanges and transactions work, and turn them into clean accounts and tax returns. Audelia keeps your accounts; Daniel contributes his crypto and IT expertise and has access to your documents for cryptocurrency engagements when the engagement requires it.",
      faqTitle: "Frequently asked questions on crypto",
      faq: [
        ["How are cryptocurrencies accounted for in a company?", "They are shown in your company's balance sheet and valued at the balance sheet date. We make sure your accounts and tax return match."],
        ["Can you handle large transaction volumes?", "Yes. We work with exports from your exchanges and wallets and bring even large numbers of transactions cleanly into your accounts."],
        ["Which documents do you need?", "For example exports from your exchanges and wallet addresses. We give you a clear list."],
      ],
      endTitle: "Crypto properly accounted for?",
      endSub: "Tell us what you trade in a free, no-obligation conversation.",
      metaTitle: "Crypto accounting & crypto taxes Switzerland | StartSaldo",
      metaDesc: "Accounting and tax returns for crypto trading: wallets, exchanges, valuation and declaration – specialised and personally handled by StartSaldo.",
    },
  },
  schwyz: {
    de: {
      ...de,
      menu: "Region Schwyz",
      title: "Buchhaltung im Kanton Schwyz",
      titleAccent: "Aus Rothenthurm, für die Region.",
      sub: "Persönliche Finanz- und Lohnbuchhaltung für KMU und Start-ups in Schwyz und Umgebung.",
      blocksTitle: "Für KMU und Start-ups in der Region",
      blocks: [
        { title: "Wo wir für Sie da sind", items: ["Rothenthurm und Biberbrugg", "Einsiedeln und Sattel", "Schwyz und Brunnen", "Pfäffikon SZ, Lachen und Ausserschwyz", "Zug und die ganze Schweiz – digital"] },
        { title: "Ihr Alltag mit uns", items: ["Laufende Finanzbuchhaltung", "Monatlicher Lohnlauf und Sozialversicherungen", "MWST-Abrechnungen innert Frist", "Jahresabschluss und Steuererklärung", "Krypto-Transaktionen"] },
        { title: "Warum lokal", items: ["Wir kennen die Schwyzer Steuerbehörde und Ausgleichskassen aus der täglichen Arbeit", "Vom Gewerbebetrieb bis zum Start-up", "Feste Ansprechpartnerinnen", "Volldigital in der ganzen Schweiz"] },
      ],
      process: stdProcess.de,
      people: ["audelia"],
      personText: "Unser Sitz ist an der Schoosstrasse 3 in Rothenthurm; den Kanton Schwyz kennen wir von Schwyz und Brunnen über Einsiedeln bis Pfäffikon SZ. Die Zusammenarbeit läuft vollständig digital: Besprechungen finden online per Videocall oder telefonisch statt, Unterlagen tauschen wir über Proton aus – mit festen Ansprechpartnerinnen und klaren Terminen.",
      faqTitle: "Häufige Fragen",
      faq: [
        ["Arbeiten Sie nur im Kanton Schwyz?", "Nein. Wir betreuen Kunden in der ganzen Schweiz – digital und unkompliziert."],
        ["Können Sie auch nur die Lohnbuchhaltung übernehmen?", "Ja. Sie können auch nur die Löhne an uns geben und Ihre Finanzbuchhaltung selbst behalten. Wir legen den Umfang gemeinsam fest."],
        ["Wo finde ich Sie?", "Unser Sitz ist an der Schoosstrasse 3 in 6418 Rothenthurm. Die Zusammenarbeit läuft vollständig digital: Besprechungen finden online per Videocall oder telefonisch statt."],
        ["Wie starte ich?", "Mit einem kostenlosen und unverbindlichen Erstgespräch. Buchen Sie einfach einen Termin."],
      ],
      endTitle: "Lernen wir uns kennen?",
      endSub: "Buchen Sie ein kostenloses und unverbindliches Erstgespräch.",
      metaTitle: "Buchhaltung & Treuhand Schwyz, Einsiedeln, Rothenthurm | StartSaldo",
      metaDesc: "Finanz- und Lohnbuchhaltung für KMU und Start-ups im Kanton Schwyz: Rothenthurm, Einsiedeln, Schwyz, Pfäffikon SZ und Umgebung – persönlich von StartSaldo.",
    },
    en: {
      ...en,
      menu: "Schwyz region",
      title: "Accounting in the canton of Schwyz",
      titleAccent: "From Rothenthurm, for the region.",
      sub: "Personal financial accounting and payroll for SMEs and start-ups in Schwyz and the surrounding area.",
      blocksTitle: "For SMEs and start-ups in the region",
      blocks: [
        { title: "Areas we serve", items: ["Rothenthurm and Biberbrugg", "Einsiedeln and Sattel", "Schwyz and Brunnen", "Pfäffikon SZ, Lachen and Ausserschwyz", "Zug and all of Switzerland – digitally"] },
        { title: "Your day to day with us", items: ["Ongoing financial accounting", "Monthly payroll and social insurance", "VAT returns filed on time", "Annual accounts and tax return", "Crypto transactions"] },
        { title: "Why local", items: ["We know the Schwyz tax office and compensation funds from our day-to-day work", "From trades businesses to start-ups", "Fixed contact persons", "Fully digital across Switzerland"] },
      ],
      process: stdProcess.en,
      people: ["audelia"],
      personText: "Our registered office is at Schoosstrasse 3 in Rothenthurm, and we know the canton of Schwyz from Schwyz and Brunnen via Einsiedeln to Pfäffikon SZ. We work together entirely digitally: meetings take place online by video call or by phone, and documents are exchanged via Proton – with fixed contact persons and clear deadlines.",
      faqTitle: "Frequently asked questions",
      faq: [
        ["Do you only work in the canton of Schwyz?", "No. We serve clients throughout Switzerland – digitally and easily."],
        ["Can you take over payroll only?", "Yes. You can hand over just payroll and keep your own financial accounting. We agree on the scope together."],
        ["Where can I find you?", "Our registered office is at Schoosstrasse 3, 6418 Rothenthurm. We work together entirely digitally: meetings take place online by video call or by phone."],
        ["How do I start?", "With a free initial consultation. Simply book an appointment."],
      ],
      endTitle: "Shall we meet?",
      endSub: "Book a free initial consultation.",
      metaTitle: "Accountant in Schwyz, Einsiedeln & Rothenthurm | StartSaldo",
      metaDesc: "Financial accounting and payroll for SMEs and start-ups in the canton of Schwyz: Rothenthurm, Einsiedeln, Schwyz, Pfäffikon SZ and surroundings – personally by StartSaldo.",
    },
  },
  startups: {
    de: {
      ...de,
      menu: "Gründung & Start-ups",
      title: "GmbH und Einzelfirma gründen in der Schweiz",
      titleAccent: "Von Anfang an sauber aufgestellt.",
      sub: "Wir begleiten Sie bei der Gründung Ihrer Einzelfirma oder GmbH.",
    points: ["Von den ersten administrativen Schritten bis zur laufenden Buchhaltung", "Persönlich und digital", "In der gesamten Deutschschweiz"],
      blocksTitle: "Was wir für Sie übernehmen",
      blocks: [
        { title: "Gründung einer Einzelfirma", items: ["Anmeldung als selbstständig erwerbende Person", "Vorbereitung des Handelsregistereintrags", "Abklärung der MWST-Pflicht", "Einrichtung der Buchhaltung"] },
        { title: "Gründung einer GmbH", items: ["Vorbereitung der Gründungsunterlagen", "Koordination mit dem Notariat", "Organisation der Gründung mittels Vollmacht nach Absprache", "Begleitung bis zum Handelsregistereintrag", "Erstellung der Eröffnungsbilanz und Einrichtung der Buchhaltung"] },
        { title: "Sozialversicherungen und erste Mitarbeitende", items: ["Anmeldung bei der Ausgleichskasse", "Abklärung von BVG, UVG und KTG", "Einrichtung der Lohnbuchhaltung", "Erstellung der Lohnabrechnungen"] },
        { title: "Laufende Betreuung", items: ["Finanzbuchhaltung", "Lohnbuchhaltung", "MWST-Abrechnungen", "Jahresabschluss", "Steuererklärungen"] },
      ],
      costs: {
        title: "Was kostet eine Firmengründung in der Schweiz?",
        sub: "Die Gründungskosten unterscheiden sich je nach Rechtsform und Umfang der benötigten Dienstleistungen.",
        headers: ["Kostenpunkt", "Einzelfirma ohne HR-Eintrag", "Einzelfirma mit HR-Eintrag", "GmbH"],
        rows: [
          ["Mindestkapital", "Keines", "Keines", "CHF 20'000"],
          ["Handelsregister", "CHF 0", "Ab CHF 80", "Ca. CHF 500–900"],
          ["Notariat", "Nicht erforderlich", "Nicht erforderlich", "CHF 600–800 zzgl. MWST*"],
          ["Unterschriftenbeglaubigung", "Nicht erforderlich", "Ca. CHF 15–30", "Je nach Anzahl"],
          ["Kapitaleinzahlungskonto", "Nicht erforderlich", "Nicht erforderlich", "Je nach Bank"],
        ],
        notes: [
          "Bei Einzelfirmen ist der Handelsregistereintrag unter CHF 100'000 Jahresumsatz grundsätzlich freiwillig. Das Stammkapital einer GmbH bleibt Vermögen der Gesellschaft und stellt keine Gründungsgebühr dar.",
          "Unser Honorar für die Gründungsbegleitung richtet sich nach dem tatsächlichen Aufwand. Gerne besprechen wir die zu erwartenden Gesamtkosten vorab mit Ihnen.",
        ],
        footnote: "* Die Beträge dienen der Orientierung. Die Notariatskosten basieren auf einer vorliegenden Richtofferte. Weitere Gebühren können anfallen. Die Handelsregistergebühren richten sich nach der geltenden Gebührenverordnung.",
      },
      checklist: {
        title: "Checkliste für Ihre Firmengründung",
        sub: "Wir prüfen diese Punkte gemeinsam und übernehmen, wo Sie Unterstützung wünschen.",
        items: [
          "Rechtsform, Firmenname und Geschäftssitz festlegen",
          "Gründungsunterlagen vorbereiten",
          "Geschäftskonto und gegebenenfalls Kapitaleinzahlungskonto eröffnen",
          "Notarielle Beurkundung bei einer GmbH organisieren",
          "Handelsregistereintrag vornehmen, sofern erforderlich",
          "Anmeldung bei der Ausgleichskasse (AHV/SVA)",
          "MWST-Pflicht prüfen und gegebenenfalls anmelden",
          "Sozialversicherungen und Vorsorge abklären",
          "Buchhaltung und digitale Belegablage einrichten",
        ],
      },
      process: [
        ["Erstgespräch", "Wir besprechen Ihre Geschäftsidee, die von Ihnen gewählte Rechtsform und die notwendigen Gründungsschritte."],
        ["Vorbereitung", "Wir bereiten die erforderlichen Unterlagen vor und koordinieren die administrativen Schritte."],
        ["Firmengründung", "Wir begleiten Sie bei der Gründung, den notwendigen Anmeldungen und gegebenenfalls beim Handelsregistereintrag."],
        ["Laufende Betreuung", "Auch nach der Gründung unterstützen wir Sie gerne bei Ihrer Buchhaltung, den Sozialversicherungen und den Steuern."],
      ],
      people: ["audelia"],
      personText: "Gerade am Anfang gibt es viele Fragen. Mit Audelias Erfahrung im Finanzsektor seit 2015 und Sarahs Berufserfahrung in der Lohn- und Finanzbuchhaltung seit August 2002 sorgen wir dafür, dass Ihre Buchhaltung von Beginn an stimmt.",
      faqTitle: "Häufige Fragen zur Firmengründung",
      faq: [
        ["Was kostet eine Firmengründung in der Schweiz?", "Die Beträge dienen der Orientierung und verstehen sich exklusive unseres Honorars für die Gründungsbegleitung, welches nach Aufwand verrechnet wird.\n\nEine detaillierte Kostenübersicht finden Sie in unseren Ratgebern Einzelfirma gründen in der Schweiz und GmbH gründen in der Schweiz."],
        ["Ab wann gelte ich als selbstständig erwerbend?", "Ob Sie als selbstständig erwerbende Person anerkannt werden, entscheidet die zuständige AHV-Ausgleichskasse. Massgebend sind unter anderem das eigene wirtschaftliche Risiko, das Auftreten im eigenen Namen und die Organisation Ihrer Tätigkeit."],
        ["Muss ich für eine GmbH-Gründung persönlich beim Notariat erscheinen?", "Eine GmbH-Gründung kann nach Absprache mit dem Notariat mittels Vollmacht organisiert werden. Bestimmte Dokumente müssen Sie dennoch persönlich unterzeichnen und erforderliche Unterschriften amtlich beglaubigen lassen."],
        ["Wo kann ich meine Unterschrift beglaubigen lassen?", "Je nach Kanton ist eine amtliche Unterschriftenbeglaubigung bei der Gemeindeverwaltung, einem Gemeindeammannamt, einem Notariat oder direkt beim Handelsregisteramt möglich."],
        ["Kann ich meine Firma unabhängig vom zukünftigen Firmensitz über StartSaldo gründen?", "Ja. Wir begleiten Firmengründungen in der gesamten Deutschschweiz. Ein erforderlicher Handelsregistereintrag erfolgt beim zuständigen Handelsregisteramt am Geschäftssitz."],
        ["Muss ich mich bereits bei der Gründung für die MWST anmelden?", "Die MWST-Pflicht hängt grundsätzlich vom massgebenden Jahresumsatz ab. Bei Neugründungen ist der voraussichtliche Umsatz der ersten zwölf Monate entscheidend. Eine freiwillige Anmeldung ist ebenfalls möglich."],
        ["Kann ich auch nur die Gründung durch StartSaldo begleiten lassen?", "Ja. Sie entscheiden, ob Sie lediglich Unterstützung bei der Gründung benötigen oder uns auch mit der anschliessenden Buchhaltung beauftragen möchten."],
      ],
      endTitle: "Sie planen Ihre Firmengründung?",
      faqDetails: {
        "Was kostet eine Firmengründung in der Schweiz?": { items: ["Einzelfirma ohne Handelsregistereintrag: CHF 0 im einfachen Standardfall", "Einzelfirma mit Handelsregistereintrag: ca. CHF 150", "GmbH: ca. CHF 1'200–2'100, zuzüglich CHF 20'000 Stammkapital"], guides: [{ slug: "einzelfirma-gruenden-schweiz", label: "Ratgeber: Einzelfirma gründen in der Schweiz" }, { slug: "gmbh-gruenden-schweiz", label: "Ratgeber: GmbH gründen in der Schweiz" }] },
      },
      endSub: "Gerne besprechen wir Ihre Fragen und unterstützen Sie bei der Gründung Ihrer Einzelfirma oder GmbH.",
      metaTitle: "GmbH und Einzelfirma gründen in der Schweiz | StartSaldo",
      metaDesc: "Firmengründung in der Schweiz: Wir begleiten Sie bei der Gründung Ihrer Einzelfirma oder GmbH – von den Unterlagen bis zur Buchhaltung. Erstgespräch buchen.",
    },
    en: {
      ...en,
      menu: "Founders & start-ups",
      title: "Set up a GmbH or sole proprietorship in Switzerland",
      titleAccent: "Get your business off to a solid start.",
      sub: "We support you in setting up your sole proprietorship or GmbH.",
    points: ["From the first administrative steps to ongoing accounting", "Personal and digital", "Throughout German-speaking Switzerland"],
      blocksTitle: "What we take care of for you",
      blocks: [
        { title: "Sole proprietorship formation", items: ["Registration as a self-employed person", "Preparation of Commercial Register applications", "Assessment of VAT liability", "Accounting setup"] },
        { title: "GmbH formation", items: ["Preparation of formation documents", "Coordination with the notary", "Organisation of company formation by power of attorney, where agreed", "Support throughout Commercial Register registration", "Preparation of the opening balance sheet and accounting setup"] },
        { title: "Social insurance and first employees", items: ["Registration with the social security compensation office", "Clarification of occupational pension, accident insurance and daily sickness benefit insurance requirements", "Payroll setup", "Preparation of payslips"] },
        { title: "Ongoing support", items: ["Financial accounting", "Payroll accounting", "VAT returns", "Annual financial statements", "Tax returns"] },
      ],
      costs: {
        title: "How much does it cost to set up a business in Switzerland?",
        sub: "Business formation costs vary depending on the legal structure and the services required.",
        headers: ["Cost item", "Sole proprietorship without Commercial Register entry", "Sole proprietorship with Commercial Register entry", "GmbH"],
        rows: [
          ["Minimum capital", "None", "None", "CHF 20,000"],
          ["Commercial Register", "CHF 0", "From CHF 80", "Approx. CHF 500–900"],
          ["Notary", "Not required", "Not required", "CHF 600–800 excl. VAT*"],
          ["Signature certification", "Not required", "Approx. CHF 15–30", "Depending on the number of signatures"],
          ["Capital deposit account", "Not required", "Not required", "Depending on the bank"],
        ],
        notes: [
          "For sole proprietorships with an annual turnover below CHF 100,000, Commercial Register registration is generally voluntary. The share capital of a GmbH remains an asset of the company and does not constitute a formation expense.",
          "Our fees for business formation support are based on the actual time required. We are happy to discuss the expected overall costs with you in advance.",
        ],
        footnote: "* All amounts are indicative. Notary fees are based on an indicative quotation. Additional charges may apply. Commercial Register fees are based on the applicable official fee schedule.",
      },
      checklist: {
        title: "Your business formation checklist",
        sub: "We review these points together and take over where you need support.",
        items: [
          "Choose a legal structure, company name and registered office",
          "Prepare the formation documents",
          "Open a business bank account and, if required, a capital deposit account",
          "Arrange notarisation for your GmbH",
          "Register with the Commercial Register, where required",
          "Register with the social security compensation office (AHV/OASI)",
          "Assess VAT liability and register if necessary",
          "Clarify social insurance and pension requirements",
          "Set up your accounting and digital document management",
        ],
      },
      process: [
        ["Initial consultation", "We discuss your business idea, the legal structure you have chosen and the steps required to establish your company."],
        ["Preparation", "We prepare the necessary documents and coordinate the administrative steps."],
        ["Business formation", "We support you throughout the formation process, the required registrations and, where applicable, Commercial Register registration."],
        ["Ongoing support", "Once your business is established, we are happy to continue supporting you with accounting, social insurance and taxes."],
      ],
      people: ["audelia"],
      personText: "There are many questions at the beginning. With Audelia’s experience in the financial sector since 2015 and Sarah’s experience in payroll and financial accounting since August 2002, we make sure your accounting is right from the start.",
      faqTitle: "Frequently asked questions about business formation",
      faq: [
        ["How much does it cost to set up a business in Switzerland?", "These amounts are indicative and exclude our business formation support fees, which are based on the actual time required.\n\nFor a detailed breakdown of costs, please refer to our guides Setting Up a Sole Proprietorship in Switzerland and Setting Up a GmbH in Switzerland."],
        ["When am I considered self-employed in Switzerland?", "The responsible social security compensation office determines whether your business activity qualifies as self-employment. Relevant factors include bearing your own financial risk, operating in your own name and how you organise your business activities."],
        ["Do I need to appear in person before a notary to establish a GmbH?", "A GmbH can be established by power of attorney, subject to agreement with the notary. However, certain documents must still be signed personally, and the required signatures must be officially certified."],
        ["Where can I have my signature officially certified?", "Depending on the canton, signatures can be officially certified at a municipal administration office, an authorised municipal certification office, a notary's office or directly at the Commercial Register office."],
        ["Can StartSaldo help me establish a business regardless of its future registered office?", "Yes. We support business formations throughout German-speaking Switzerland. Where required, your business is registered with the Commercial Register office responsible for its registered office."],
        ["Do I need to register for VAT when establishing my business?", "VAT liability generally depends on the relevant annual turnover. For newly established businesses, the expected turnover during the first twelve months is particularly important. Voluntary VAT registration is also possible."],
        ["Can I use StartSaldo for business formation only?", "Yes. You can decide whether you need support solely with setting up your business or would also like us to take care of your ongoing accounting."],
      ],
      endTitle: "Planning to start your own business?",
      faqDetails: {
        "How much does it cost to set up a business in Switzerland?": { items: ["Sole proprietorship without Commercial Register entry: CHF 0 in a straightforward case", "Sole proprietorship with Commercial Register entry: approx. CHF 150", "GmbH: approx. CHF 1,200–2,100, plus CHF 20,000 in share capital"], guides: [{ slug: "einzelfirma-gruenden-schweiz", label: "Guide: Setting up a sole proprietorship in Switzerland" }, { slug: "gmbh-gruenden-schweiz", label: "Guide: Setting up a GmbH in Switzerland" }] },
      },
      endSub: "Whether you are establishing a sole proprietorship or a GmbH, we are happy to answer your questions and support you with the next steps.",
      metaTitle: "Set Up a GmbH or Sole Proprietorship in Switzerland | StartSaldo",
      metaDesc: "Business formation in Switzerland: we support you in setting up your sole proprietorship or GmbH – from the documents to ongoing accounting. Book a free call.",
    },
  },
  zug: {
    de: {
      ...de,
      menu: "Region Zug",
      title: "Buchhaltung im Kanton Zug",
      titleAccent: "Krypto, Start-ups und KMU – volldigital betreut.",
      sub: "Finanz- und Lohnbuchhaltung für KMU und Start-ups im Kanton Zug – mit Spezialisierung auf Krypto-Transaktionen.",
      blocksTitle: "Für KMU und Start-ups in Zug",
      blocks: [
        { title: "Wo wir für Sie da sind", items: ["Stadt Zug und Baar", "Cham und Steinhausen", "Rotkreuz und Risch", "Unterägeri und Oberägeri", "Die ganze Schweiz – digital"] },
        { title: "Womit wir Zuger Firmen entlasten", items: ["Finanzbuchhaltung und Jahresrechnung", "Löhne und Sozialversicherungen", "MWST-Abrechnungen", "Steuererklärung Ihrer Firma", "Krypto: Wallets und Börsenkonten abstimmen, Bewertung zum Bilanzstichtag"] },
        { title: "Warum StartSaldo", items: ["Spezialisiert auf Krypto-Transaktionen von Firmen", "Erfahrung mit Start-ups", "Betreuung auf Deutsch und Englisch", "Feste Ansprechpartnerinnen", "Volldigital – egal, von wo aus Sie Ihre Zuger Firma führen"] },
      ],
      process: stdProcess.de,
      people: ["audelia"],
      personText: "Der Kanton Zug zieht Start-ups, Handelsfirmen und Krypto-Unternehmen aus dem In- und Ausland an. Wir betreuen Zuger KMU und Start-ups volldigital, auf Deutsch und Englisch – von der laufenden Buchhaltung bis zur Verbuchung von Krypto-Transaktionen.",
      faqTitle: "Häufige Fragen",
      faq: [
        ["Betreuen Sie Unternehmen im Kanton Zug?", "Ja. Wir arbeiten digital und unkompliziert mit Kunden aus Zug und der ganzen Schweiz zusammen."],
        ["Muss ich für die Zusammenarbeit vor Ort sein?", "Nein. Wir arbeiten volldigital: Sie senden uns Ihre Unterlagen über einen sicheren Proton-Freigabelink, wir erledigen den Rest."],
        ["Kennen Sie sich mit Krypto aus?", "Ja. Wir verbuchen Käufe, Verkäufe und Swaps, stimmen Wallets und Börsenkonten ab und bewerten die Bestände zum Bilanzstichtag – für die Buchhaltung und Steuererklärung Ihrer Firma."],
        ["Betreuen Sie auch Gründer, die nicht in der Schweiz wohnen?", "Ja, wenn Ihre Firma ihren Sitz in der Schweiz hat. Die Zusammenarbeit läuft volldigital, Besprechungen finden online per Videocall oder telefonisch statt – auf Deutsch oder Englisch."],
        ["Wie starte ich?", "Mit einem kostenlosen und unverbindlichen Erstgespräch. Buchen Sie einfach einen Termin."],
      ],
      endTitle: "Lernen wir uns kennen?",
      endSub: "Buchen Sie ein kostenloses und unverbindliches Erstgespräch.",
      metaTitle: "Buchhaltung Zug, Baar & Cham | StartSaldo",
      metaDesc: "Finanz- und Lohnbuchhaltung für KMU und Start-ups im Kanton Zug: Zug, Baar, Cham, Steinhausen – spezialisiert auf Krypto-Transaktionen. Persönlich von StartSaldo.",
    },
    en: {
      ...en,
      menu: "Zug region",
      title: "Accounting in the canton of Zug",
      titleAccent: "Crypto, start-ups and SMEs – handled digitally.",
      sub: "Financial accounting and payroll for SMEs and start-ups in the canton of Zug – specialised in crypto transactions.",
      blocksTitle: "For SMEs and start-ups in Zug",
      blocks: [
        { title: "Areas we serve", items: ["Zug and Baar", "Cham and Steinhausen", "Rotkreuz and Risch", "Unterägeri and Oberägeri", "All of Switzerland – digitally"] },
        { title: "How we take the load off Zug companies", items: ["Financial accounting and annual accounts", "Payroll and social insurance", "VAT returns", "Your company's tax return", "Crypto: reconciling wallets and exchange accounts, valuation at the balance sheet date"] },
        { title: "Why StartSaldo", items: ["Specialised in company crypto transactions", "Experience with start-ups", "Support in German and English", "Fixed contact persons", "Fully digital – wherever you run your Zug company from"] },
      ],
      process: stdProcess.en,
      people: ["audelia"],
      personText: "The canton of Zug attracts start-ups, trading companies and crypto businesses from Switzerland and abroad. We look after SMEs and start-ups from Zug fully digitally, in German and English – from day-to-day bookkeeping to crypto transaction accounting.",
      faqTitle: "Frequently asked questions",
      faq: [
        ["Do you serve companies in the canton of Zug?", "Yes. We work digitally and easily with clients from Zug and all of Switzerland."],
        ["Do I have to be on site to work with you?", "No. We work fully digitally: you send us your documents via a secure Proton share link and we handle the rest."],
        ["Do you specialise in cryptocurrency accounting?", "Yes. We record purchases, sales and swaps, reconcile wallets and exchange accounts and value holdings at the balance sheet date – for your company's accounts and tax return."],
        ["Do you also support founders who do not live in Switzerland?", "Yes, if your company is based in Switzerland. We work fully digitally, and meetings take place online by video call or by phone – in German or English."],
        ["How do I start?", "With a free initial consultation. Simply book an appointment."],
      ],
      endTitle: "Shall we meet?",
      endSub: "Book a free initial consultation.",
      metaTitle: "Accountant in Zug, Baar & Cham | StartSaldo",
      metaDesc: "Financial accounting and payroll for SMEs and start-ups in the canton of Zug: Zug, Baar, Cham, Steinhausen – specialised in crypto trading. Personally by StartSaldo.",
    },
  },
  hoefe: {
    de: {
      ...de,
      menu: "Region Ausserschwyz & Höfe",
      title: "Buchhaltung in Ausserschwyz und Höfe",
      titleAccent: "Am oberen Zürichsee – volldigital betreut.",
      sub: "Finanz- und Lohnbuchhaltung für KMU und Start-ups in Wollerau, Freienbach und Pfäffikon SZ – betreut aus dem Kanton Schwyz.",
      blocksTitle: "Für KMU und Start-ups am oberen Zürichsee",
      blocks: [
        { title: "Wo wir für Sie da sind", items: ["Wollerau und Feusisberg", "Freienbach und Pfäffikon SZ", "Bäch, Wilen und Hurden", "Lachen, Altendorf und die March", "Die ganze Schweiz – digital"] },
        { title: "Womit wir Sie am oberen Zürichsee entlasten", items: ["Laufende Buchhaltung", "Lohnabrechnungen und Sozialversicherungen", "MWST-Abrechnungen", "Steuererklärung der Firma", "Krypto-Transaktionen in Buchhaltung und Steuern"] },
        { title: "Im selben Kanton zu Hause", items: ["Sitz in Rothenthurm – im Kanton Schwyz wie Ihre Firma", "Schwyzer Steuerbehörde und Ausgleichskassen sind uns aus der täglichen Arbeit vertraut", "Feste Ansprechpartnerinnen", "Dokumentenaustausch über Proton – alles volldigital"] },
      ],
      process: stdProcess.de,
      people: ["audelia"],
      personText: "Der Bezirk Höfe mit Wollerau, Freienbach und Pfäffikon SZ gehört zum Kanton Schwyz – wie unser Sitz in Rothenthurm. KMU und Start-ups am oberen Zürichsee betreuen wir volldigital, vom monatlichen Lohnlauf bis zum Jahresabschluss.",
      faqTitle: "Häufige Fragen",
      faq: [
        ["Betreuen Sie Unternehmen in Wollerau, Freienbach und Pfäffikon SZ?", "Ja. Wir arbeiten digital und unkompliziert mit Kunden aus dem Bezirk Höfe, der March und der ganzen Schweiz zusammen."],
        ["Wir sitzen im Bezirk Höfe – passt das zu Rothenthurm?", "Ja. Der Austausch läuft volldigital über Proton, deshalb spielt der Standort Ihrer Firma keine Rolle."],
        ["Kennen Sie die Schwyzer Behörden?", "Ja. Der Bezirk Höfe gehört zum Kanton Schwyz, in dem auch wir unseren Sitz haben. Die Schwyzer Steuerbehörde und die Ausgleichskassen kennen wir aus der täglichen Arbeit."],
        ["Wie starte ich?", "Mit einem kostenlosen und unverbindlichen Erstgespräch. Buchen Sie einfach einen Termin."],
      ],
      endTitle: "Lernen wir uns kennen?",
      endSub: "Buchen Sie ein kostenloses und unverbindliches Erstgespräch.",
      metaTitle: "Buchhaltung Wollerau, Freienbach & Pfäffikon SZ | StartSaldo",
      metaDesc: "Finanz- und Lohnbuchhaltung für KMU und Start-ups in Ausserschwyz und Höfe: Wollerau, Freienbach, Pfäffikon SZ, Lachen – spezialisiert auf Krypto-Transaktionen.",
    },
    en: {
      ...en,
      menu: "Ausserschwyz & Höfe region",
      title: "Accounting in Ausserschwyz and Höfe",
      titleAccent: "On Upper Lake Zurich – handled digitally.",
      sub: "Financial accounting and payroll for SMEs and start-ups in Wollerau, Freienbach and Pfäffikon SZ – supported from the canton of Schwyz.",
      blocksTitle: "For SMEs and start-ups on Upper Lake Zurich",
      blocks: [
        { title: "Areas we serve", items: ["Wollerau and Feusisberg", "Freienbach and Pfäffikon SZ", "Bäch, Wilen and Hurden", "Lachen, Altendorf and the March district", "All of Switzerland – digitally"] },
        { title: "How we lighten your load on Upper Lake Zurich", items: ["Ongoing bookkeeping", "Payslips and social insurance", "VAT returns", "Your company's tax return", "Crypto transactions in accounting and taxes"] },
        { title: "At home in the same canton", items: ["Based in Rothenthurm – in the canton of Schwyz, like your company", "Familiar with the Schwyz tax office and compensation funds from our day-to-day work", "Fixed contact persons", "Document exchange via Proton – everything fully digital"] },
      ],
      process: stdProcess.en,
      people: ["audelia"],
      personText: "The Höfe district with Wollerau, Freienbach and Pfäffikon SZ belongs to the canton of Schwyz – like our base in Rothenthurm. We look after SMEs and start-ups on Upper Lake Zurich fully digitally, from the monthly payroll run to the annual accounts.",
      faqTitle: "Frequently asked questions",
      faq: [
        ["Do you serve companies in Wollerau, Freienbach and Pfäffikon SZ?", "Yes. We work digitally and easily with clients from the Höfe district, the March and all of Switzerland."],
        ["Our company is in the Höfe district – does Rothenthurm still work?", "Yes. Exchange runs fully digitally via Proton, so your company's location does not matter."],
        ["Do you know the Schwyz authorities?", "Yes. The Höfe district belongs to the canton of Schwyz, where we are based too. We know the Schwyz tax office and compensation funds from our day-to-day work."],
        ["How do I start?", "With a free initial consultation. Simply book an appointment."],
      ],
      endTitle: "Shall we meet?",
      endSub: "Book a free initial consultation.",
      metaTitle: "Accounting in Wollerau, Freienbach & Pfäffikon SZ | StartSaldo",
      metaDesc: "Financial accounting and payroll for SMEs and start-ups in Ausserschwyz and Höfe: Wollerau, Freienbach, Pfäffikon SZ, Lachen – specialised in crypto trading.",
    },
  },
  zuerich: {
  "de": {
    "menu": "Region Zürich",
    "title": "Treuhänder für GmbHs, KMU und Start-ups in Zürich",
    "titleAccent": "Persönlich und digital.",
    "sub": "Für GmbHs, KMU und Start-ups in Zürich, die ihre Buchhaltung professionell organisieren möchten.",
    "points": ["Laufende Finanzbuchhaltung und MWST", "Lohnbuchhaltung", "Jahresabschluss", "Digital organisiert, persönlich betreut – auch ohne Treuhandbüro in Zürich"],
    "blocksTitle": "Was braucht eine GmbH für eine gut organisierte Buchhaltung?",
    "blocks": [
      {
        "title": "Zuständigkeiten früh klären",
        "description": "Eine Buchhaltungssoftware allein genügt nicht. Wichtig ist, dass Geschäftsfälle vollständig erfasst, Konten abgestimmt und die notwendigen Unterlagen für den Jahresabschluss vorhanden sind. Gerade bei jungen GmbHs sollten die Zuständigkeiten früh geklärt werden:",
        "items": [
          "Wer erfasst Kunden- und Lieferantenrechnungen?",
          "Wer kontrolliert Bankkonten und offene Posten?",
          "Wer bereitet die MWST-Abrechnung vor?",
          "Wer erstellt den Jahresabschluss und die Steuererklärung?"
        ]
      },
      {
        "title": "Ganz oder teilweise übernehmen",
        "description": "StartSaldo kann diese Arbeiten ganz oder teilweise übernehmen. Gemeinsam bestimmen wir, welche Aufgaben Sie selbst erledigen möchten.",
        "items": [
          "Laufende Finanzbuchhaltung",
          "MWST-Abrechnungen",
          "Lohnbuchhaltung",
          "Jahresabschluss und Unternehmenssteuererklärung im vereinbarten Leistungsumfang"
        ]
      },
      {
        "title": "Jahresabschluss und Unternehmenssteuern in Zürich",
        "description": "GmbHs mit Sitz im Kanton Zürich müssen grundsätzlich eine Unternehmenssteuererklärung einreichen. Der Kanton stellt dafür die elektronische Lösung ZHcorporateTax bereit. Für eine korrekte Deklaration braucht es eine nachvollziehbare Buchhaltung und die notwendigen Abschlussunterlagen.",
        "items": [
          "Vorbereitung Ihrer Buchhaltung",
          "Abschlussarbeiten",
          "Unternehmenssteuererklärung im vereinbarten Leistungsumfang"
        ],
        "source": {
          "label": "Kanton Zürich – Steuererklärung für Unternehmen",
          "href": "https://www.zh.ch/de/steuern-finanzen/steuern/steuern-juristische-personen/steuererklaerung-juristische-personen.html"
        }
      },
      {
        "title": "Neu gegründet oder Treuhänder wechseln?",
        "description": "Bei einer neu gegründeten GmbH helfen wir, die Buchhaltungsorganisation von Anfang an sinnvoll aufzusetzen. Wenn bereits eine Buchhaltung besteht, prüfen wir gemeinsam die vorhandenen Unterlagen und klären, wie die Zusammenarbeit künftig aussehen soll.",
        "items": [
          "Ihre Unterlagen werden bei Proton gespeichert. Proton ist ein Schweizer Anbieter für verschlüsselte E-Mail- und Cloud-Speicherdienste.",
          "Ihre Unterlagen werden streng vertraulich behandelt."
        ]
      }
    ],
    "processTitle": "So starten wir die Zusammenarbeit",
    "process": [
      [
        "Erstgespräch",
        "Wir besprechen Ihre bestehende Buchhaltung und die Aufgaben, die Sie abgeben möchten."
      ],
      [
        "Aufgabenverteilung",
        "Gemeinsam bestimmen wir, welche Aufgaben Sie selbst erledigen möchten."
      ],
      [
        "Laufende Betreuung",
        "Wir organisieren den digitalen Austausch Ihrer Unterlagen und betreuen Ihre Buchhaltung im vereinbarten Umfang."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Ihre feste Ansprechpartnerin in Rothenthurm unterstützt Zürcher KMU und Start-ups beim Aufbau und bei der laufenden Betreuung ihrer Buchhaltung – digital organisiert und persönlich betreut.",
    "faqTitle": "Häufige Fragen zur Treuhand in Zürich",
    "faq": [
      [
        "Muss mein Treuhänder in Zürich sitzen?",
        "Nein. Sie können Ihre Buchhaltung auch einem Treuhandunternehmen ausserhalb des Kantons anvertrauen. StartSaldo betreut KMU und Start-ups digital von seinem Standort im Kanton Schwyz aus."
      ],
      [
        "Was kostet ein Treuhänder für eine GmbH in Zürich?",
        "Die Kosten hängen vor allem von den Geschäftsfällen und dem Leistungsumfang ab. In unserem Ratgeber zu Treuhandkosten für GmbHs finden Sie eine erste Orientierung."
      ]
    ],
    "faqGuide": {
      "question": "Was kostet ein Treuhänder für eine GmbH in Zürich?",
      "slug": "treuhaender-kosten-gmbh-schweiz",
      "label": "Ratgeber zu Treuhandkosten für GmbHs"
    },
    "endTitle": "Buchhaltung für Ihre Zürcher GmbH organisieren",
    "endSub": "Sie suchen eine persönliche Treuhandbetreuung, die sich mit digitalen Abläufen verbinden lässt? Besprechen wir gemeinsam, welche Aufgaben StartSaldo für Ihre GmbH übernehmen kann.",
    "metaTitle": "Treuhänder Zürich für GmbHs, KMU und Start-ups | StartSaldo",
    "metaDesc": "Finanzbuchhaltung, MWST, Lohnbuchhaltung, Jahresabschluss und Unternehmenssteuern für KMU und Start-ups in Zürich. Persönliche digitale Betreuung aus Rothenthurm."
  },
  "en": {
    "menu": "Zurich region",
    "title": "Accountant for GmbHs, SMEs and start-ups in Zurich",
    "titleAccent": "Personal and digital.",
    "sub": "For GmbHs (Swiss limited liability companies), SMEs and start-ups in Zurich that want to organise their accounting professionally.",
    "points": ["Ongoing financial accounting and VAT", "Payroll", "Annual accounts", "Digitally organised with personal support – without an accounting office in Zurich"],
    "blocksTitle": "What does a GmbH need for well-organised accounting?",
    "blocks": [
      {
        "title": "Clarify responsibilities early",
        "description": "Accounting software alone is not enough. Transactions must be recorded in full, accounts reconciled and the documents needed for annual accounts available. Newly founded GmbHs should clarify responsibilities early:",
        "items": [
          "Who records customer and supplier invoices?",
          "Who checks bank accounts and outstanding balances?",
          "Who prepares VAT returns?",
          "Who prepares annual accounts and the tax return?"
        ]
      },
      {
        "title": "Take over all or part of the work",
        "description": "StartSaldo can take over all or part of these tasks. Together, we decide which responsibilities you want to keep in-house.",
        "items": [
          "Ongoing financial accounting",
          "VAT returns",
          "Payroll",
          "Annual accounts and corporate tax returns within the agreed scope"
        ]
      },
      {
        "title": "Annual accounts and corporate taxes in Zurich",
        "description": "GmbHs based in the canton of Zurich generally have to submit a corporate tax return. The canton provides the electronic ZHcorporateTax service. A correct declaration requires traceable accounting and the necessary closing documents.",
        "items": [
          "Preparing your accounting records",
          "Closing work",
          "Corporate tax return within the agreed scope"
        ],
        "source": {
          "label": "Canton Zurich – Corporate tax returns (German)",
          "href": "https://www.zh.ch/de/steuern-finanzen/steuern/steuern-juristische-personen/steuererklaerung-juristische-personen.html"
        }
      },
      {
        "title": "Newly founded or changing accountants?",
        "description": "For a newly founded GmbH, we help establish a sensible accounting setup from the start. If accounts already exist, we review the available records together and agree on how future cooperation should work.",
        "items": [
          "Your documents are stored with Proton. Proton is a Swiss provider of encrypted email and cloud storage services.",
          "Your documents are treated as strictly confidential."
        ]
      }
    ],
    "processTitle": "Getting started together",
    "process": [
      [
        "Initial consultation",
        "We discuss your existing accounts and the tasks you want to hand over."
      ],
      [
        "Responsibilities",
        "Together, we decide which tasks you want to keep in-house."
      ],
      [
        "Ongoing support",
        "We organise the digital exchange of your documents and look after your accounts within the agreed scope."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Your fixed contact person in Rothenthurm supports SMEs and start-ups in Zurich with setting up and maintaining their accounting – digitally organised with personal support.",
    "faqTitle": "Frequently asked questions about accounting in Zurich",
    "faq": [
      [
        "Does my accountant need to be based in Zurich?",
        "No. You can entrust your accounting to a firm outside the canton. StartSaldo supports SMEs and start-ups digitally from its base in the canton of Schwyz."
      ],
      [
        "What does an accountant cost for a GmbH in Zurich?",
        "Costs depend mainly on your transactions and the scope of services. Our guide to accounting costs for a GmbH offers an initial orientation."
      ]
    ],
    "faqGuide": {
      "question": "What does an accountant cost for a GmbH in Zurich?",
      "slug": "treuhaender-kosten-gmbh-schweiz",
      "label": "Guide to accounting costs for a GmbH"
    },
    "endTitle": "Organise the accounting for your Zurich GmbH",
    "endSub": "Looking for personal accounting support combined with digital processes? Let us discuss which tasks StartSaldo can take over for your GmbH.",
    "metaTitle": "Accountant in Zurich for GmbHs, SMEs and Start-ups | StartSaldo",
    "metaDesc": "Financial accounting, VAT, payroll, annual accounts and corporate taxes for SMEs and start-ups in Zurich. Personal digital support from Rothenthurm."
  }
},
  luzern: {
  "de": {
    "menu": "Region Luzern",
    "title": "Buchhaltung in Luzern auslagern",
    "titleAccent": "Mehr Zeit fürs Unternehmen.",
    "sub": "Weniger Zeit für Belege, Kontenabstimmungen und Abschlussarbeiten – für KMU, Start-ups und GmbHs im Kanton Luzern.",
    "points": ["Finanzbuchhaltung", "MWST", "Jahresabschluss", "Sie entscheiden, was Sie selbst übernehmen und was Sie uns übergeben"],
    "blocksTitle": "Wann lohnt es sich, die Buchhaltung auszulagern?",
    "blocks": [
      {
        "title": "Die bisherige Organisation überprüfen",
        "description": "Die Buchhaltung selbst zu führen kann sinnvoll sein, wenn Zeit und Fachwissen vorhanden sind.",
        "items": [
          "Eine vollständige Auslagerung ist nicht immer notwendig.",
          "Sie entscheiden, welche Arbeiten Sie selbst übernehmen und welche Sie uns übergeben.",
          "Liegen gebliebene Belege und verschobene Abstimmungen erkennen",
          "Zeitaufwand für den Jahresabschluss prüfen"
        ]
      },
      {
        "title": "Den Jahresabschluss rechtzeitig vorbereiten",
        "description": "Bereiten Sie die Abschlussarbeiten Ihrer GmbH frühzeitig vor – nicht erst, wenn die Steuererklärung ansteht.",
        "items": [
          "Abgestimmte Bank- und Kassenkonten",
          "Vollständige Kunden- und Lieferantenrechnungen",
          "Eine Übersicht über offene Forderungen und Verbindlichkeiten",
          "Unterlagen zu Anlagegütern und Abschreibungen",
          "Relevante Lohn- und MWST-Unterlagen"
        ]
      },
      {
        "title": "Jahresabschluss und Unternehmenssteuererklärung",
        "description": "Im Kanton Luzern entspricht die Steuerperiode einer juristischen Person grundsätzlich ihrem Geschäftsjahr.",
        "items": [
          "Abschlussunterlagen vollständig und nachvollziehbar vorbereiten",
          "Abschlussorganisation auf die Unternehmenssteuererklärung abstimmen"
        ],
        "source": {
          "label": "Kanton Luzern – Steuererklärung für juristische Personen",
          "href": "https://steuern.lu.ch/juristischepersonen"
        }
      },
      {
        "title": "Persönliche Betreuung, digitale Zusammenarbeit",
        "description": "Von Rothenthurm im Kanton Schwyz aus betreuen wir KMU und Start-ups in Luzern und der Zentralschweiz.",
        "items": [
          "Ihre Unterlagen werden bei Proton gespeichert. Proton ist ein Schweizer Anbieter für verschlüsselte E-Mail- und Cloud-Speicherdienste.",
          "Ihre Unterlagen werden streng vertraulich behandelt.",
          "Digitale Zusammenarbeit auf Ihre bestehende Buchhaltung abstimmen"
        ]
      }
    ],
    "taskTable": {
      "title": "Eine mögliche Aufgabenteilung",
      "headers": [
        "Ihr Unternehmen",
        "StartSaldo"
      ],
      "rows": [
        [
          "Rechnungen erstellen",
          "Laufende Buchungen bearbeiten"
        ],
        [
          "Belege digital bereitstellen",
          "Konten abstimmen"
        ],
        [
          "Offene Zahlungen überwachen",
          "MWST-Abrechnungen erstellen"
        ],
        [
          "Geschäftliche Rückfragen beantworten",
          "Jahresabschluss vorbereiten und erstellen"
        ]
      ],
      "note": "Die genaue Aufteilung vereinbaren wir individuell."
    },
    "processTitle": "So organisieren wir Ihre Buchhaltung",
    "process": [
      [
        "Bedarf klären",
        "Wir besprechen Ihre aktuelle Buchhaltung und die gewünschten Dienstleistungen."
      ],
      [
        "Aufgaben aufteilen",
        "Gemeinsam bestimmen wir, welche Tätigkeiten Sie behalten und welche StartSaldo übernimmt."
      ],
      [
        "Abschluss vorbereiten",
        "Wir betreuen die vereinbarten Arbeiten und bereiten den Jahresabschluss anhand vollständiger Unterlagen vor."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Ihre Ansprechpartnerin in Rothenthurm unterstützt Luzerner KMU und Start-ups dabei, die Buchhaltung zu entlasten und den Jahresabschluss besser vorzubereiten.",
    "faqTitle": "Häufige Fragen zur Buchhaltung in Luzern",
    "faq": [
      [
        "Kann ich nur den Jahresabschluss auslagern?",
        "Ja. Auch einzelne Arbeiten können übernommen werden. Dafür benötigen wir vollständige und nachvollziehbare Buchhaltungsunterlagen."
      ],
      [
        "Muss ich meine Buchhaltung vollständig abgeben?",
        "Nein. Wir können auch eine Aufgabenteilung vereinbaren, bei der Sie bestimmte Tätigkeiten weiterhin selbst erledigen."
      ]
    ],
    "endTitle": "Ihre Buchhaltung neu organisieren",
    "endSub": "Sie möchten Ihre Buchhaltung entlasten und den Jahresabschluss besser vorbereiten? Wir besprechen gerne, welche Lösung für Ihr Unternehmen sinnvoll ist.",
    "metaTitle": "Buchhaltung in Luzern auslagern für KMU und Start-ups | StartSaldo",
    "metaDesc": "Buchhaltung für KMU und Start-ups in Luzern ganz oder teilweise auslagern. Klare Aufgabenteilung, MWST und Jahresabschluss – digital betreut aus Rothenthurm."
  },
  "en": {
    "menu": "Lucerne region",
    "title": "Outsource accounting in Lucerne",
    "titleAccent": "More time for your business.",
    "sub": "Less time spent on receipts, reconciliations and closing work – for SMEs, start-ups and GmbHs in the canton of Lucerne.",
    "points": ["Financial accounting", "VAT", "Annual accounts", "You decide which tasks to keep and which to hand over"],
    "blocksTitle": "When does outsourcing your accounting make sense?",
    "blocks": [
      {
        "title": "Review your current setup",
        "description": "Keeping your own books can make sense when you have the time and expertise.",
        "items": [
          "You do not always need to outsource everything.",
          "You decide which tasks to keep and which to hand over.",
          "Identify receipts piling up and postponed reconciliations",
          "Review the time spent preparing annual accounts"
        ]
      },
      {
        "title": "Prepare annual accounts in good time",
        "description": "Prepare your GmbH’s closing work early – not only when the tax return is due.",
        "items": [
          "Reconciled bank and cash accounts",
          "Complete customer and supplier invoices",
          "An overview of outstanding receivables and liabilities",
          "Records of fixed assets and depreciation",
          "Relevant payroll and VAT documents"
        ]
      },
      {
        "title": "Annual accounts and corporate tax returns",
        "description": "In the canton of Lucerne, a legal entity’s tax period generally corresponds to its financial year.",
        "items": [
          "Prepare complete, traceable closing documents",
          "Align closing work with the corporate tax return"
        ],
        "source": {
          "label": "Canton Lucerne – Tax returns for legal entities (German)",
          "href": "https://steuern.lu.ch/juristischepersonen"
        }
      },
      {
        "title": "Personal support, digital cooperation",
        "description": "From Rothenthurm in the canton of Schwyz, we support SMEs and start-ups in Lucerne and Central Switzerland.",
        "items": [
          "Your documents are stored with Proton. Proton is a Swiss provider of encrypted email and cloud storage services.",
          "Your documents are treated as strictly confidential.",
          "Adapt digital cooperation to your existing accounting setup"
        ]
      }
    ],
    "taskTable": {
      "title": "One possible division of tasks",
      "headers": [
        "Your company",
        "StartSaldo"
      ],
      "rows": [
        [
          "Issue invoices",
          "Handle ongoing bookkeeping"
        ],
        [
          "Provide receipts digitally",
          "Reconcile accounts"
        ],
        [
          "Monitor outstanding payments",
          "Prepare VAT returns"
        ],
        [
          "Answer business-related queries",
          "Prepare and complete annual accounts"
        ]
      ],
      "note": "We agree on the exact division of tasks individually."
    },
    "processTitle": "How we organise your accounting",
    "process": [
      [
        "Understand your needs",
        "We discuss your current accounting and the services you need."
      ],
      [
        "Share responsibilities",
        "Together, we decide which tasks you retain and which StartSaldo takes over."
      ],
      [
        "Prepare the closing",
        "We handle the agreed tasks and prepare annual accounts using complete records."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Your contact person in Rothenthurm helps SMEs and start-ups in Lucerne reduce their accounting workload and prepare their annual accounts.",
    "faqTitle": "Frequently asked questions about accounting in Lucerne",
    "faq": [
      [
        "Can I outsource only the annual accounts?",
        "Yes. We can also take over individual tasks. We need complete, traceable accounting records for this."
      ],
      [
        "Do I have to outsource all my accounting?",
        "No. We can agree on a division of tasks in which you continue handling certain activities yourself."
      ]
    ],
    "endTitle": "Reorganise your accounting",
    "endSub": "Want to reduce your accounting workload and prepare annual accounts more effectively? We would be happy to discuss a suitable solution for your business.",
    "metaTitle": "Outsource Accounting in Lucerne for SMEs and Start-ups | StartSaldo",
    "metaDesc": "Outsource all or part of your accounting in Lucerne. Clear responsibilities, VAT and annual accounts for SMEs and start-ups – digital support from Rothenthurm."
  }
},

  "aargau": {
  "de": {
    "menu": "Region Aargau",
    "title": "Treuhänder im Aargau",
    "titleAccent": "Buchhaltung auslagern oder wechseln.",
    "sub": "Professionelle Buchhaltungsbetreuung für GmbHs, KMU und Start-ups im Aargau.",
    "points": ["Finanzbuchhaltung und MWST", "Lohnadministration", "Jahresabschluss", "Persönlich betreut und digital organisiert", "Auch beim Wechsel Ihrer bisherigen Treuhandlösung"],
    "blocksTitle": "Treuhänder wechseln: Worauf sollten Sie achten?",
    "blocks": [
      {
        "title": "Wann ein Wechsel sinnvoll ist",
        "description": "Ein Treuhänderwechsel kann sinnvoll sein, wenn sich Ihre Anforderungen verändern.",
        "items": [
          "Mehr persönliche Betreuung oder eine effizientere Organisation gewünscht",
          "Bisherige Geschäftsfälle und erledigte Arbeiten nachvollziehbar dokumentieren"
        ]
      },
      {
        "title": "Checkliste für die Buchhaltungsübergabe",
        "description": "Eine klare Übergabe erleichtert den Start. Diese Unterlagen sind besonders wichtig:",
        "items": [
          "Letzter Jahresabschluss mit Bilanz und Erfolgsrechnung",
          "Aktuelle Buchhaltungsdaten und Kontenblätter",
          "Offene Kunden- und Lieferantenrechnungen",
          "Bank- und Kontenabstimmungen",
          "Bisherige MWST-Abrechnungen",
          "Eingereichte Unternehmenssteuererklärungen",
          "Lohn- und Sozialversicherungsunterlagen, sofern Mitarbeitende beschäftigt werden",
          "Offene Arbeiten des bisherigen Treuhänders und Beginn der neuen Betreuung klären"
        ]
      },
      {
        "title": "Ist ein Treuhänderwechsel während des Jahres möglich?",
        "description": "Ja, ein Wechsel ist grundsätzlich auch während des Geschäftsjahres möglich. StartSaldo begleitet die vereinbarte Übernahme und die weitere Betreuung.",
        "items": [
          "Vertragliche Bedingungen prüfen",
          "Aktuellen Buchhaltungsstand und Zuständigkeiten für offene Arbeiten klären"
        ]
      },
      {
        "title": "Digitale Zusammenarbeit mit geschützter Datenablage",
        "description": "Für Dokumente und Daten nutzen wir Proton, einen Schweizer Anbieter für datenschutzorientierte digitale Dienste.",
        "items": [
          "Proton Drive schützt Dateien durch Ende-zu-Ende-Verschlüsselung",
          "Geschützte digitale Dokumentenablage und persönliche Buchhaltungsbetreuung",
          "Digitale Betreuung für Unternehmen im Aargau von unserem Standort im Kanton Schwyz aus"
        ]
      },
      {
        "title": "Jahresabschluss und Unternehmenssteuern",
        "description": "Wir unterstützen Sie bei der laufenden Finanzbuchhaltung, dem Jahresabschluss und der Unternehmenssteuererklärung.",
        "items": [
          "Vollständige und nachvollziehbare Buchhaltung als Grundlage",
          "Elektronische Steuerdeklaration des Kantons Aargau für juristische Personen"
        ],
        "source": {
          "label": "Kanton Aargau – Steuererklärung für juristische Personen",
          "href": "https://www.ag.ch/de/themen/steuern-finanzen/steuern/steuererklaerung-einreichen/etax-aargau/etax-aargau-juristische-personen"
        }
      }
    ],
    "processTitle": "So starten wir die Zusammenarbeit",
    "process": [
      [
        "Erstgespräch",
        "Wir lernen uns kennen und klären Ihre Bedürfnisse – und wie wir Sie am besten entlasten können."
      ],
      [
        "Aufgaben vereinbaren",
        "Wir besprechen Ihre Unterlagen und legen Umfang und Zuständigkeiten gemeinsam fest."
      ],
      [
        "Digitale Betreuung",
        "Sie stellen Ihre Unterlagen digital bereit. Wir übernehmen die vereinbarten Arbeiten."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Ihre feste Ansprechpartnerin in Rothenthurm betreut KMU und Start-ups in Aargau digital und persönlich – mit klaren Zuständigkeiten und nachvollziehbaren Unterlagen.",
    "faqTitle": "Häufige Fragen",
    "faq": [
      [
        "Kann ich meine Buchhaltung während des Jahres an StartSaldo übergeben?",
        "Grundsätzlich ja. Wir besprechen die vorhandenen Unterlagen, den gewünschten Übernahmezeitpunkt und die noch offenen Arbeiten."
      ],
      [
        "Was passiert, wenn Buchhaltungsunterlagen fehlen?",
        "Zunächst klären wir, welche Informationen fehlen und welche Abstimmungen oder Nachbuchungen notwendig sind. Der zusätzliche Aufwand wird vor der Übernahme besprochen."
      ],
      [
        "Was kostet ein Treuhänder für meine GmbH?",
        "Die Kosten hängen vom Umfang der Buchhaltung und den benötigten Dienstleistungen ab. Erste Richtwerte finden Sie in unserem Ratgeber zu Treuhandkosten für GmbHs."
      ]
    ],
    "endTitle": "Persönliche Treuhandbetreuung für Ihr Unternehmen",
    "endSub": "Sie möchten Ihre Buchhaltung auslagern oder Ihre bisherige Treuhandbetreuung wechseln? Wir besprechen gerne, wie sich Ihre Buchhaltung mit StartSaldo zuverlässig und digital organisieren lässt.",
    "metaTitle": "Treuhänder im Aargau | StartSaldo",
    "metaDesc": "Finanzbuchhaltung, MWST, Löhne und Jahresabschluss für KMU und Start-ups in Aargau. Digital und persönlich betreut aus Rothenthurm. Kostenloses Erstgespräch.",
    "faqGuide": {
      "question": "Was kostet ein Treuhänder für meine GmbH?",
      "slug": "treuhaender-kosten-gmbh-schweiz",
      "label": "Ratgeber zu Treuhandkosten für GmbHs"
    }
  },
  "en": {
    "menu": "Aargau region",
    "title": "Accountant in Aargau",
    "titleAccent": "Outsource accounting or change providers.",
    "sub": "Professional accounting support for GmbHs, SMEs and start-ups in Aargau.",
    "points": ["Financial accounting and VAT", "Payroll", "Annual accounts", "Personal support, digitally organised", "Also when you change your current accountant"],
    "blocksTitle": "Changing accountants: what should you consider?",
    "blocks": [
      {
        "title": "When a change makes sense",
        "description": "Changing accountants can make sense when your business requirements change.",
        "items": [
          "More personal support or more efficient organisation needed",
          "Clearly document previous transactions and completed work"
        ]
      },
      {
        "title": "Accounting handover checklist",
        "description": "A clear handover makes getting started easier. These records are especially important:",
        "items": [
          "Latest annual accounts with balance sheet and income statement",
          "Current accounting data and account ledgers",
          "Outstanding customer and supplier invoices",
          "Bank and account reconciliations",
          "Previous VAT returns",
          "Submitted corporate tax returns",
          "Payroll and social insurance records if you have employees",
          "Clarify your previous accountant’s remaining tasks and when the new support starts"
        ]
      },
      {
        "title": "Can you change accountants during the year?",
        "description": "Yes, in principle you can change during the financial year. StartSaldo supports the agreed handover and subsequent accounting.",
        "items": [
          "Check contractual terms",
          "Clarify the current state of the accounts and responsibilities for unfinished work"
        ]
      },
      {
        "title": "Digital cooperation with protected data storage",
        "description": "We use Proton for documents and data, a Swiss provider of privacy-focused digital services.",
        "items": [
          "Proton Drive protects files with end-to-end encryption",
          "Protected digital document storage and personal accounting support",
          "Digital support for businesses in Aargau from our base in the canton of Schwyz"
        ]
      },
      {
        "title": "Annual accounts and corporate taxes",
        "description": "We support ongoing financial accounting, annual accounts and corporate tax returns.",
        "items": [
          "Complete, traceable accounting as the foundation",
          "Electronic tax declaration provided by the canton of Aargau for legal entities"
        ],
        "source": {
          "label": "Kanton Aargau – Steuererklärung für juristische Personen (German)",
          "href": "https://www.ag.ch/de/themen/steuern-finanzen/steuern/steuererklaerung-einreichen/etax-aargau/etax-aargau-juristische-personen"
        }
      }
    ],
    "processTitle": "Getting started together",
    "process": [
      [
        "Initial consultation",
        "We get to know each other, discuss your needs and how we can best support you."
      ],
      [
        "Agree responsibilities",
        "We discuss your records and agree on the scope and responsibilities together."
      ],
      [
        "Digital support",
        "You provide your documents digitally. We take over the agreed tasks."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Your fixed contact person in Rothenthurm supports SMEs and start-ups in Aargau digitally and personally, with clear responsibilities and traceable records.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      [
        "Can I hand over my accounting to StartSaldo during the year?",
        "In principle, yes. We discuss the available records, desired handover date and unfinished work."
      ],
      [
        "What happens if accounting records are missing?",
        "We first clarify which information is missing and which reconciliations or additional entries are needed. We discuss the additional work before the handover."
      ],
      [
        "What does an accountant cost for my GmbH?",
        "Costs depend on the scope of accounting and the services you need. We discuss your needs in a free initial consultation."
      ]
    ],
    "faqGuide": {
      "question": "What does an accountant cost for my GmbH?",
      "slug": "treuhaender-kosten-gmbh-schweiz",
      "label": "Guide to accounting costs for a GmbH"
    },
    "endTitle": "Organise your accounting with personal support",
    "endSub": "Would you like to reduce your administrative workload? We would be happy to discuss which tasks StartSaldo can take over for your business.",
    "metaTitle": "Accountant in Aargau | StartSaldo",
    "metaDesc": "Financial accounting, VAT, payroll and annual accounts for SMEs and start-ups in Aargau. Personal digital support from Rothenthurm. Free initial consultation."
  }
},
  "st-gallen": {
  "de": {
    "menu": "Region St. Gallen",
    "title": "Digitale Treuhand für KMU und Start-ups in St. Gallen",
    "titleAccent": "Persönlich betreut.",
    "sub": "Buchhaltung effizienter organisieren – für GmbHs, KMU und Start-ups im Kanton St. Gallen.",
    "points": ["Finanzbuchhaltung und MWST", "Lohnadministration", "Jahresabschluss", "Persönliche Betreuung und digitale Abläufe"],
    "blocksTitle": "Digitale Buchhaltung bedeutet nicht, alles selbst zu erledigen",
    "blocks": [
      {
        "title": "Aufgaben sinnvoll aufteilen",
        "description": "Belege digital abzulegen ist ein guter Anfang. Entscheidend ist aber, dass daraus eine vollständige und nachvollziehbare Buchhaltung entsteht. Gerade in kleineren Unternehmen fehlt im Tagesgeschäft oft die Zeit, sich zusätzlich um Kontenabstimmungen, MWST-Abrechnungen und Abschlussarbeiten zu kümmern. StartSaldo unterstützt Sie dabei, diese Aufgaben sinnvoll aufzuteilen.",
        "items": []
      },
      {
        "title": "Dokumente und Daten geschützt speichern",
        "description": "Bei der digitalen Buchhaltung spielt der sorgfältige Umgang mit Unternehmensdaten eine wichtige Rolle. Deshalb nutzen wir für die Speicherung von Dokumenten und Daten Proton. Der Schweizer Anbieter entwickelt datenschutzorientierte digitale Dienste. Sein Cloud-Speicher Proton Drive verwendet Ende-zu-Ende-Verschlüsselung, um gespeicherte Dateien zu schützen. Für Sie bedeutet die digitale Zusammenarbeit mit StartSaldo: klare Zuständigkeiten, eine organisierte Dokumentenablage und persönliche Ansprechpartner.",
        "items": []
      },
      {
        "title": "Jahresabschluss und Steuererklärung in St. Gallen",
        "description": "Auch bei einer digital geführten Buchhaltung müssen die Abschlussunterlagen vollständig sein. Wichtig sind insbesondere abgestimmte Konten, nachvollziehbare Geschäftsfälle sowie die notwendigen Unterlagen für die Unternehmenssteuererklärung. Der Kanton St. Gallen stellt für juristische Personen elektronische Deklarationsmöglichkeiten bereit. Ab der Steuerperiode 2026 ist die vollständige digitale Einreichung über die neue kantonale Webanwendung vorgesehen.",
        "items": [],
        "source": {
          "label": "Kanton St. Gallen – Elektronische Steuererklärung für juristische Personen",
          "href": "https://www.sg.ch/steuern-finanzen/steuern/elektronische-steuererklaerung/etaxes-juristische-personen.html"
        }
      }
    ],
    "processTitle": "So starten wir die Zusammenarbeit",
    "process": [
      [
        "Erstgespräch",
        "Wir lernen uns kennen und klären Ihre Bedürfnisse – und wie wir Sie am besten entlasten können."
      ],
      [
        "Aufgaben vereinbaren",
        "Wir besprechen Ihre Unterlagen und legen Umfang und Zuständigkeiten gemeinsam fest."
      ],
      [
        "Digitale Betreuung",
        "Sie stellen Ihre Unterlagen digital bereit. Wir übernehmen die vereinbarten Arbeiten."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Ihre feste Ansprechpartnerin in Rothenthurm betreut KMU und Start-ups in St. Gallen digital und persönlich – mit klaren Zuständigkeiten und nachvollziehbaren Unterlagen.",
    "faqTitle": "Häufige Fragen",
    "faq": [
      [
        "Kann ich meine Buchhaltung vollständig auslagern?",
        "Ja. Je nach vereinbartem Leistungsumfang können wir die laufende Buchhaltung und weitere administrative Aufgaben übernehmen."
      ],
      [
        "Muss ich meine Belege persönlich vorbeibringen?",
        "Nein. Die Zusammenarbeit kann digital organisiert werden. StartSaldo betreut Unternehmen von seinem Standort im Kanton Schwyz aus."
      ],
      [
        "Kann ich bestimmte Arbeiten weiterhin selbst erledigen?",
        "Ja. Eine teilweise Auslagerung ist möglich. Wichtig ist, dass die Aufgaben und Verantwortlichkeiten klar vereinbart werden."
      ]
    ],
    "endTitle": "Ihre Buchhaltung digital organisieren",
    "endSub": "Sie möchten weniger administrativen Aufwand und gleichzeitig eine persönliche Ansprechperson für Ihre Buchhaltung? Wir besprechen gerne, welche Arbeiten StartSaldo für Ihr Unternehmen übernehmen kann.",
    "metaTitle": "Digitale Treuhand für KMU und Start-ups in St. Gallen | StartSaldo",
    "metaDesc": "Finanzbuchhaltung, MWST, Löhne und Jahresabschluss für KMU und Start-ups in St. Gallen. Digital und persönlich betreut aus Rothenthurm. Kostenloses Erstgespräch.",
    "taskTable": {
      "title": "Welche Arbeiten können Sie auslagern?",
      "headers": [
        "Ihr Unternehmen",
        "StartSaldo"
      ],
      "rows": [
        [
          "Geschäftliche Unterlagen bereitstellen",
          "Laufende Finanzbuchhaltung"
        ],
        [
          "Kundenrechnungen und Zahlungen im Blick behalten",
          "Konten abstimmen"
        ],
        [
          "Informationen zu Geschäftsfällen liefern",
          "MWST-Abrechnungen"
        ],
        [
          "Unternehmensentscheidungen treffen",
          "Jahresabschluss und vereinbarte Auswertungen"
        ]
      ],
      "note": "Diese Aufteilung ist ein Beispiel und wird auf Ihre Bedürfnisse abgestimmt."
    }
  },
  "en": {
    "menu": "St. Gallen region",
    "title": "Digital accounting for SMEs and start-ups in St. Gallen",
    "titleAccent": "Personal support, clear processes.",
    "sub": "Organise your accounting more efficiently – for GmbHs, SMEs and start-ups in the canton of St. Gallen.",
    "points": ["Financial accounting and VAT", "Payroll", "Annual accounts", "Personal support and digital processes"],
    "blocksTitle": "Digital accounting does not mean doing everything yourself",
    "blocks": [
      {
        "title": "Dividing tasks sensibly",
        "description": "Filing receipts digitally is a good start. What matters is turning them into complete, traceable accounts. Smaller companies often lack time for account reconciliations, VAT returns and closing work alongside day-to-day business. StartSaldo helps you divide these tasks sensibly.",
        "items": []
      },
      {
        "title": "Protected storage for documents and data",
        "description": "Handling company data carefully matters in digital accounting. We therefore use Proton to store documents and data. This Swiss provider develops privacy-focused digital services. Proton Drive cloud storage uses end-to-end encryption to protect stored files. Working digitally with StartSaldo means clear responsibilities, organised document storage and personal contact persons.",
        "items": []
      },
      {
        "title": "Annual accounts and tax returns in St. Gallen",
        "description": "Closing records must be complete even when accounting is digital. Reconciled accounts, traceable transactions and the necessary corporate tax return documents are particularly important. The canton provides electronic declaration options for legal entities. The new E-Tax SG web application is available for tax returns from 2026.",
        "items": [],
        "source": {
          "label": "Kanton St. Gallen – Elektronische Steuererklärung für juristische Personen (German)",
          "href": "https://www.sg.ch/steuern-finanzen/steuern/elektronische-steuererklaerung/etaxes-juristische-personen.html"
        }
      }
    ],
    "processTitle": "Getting started together",
    "process": [
      [
        "Initial consultation",
        "We get to know each other, discuss your needs and how we can best support you."
      ],
      [
        "Agree responsibilities",
        "We discuss your records and agree on the scope and responsibilities together."
      ],
      [
        "Digital support",
        "You provide your documents digitally. We take over the agreed tasks."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Your fixed contact person in Rothenthurm supports SMEs and start-ups in St. Gallen digitally and personally, with clear responsibilities and traceable records.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      [
        "Can I outsource all my accounting?",
        "Yes. Depending on the agreed scope, we can take over ongoing accounting and further administrative tasks."
      ],
      [
        "Do I need to bring my receipts in person?",
        "No. Cooperation can be organised digitally. StartSaldo supports businesses from its base in the canton of Schwyz."
      ],
      [
        "Can I continue handling certain tasks myself?",
        "Yes. Partial outsourcing is possible. Tasks and responsibilities must be clearly agreed."
      ]
    ],
    "endTitle": "Organise your accounting with personal support",
    "endSub": "Would you like to reduce your administrative workload? We would be happy to discuss which tasks StartSaldo can take over for your business.",
    "metaTitle": "Digital accounting for SMEs and start-ups in St. Gallen | StartSaldo",
    "metaDesc": "Financial accounting, VAT, payroll and annual accounts for SMEs and start-ups in St. Gallen. Personal digital support from Rothenthurm. Free initial consultation.",
    "taskTable": {
      "title": "Which tasks can you outsource?",
      "headers": [
        "Your company",
        "StartSaldo"
      ],
      "rows": [
        [
          "Provide business records",
          "Ongoing financial accounting"
        ],
        [
          "Keep track of customer invoices and payments",
          "Reconcile accounts"
        ],
        [
          "Provide transaction details",
          "VAT returns"
        ],
        [
          "Make business decisions",
          "Annual accounts and agreed reports"
        ]
      ],
      "note": "This division is an example and is tailored to your needs."
    }
  }
},
  "bern": {
  "de": {
    "menu": "Region Bern",
    "title": "Buchhaltung für KMU und Start-ups in Bern",
    "titleAccent": "Persönlich und digital.",
    "sub": "Ihr Unternehmen wächst – und mit ihm der administrative Aufwand? Wir unterstützen GmbHs, KMU und Start-ups im Kanton Bern.",
    "points": ["Finanzbuchhaltung und MWST", "Lohnadministration", "Jahresabschluss", "Mehr Zeit für Ihr Unternehmen"],
    "blocksTitle": "Wenn das Unternehmen wächst, wächst auch die Buchhaltung",
    "blocks": [
      {
        "title": "Mehr Geschäftsfälle, mehr Aufgaben",
        "description": "Neue Mitarbeitende, zusätzliche Kunden und mehr Geschäftsfälle bringen häufig neue administrative Aufgaben mit sich. Was zu Beginn noch nebenbei erledigt werden konnte, benötigt zunehmend klare Abläufe und Verantwortlichkeiten. StartSaldo unterstützt Sie unter anderem bei: Sie können einzelne Aufgaben auslagern oder eine umfassendere Betreuung vereinbaren.",
        "items": [
          "Laufender Finanzbuchhaltung und Kontenabstimmungen",
          "MWST-Abrechnungen",
          "Lohnbuchhaltung und Sozialversicherungsadministration",
          "Jahresabschluss und Unternehmenssteuererklärung"
        ]
      },
      {
        "title": "Den ersten Mitarbeiter einstellen: Was kommt dazu?",
        "description": "Mit der Anstellung von Mitarbeitenden entstehen für eine GmbH zusätzliche Pflichten. Dazu gehören insbesondere: Ob und in welchem Umfang die berufliche Vorsorge obligatorisch ist, hängt von den gesetzlichen Voraussetzungen ab. StartSaldo unterstützt Sie bei der Organisation der Lohnbuchhaltung und der vereinbarten Sozialversicherungsadministration.",
        "items": [
          "Anmeldung und Abrechnung bei der zuständigen AHV-Ausgleichskasse",
          "Abschluss der obligatorischen Unfallversicherung",
          "Prüfung der Versicherungspflicht in der beruflichen Vorsorge",
          "Laufende Lohnabrechnungen und jährliche Deklarationen"
        ],
        "source": {
          "label": "ch.ch – Unfallversicherung",
          "href": "https://www.ch.ch/de/unfallversicherung-uvg/"
        }
      },
      {
        "title": "Jahresabschluss und Steuererklärung im Kanton Bern",
        "description": "Neben den laufenden Buchungen benötigen GmbHs eine ordnungsgemässe Jahresrechnung. Die Steuerverwaltung des Kantons Bern bietet eine elektronische Steuererklärung für juristische Personen an. Für die Vorbereitung sind unter anderem die Bilanz, Erfolgsrechnung und die steuerlich relevanten Unterlagen erforderlich.",
        "items": [],
        "source": {
          "label": "Kanton Bern – Steuererklärung für juristische Personen",
          "href": "https://www.sv.fin.be.ch/de/start/themen/steuererklaerung/steuererklaerung-ausfuellen-juristische-personen.html"
        }
      },
      {
        "title": "Digitale Zusammenarbeit und geschützte Dokumentenablage",
        "description": "Wir speichern Dokumente und Daten über Proton, einen Schweizer Anbieter für datenschutzorientierte digitale Dienste. Der Cloud-Speicher Proton Drive nutzt Ende-zu-Ende-Verschlüsselung zum Schutz gespeicherter Dateien. Die Zusammenarbeit mit StartSaldo kann digital organisiert werden. Persönliche Betreuung bleibt dabei ein wichtiger Bestandteil. Unser Unternehmensstandort liegt im Kanton Schwyz. Wir betreuen auch Unternehmen im Kanton Bern.",
        "items": []
      }
    ],
    "processTitle": "So starten wir die Zusammenarbeit",
    "process": [
      [
        "Erstgespräch",
        "Wir lernen uns kennen und klären Ihre Bedürfnisse – und wie wir Sie am besten entlasten können."
      ],
      [
        "Aufgaben vereinbaren",
        "Wir besprechen Ihre Unterlagen und legen Umfang und Zuständigkeiten gemeinsam fest."
      ],
      [
        "Digitale Betreuung",
        "Sie stellen Ihre Unterlagen digital bereit. Wir übernehmen die vereinbarten Arbeiten."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Ihre feste Ansprechpartnerin in Rothenthurm betreut KMU und Start-ups in Bern digital und persönlich – mit klaren Zuständigkeiten und nachvollziehbaren Unterlagen.",
    "faqTitle": "Häufige Fragen",
    "faq": [
      [
        "Kann ich Finanz- und Lohnbuchhaltung gemeinsam auslagern?",
        "Ja. Beide Bereiche können im Rahmen einer gemeinsamen Betreuung organisiert werden. Den genauen Leistungsumfang vereinbaren wir individuell."
      ],
      [
        "Unterstützt StartSaldo auch kleine GmbHs mit wenigen Mitarbeitenden?",
        "Ja. Unsere Dienstleistungen richten sich auch an kleine Unternehmen und neu gegründete GmbHs."
      ],
      [
        "Welche Informationen werden für eine erste Offerte benötigt?",
        "Hilfreich sind Angaben zur Unternehmensgrösse, der ungefähren Belegmenge, der Anzahl Mitarbeitenden und den gewünschten Leistungen."
      ]
    ],
    "endTitle": "Buchhaltung und Löhne zuverlässig organisieren",
    "endSub": "Sie möchten Ihre Finanz- und Lohnbuchhaltung professionell betreuen lassen? Wir besprechen gerne, welche Aufgaben StartSaldo für Ihr Unternehmen übernehmen kann.",
    "metaTitle": "Buchhaltung für KMU und Start-ups in Bern | StartSaldo",
    "metaDesc": "Finanzbuchhaltung, MWST, Löhne und Jahresabschluss für KMU und Start-ups in Bern. Digital und persönlich betreut aus Rothenthurm. Kostenloses Erstgespräch."
  },
  "en": {
    "menu": "Bern region",
    "title": "Accounting for SMEs and start-ups in Bern",
    "titleAccent": "Personal and digital.",
    "sub": "Is your business growing, along with its administrative workload? We support GmbHs, SMEs and start-ups in the canton of Bern.",
    "points": ["Financial accounting and VAT", "Payroll", "Annual accounts", "More time to focus on your business"],
    "blocksTitle": "As your business grows, so does your accounting",
    "blocks": [
      {
        "title": "More transactions, more tasks",
        "description": "New employees, additional customers and more transactions often bring new administrative tasks. What you once handled on the side increasingly needs clear processes and responsibilities. You can outsource individual tasks or agree on more comprehensive support.",
        "items": [
          "Ongoing financial accounting and account reconciliations",
          "VAT returns",
          "Payroll and social insurance administration",
          "Annual accounts and corporate tax returns"
        ]
      },
      {
        "title": "Hiring your first employee: what changes?",
        "description": "Hiring employees brings additional obligations for a GmbH. Whether and to what extent occupational pension coverage is compulsory depends on the legal requirements. StartSaldo helps organise payroll and the agreed social insurance administration.",
        "items": [
          "Registration and contributions with the responsible AHV compensation fund",
          "Taking out compulsory accident insurance",
          "Checking compulsory occupational pension coverage",
          "Ongoing payslips and annual declarations"
        ],
        "source": {
          "label": "ch.ch – Unfallversicherung (German)",
          "href": "https://www.ch.ch/de/unfallversicherung-uvg/"
        }
      },
      {
        "title": "Annual accounts and tax returns in the canton of Bern",
        "description": "Alongside ongoing bookkeeping, GmbHs need proper annual financial statements. The canton of Bern tax administration offers an electronic tax return for legal entities. Preparation requires the balance sheet, income statement and tax-relevant records, among other documents.",
        "items": [],
        "source": {
          "label": "Kanton Bern – Steuererklärung für juristische Personen (German)",
          "href": "https://www.sv.fin.be.ch/de/start/themen/steuererklaerung/steuererklaerung-ausfuellen-juristische-personen.html"
        }
      },
      {
        "title": "Digital cooperation and protected document storage",
        "description": "We store documents and data with Proton, a Swiss provider of privacy-focused digital services. Proton Drive cloud storage uses end-to-end encryption to protect stored files. Cooperation can be organised digitally, with personal support remaining an important part. We are based in the canton of Schwyz and also support businesses in the canton of Bern.",
        "items": []
      }
    ],
    "processTitle": "Getting started together",
    "process": [
      [
        "Initial consultation",
        "We get to know each other, discuss your needs and how we can best support you."
      ],
      [
        "Agree responsibilities",
        "We discuss your records and agree on the scope and responsibilities together."
      ],
      [
        "Digital support",
        "You provide your documents digitally. We take over the agreed tasks."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Your fixed contact person in Rothenthurm supports SMEs and start-ups in Bern digitally and personally, with clear responsibilities and traceable records.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      [
        "Can I outsource financial accounting and payroll together?",
        "Yes. Both areas can be organised within a shared support arrangement. We agree on the exact scope individually."
      ],
      [
        "Does StartSaldo support small GmbHs with few employees?",
        "Yes. Our services also support small businesses and newly founded GmbHs."
      ],
      [
        "What information is needed for an initial quote?",
        "Company size, approximate number of receipts, number of employees and the services required are helpful."
      ]
    ],
    "endTitle": "Organise your accounting with personal support",
    "endSub": "Would you like to reduce your administrative workload? We would be happy to discuss which tasks StartSaldo can take over for your business.",
    "metaTitle": "Accounting for SMEs and start-ups in Bern | StartSaldo",
    "metaDesc": "Financial accounting, VAT, payroll and annual accounts for SMEs and start-ups in Bern. Personal digital support from Rothenthurm. Free initial consultation."
  }
},
  "basel": {
  "de": {
    "menu": "Region Basel",
    "title": "Treuhand für KMU und Start-ups in Basel",
    "titleAccent": "Buchhaltung und MWST.",
    "sub": "Professionell organisierte Buchhaltung für GmbHs, KMU und Start-ups in Basel-Stadt und Basel-Landschaft.",
    "points": ["Finanzbuchhaltung und MWST", "Lohnadministration", "Jahresabschluss", "Nachvollziehbare Buchhaltung bei ausländischen Kunden und Lieferanten"],
    "blocksTitle": "Buchhaltung für Unternehmen mit Auslandgeschäften",
    "blocks": [
      {
        "title": "Euro-Rechnungen und Auslandgeschäfte sauber erfassen",
        "description": "Euro-Rechnungen, Fremdwährungszahlungen und Dienstleistungen aus dem Ausland können zusätzliche Fragen aufwerfen. Die Regeln hängen vom konkreten Geschäftsvorfall ab.",
        "items": [
          "Vollständige Dokumentation der Geschäftsvorfälle",
          "Korrekte Verbuchung von Fremdwährungsbeträgen",
          "Nachvollziehbare Behandlung von Wechselkursdifferenzen",
          "Prüfung der MWST-Behandlung bei grenzüberschreitenden Leistungen",
          "Vollständige Unterlagen für den Jahresabschluss"
        ]
      },
      {
        "title": "Fremdwährungen und Schweizer MWST",
        "description": "Eine Rechnung in Euro ist nicht automatisch mehrwertsteuerfrei. Wir besprechen Ihre Geschäftsfälle und den nötigen Betreuungs- und Abklärungsumfang individuell.",
        "items": [
          "MWST-Regeln für Leistungen an ausländische Kunden und den Bezug ausländischer Dienstleistungen prüfen",
          "Offizielle ESTV-Wechselkurse und Vorgaben für die Umrechnung in der MWST-Abrechnung beachten"
        ],
        "source": {
          "label": "ESTV – Fremdwährungskurse für die MWST",
          "href": "https://www.estv.admin.ch/de/mwst-fremdwaehrungskurse"
        }
      },
      {
        "title": "Finanzbuchhaltung, Löhne und Jahresabschluss",
        "description": "KMU und Start-ups brauchen auch ohne Auslandgeschäfte eine zuverlässige Buchhaltung. Sie können alle oder einzelne Aufgaben auslagern.",
        "items": [
          "Finanzbuchhaltung und Kontenabstimmungen",
          "MWST-Abrechnungen",
          "Lohnbuchhaltung und Sozialversicherungsadministration",
          "Jahresabschluss und Unternehmenssteuererklärung"
        ]
      },
      {
        "title": "Basel-Stadt und Basel-Landschaft: Steuererklärung für GmbHs",
        "description": "Für GmbHs in Basel-Stadt und Basel-Landschaft gelten die jeweiligen kantonalen Steuerverfahren.",
        "items": [
          "Vollständige Jahresrechnung vorbereiten",
          "Erforderliche steuerliche Unterlagen für die Unternehmenssteuererklärung zusammenstellen"
        ],
        "source": {
          "label": "Kanton Basel-Stadt – Steuererklärung für juristische Personen",
          "href": "https://www.bs.ch/themen/arbeit-und-steuern/steuererklaerung/steuererklaerung-als-juristische-person-einreichen"
        }
      },
      {
        "title": "Kanton Basel-Landschaft – Steuererklärung für juristische Personen",
        "description": "Offizielle Informationen zu den kantonalen Steuerverfahren.",
        "items": [],
        "source": {
          "label": "Kanton Basel-Landschaft – Steuererklärung für juristische Personen",
          "href": "https://konto.bl.ch/ExternalServices/EgovHubServicePage/EgovHubServicePage.aspx?externalId=626"
        }
      },
      {
        "title": "Digitale Zusammenarbeit mit geschützter Datenablage",
        "description": "Für Dokumente und Daten nutzen wir Proton, einen Schweizer Anbieter für datenschutzorientierte digitale Dienste.",
        "items": [
          "Proton Drive schützt Dateien durch Ende-zu-Ende-Verschlüsselung",
          "Digitale Betreuung für Unternehmen in Basel-Stadt und Basel-Landschaft",
          "StartSaldo arbeitet von seinem Standort im Kanton Schwyz aus"
        ]
      }
    ],
    "processTitle": "So starten wir die Zusammenarbeit",
    "process": [
      [
        "Erstgespräch",
        "Wir lernen uns kennen und klären Ihre Bedürfnisse – und wie wir Sie am besten entlasten können."
      ],
      [
        "Aufgaben vereinbaren",
        "Wir besprechen Ihre Unterlagen und legen Umfang und Zuständigkeiten gemeinsam fest."
      ],
      [
        "Digitale Betreuung",
        "Sie stellen Ihre Unterlagen digital bereit. Wir übernehmen die vereinbarten Arbeiten."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Ihre feste Ansprechpartnerin in Rothenthurm betreut KMU und Start-ups in Basel digital und persönlich – mit klaren Zuständigkeiten und nachvollziehbaren Unterlagen.",
    "faqTitle": "Häufige Fragen",
    "faq": [
      [
        "Kann StartSaldo Rechnungen in Fremdwährungen verbuchen?",
        "Wir unterstützen bei der Finanzbuchhaltung und besprechen Geschäftsfälle mit Fremdwährungen individuell. Der erforderliche Aufwand richtet sich nach Art und Umfang der Transaktionen."
      ],
      [
        "Ist eine Rechnung an einen ausländischen Kunden automatisch von der MWST befreit?",
        "Nein. Die MWST-Behandlung hängt unter anderem von der Art der Leistung und dem anwendbaren Leistungsort ab. Jeder Sachverhalt muss entsprechend beurteilt werden."
      ],
      [
        "Betreut StartSaldo sowohl Basel-Stadt als auch Basel-Landschaft?",
        "Ja. Unsere digitalen Treuhanddienstleistungen richten sich an Unternehmen in beiden Kantonen."
      ]
    ],
    "endTitle": "Ihre Buchhaltung professionell organisieren",
    "endSub": "Sie suchen eine persönliche Treuhandbetreuung für Ihr Unternehmen in Basel? Wir besprechen gerne, wie StartSaldo Sie bei Ihrer Buchhaltung und Ihren administrativen Aufgaben unterstützen kann.",
    "metaTitle": "Treuhand für KMU und Start-ups in Basel | StartSaldo",
    "metaDesc": "Finanzbuchhaltung, MWST, Löhne und Jahresabschluss für KMU und Start-ups in Basel. Digital und persönlich betreut aus Rothenthurm. Kostenloses Erstgespräch."
  },
  "en": {
    "menu": "Basel region",
    "title": "Accounting for SMEs and start-ups in Basel",
    "titleAccent": "Bookkeeping and VAT.",
    "sub": "Professionally organised accounting for GmbHs, SMEs and start-ups in Basel-Stadt and Basel-Landschaft.",
    "points": ["Financial accounting and VAT", "Payroll", "Annual accounts", "Traceable accounting for transactions with foreign customers and suppliers"],
    "blocksTitle": "Accounting for businesses with international transactions",
    "blocks": [
      {
        "title": "Recording euro invoices and cross-border business",
        "description": "Euro invoices, foreign-currency payments and services from abroad can raise additional questions. The rules depend on the specific transaction.",
        "items": [
          "Complete documentation of business transactions",
          "Correct recording of foreign-currency amounts",
          "Traceable treatment of exchange-rate differences",
          "Checking VAT treatment of cross-border services",
          "Complete records for annual accounts"
        ]
      },
      {
        "title": "Foreign currencies and Swiss VAT",
        "description": "An invoice in euros is not automatically exempt from VAT. We discuss your transactions and the accounting support and assessment needed individually.",
        "items": [
          "Check VAT rules for services to foreign customers and services purchased from abroad",
          "Follow official FTA exchange rates and requirements for conversion in VAT returns"
        ],
        "source": {
          "label": "ESTV – Fremdwährungskurse für die MWST (German)",
          "href": "https://www.estv.admin.ch/de/mwst-fremdwaehrungskurse"
        }
      },
      {
        "title": "Financial accounting, payroll and annual accounts",
        "description": "SMEs and start-ups need reliable accounting even without international transactions. You can outsource all or individual tasks.",
        "items": [
          "Financial accounting and account reconciliations",
          "VAT returns",
          "Payroll and social insurance administration",
          "Annual accounts and corporate tax returns"
        ]
      },
      {
        "title": "Basel-Stadt and Basel-Landschaft: tax returns for GmbHs",
        "description": "GmbHs in Basel-Stadt and Basel-Landschaft follow the respective cantonal tax procedures.",
        "items": [
          "Prepare complete annual accounts",
          "Compile the tax records required for the corporate tax return"
        ],
        "source": {
          "label": "Kanton Basel-Stadt – Steuererklärung für juristische Personen (German)",
          "href": "https://www.bs.ch/themen/arbeit-und-steuern/steuererklaerung/steuererklaerung-als-juristische-person-einreichen"
        }
      },
      {
        "title": "Basel-Landschaft corporate tax information",
        "description": "Official information on the cantonal tax procedure.",
        "items": [],
        "source": {
          "label": "Kanton Basel-Landschaft – Steuererklärung für juristische Personen (German)",
          "href": "https://konto.bl.ch/ExternalServices/EgovHubServicePage/EgovHubServicePage.aspx?externalId=626"
        }
      },
      {
        "title": "Digital cooperation with protected data storage",
        "description": "We use Proton for documents and data, a Swiss provider of privacy-focused digital services.",
        "items": [
          "Proton Drive protects files with end-to-end encryption",
          "Digital support for businesses in Basel-Stadt and Basel-Landschaft",
          "StartSaldo operates from its base in the canton of Schwyz"
        ]
      }
    ],
    "processTitle": "Getting started together",
    "process": [
      [
        "Initial consultation",
        "We get to know each other, discuss your needs and how we can best support you."
      ],
      [
        "Agree responsibilities",
        "We discuss your records and agree on the scope and responsibilities together."
      ],
      [
        "Digital support",
        "You provide your documents digitally. We take over the agreed tasks."
      ]
    ],
    "people": [
      "audelia"
    ],
    "personText": "Your fixed contact person in Rothenthurm supports SMEs and start-ups in Basel digitally and personally, with clear responsibilities and traceable records.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      [
        "Can StartSaldo record foreign-currency invoices?",
        "We support financial accounting and discuss foreign-currency transactions individually. The work required depends on the type and volume of transactions."
      ],
      [
        "Is an invoice to a foreign customer automatically exempt from VAT?",
        "No. VAT treatment depends on the type of service and applicable place of supply, among other factors. Each situation must be assessed accordingly."
      ],
      [
        "Does StartSaldo support both Basel-Stadt and Basel-Landschaft?",
        "Yes. Our digital accounting services support businesses in both cantons."
      ]
    ],
    "endTitle": "Organise your accounting with personal support",
    "endSub": "Would you like to reduce your administrative workload? We would be happy to discuss which tasks StartSaldo can take over for your business.",
    "metaTitle": "Accounting for SMEs and start-ups in Basel | StartSaldo",
    "metaDesc": "Financial accounting, VAT, payroll and annual accounts for SMEs and start-ups in Basel. Personal digital support from Rothenthurm. Free initial consultation."
  }
},
};

export const SITE = "https://www.startsaldo.ch";

/** Region served, per page – used in the structured data of service pages. */
const regionArea: Partial<Record<ServiceSlug, { de: string; en: string }>> = {
  "aargau": { de: "Kanton Aargau", en: "Canton of Aargau" },
  "st-gallen": { de: "Kanton St. Gallen", en: "Canton of St. Gallen" },
  "bern": { de: "Kanton Bern", en: "Canton of Bern" },
  "basel": { de: "Basel-Stadt und Basel-Landschaft", en: "Basel-Stadt and Basel-Landschaft" },

  zuerich: { de: "Kanton Zürich", en: "Canton of Zurich" },
  luzern: { de: "Kanton Luzern", en: "Canton of Lucerne" },
  schwyz: { de: "Kanton Schwyz", en: "Canton of Schwyz" },
  zug: { de: "Kanton Zug", en: "Canton of Zug" },
  hoefe: { de: "Ausserschwyz und Höfe", en: "Ausserschwyz and Höfe" },
};

/** Service and breadcrumb structured data (Google / AI assistants). */
export function serviceJsonLd(slug: ServiceSlug, lang: Lang) {
  const c = services[slug][lang];
  const url = SITE + servicePaths[slug][lang];
  const home = lang === "de" ? SITE + "/" : SITE + "/en";
  const area = regionArea[slug] ?? { de: "Schweiz", en: "Switzerland" };
  return {
    type: "application/ld+json",
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          name: c.title,
          description: c.metaDesc,
          url,
          inLanguage: lang,
          areaServed: { "@type": "Place", name: area[lang] },
          provider: {
            "@type": "AccountingService",
            name: "StartSaldo",
            url: home,
            email: "info@startsaldo.ch",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Schoosstrasse 3",
              postalCode: "6418",
              addressLocality: "Rothenthurm",
              addressRegion: "SZ",
              addressCountry: "CH",
            },
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: lang === "de" ? "Startseite" : "Home",
              item: home,
            },
            { "@type": "ListItem", position: 2, name: c.menu, item: url },
          ],
        },
      ],
    }),
  };
}


export function serviceHead(slug: ServiceSlug, lang: Lang) {
  const c = services[slug][lang];
  const other: Lang = lang === "de" ? "en" : "de";
  const url = SITE + servicePaths[slug][lang];
  return {
    meta: [
      { title: c.metaTitle },
      { name: "description", content: c.metaDesc },
      { property: "og:title", content: c.metaTitle },
      { property: "og:description", content: c.metaDesc },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      ...shareMeta(lang),
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: other, href: SITE + servicePaths[slug][other] },
    ],
    scripts: [serviceJsonLd(slug, lang)],
  };
}

