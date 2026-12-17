import type { Lang } from "@/components/home-copy";
import { SITE } from "@/components/service-pages";
import { shareMeta } from "@/components/structured-data";

export const aboutPaths = { de: "/ueber-uns", en: "/en/about-us" } as const;

export const aboutCopy = {
  de: {
    title: "Über StartSaldo",
    seoTitle: "Über StartSaldo – Ihr Buchhaltungsteam für Schweizer KMU",
    description: "Lernen Sie Audelia, Sarah und Daniel kennen: Ihr Team für Buchhaltung, Lohn und Treuhand für Schweizer KMU – Einzelfirmen, GmbHs und Start-ups.",
    intro: "Wir sind ein kleines Team im Kanton Schwyz und betreuen Schweizer KMU und Start-ups in den Bereichen Buchhaltung und Treuhand.",
    storyTitle: "Wie StartSaldo entstanden ist",
    story: [
      "Angefangen hat alles mit der Buchhaltung des eigenen Unternehmens. Mit der Zeit übernahm Audelia auch Buchhaltungsarbeiten für Familienmitglieder und Bekannte. Daraus entwickelte sich 2025 StartSaldo.",
      "Mit Sarahs langjähriger Erfahrung in der Lohn- und Finanzbuchhaltung und Daniels technischem Hintergrund haben wir unsere Kompetenzen zusammengeführt.",
      "Eine Besonderheit von StartSaldo ist unsere Spezialisierung auf Krypto-Buchhaltung: Mit Audelias Erfahrung im Finanz- und Kryptosektor seit 2015 und Daniels technischem Hintergrund in Krypto und IT unterstützen wir Unternehmen bei der buchhalterischen und steuerlichen Verarbeitung von Kryptowährungen – von einzelnen Positionen bis zu umfangreichen Transaktionen.",
      "Wir arbeiten gerne mit anderen Unternehmern zusammen und freuen uns, wenn wir ihnen einen Teil ihrer administrativen Arbeit abnehmen können.",
    ],
    teamTitle: "Unser Team",
    people: [
      { role: "Finanzbuchhaltung & Kundenbetreuung", paragraphs: ["Audelia ist Sachbearbeiterin Rechnungswesen und war vor der Gründung von StartSaldo seit Mitte 2015 im Finanzsektor (Bank und Krypto) tätig.", "Was ihr an der Buchhaltung besonders gefällt? Zahlen zu organisieren, Differenzen auf den Grund zu gehen und auch bei kniffligen Fällen eine Lösung zu finden. Sie schätzt die Abwechslung zwischen der eigentlichen Buchhaltung und den Abklärungen mit Behörden und Versicherungen.", "Sie betreut die Finanzbuchhaltung, Firmengründungen und Steuererklärungen und ist die feste Ansprechpartnerin unserer Kunden."], qualifications: [] },
      { role: "Lohnbuchhaltung & Sozialversicherungen", paragraphs: ["Sarah arbeitet seit August 2002 in der Lohn- und Finanzbuchhaltung.", "Bei StartSaldo betreut sie insbesondere die Lohnbuchhaltung und Fragen rund um Sozialversicherungen und Vorsorge."], qualifications: ["Sachbearbeiterin Rechnungswesen", "Payroll-Spezialistin", "Fachfrau Vorsorge", "Fachfrau Finanz- und Rechnungswesen"] },
      { role: "Gründer & General Manager", paragraphs: ["Daniel ist Gründer und General Manager von StartSaldo. Er kommt aus der Softwareentwicklung und führt eine eigene GmbH im Bereich digitaler Dienstleistungen.", "Bei StartSaldo verantwortet er die Organisation, Digitalisierung und Weiterentwicklung, vertritt StartSaldo an Events und ist unser Spezialist für Krypto und IT."], qualifications: [] },
    ],
    qualificationsTitle: "Ihre Aus- und Weiterbildungen",
    workTitle: "So arbeiten wir",
    work: ["Wir mögen es unkompliziert. Unsere Kunden haben mit Audelia eine feste Ansprechpartnerin, an die sie sich bei Fragen direkt wenden können.", "Wir arbeiten digital, legen aber grossen Wert auf den persönlichen Austausch. Dabei passen wir unsere Arbeitsweise an die Bedürfnisse des jeweiligen Unternehmens an.", "Je nach Mandat rechnen wir nach Stundenaufwand ab oder erstellen ein individuelles Angebot.", "Für die Speicherung von Dokumenten und Daten nutzen wir Proton, einen Schweizer Anbieter datenschutzorientierter digitaler Dienste."],
    valuesTitle: "Was uns wichtig ist",
    values: [
      ["Persönliche Betreuung", "Wir möchten unsere Kunden und ihre Unternehmen kennen."],
      ["Vertrauen", "Wir behandeln Ihre Unterlagen und Informationen vertraulich."],
      ["Verlässlichkeit", "Wir halten uns an gemeinsam getroffene Absprachen."],
      ["Transparenz", "Wir kommunizieren verständlich und gestalten unsere Honorare nachvollziehbar."],
      ["Unkomplizierte Zusammenarbeit", "Wir mögen kurze Kommunikationswege und einfache Abläufe."],
    ],
    futureTitle: "Was wir uns für StartSaldo wünschen",
    future: ["Wir freuen uns darüber, dass unser Kundenkreis wächst und wir immer wieder neue, unterschiedliche Unternehmen kennenlernen dürfen.", "Auch in Zukunft möchten wir uns genügend Zeit für unsere Kunden nehmen und unsere persönliche Art der Zusammenarbeit beibehalten."],
    ctaTitle: "Lernen wir uns kennen!",
    cta: ["Sie möchten mehr über uns erfahren oder haben Fragen zu Ihrer Buchhaltung?", "Gerne nehmen wir uns in einem kostenlosen und unverbindlichen Erstgespräch Zeit für Sie.", "Wir freuen uns, Sie kennenzulernen!"],
    signoff: "Ihr StartSaldo-Team",
    button: "Kostenloses Erstgespräch vereinbaren",
    services: "Unsere Leistungen entdecken",
    breadcrumb: "Startseite",
  },
  en: {
    title: "About StartSaldo",
    seoTitle: "About StartSaldo – Your Accounting Team for Swiss SMEs",
    description: "Meet Audelia, Sarah and Daniel: your accounting, payroll and fiduciary team for Swiss SMEs – sole proprietors, GmbHs and start-ups.",
    intro: "We are a small team in the canton of Schwyz, supporting Swiss SMEs and start-ups with accounting and fiduciary services.",
    storyTitle: "How StartSaldo began",
    story: [
      "It all started with keeping the books for our own company. Over time, Audelia also took on bookkeeping for family members and friends. This grew into StartSaldo in 2025.",
      "Combining Sarah’s many years of experience in payroll and financial accounting with Daniel’s technical background, we brought our skills together.",
      "A distinctive strength of StartSaldo is our specialisation in crypto accounting: combining Audelia’s experience in finance and crypto since 2015 with Daniel’s technical background in crypto and IT, we support companies with accounting and tax reporting for cryptocurrencies – from individual holdings to high-volume transactions.",
      "We enjoy working with other entrepreneurs and are happy to take some of their administrative work off their hands.",
    ],
    teamTitle: "Our team",
    people: [
      { role: "Financial accounting & client care", paragraphs: ["Audelia has trained as an accounting clerk and, before founding StartSaldo, had worked in the financial sector (banking and crypto) since mid-2015.", "What does she enjoy most about accounting? Organising numbers, getting to the bottom of discrepancies and finding solutions even in tricky cases. She values the variety between bookkeeping itself and clarifying matters with authorities and insurers.", "She handles financial accounting, company formations and tax returns, and is our clients’ dedicated contact person."], qualifications: [] },
      { role: "Payroll & social insurance", paragraphs: ["Sarah has worked in payroll and financial accounting since August 2002.", "At StartSaldo, she focuses on payroll and questions relating to social insurance and pensions."], qualifications: ["Accounting clerk (Sachbearbeiterin Rechnungswesen)", "Payroll specialist (Payroll-Spezialistin)", "Pension specialist (Fachfrau Vorsorge)", "Specialist in finance and accounting (Fachfrau Finanz- und Rechnungswesen)"] },
      { role: "Founder & General Manager", paragraphs: ["Daniel is founder and General Manager of StartSaldo. His background is in software development, and he runs his own limited company providing digital services.", "At StartSaldo, he is responsible for organisation, digitalisation and ongoing development, represents StartSaldo at events and is our crypto and IT specialist."], qualifications: [] },
    ],
    qualificationsTitle: "Her education and further training",
    workTitle: "How we work",
    work: ["We like to keep things straightforward. Our clients have Audelia as a dedicated contact person they can approach directly with questions.", "We work digitally, while placing great importance on personal communication. We adapt the way we work to each company’s needs.", "Depending on the engagement, we charge by the hour or prepare an individual proposal.", "We use Proton to store documents and data, a Swiss provider of privacy-focused digital services."],
    valuesTitle: "What matters to us",
    values: [["Personal support", "We want to get to know our clients and their companies."], ["Trust", "We treat your documents and information confidentially."], ["Reliability", "We keep to the agreements we make together."], ["Transparency", "We communicate clearly and make our fees easy to understand."], ["Straightforward collaboration", "We value direct communication and simple processes."]],
    futureTitle: "Our hopes for StartSaldo",
    future: ["We are pleased that our client base is growing and that we keep getting to know new and diverse businesses.", "In the future, we want to continue making enough time for our clients and maintaining our personal approach to working together."],
    ctaTitle: "Let’s get to know each other!",
    cta: ["Would you like to learn more about us, or do you have questions about your accounting?", "We would be happy to take time for you in a free, no-obligation initial consultation.", "We look forward to meeting you!"],
    signoff: "Your StartSaldo team",
    button: "Book a free initial consultation",
    services: "Explore our services",
    breadcrumb: "Home",
  },
};

export function aboutHead(lang: Lang) {
  const t = aboutCopy[lang];
  const url = SITE + aboutPaths[lang];
  return {
    meta: [{ title: t.seoTitle }, { name: "description", content: t.description }, { property: "og:title", content: t.seoTitle }, { property: "og:description", content: t.description }, { property: "og:type", content: "website" }, { property: "og:url", content: url }, ...shareMeta(lang)],
    links: [{ rel: "canonical", href: url }, ...(["de", "en"] as const).map((l) => ({ rel: "alternate", hrefLang: l, href: SITE + aboutPaths[l] })), { rel: "alternate", hrefLang: "x-default", href: SITE + aboutPaths.de }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@type": "AboutPage", name: t.title, description: t.description, url, inLanguage: lang, about: { "@type": "AccountingService", name: "StartSaldo", url: SITE + "/", legalName: "Digital Trust Solutions GmbH", foundingDate: "2025", member: ["Audelia Babbev-Pittet", "Sarah Mogel", "Daniel Babbev"].map((name) => ({ "@type": "Person", name })) } }) }],
  };
}