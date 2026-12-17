import type { ServiceCopy } from "@/components/service-pages";
import type { Lang } from "@/components/home-copy";

const sourceUrls = [
  "https://www.kmu.admin.ch/de/rechtsform-einzelunternehmen",
  "https://www.kmu.admin.ch/de/selbststaendigkeit-ein-leitfaden",
  "https://www.ahv-iv.ch/de/Merkbl%C3%A4tter/Beitr%C3%A4ge-AHV-IV-EO-ALV",
  "https://www.kmu.admin.ch/de/besteuerung-einzel-und-personengesellschaften",
  "https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de",
] as const;
const sources = (labels: [string, string, string, string, string]) => labels.map((label, i) => ({ label, href: sourceUrls[i] ?? "" }));

/** Approved, fixed sole-proprietorship service content in both languages. */
export const einzelfirmaCopy: Record<Lang, ServiceCopy> = {
  de: {
    menu: "Buchhaltung für Einzelfirmen",
    title: "Buchhaltung für Einzelfirmen und Selbstständige in der Schweiz",
    titleAccent: "",
    sub: "Sie haben sich selbstständig gemacht, arbeiten nebenberuflich auf eigene Rechnung oder führen bereits seit einigen Jahren eine Einzelfirma?",
    intro: [
      "Wir unterstützen Sie bei Ihrer Buchhaltung, der Abrechnung mit der Ausgleichskasse und Ihrer Steuererklärung. Dabei übernehmen wir genau die Aufgaben, bei denen Sie Unterstützung benötigen.",
      "Persönlich betreut. Digital organisiert. Individuell abgerechnet.",
    ],
    sections: [
      {
        title: "Selbstständig – und plötzlich für alles selbst verantwortlich",
        blocks: [
          { type: "paragraph", text: "Mit der Selbstständigkeit kommen einige administrative Aufgaben hinzu, die zuvor möglicherweise Ihr Arbeitgeber übernommen hat." },
          { type: "paragraph", text: "Gerade zu Beginn stellen sich viele Fragen:" },
          { type: "list", items: [
            "Muss ich meine Selbstständigkeit bei der SVA anmelden?",
            "Reicht eine einfache Einnahmen-Ausgaben-Rechnung?",
            "Welche Ausgaben darf ich geschäftlich verbuchen?",
            "Wie gehe ich mit privaten Zahlungen über mein Geschäftskonto um?",
            "Wie viel Geld sollte ich für Steuern und Sozialversicherungen zurücklegen?",
            "Ab wann muss ich Mehrwertsteuer abrechnen?",
          ] },
          { type: "paragraph", text: "Wir helfen Ihnen, diese Fragen zu klären und Ihre Buchhaltung von Anfang an sinnvoll zu organisieren. Auch wenn Sie bereits länger selbstständig sind und Ihre bisherigen Abläufe vereinfachen möchten, unterstützen wir Sie gerne." },
        ],
      },
      {
        title: "Ab wann gelte ich als selbstständig?",
        blocks: [
          { type: "paragraph", text: "Eine Einzelfirma kann bereits mit der Aufnahme einer selbstständigen Geschäftstätigkeit entstehen. Dafür ist weder ein bestimmtes Mindestkapital noch zwingend ein Handelsregistereintrag erforderlich." },
          { type: "paragraph", text: "Ob Sie sozialversicherungsrechtlich als selbstständig erwerbend anerkannt werden, entscheidet die zuständige Ausgleichskasse anhand Ihrer konkreten Tätigkeit." },
          { type: "paragraph", text: "Dabei spielen unter anderem folgende Kriterien eine Rolle:" },
          { type: "list", items: [
            "Sie arbeiten im eigenen Namen und auf eigene Rechnung.",
            "Sie tragen das wirtschaftliche Risiko Ihrer Tätigkeit.",
            "Sie organisieren Ihre Arbeit weitgehend selbstständig.",
            "Sie treten eigenständig am Markt auf.",
          ] },
          { type: "paragraph", text: "Auch eine nebenberufliche Tätigkeit kann als selbstständige Erwerbstätigkeit gelten." },
          { type: "paragraph", text: "Wir unterstützen Sie bei der Zusammenstellung der erforderlichen Unterlagen und bei administrativen Abklärungen mit der zuständigen Ausgleichskasse." },
        ],
      },
      {
        title: "Milchbüchleinrechnung oder doppelte Buchhaltung?",
        blocks: [
          { type: "paragraph", text: "Anders als bei einer GmbH ist bei einer Einzelfirma nicht in jedem Fall eine doppelte Buchhaltung erforderlich." },
          { type: "paragraph", text: "Gemäss Art. 957 des Schweizer Obligationenrechts gelten folgende Anforderungen:" },
          { type: "table", headers: ["Umsatzerlös im letzten Geschäftsjahr", "Buchführungspflicht"], rows: [
            ["Unter CHF 500'000", "Vereinfachte Buchhaltung über Einnahmen, Ausgaben und Vermögenslage"],
            ["Ab CHF 500'000", "Ordentliche Buchführung und Rechnungslegung mit Bilanz und Erfolgsrechnung"],
          ] },
          { type: "paragraph", text: "Die vereinfachte Buchhaltung wird umgangssprachlich auch als Milchbüchleinrechnung bezeichnet." },
          { type: "paragraph", text: "Eine doppelte Buchhaltung kann jedoch bereits bei einem tieferen Umsatz sinnvoll sein, beispielsweise wenn Sie viele Geschäftsfälle, offene Kundenrechnungen, grössere Investitionen oder mehrere Bankkonten haben." },
          { type: "paragraph", text: "Gemeinsam schauen wir, welche Form der Buchhaltung für Ihre Einzelfirma sinnvoll ist." },
        ],
      },
      {
        title: "Privat und geschäftlich sauber auseinanderhalten",
        blocks: [
          { type: "paragraph", text: "Bei einer Einzelfirma bilden das Unternehmen und dessen Inhaber rechtlich keine getrennten Personen. Umso wichtiger ist eine saubere buchhalterische und steuerliche Abgrenzung." },
          { type: "paragraph", text: "Ein separates Geschäftskonto kann die Buchhaltung erheblich vereinfachen." },
          { type: "paragraph", text: "Typische Situationen aus dem Alltag von Selbstständigen:" },
          { type: "table", headers: ["Geschäftsfall", "Buchhalterische Behandlung"], rows: [
            ["Sie bezahlen eine Geschäftsrechnung mit Ihrer privaten Bankkarte.", "Geschäftsausgabe und private Finanzierung werden erfasst."],
            ["Sie überweisen Geld vom Geschäftskonto auf Ihr Privatkonto.", "Privatentnahme, kein geschäftlicher Aufwand."],
            ["Sie bezahlen private Einkäufe über das Geschäftskonto.", "Privatentnahme, grundsätzlich nicht steuerlich abzugsfähig."],
            ["Sie nutzen Ihr Fahrzeug oder Mobiltelefon privat und geschäftlich.", "Die private und geschäftliche Nutzung muss steuerlich korrekt berücksichtigt werden."],
          ] },
          { type: "paragraph", text: "Privateinlagen und Privatentnahmen werden bei einer doppelten Buchhaltung über entsprechende Konten erfasst." },
          { type: "paragraph", text: "So bleibt nachvollziehbar, was tatsächlich zu Ihrem Geschäft gehört und wie viel Sie mit Ihrer Tätigkeit verdienen." },
        ],
      },
      {
        title: "AHV und Abrechnung mit der Ausgleichskasse",
        blocks: [
          { type: "paragraph", text: "Als selbstständig erwerbende Person rechnen Sie Ihre eigenen AHV-, IV- und EO-Beiträge direkt mit der zuständigen Ausgleichskasse ab. Hinzu kommen unter anderem Beiträge an die Familienausgleichskasse." },
          { type: "paragraph", text: "Die provisorischen Beiträge basieren auf Ihrem voraussichtlichen Einkommen aus der selbstständigen Erwerbstätigkeit. Die definitive Abrechnung erfolgt später auf Grundlage der steuerlich ermittelten Einkünfte und der sozialversicherungsrechtlichen Berechnungsregeln." },
          { type: "paragraph", text: "Gerade bei schwankenden Einkünften ist es sinnvoll, die provisorischen Beiträge regelmässig zu überprüfen, um grössere Nachzahlungen möglichst zu vermeiden." },
          { type: "paragraph", text: "Wir unterstützen Sie bei der Bereitstellung der benötigten Zahlen und bei Abklärungen mit Ihrer Ausgleichskasse." },
        ],
      },
      {
        title: "Steuererklärung für Selbstständige",
        blocks: [
          { type: "paragraph", text: "Bei einer Einzelfirma wird der Geschäftsgewinn nicht separat wie bei einer GmbH besteuert. Er fliesst als Einkommen aus selbstständiger Erwerbstätigkeit in Ihre persönliche Steuererklärung ein. Auch das Geschäftsvermögen ist für die kantonale und kommunale Vermögenssteuer relevant." },
          { type: "paragraph", text: "Dabei ist der Geschäftserfolg massgebend – nicht der Betrag, den Sie privat aus Ihrer Einzelfirma beziehen." },
          { type: "paragraph", text: "Eine sorgfältige Buchhaltung bildet die Grundlage dafür, geschäftlich begründete Ausgaben korrekt zu berücksichtigen und die erforderlichen Angaben für Ihre Steuererklärung bereitzustellen." },
          { type: "paragraph", text: "Auf Wunsch übernehmen wir neben Ihrer Geschäftsbuchhaltung auch die Erstellung Ihrer persönlichen Steuererklärung." },
          { type: "link", slug: "steuern", label: "Mehr über unsere Steuerdienstleistungen erfahren" },
        ],
      },
      {
        title: "Unsere Leistungen für Ihre Einzelfirma",
        blocks: [
          { type: "paragraph", text: "Sie entscheiden, welche Aufgaben Sie selbst erledigen möchten und welche wir für Sie übernehmen." },
          { type: "list", items: [
            "Einrichtung und laufende Führung Ihrer Finanzbuchhaltung",
            "Überprüfung und Aufarbeitung bestehender Buchhaltungen",
            "Erstellung des Jahresabschlusses bzw. der erforderlichen Jahresauswertungen",
            "Administrative Unterstützung bei AHV und Sozialversicherungen",
            "MWST-Abrechnungen, sofern erforderlich",
            "Erstellung Ihrer persönlichen Steuererklärung",
            "Lohnbuchhaltung, falls Sie Mitarbeitende beschäftigen",
          ] },
        ],
      },
      {
        title: "Was kostet die Buchhaltung für eine Einzelfirma?",
        blocks: [
          { type: "paragraph", text: "Eine kleine Einzelfirma mit wenigen Geschäftsfällen benötigt in der Regel weniger buchhalterischen Aufwand als ein Betrieb mit Mitarbeitenden, Lagerbestand oder zahlreichen Kundenrechnungen." },
          { type: "paragraph", text: "Die Kosten hängen insbesondere von folgenden Faktoren ab:" },
          { type: "list", items: [
            "Anzahl und Komplexität der Geschäftsfälle",
            "Zustand und Organisation Ihrer Buchhaltungsunterlagen",
            "Art der benötigten Buchhaltung",
            "MWST-Pflicht und allfällige Lohnbuchhaltung",
            "Gewünschter Leistungsumfang",
          ] },
          { type: "paragraph", text: "Je nach Mandat rechnen wir nach Stundenaufwand ab oder erstellen Ihnen ein individuelles Angebot. Für die von uns verwendete Buchhaltungssoftware fallen für Sie keine zusätzlichen Kosten an." },
          { type: "paragraph", text: "Unsere Mandate sind unbefristet und können jederzeit gekündigt werden." },
        ],
      },
    ],
    blocksTitle: "",
    blocks: [],
    processTitle: "",
    process: [],
    people: ["audelia"],
    personText: "Audelia ist Sachbearbeiterin Rechnungswesen und bringt {audeliaYears} Jahre Erfahrung im Finanzbereich mit. Mit ihr haben Sie eine feste Ansprechpartnerin für Ihre buchhalterischen und administrativen Anliegen.",
    faqTitle: "Häufige Fragen zur Buchhaltung einer Einzelfirma",
    faq: [
      ["Brauche ich auch im Nebenerwerb eine Buchhaltung?", "Auch bei einer nebenberuflich geführten Einzelfirma müssen die geschäftlichen Einnahmen, Ausgaben und die Vermögenslage nachvollziehbar dokumentiert werden. Die Anforderungen richten sich nach den gesetzlichen Vorgaben und der konkreten Tätigkeit."],
      ["Muss ich mir als Inhaber einer Einzelfirma einen Lohn auszahlen?", "Nein. Als Inhaber Ihrer Einzelfirma sind Sie nicht bei Ihrem eigenen Einzelunternehmen angestellt. Geld, das Sie für private Zwecke beziehen, wird grundsätzlich als Privatentnahme und nicht als Lohnaufwand behandelt."],
      ["Ab wann wird meine Einzelfirma mehrwertsteuerpflichtig?", "Grundsätzlich ab einem massgebenden weltweiten Jahresumsatz von CHF 100'000. Entscheidend sind dabei die Art der Leistungen und die gesetzlichen Voraussetzungen."],
      ["Kann ich meine Buchhaltung weiterhin teilweise selbst führen?", "Ja. Wir stimmen die Aufgabenteilung individuell mit Ihnen ab. Gerne übernehmen wir auch nur einzelne Arbeiten wie den Jahresabschluss oder die MWST-Abrechnung."],
      ["Kann StartSaldo meine bisherige Buchhaltung aufarbeiten?", "Ja. Auch wenn Ihre Buchhaltung nicht aktuell oder unvollständig ist, unterstützen wir Sie gerne bei der Aufarbeitung – bei Bedarf auch über mehrere Geschäftsjahre hinweg."],
    ],
    faqGuide: { question: "Ab wann wird meine Einzelfirma mehrwertsteuerpflichtig?", slug: "mwst-pflicht-schweiz", label: "Mehr zur MWST-Pflicht in unserem Ratgeber" },
    faqSources: sources([
      "SECO KMU-Portal – Rechtsform Einzelunternehmen",
      "SECO KMU-Portal – Selbstständigkeit",
      "Informationsstelle AHV/IV – Beiträge der Selbstständigerwerbenden",
      "SECO KMU-Portal – Besteuerung von Einzelunternehmen",
      "Schweizerisches Obligationenrecht, Art. 957 ff.",
    ]),
    endTitle: "Sie kümmern sich um Ihr Geschäft. Wir unterstützen Sie bei der Buchhaltung.",
    endSub: "Ob Sie gerade erst mit Ihrer Selbstständigkeit beginnen oder bereits eine bestehende Einzelfirma führen: Gerne besprechen wir mit Ihnen, welche Unterstützung Sie benötigen.\n\nIn einem kostenlosen und unverbindlichen Erstgespräch von bis zu 30 Minuten nehmen wir uns Zeit für Ihre Fragen.",
    metaTitle: "Buchhaltung für Einzelfirmen & Selbstständige | StartSaldo",
    metaDesc: "Buchhaltung für Ihre Einzelfirma in der Schweiz: Unterstützung bei AHV-Abrechnung, MWST, Jahresabschluss und Steuererklärung. Persönlich betreut.",
  },
  en: {
    menu: "Sole proprietorship accounting",
    title: "Accounting Services for Sole Proprietors and Self-Employed Professionals in Switzerland",
    titleAccent: "",
    sub: "Have you recently become self-employed, started working freelance alongside your regular job or been running your own sole proprietorship for several years?",
    intro: [
      "We support you with your bookkeeping, social security administration and personal tax return. Together, we determine which tasks you would like us to take care of.",
      "Personal support. Digital collaboration. Transparent fees.",
    ],
    sections: [
      {
        title: "Self-employed – and suddenly responsible for everything",
        blocks: [
          { type: "paragraph", text: "Becoming self-employed brings additional administrative responsibilities that may previously have been handled by your employer." },
          { type: "paragraph", text: "Many questions arise, particularly when starting out:" },
          { type: "list", items: [
            "Do I need to register as self-employed with a social security compensation office?",
            "Is simplified bookkeeping sufficient for my business?",
            "Which expenses can I record as business expenses?",
            "How do I separate personal and business transactions?",
            "How much should I set aside for taxes and social security contributions?",
            "When do I need to register for VAT?",
          ] },
          { type: "paragraph", text: "We help you clarify these questions and organise your bookkeeping in a way that suits your business. We also support established sole proprietors who would like to simplify their existing accounting processes." },
        ],
      },
      {
        title: "When am I considered self-employed in Switzerland?",
        blocks: [
          { type: "paragraph", text: "A sole proprietorship can be established when you begin carrying out an independent business activity. No minimum capital is required, and registration with the Commercial Register is not mandatory in every case." },
          { type: "paragraph", text: "For social security purposes, the responsible compensation office (Ausgleichskasse, often referred to as SVA) determines whether you qualify as self-employed based on your actual business activities." },
          { type: "paragraph", text: "Relevant criteria include:" },
          { type: "list", items: [
            "Working in your own name and on your own account.",
            "Bearing the financial risks associated with your business.",
            "Organising your work independently.",
            "Operating independently in the market.",
          ] },
          { type: "paragraph", text: "A part-time business activity alongside regular employment may also qualify as self-employment." },
          { type: "paragraph", text: "We can assist you with preparing the necessary documents and handling administrative enquiries with your compensation office." },
        ],
      },
      {
        title: "Simplified bookkeeping or double-entry accounting?",
        blocks: [
          { type: "paragraph", text: "Unlike a Swiss limited liability company (GmbH), a sole proprietorship is not always required to maintain double-entry accounts." },
          { type: "paragraph", text: "Under Art. 957 of the Swiss Code of Obligations, the following requirements apply:" },
          { type: "table", headers: ["Annual turnover in the previous financial year", "Accounting requirements"], rows: [
            ["Below CHF 500,000", "Simplified accounting covering income, expenses and financial position"],
            ["CHF 500,000 or more", "Full accounting and financial reporting, including a balance sheet and profit and loss statement"],
          ] },
          { type: "paragraph", text: "Simplified accounting is commonly referred to in Switzerland as a «Milchbüchleinrechnung»." },
          { type: "paragraph", text: "However, double-entry accounting may also be beneficial below the statutory turnover threshold, particularly if your business has numerous transactions, outstanding customer invoices, significant investments or multiple bank accounts." },
          { type: "paragraph", text: "Together, we determine which accounting method is appropriate for your sole proprietorship." },
        ],
      },
      {
        title: "Keeping personal and business finances separate",
        blocks: [
          { type: "paragraph", text: "A sole proprietorship and its owner are not separate legal entities. This makes it particularly important to distinguish between personal and business transactions for accounting and tax purposes." },
          { type: "paragraph", text: "A separate business bank account can make bookkeeping considerably easier." },
          { type: "table", headers: ["Everyday situation", "Accounting treatment"], rows: [
            ["You pay a business invoice using your personal bank card.", "Recorded as a business expense financed privately."],
            ["You transfer money from your business account to your personal account.", "Owner's withdrawal, not a business expense."],
            ["You pay for personal purchases using your business account.", "Owner's withdrawal, generally not tax-deductible."],
            ["You use your vehicle or mobile phone for both personal and business purposes.", "Personal and business use must be appropriately accounted for."],
          ] },
          { type: "paragraph", text: "In double-entry accounting, owner's contributions and withdrawals are recorded in the relevant accounts." },
          { type: "paragraph", text: "This helps you keep track of your business expenses and understand how much your business is actually earning." },
        ],
      },
      {
        title: "Social security contributions for self-employed professionals",
        blocks: [
          { type: "paragraph", text: "As a self-employed person in Switzerland, you pay your own social security contributions directly to the responsible compensation office." },
          { type: "paragraph", text: "These include contributions to:" },
          { type: "list", items: [
            "Old-age and survivors' insurance (AHV/OASI)",
            "Disability insurance (IV/DI)",
            "Income compensation insurance (EO)",
            "Family allowance funds (FAK)",
          ] },
          { type: "paragraph", text: "Provisional contributions are based on your estimated income from self-employment. The final assessment is subsequently calculated using your income as determined for tax purposes and the applicable social security rules." },
          { type: "paragraph", text: "If your income fluctuates, it is advisable to review your provisional contributions regularly to help avoid unexpected additional payments." },
          { type: "paragraph", text: "We assist you in preparing the required financial information and handling enquiries with your compensation office." },
        ],
      },
      {
        title: "Personal tax returns for sole proprietors",
        blocks: [
          { type: "paragraph", text: "Unlike a GmbH, a sole proprietorship is not taxed separately from its owner. Business profits are included as income from self-employment in your personal tax return." },
          { type: "paragraph", text: "Business assets are also relevant for cantonal and municipal wealth taxes." },
          { type: "paragraph", text: "Your taxable business income is based on your business results, not simply on the amount of money you withdraw for personal use." },
          { type: "paragraph", text: "Accurate bookkeeping helps ensure that justified business expenses are properly recorded and that the necessary financial information is available for your tax return." },
          { type: "paragraph", text: "If required, we can prepare your personal tax return alongside your business accounts." },
          { type: "link", slug: "steuern", label: "Learn more about our tax services" },
        ],
      },
      {
        title: "Our accounting services for your sole proprietorship",
        blocks: [
          { type: "paragraph", text: "You decide which tasks you would like to handle yourself and which ones we take care of." },
          { type: "list", items: [
            "Setting up and maintaining your financial accounts",
            "Reviewing and updating incomplete bookkeeping records",
            "Preparing annual financial statements or the required annual accounting reports",
            "Administrative support with AHV and social security matters",
            "VAT returns, where required",
            "Preparation of your personal tax return",
            "Payroll accounting if you employ staff",
          ] },
        ],
      },
      {
        title: "How much does accounting for a sole proprietorship cost?",
        blocks: [
          { type: "paragraph", text: "A small freelance business with only a few transactions generally requires less accounting work than a business with employees, inventory or numerous customer invoices." },
          { type: "paragraph", text: "The cost depends on several factors:" },
          { type: "list", items: [
            "Number and complexity of business transactions",
            "Condition and organisation of your accounting records",
            "Type of accounting required",
            "VAT obligations and payroll requirements",
            "Scope of the services requested",
          ] },
          { type: "paragraph", text: "Depending on the engagement, we charge on an hourly basis or prepare an individual quote. There are no additional charges for the accounting software we use." },
          { type: "paragraph", text: "Our engagements are open-ended and may be terminated at any time by either party." },
        ],
      },
    ],
    blocksTitle: "",
    blocks: [],
    processTitle: "",
    process: [],
    people: ["audelia"],
    personText: "Audelia is a trained accounting clerk with {audeliaYears} years of experience in finance. She is your dedicated point of contact for accounting and administrative enquiries.",
    faqTitle: "Frequently asked questions",
    faq: [
      ["Do I need to keep accounts if I am only self-employed part-time?", "Yes. Even if you operate a sole proprietorship alongside regular employment, your business income, expenses and financial position must be properly documented in accordance with the applicable requirements."],
      ["Do I need to pay myself a salary as a sole proprietor?", "No. As a sole proprietor, you are not an employee of your own business. Money withdrawn for personal use is generally treated as an owner's withdrawal rather than a salary expense."],
      ["When does my sole proprietorship need to register for VAT?", "VAT registration is generally required once the relevant annual worldwide turnover reaches CHF 100,000. However, the nature of your business activities and the applicable statutory requirements must also be considered."],
      ["Can I continue managing part of my bookkeeping myself?", "Yes. We agree on the division of responsibilities individually. We can also take care of specific tasks, such as preparing your annual accounts or VAT returns."],
      ["Can StartSaldo help me catch up on outstanding bookkeeping?", "Yes. If your bookkeeping is incomplete or not up to date, we can help bring your accounts up to date, including previous financial years where necessary."],
    ],
    faqGuide: { question: "When does my sole proprietorship need to register for VAT?", slug: "mwst-pflicht-schweiz", label: "Read our guide to VAT registration in Switzerland" },
    faqSources: sources([
      "SECO SME Portal – Sole proprietorships",
      "SECO SME Portal – A guide to self-employment",
      "OASI/DI Information Centre – Social security contributions",
      "SECO SME Portal – Taxation of sole proprietorships and partnerships",
      "Swiss Code of Obligations, Art. 957 et seq.",
    ]),
    endTitle: "Need support with your bookkeeping?",
    endSub: "Whether you are just starting out as a self-employed professional or already running an established business, we would be happy to discuss your accounting needs.\n\nOur free, no-obligation initial consultation lasts up to 30 minutes, giving us time to discuss your situation and answer your questions.",
    metaTitle: "Accounting for Sole Proprietors in Switzerland | StartSaldo",
    metaDesc: "Accounting for sole proprietors and the self-employed in Switzerland: bookkeeping, social security, VAT and personal tax returns. Personal support.",
  },
};
