import type { Lang } from "@/components/home-copy";
import { SITE } from "@/components/service-pages";
import { shareMeta } from "@/components/structured-data";

/** Single source for every question and answer: the FAQ pages show all of them, the home pages show homeFaqIds. */
export const faqPaths = { de: "/faq", en: "/en/faq" } as const;

type FaqText = { q: string; a: string[] };
export type FaqItem = { id: string; de: FaqText; en: FaqText };
export type FaqCategory = { id: string; title: Record<Lang, string>; items: FaqItem[] };

export const faqCategories: FaqCategory[] = [
  {
    id: "einstieg",
    title: { de: "Einstieg & Zusammenarbeit", en: "Getting started & working together" },
    items: [
      { id: "erstgespraech",
        de: { q: "Wie läuft das Erstgespräch ab?", a: ["In einem kostenlosen und unverbindlichen Erstgespräch von bis zu 30 Minuten besprechen wir Ihre aktuelle Situation, Ihre Bedürfnisse und welche Aufgaben wir für Sie übernehmen können."] },
        en: { q: "How does the initial consultation work?", a: ["In a free, no-obligation initial consultation of up to 30 minutes, we discuss your current situation, your needs and which tasks we can take on for you."] } },
      { id: "wechsel-unter-dem-jahr",
        de: { q: "Kann ich meinen Treuhänder auch unter dem Jahr wechseln?", a: ["Ja, ein Treuhänderwechsel ist auch während des Geschäftsjahres möglich. Wichtig sind eine vollständige Übergabe der bisherigen Buchhaltung und die Berücksichtigung bestehender vertraglicher Vereinbarungen."] },
        en: { q: "Can I switch accounting providers?", a: ["Yes, switching accounting providers is also possible during the financial year. What matters is a complete handover of the existing accounting and taking existing contractual agreements into account."] } },
      { id: "uebernahme",
        de: { q: "Wie funktioniert die Übernahme meiner bisherigen Buchhaltung?", a: ["Wir besprechen gemeinsam, welche Unterlagen benötigt werden und welche Arbeiten bereits erledigt wurden. Auf Wunsch übernehmen wir auch die direkte Kommunikation mit Ihrem bisherigen Treuhänder und koordinieren die Übergabe."] },
        en: { q: "How does taking over my existing accounting work?", a: ["Together we discuss which documents are needed and which work has already been done. On request, we also communicate directly with your previous fiduciary and coordinate the handover."] } },
      { id: "dauer-uebernahme",
        de: { q: "Wie lange dauert die Übernahme meiner Buchhaltung?", a: ["Das hängt vom Umfang und vom aktuellen Stand Ihrer Buchhaltung sowie von der Verfügbarkeit der bisherigen Unterlagen ab."] },
        en: { q: "How long does it take to take over my accounting?", a: ["That depends on the scope and current state of your accounting and on the availability of the existing documents."] } },
      { id: "rueckstand",
        de: { q: "Was passiert, wenn meine bisherige Buchhaltung nicht aktuell oder unvollständig ist?", a: ["Wir übernehmen auch die Aufarbeitung verspäteter oder unvollständiger Buchhaltungen, bei Bedarf über mehrere Geschäftsjahre hinweg. Den Umfang der notwendigen Arbeiten besprechen wir vorgängig mit Ihnen."] },
        en: { q: "What happens if my existing accounting is not up to date or incomplete?", a: ["We also catch up on late or incomplete accounting, across several financial years if needed. We discuss the scope of the necessary work with you in advance."] } },
      { id: "ansprechpartner",
        de: { q: "Habe ich einen festen Ansprechpartner und wie schnell werden meine Fragen beantwortet?", a: ["Mit Audelia haben Sie eine feste Ansprechpartnerin, an die Sie sich bei Fragen und Anliegen direkt wenden können. Ihre Anfragen beantworten wir in der Regel innerhalb von zwei Arbeitstagen."] },
        en: { q: "Will I have a dedicated contact person, and how quickly will my questions be answered?", a: ["With Audelia, you have a dedicated contact person you can approach directly with questions and requests. We generally answer your enquiries within two working days."] } },
      { id: "persoenlich-treffen",
        de: { q: "Kann ich Sie auch persönlich treffen?", a: ["Unsere Zusammenarbeit erfolgt vollständig digital. Besprechungen finden ausschliesslich online per Videocall oder telefonisch statt."] },
        en: { q: "Can I also meet you in person?", a: ["We work together entirely digitally. Meetings take place exclusively online by video call or by phone."] } },
      { id: "sprachen",
        de: { q: "In welchen Sprachen ist die Betreuung möglich?", a: ["Wir betreuen unsere Kunden sowohl auf Deutsch als auch auf Englisch."] },
        en: { q: "In which languages are your services available?", a: ["We support our clients in both German and English."] } },
      { id: "einmalige-auftraege",
        de: { q: "Übernehmen Sie auch einmalige Aufträge?", a: ["Ja. Neben laufenden Mandaten übernehmen wir auch einmalige Aufträge, beispielsweise die Aufarbeitung rückständiger oder unvollständiger Buchhaltungen."] },
        en: { q: "Do you also accept one-off assignments?", a: ["Yes. In addition to ongoing engagements, we also undertake one-off assignments, such as bringing overdue or incomplete accounts up to date."] } },
      { id: "ohne-mitarbeitende",
        de: { q: "Unterstützen Sie auch Unternehmen ohne Mitarbeitende?", a: ["Ja. Wir betreuen auch Selbstständige, Einzelfirmen und GmbHs ohne Mitarbeitende. Der Leistungsumfang richtet sich nach Ihren individuellen Bedürfnissen."] },
        en: { q: "Do you also support businesses without employees?", a: ["Yes. We also support self-employed individuals, sole proprietorships and limited liability companies (GmbHs) without employees. Our services are tailored to your individual needs."] } },
    ],
  },
  {
    id: "kosten",
    title: { de: "Kosten & Vertragsbedingungen", en: "Costs & contract terms" },
    items: [
      { id: "kosten-buchhaltung",
        de: { q: "Was kostet die Buchhaltung bei StartSaldo?", a: ["Die Kosten richten sich nach dem Umfang Ihrer Buchhaltung, der Anzahl der Geschäftsfälle, den gewünschten Dienstleistungen und der vereinbarten Aufgabenteilung."] },
        en: { q: "What does accounting with StartSaldo cost?", a: ["The costs depend on the scope of your accounting, the number of transactions, the services you require and the agreed division of tasks."] } },
      { id: "verrechnung",
        de: { q: "Wie werden Ihre Dienstleistungen verrechnet?", a: ["Je nach Mandat rechnen wir nach Stundenaufwand ab oder erstellen Ihnen ein individuelles Angebot."] },
        en: { q: "How are your services billed?", a: ["Depending on the engagement, we charge by the hour or prepare an individual proposal for you."] } },
      { id: "softwarekosten",
        de: { q: "Fallen zusätzliche Kosten für die Buchhaltungssoftware an?", a: ["Nein. Für die von uns verwendete Buchhaltungssoftware fallen für Sie keine zusätzlichen Kosten an."] },
        en: { q: "Are there additional costs for the accounting software?", a: ["No. You pay no additional costs for the accounting software we use."] } },
      { id: "vertragslaufzeit",
        de: { q: "Gibt es eine Mindestvertragslaufzeit oder Kündigungsfrist?", a: ["Unsere Mandate werden auf unbestimmte Zeit abgeschlossen und können von beiden Seiten jederzeit gekündigt werden."] },
        en: { q: "Is there a minimum contract term or notice period?", a: ["Our engagements are concluded for an indefinite period and can be terminated by either party at any time."] } },
      { id: "spaeter-wechseln",
        de: { q: "Kann ich meine Buchhaltung später wieder selbst übernehmen oder zu einem anderen Treuhänder wechseln?", a: ["Ja. Bei Beendigung des Mandats stellen wir Ihnen die entsprechenden Buchhaltungsdaten und Unterlagen für die Übergabe zur Verfügung. Der dafür anfallende Arbeitsaufwand wird gemäss vereinbartem Stundenhonorar verrechnet."] },
        en: { q: "Can I take my accounting back later or move to another fiduciary?", a: ["Yes. When the engagement ends, we provide you with the relevant accounting data and documents for the handover. The work involved is charged at the agreed hourly rate."] } },
    ],
  },
  {
    id: "ablaeufe",
    title: { de: "Buchhaltung & Arbeitsabläufe", en: "Accounting & workflows" },
    items: [
      { id: "teilauslagerung",
        de: { q: "Kann ich auch nur einen Teil meiner Buchhaltung auslagern?", a: ["Ja. Sie entscheiden, welche Aufgaben Sie selbst erledigen möchten und in welchen Bereichen Sie unsere Unterstützung benötigen. Auch die Übernahme einzelner Arbeiten wie der MWST-Abrechnung oder des Jahresabschlusses ist möglich."] },
        en: { q: "Can I outsource only part of my accounting?", a: ["Yes. You decide which tasks you want to handle yourself and where you need our support. We can also take on individual tasks such as the VAT return or the annual accounts."] } },
      { id: "eigene-aufgaben",
        de: { q: "Welche Aufgaben muss ich weiterhin selbst erledigen?", a: ["Die Aufgabenteilung richtet sich nach Ihren Wünschen. Gemeinsam legen wir fest, welche Arbeiten wir übernehmen und welche Aufgaben bei Ihnen verbleiben."] },
        en: { q: "Which tasks do I still have to do myself?", a: ["The division of tasks is based on your wishes. Together we define which work we take on and which tasks remain with you."] } },
      { id: "software",
        de: { q: "Benötige ich eine eigene Buchhaltungssoftware?", a: ["Nein. Wir führen Ihre Buchhaltung mit unserer eigenen Buchhaltungssoftware, die wir an die Anforderungen Ihres Unternehmens anpassen können. Für die von uns verwendete Software entstehen Ihnen keine zusätzlichen Lizenzkosten. Die benötigten Auswertungen und Buchhaltungsunterlagen stellen wir Ihnen im vereinbarten Umfang zur Verfügung."] },
        en: { q: "Do I need my own accounting software?", a: ["No. We keep your accounts using our own accounting software, which we can tailor to your company’s requirements. You incur no additional licence costs for the software we use. We provide the required reports and accounting documents to the agreed extent."] } },
      { id: "belege-haeufigkeit",
        de: { q: "Wie oft muss ich meine Belege einreichen?", a: ["Idealerweise reichen Sie Ihre Belege einmal pro Monat ein. So bleibt Ihre Buchhaltung aktuell und offene Fragen können zeitnah geklärt werden."] },
        en: { q: "How often do I need to submit my accounting documents?", a: ["Ideally, you should submit your documents once a month. This helps keep your accounts up to date and allows any outstanding questions to be resolved promptly."] } },
      { id: "auswertungen",
        de: { q: "Welche Auswertungen erhalte ich von StartSaldo?", a: ["In der Regel stellen wir Ihnen jährlich die Bilanz, Erfolgsrechnung sowie eine Übersicht der offenen Posten zur Verfügung, sofern diese entsprechend geführt werden.", "Auf Wunsch erstellen wir auch Auswertungen per Monatsende. Bitte teilen Sie uns dies mindestens eine Woche vor dem jeweiligen Monatsende mit. Zusätzliche Auswertungen werden nach Stundenaufwand verrechnet."] },
        en: { q: "Which reports do I receive from StartSaldo?", a: ["As a rule, we provide you once a year with the balance sheet, the income statement and an overview of outstanding items, provided these are kept accordingly.", "On request, we also prepare month-end reports. Please let us know at least one week before the relevant month-end. Additional reports are charged by the hour."] } },
      { id: "zugriff-zahlen",
        de: { q: "Wie erhalte ich Einblick in meine aktuellen Buchhaltungszahlen?", a: ["Gerne stellen wir Ihnen auf Anfrage aktuelle Auswertungen wie die Bilanz, Erfolgsrechnung oder eine Übersicht der offenen Posten zur Verfügung."] },
        en: { q: "How can I see my current accounting figures?", a: ["On request, we are happy to provide current reports such as the balance sheet, the income statement or an overview of outstanding items."] } },
    ],
  },
  {
    id: "datenschutz",
    title: { de: "Datenschutz & Dokumentenaustausch", en: "Data protection & document exchange" },
    items: [
      { id: "belege-uebermitteln",
        de: { q: "Wie übermittle ich Ihnen meine Belege und Unterlagen?", a: ["Am besten übermitteln Sie uns Ihre Belege und Unterlagen verschlüsselt über Proton Drive. Einzelne Belege ohne sensible Personaldaten und Rückfragen können Sie uns auch per E-Mail senden.", "Unterlagen mit sensiblen Personaldaten – etwa Lohnabrechnungen, Lohnausweise oder AHV-Nummern – tauschen wir ausschliesslich über Proton Drive aus, niemals per E-Mail. Das gilt für Unterlagen, die Sie uns senden, ebenso wie für Unterlagen, die wir Ihnen senden."] },
        en: { q: "How do I send you my receipts and documents?", a: ["The best way to send us your receipts and documents is encrypted via Proton Drive. You can also send individual receipts without sensitive employee data and queries by email.", "We exchange documents containing sensitive employee data – such as payslips, salary certificates or AHV (social security) numbers – exclusively via Proton Drive, never by email. This applies both to documents you send us and to documents we send you."] } },
      { id: "speicherort",
        de: { q: "Wo werden meine Buchhaltungsunterlagen gespeichert?", a: ["Für die digitale Dokumentenablage nutzen wir Proton Drive, einen Dienst des Schweizer Anbieters Proton, der besonderen Wert auf Datenschutz und Verschlüsselung legt."] },
        en: { q: "Where are my accounting documents stored?", a: ["For digital document storage we use Proton Drive, a service from the Swiss provider Proton, which places particular emphasis on data protection and encryption."] } },
      { id: "zugriff-unterlagen",
        de: { q: "Wer hat Zugriff auf meine Buchhaltungsunterlagen?", a: ["Audelia und Sarah führen Ihre Buchhaltung und haben Zugriff auf Ihre Buchhaltungsunterlagen. Daniel bringt sein Fachwissen zu Krypto und IT ein. Bei Krypto-Mandaten erhält er Einblick in Ihre Unterlagen, wenn das Mandat es erfordert. Ihre Daten und Unterlagen werden vertraulich behandelt."] },
        en: { q: "Who has access to my accounting documents?", a: ["Audelia and Sarah keep your accounts and have access to your accounting documents. Daniel contributes his crypto and IT expertise. For cryptocurrency engagements, he has access to your documents when the engagement requires it. Your data and documents are treated confidentially."] } },
      { id: "proton-konto",
        de: { q: "Muss ich selbst über ein Proton-Konto verfügen?", a: ["Nein. Für die Zusammenarbeit mit StartSaldo benötigen Sie kein eigenes Proton-Konto."] },
        en: { q: "Do I need my own Proton account?", a: ["No. You do not need your own Proton account to work with StartSaldo."] } },
    ],
  },
];

/** The questions shown on the home pages, in this order. */
export const homeFaqIds = ["kosten-buchhaltung", "wechsel-unter-dem-jahr", "teilauslagerung", "rueckstand", "vertragslaufzeit"];

export const allFaqItems = () => faqCategories.flatMap((c) => c.items);

export function homeFaq(lang: Lang) {
  const all = allFaqItems();
  return homeFaqIds.flatMap((id) => { const item = all.find((i) => i.id === id); return item ? [{ id, ...item[lang] }] : []; });
}

export const faqCopy = {
  de: {
    title: "Häufige Fragen zu StartSaldo",
    seoTitle: "Häufige Fragen (FAQ) zu Buchhaltung & Treuhand | StartSaldo",
    description: "Antworten auf häufige Fragen zu Treuhänderwechsel, Kosten, Abläufen und Datenschutz bei StartSaldo. Jetzt kostenloses Erstgespräch vereinbaren.",
    intro: "Sie überlegen, Ihre Buchhaltung auszulagern oder Ihren bisherigen Treuhänder zu wechseln? Hier finden Sie Antworten auf häufige Fragen rund um die Zusammenarbeit mit uns.",
    jump: "Themen",
    ctaTitle: "Ihre Frage war nicht dabei?",
    cta: "Gerne beantworten wir Ihre Fragen in einem kostenlosen und unverbindlichen Erstgespräch von bis zu 30 Minuten.",
    button: "Kostenloses Erstgespräch vereinbaren",
    breadcrumb: "Startseite",
    homeAll: "Alle Fragen & Antworten ansehen",
  },
  en: {
    title: "Frequently asked questions about StartSaldo",
    seoTitle: "FAQ: Accounting & Fiduciary Questions Answered | StartSaldo",
    description: "Answers to frequent questions about changing fiduciary, costs, workflows and data protection at StartSaldo. Book your free initial consultation.",
    intro: "Are you thinking about outsourcing your accounting or changing your current fiduciary? Here you will find answers to frequently asked questions about working with us.",
    jump: "Topics",
    ctaTitle: "Didn’t find your question?",
    cta: "We are happy to answer your questions in a free, no-obligation initial consultation of up to 30 minutes.",
    button: "Book a free initial consultation",
    breadcrumb: "Home",
    homeAll: "See all questions & answers",
  },
};

export function faqHead(lang: Lang) {
  const t = faqCopy[lang];
  const url = SITE + faqPaths[lang];
  return {
    meta: [{ title: t.seoTitle }, { name: "description", content: t.description }, { property: "og:title", content: t.seoTitle }, { property: "og:description", content: t.description }, { property: "og:type", content: "website" }, { property: "og:url", content: url }, ...shareMeta(lang)],
    links: [{ rel: "canonical", href: url }, ...(["de", "en"] as const).map((l) => ({ rel: "alternate", hrefLang: l, href: SITE + faqPaths[l] })), { rel: "alternate", hrefLang: "x-default", href: SITE + faqPaths.de }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", name: t.title, url, inLanguage: lang, mainEntity: allFaqItems().map((item) => ({ "@type": "Question", name: item[lang].q, acceptedAnswer: { "@type": "Answer", text: item[lang].a.join(" ") } })) }) }],
  };
}
