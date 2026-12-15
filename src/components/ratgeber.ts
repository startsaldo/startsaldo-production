/** Ratgeber articles: shared summary, content, StartSaldo support and sources structure. */
export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "table"; label: string; headers: string[]; rows: string[][] }
  | { type: "list"; items: string[]; variant?: "check" | "numbered" }
  | { type: "faq"; items: { question: string; answer: string }[] }
  | { type: "cta"; label: string; to: "/termin" };

export type ArticleSection = {
  h: string;
  p: string[];
  blocks?: ArticleBlock[];
};

export type ArticleContent = {
  title: string;
  desc: string;
  category: string;
  sections: ArticleSection[];
  lead: string[];
  seoTitle?: string;
  metaDescription?: string;
  cta?: string;
  defaultNote?: boolean;
};

export type Article = ArticleContent & {
  slug: string;
  date: string;
  en?: ArticleContent;
};

export const articles: Article[] = [
  {
    slug: "lohnbuchhaltung-auslagern-kleinunternehmen",
    title: "Lohnbuchhaltung auslagern: Wann lohnt es sich für Schweizer Kleinunternehmen?",
    desc: "Bereits mit dem ersten Mitarbeitenden kommen auf ein Unternehmen verschiedene administrative Aufgaben zu. Wann lohnt es sich, die Lohnbuchhaltung selbst zu führen, und wann ist eine externe Betreuung sinnvoll?",
    seoTitle: "Lohnbuchhaltung auslagern für Kleinunternehmen | StartSaldo",
    metaDescription: "Lohnbuchhaltung auslagern: Ab wann sich eine externe Lohnbuchhaltung für Kleinunternehmen lohnt, welche Aufgaben anfallen und was beim Unternehmen bleibt.",
    category: "Lohnbuchhaltung",
    date: "2026-12-15",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Die Auslagerung der Lohnbuchhaltung kann sich bereits ab dem ersten Mitarbeitenden lohnen. Entscheidend ist nicht allein die Anzahl der Angestellten, sondern auch, wie komplex die Lohnabrechnungen sind, welches Fachwissen intern vorhanden ist und wie viel Zeit für die Lohnadministration zur Verfügung steht.",
    ],
    sections: [
      {
        h: "Ab wann lohnt sich die externe Lohnbuchhaltung?",
        p: [],
        blocks: [
          { type: "paragraph", text: "Wer ein kleines Unternehmen führt, erledigt gerade zu Beginn viele administrative Aufgaben selbst. Bei der Lohnbuchhaltung kommen jedoch verschiedene gesetzliche Vorgaben, Versicherungen und Meldepflichten hinzu." },
          { type: "paragraph", text: "Eine externe Lohnbuchhaltung kann insbesondere in folgenden Situationen sinnvoll sein:" },
          {
            type: "list",
            items: [
              "Sie stellen Ihren ersten Mitarbeitenden ein.",
              "Sie beschäftigen Mitarbeitende im Stundenlohn oder mit unterschiedlichen Arbeitspensen.",
              "Sie haben quellensteuerpflichtige Mitarbeitende.",
              "Sie möchten bei Krankheit, Unfall oder Mutterschaft Unterstützung bei der Lohnabrechnung.",
              "Ihnen fehlt die Zeit, sich regelmässig mit den gesetzlichen Vorgaben auseinanderzusetzen.",
              "Ihr Unternehmen wächst und der administrative Aufwand nimmt zu.",
            ],
          },
          { type: "paragraph", text: "Auch bei wenigen Mitarbeitenden kann die Lohnadministration zeitaufwendig sein, insbesondere wenn regelmässig Abklärungen mit Versicherungen, Ausgleichskassen oder Behörden notwendig sind." },
        ],
      },
      {
        h: "Welche Aufgaben gehören zur Schweizer Lohnbuchhaltung?",
        p: [],
        blocks: [
          { type: "paragraph", text: "Eine Lohnabrechnung umfasst mehr als die Berechnung des Nettolohns. Je nach Arbeitsverhältnis müssen unterschiedliche Sozialversicherungsbeiträge, Versicherungsprämien und Steuerabzüge berücksichtigt werden." },
          {
            type: "table",
            label: "Bereiche der Schweizer Lohnbuchhaltung",
            headers: ["Bereich", "Aufgaben und Besonderheiten"],
            rows: [
              ["AHV / IV / EO", "Berechnung und Abrechnung der Sozialversicherungsbeiträge"],
              ["ALV", "Berücksichtigung der Beiträge an die Arbeitslosenversicherung"],
              ["FAK", "Familienzulagen und Beiträge an die Familienausgleichskasse"],
              ["BVG / Pensionskasse", "Berücksichtigung der Vorsorgebeiträge, sofern eine Versicherungspflicht besteht"],
              ["UVG", "Obligatorische Unfallversicherung; Nichtberufsunfallversicherung ab acht Wochenstunden beim selben Arbeitgeber"],
              ["KTG", "Berücksichtigung der Krankentaggeldversicherung, sofern vorhanden"],
              ["Quellensteuer", "Berechnung, Abzug und Abrechnung bei quellensteuerpflichtigen Mitarbeitenden"],
            ],
          },
          { type: "paragraph", text: "Eine Krankentaggeldversicherung ist nicht generell gesetzlich vorgeschrieben. Eine entsprechende Verpflichtung kann sich jedoch beispielsweise aus einem Gesamtarbeitsvertrag ergeben." },
          { type: "paragraph", text: "Welche Beiträge und Abzüge anfallen, hängt unter anderem vom Arbeitsverhältnis, dem Lohn, dem Alter der Mitarbeitenden und den jeweiligen Versicherungsverträgen ab." },
        ],
      },
      {
        h: "Welche Aufgaben übernimmt ein externer Treuhänder?",
        p: [],
        blocks: [
          { type: "paragraph", text: "Der Umfang der Zusammenarbeit lässt sich individuell vereinbaren. Eine externe Lohnbuchhaltung kann beispielsweise folgende Aufgaben umfassen:" },
          {
            type: "list",
            items: [
              "Erstellung der monatlichen Lohnabrechnungen",
              "Berechnung der Sozialversicherungsbeiträge und Lohnabzüge",
              "Administrative Betreuung von Ein- und Austritten",
              "Abrechnung der Quellensteuer",
              "Berücksichtigung von Familienzulagen und Versicherungsleistungen",
              "Abklärungen mit Ausgleichskassen, Pensionskassen und Versicherungen",
              "Erstellung der jährlichen Lohnausweise",
              "Jährliche Lohndeklarationen gegenüber Sozialversicherungen und Versicherern",
            ],
          },
          { type: "paragraph", text: "Auch die Abstimmung der Lohnbuchhaltung mit der Finanzbuchhaltung gehört zu einer gut organisierten Lohnadministration." },
        ],
      },
      {
        h: "Was muss das Unternehmen weiterhin selbst erledigen?",
        p: [],
        blocks: [
          { type: "paragraph", text: "Auch bei einer ausgelagerten Lohnbuchhaltung benötigt der Treuhänder aktuelle Informationen vom Arbeitgeber." },
          { type: "paragraph", text: "Je nach vereinbarter Aufgabenteilung sind insbesondere folgende Angaben notwendig:" },
          {
            type: "table",
            label: "Informationen, die der Arbeitgeber liefert",
            headers: ["Information", "Wann erforderlich?"],
            rows: [
              ["Personal- und Vertragsdaten", "Bei Neueinstellungen und Änderungen"],
              ["Arbeitsstunden", "Monatlich bei Mitarbeitenden im Stundenlohn"],
              ["Lohnänderungen, Boni und Provisionen", "Bei Änderungen"],
              ["Spesen", "Gemäss vereinbartem Abrechnungsrhythmus"],
              ["Krankheits- und Unfallmeldungen", "Bei entsprechenden Ereignissen"],
              ["Änderungen persönlicher Daten", "Bei Änderungen, soweit abrechnungsrelevant"],
              ["Ein- und Austritte", "Rechtzeitig vor der Lohnabrechnung"],
            ],
          },
          { type: "paragraph", text: "Bei Mitarbeitenden mit einem unveränderten Monatslohn ist der monatliche Informationsaustausch in der Regel überschaubar." },
          { type: "paragraph", text: "Die Freigabe und Auszahlung der Löhne sowie die Verantwortung für die Erfüllung der gesetzlichen Arbeitgeberpflichten verbleiben grundsätzlich beim Unternehmen. Eine Auslagerung der Lohnbuchhaltung entbindet den Arbeitgeber nicht von seiner Verantwortung." },
        ],
      },
      {
        h: "Was kostet eine externe Lohnbuchhaltung?",
        p: [],
        blocks: [
          { type: "paragraph", text: "Die Kosten hängen nicht nur von der Anzahl der Mitarbeitenden ab. Auch die Komplexität der Lohnabrechnungen, unterjährige Änderungen, Quellensteuerabrechnungen und zusätzliche administrative Arbeiten spielen eine Rolle." },
          { type: "paragraph", text: "Bei der Entscheidung zwischen interner und externer Lohnbuchhaltung sollten Sie deshalb auch den eigenen Zeitaufwand, die Softwarekosten und den Aufwand für fachliche Abklärungen berücksichtigen." },
        ],
      },
      {
        h: "Lohnbuchhaltung auslagern mit StartSaldo",
        p: [],
        blocks: [
          { type: "paragraph", text: "Ob Sie Ihren ersten Mitarbeitenden einstellen oder bereits ein kleines Team beschäftigen – wir unterstützen Sie gerne bei Ihrer [Lohnbuchhaltung](/lohnbuchhaltung) und den damit verbundenen administrativen Aufgaben." },
          { type: "paragraph", text: "Sarah ist seit August 2002 in der Lohn- und Finanzbuchhaltung tätig und verfügt über Weiterbildungen in den Bereichen Rechnungswesen, Payroll und Vorsorge." },
          { type: "paragraph", text: "Gemeinsam besprechen wir, welche Aufgaben Sie selbst erledigen möchten und welche wir für Sie übernehmen können." },
          { type: "paragraph", text: "**Fragen zu Ihrer Situation?**" },
          { type: "cta", label: "Kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[Informationsstelle AHV/IV – Beiträge AHV/IV/EO/ALV](https://www.ahv-iv.ch/p/2.01.d)" },
          { type: "paragraph", text: "[SECO KMU-Portal – Sozialversicherungen](https://www.kmu.admin.ch/de/sozialversicherungen)" },
          { type: "paragraph", text: "[SECO KMU-Portal – Unfallversicherung](https://www.kmu.admin.ch/de/berufsunfallversicherung-buv-und-nichtberufsunfallversicherung-nbuv)" },
          { type: "paragraph", text: "[SECO KMU-Portal – Krankentaggeldversicherung](https://www.kmu.admin.ch/de/krankentaggeld-versicherung-erwerbsunfaehigkeits-resp-lohnausfallversicherung)" },
          { type: "paragraph", text: "[ESTV – Quellensteuer](https://www.estv.admin.ch/de/quellensteuer)" },
          { type: "paragraph", text: "[ESTV – Lohnausweis](https://www.estv.admin.ch/de/lohnausweis-rentenbescheinigung)" },
          { type: "paragraph", text: "*Stand: Dezember 2026. Dieser Beitrag gibt einen allgemeinen Überblick und ersetzt keine individuelle Beratung.*" },
        ],
      },
    ],
    en: {
      title: "Payroll outsourcing in Switzerland: A practical guide for SMEs and start-ups",
      desc: "Hiring your first employee in Switzerland comes with a range of administrative responsibilities. This guide explains how Swiss payroll works, when outsourcing makes sense and which tasks remain with your business.",
      seoTitle: "Payroll outsourcing in Switzerland: SME guide | StartSaldo",
      metaDescription: "Payroll outsourcing in Switzerland: how Swiss payroll and social security work, when outsourcing makes sense and which tasks remain with your business.",
      category: "Payroll",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "Outsourcing payroll can make sense even when you have only one employee. The decision depends on the complexity of your payroll, your knowledge of Swiss employment and social security requirements, and the time you have available for payroll administration.",
      ],
      sections: [
        {
          h: "When does payroll outsourcing make sense?",
          p: [],
          blocks: [
            { type: "paragraph", text: "Small businesses and start-ups often manage their administration internally. However, Swiss payroll involves various social security contributions, insurance requirements and reporting obligations." },
            { type: "paragraph", text: "Outsourcing payroll can be particularly useful if:" },
            {
              type: "list",
              items: [
                "You are hiring your first employee in Switzerland.",
                "You employ staff on hourly wages or with different working hours.",
                "You have employees subject to withholding tax.",
                "You need assistance with payroll during sickness, accidents or maternity leave.",
                "You are unfamiliar with the Swiss social security system.",
                "Your business is growing and payroll administration is becoming more time-consuming.",
              ],
            },
            { type: "paragraph", text: "Even with a small team, managing payroll can require regular communication with insurance providers, pension funds and Swiss authorities." },
          ],
        },
        {
          h: "Understanding the Swiss payroll and social security system",
          p: [],
          blocks: [
            { type: "paragraph", text: "Switzerland’s pension system is based on three pillars:" },
            {
              type: "list",
              items: [
                "**First pillar:** State pension, survivors’ and disability insurance.",
                "**Second pillar:** Occupational pension provision through pension funds.",
                "**Third pillar:** Voluntary private retirement savings, generally arranged by individuals themselves.",
              ],
            },
            { type: "paragraph", text: "The first two pillars are particularly relevant to employers. In addition, Swiss payroll involves several other insurance contributions and tax obligations." },
            {
              type: "table",
              label: "Swiss payroll abbreviations and contributions",
              headers: ["Swiss abbreviation", "Insurance or contribution"],
              rows: [
                ["AHV / IV / EO", "Old-age and survivors’ insurance, disability insurance and income compensation"],
                ["ALV", "Unemployment insurance"],
                ["FAK", "Family allowances and contributions to family allowance funds"],
                ["BVG", "Occupational pension insurance, where compulsory coverage applies"],
                ["UVG", "Mandatory occupational accident insurance; non-occupational accident coverage generally applies from eight working hours per week with the same employer"],
                ["KTG", "Daily sickness allowance insurance, where applicable"],
                ["Quellensteuer", "Withholding tax deducted from the salaries of employees subject to this tax"],
              ],
            },
            { type: "paragraph", text: "Daily sickness allowance insurance is not generally mandatory under Swiss law, although it may be required under an applicable collective employment agreement." },
            { type: "paragraph", text: "The applicable contributions and deductions depend on factors such as salary, age, employment conditions and insurance arrangements." },
            { type: "paragraph", text: "**Good to know for founders:** Owners working as employees of their own Swiss limited liability company (GmbH) or limited company (AG) are generally subject to employee social security rules." },
          ],
        },
        {
          h: "What can an external payroll provider handle?",
          p: [],
          blocks: [
            { type: "paragraph", text: "The scope of payroll outsourcing can be agreed individually, depending on the needs of your business." },
            { type: "paragraph", text: "Typical services include:" },
            {
              type: "list",
              items: [
                "Preparation of monthly payslips",
                "Calculation of social security contributions and payroll deductions",
                "Administration of new and departing employees",
                "Withholding tax calculations and reporting",
                "Processing family allowances and insurance benefits",
                "Communication with social security authorities, pension funds and insurance providers",
                "Preparation of annual salary certificates",
                "Annual salary declarations to social security institutions and insurers",
              ],
            },
            { type: "paragraph", text: "Payroll can also be coordinated with your financial accounting to ensure that salary expenses, contributions and liabilities are recorded correctly." },
          ],
        },
        {
          h: "What does your business still need to do?",
          p: [],
          blocks: [
            { type: "paragraph", text: "Outsourcing payroll does not mean that all administrative tasks disappear. Your payroll provider needs accurate and timely information to prepare the correct salary calculations." },
            {
              type: "table",
              label: "Information the employer provides",
              headers: ["Information", "When required"],
              rows: [
                ["Employee and employment contract details", "When hiring or making changes"],
                ["Hours worked", "Monthly for hourly-paid employees"],
                ["Salary changes, bonuses and commissions", "When applicable"],
                ["Business expenses", "According to the agreed reporting schedule"],
                ["Sickness and accident notifications", "When applicable"],
                ["Changes to relevant personal details", "When changes occur"],
                ["New and departing employees", "In good time before payroll processing"],
              ],
            },
            { type: "paragraph", text: "For employees receiving a regular monthly salary, the amount of information required each month is generally manageable." },
            { type: "paragraph", text: "The employer generally remains responsible for approving and paying salaries and ensuring that statutory employer obligations are fulfilled." },
            { type: "paragraph", text: "For international businesses employing staff in Switzerland, additional considerations may apply, particularly in cross-border employment situations." },
          ],
        },
        {
          h: "How much does payroll outsourcing cost in Switzerland?",
          p: [],
          blocks: [
            { type: "paragraph", text: "The cost depends on more than the number of employees. Payroll complexity, withholding tax requirements, employee changes and additional administrative services also influence the amount of work involved." },
            { type: "paragraph", text: "When comparing internal payroll administration with outsourcing, consider the time spent on payroll, software costs and the effort required to stay informed about Swiss regulations." },
          ],
        },
        {
          h: "Payroll outsourcing with StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "Whether you are hiring your first employee or already managing a small team, StartSaldo can support your business with Swiss [payroll accounting](/lohnbuchhaltung) and social security administration." },
            { type: "paragraph", text: "Sarah has worked in payroll and financial accounting since August 2002 and holds professional qualifications in accounting, payroll and occupational pension provision." },
            { type: "paragraph", text: "Together, we determine which tasks you would like to manage internally and which ones we can take care of for you." },
            { type: "paragraph", text: "**Questions about your situation?**" },
            { type: "cta", label: "Book a free initial consultation", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[Federal Social Insurance Office – Social security for SMEs](https://www.bsv.admin.ch/en/small-and-medium-sized-enterprises)" },
            { type: "paragraph", text: "[Federal Social Insurance Office – Switzerland’s three-pillar pension system](https://www.bsv.admin.ch/en/old-age-insurance-system)" },
            { type: "paragraph", text: "[Information Centre OASI/DI – Social security contributions](https://www.ahv-iv.ch/p/2.01.e)" },
            { type: "paragraph", text: "[SECO SME Portal – Accident insurance](https://www.kmu.admin.ch/en/occupational-accident-insurance-oai-and-non-occupational-accident-insurance-noai)" },
            { type: "paragraph", text: "[SECO SME Portal – Daily allowance insurance](https://www.kmu.admin.ch/en/daily-allowance-insurance-in-the-event-of-earning-incapacity-and-loss-of-earnings)" },
            { type: "paragraph", text: "[Swiss Federal Tax Administration – Withholding tax (German)](https://www.estv.admin.ch/de/quellensteuer)" },
            { type: "paragraph", text: "[Swiss Federal Tax Administration – Salary certificates](https://www.estv.admin.ch/en/salary-certificate-pension-statement)" },
            { type: "paragraph", text: "*Last updated: December 2026. This article provides a general overview and does not replace individual professional advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "treuhaender-wechseln-schweiz",
    title: "Treuhänder wechseln in der Schweiz: So gelingt der Wechsel",
    desc: "Ein neuer Treuhandpartner, eine persönliche Betreuung und eine gut organisierte Buchhaltung – worauf Schweizer KMU und Start-ups bei einem Treuhänderwechsel achten sollten.",
    seoTitle: "Treuhänder wechseln in der Schweiz: Ablauf | StartSaldo",
    metaDescription: "Treuhänder wechseln in der Schweiz: Ablauf, Checkliste und gesetzliche Grundlagen für KMU und Start-ups – auch für einen Wechsel unter dem Jahr.",
    category: "Zusammenarbeit",
    date: "2026-12-14",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Ein Treuhänderwechsel ist in der Schweiz grundsätzlich jederzeit möglich. Der Jahreswechsel bietet sich besonders an, da ein neues Geschäftsjahr beginnt. Mit einer vollständigen Übergabe der Buchhaltungsunterlagen und klar geregelten Zuständigkeiten lässt sich der Wechsel aber auch unter dem Jahr organisieren.",
    ],
    sections: [
      {
        h: "Gründe für einen Treuhänderwechsel",
        p: [],
        blocks: [
          { type: "paragraph", text: "Die Anforderungen an einen Treuhänder können sich im Laufe der Zeit verändern. Vielleicht wächst Ihr Unternehmen oder Sie wünschen sich eine andere Form der Zusammenarbeit." },
          { type: "paragraph", text: "Typische Gründe für einen Wechsel sind:" },
          {
            type: "list",
            items: [
              "Fehlende persönliche Betreuung oder lange Antwortzeiten",
              "Unübersichtliche oder schwer nachvollziehbare Kosten",
              "Zu aufwendige administrative Abläufe",
              "Wunsch nach einer digitalen Zusammenarbeit",
              "Veränderte Anforderungen an die Buchhaltung und Beratung",
            ],
          },
          { type: "paragraph", text: "Eine gute Treuhandbetreuung sollte zu Ihrem Unternehmen, Ihren Bedürfnissen und Ihrer Arbeitsweise passen." },
        ],
      },
      {
        h: "Der richtige Zeitpunkt für den Wechsel",
        p: [],
        blocks: [
          { type: "paragraph", text: "Viele Unternehmen entscheiden sich für einen Treuhänderwechsel zu Beginn eines neuen Geschäftsjahres. Das erleichtert die zeitliche Abgrenzung der Zuständigkeiten." },
          { type: "paragraph", text: "Ein Wechsel ist aber auch während des laufenden Geschäftsjahres möglich." },
          { type: "paragraph", text: "Gemäss Art. 404 des Schweizer Obligationenrechts kann ein Auftragsverhältnis grundsätzlich jederzeit beendet werden. Bei einer Kündigung zur Unzeit können jedoch Schadenersatzansprüche entstehen. Prüfen Sie deshalb vorab Ihren bestehenden Mandatsvertrag und die konkreten Umstände." },
          { type: "paragraph", text: "**Wichtig zum Jahreswechsel:** Der bisherige Treuhänder kann beispielsweise noch den Jahresabschluss 2026 erstellen, während der neue Treuhänder bereits die laufende Buchhaltung für 2027 übernimmt. Die Zuständigkeiten sollten dabei eindeutig vereinbart werden." },
        ],
      },
      {
        h: "Checkliste: Diese Unterlagen benötigen Sie",
        p: [],
        blocks: [
          { type: "paragraph", text: "Für eine möglichst lückenlose Weiterführung der Buchhaltung sollten insbesondere folgende Unterlagen bereitgestellt werden:" },
          {
            type: "table",
            label: "Benötigte Unterlagen für einen Treuhänderwechsel",
            headers: ["Bereich", "Benötigte Unterlagen"],
            rows: [
              ["Finanzbuchhaltung", "Kontenplan, Saldenbilanz, Buchungsjournal, Kontenblätter und Belege"],
              ["Jahresabschluss", "Bisherige Jahresrechnungen und relevante Abschlussunterlagen"],
              ["Offene Rechnungen", "Debitoren- und Kreditorenlisten"],
              ["MWST", "Bisherige Abrechnungen und relevante Korrespondenz"],
              ["Lohnbuchhaltung", "Lohnabrechnungen, Lohndaten und Sozialversicherungsunterlagen"],
              ["Steuern", "Steuererklärungen, Veranlagungen und offene Steuerangelegenheiten"],
              ["Administration", "Vollmachten, Zugriffsberechtigungen und Übersicht laufender Fristen"],
            ],
          },
          { type: "paragraph", text: "Welche Unterlagen tatsächlich benötigt werden, hängt vom Unternehmen und dem bisherigen Leistungsumfang ab." },
          { type: "paragraph", text: "Art. 400 OR regelt die Rechenschafts- und Herausgabepflichten des Beauftragten. Rein interne Arbeitsunterlagen können davon ausgenommen sein." },
        ],
      },
      {
        h: "Ablauf eines Treuhänderwechsels",
        p: [],
        blocks: [
          {
            type: "list",
            variant: "numbered",
            items: [
              "**Neue Zusammenarbeit besprechen.** Klären Sie zunächst, welche Dienstleistungen Sie künftig benötigen und wie Sie sich die Zusammenarbeit vorstellen.",
              "**Bisheriges Mandat beenden.** Vereinbaren Sie den Übergabezeitpunkt und teilen Sie dem bisherigen Treuhänder die Beendigung des Mandats möglichst schriftlich mit.",
              "**Unterlagen und Daten übergeben.** Stellen Sie sicher, dass die relevanten Buchhaltungsdaten vollständig und in einem geeigneten Format übergeben werden.",
              "**Zuständigkeiten und Vollmachten klären.** Legen Sie fest, wer noch offene Jahresabschlüsse, MWST-Abrechnungen, Steuererklärungen und Sozialversicherungsmeldungen übernimmt. Passen Sie auch die notwendigen Vollmachten und Zugriffsberechtigungen an.",
              "**Neue Buchhaltungsbetreuung starten.** Sobald die Grundlagen geklärt sind, kann die laufende Betreuung aufgenommen werden. Noch offene Arbeiten aus dem bisherigen Geschäftsjahr sollten entsprechend der vereinbarten Aufgabenverteilung abgeschlossen werden.",
            ],
          },
          { type: "paragraph", text: "Ihre gesetzlichen Buchführungs- und Aufbewahrungspflichten bestehen unabhängig vom Treuhänderwechsel weiter. Weitere Informationen finden Sie in unserem [Ratgeber zur Aufbewahrungspflicht](/ratgeber/aufbewahrungspflicht-geschaeftsunterlagen)." },
        ],
      },
      {
        h: "Treuhänder wechseln mit StartSaldo",
        p: [],
        blocks: [
          { type: "paragraph", text: "Sie wünschen sich eine persönlichere Betreuung, eine unkomplizierte Kommunikation oder eine stärker digital organisierte Buchhaltung?" },
          { type: "paragraph", text: "StartSaldo unterstützt Schweizer KMU, Start-ups und Selbstständige bei der [Finanzbuchhaltung](/finanzbuchhaltung), Lohnadministration, MWST, Steuern und beim [Jahresabschluss](/jahresabschluss)." },
          { type: "paragraph", text: "Gerne besprechen wir mit Ihnen Ihre aktuelle Situation und unterstützen Sie bei der Organisation des Treuhänderwechsels." },
          { type: "paragraph", text: "**Fragen zu Ihrer Situation?**" },
          { type: "cta", label: "Kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[Schweizerisches Obligationenrecht – Art. 400, 404 und 958f](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de)" },
          { type: "paragraph", text: "[SECO KMU-Portal – Buchhaltung auslagern oder selbst führen](https://www.kmu.admin.ch/de/buchhaltung-auslagern-oder-selbst-fuehren)" },
          { type: "paragraph", text: "[ESTV – Online-Dienstleistungen und Berechtigungen](https://www.estv.admin.ch/de/onlineservices-der-estv)" },
          { type: "paragraph", text: "*Stand: Dezember 2026. Dieser Beitrag gibt einen allgemeinen Überblick und ersetzt keine individuelle Beratung.*" },
        ],
      },
    ],
    en: {
      title: "Changing your accounting firm in Switzerland: How to ensure a smooth transition",
      desc: "A new accounting partner, more personal support and well-organised bookkeeping – what Swiss SMEs and start-ups should consider when changing their accounting firm.",
      seoTitle: "Changing your accounting firm in Switzerland | StartSaldo",
      metaDescription: "Changing your accounting firm in Switzerland: checklist, legal basis and practical steps for SMEs and start-ups, including switching mid-year.",
      category: "Working together",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "In Switzerland, changing your accounting firm is generally possible at any time. The beginning of a new financial year is particularly convenient. However, with a complete handover of accounting records and clearly defined responsibilities, a transition can also be organised during the financial year.",
      ],
      sections: [
        {
          h: "Reasons for changing your accounting firm",
          p: [],
          blocks: [
            { type: "paragraph", text: "Your requirements for an accounting partner may change over time. Perhaps your business is growing, or you are looking for a different way of working together." },
            { type: "paragraph", text: "Common reasons for switching include:" },
            {
              type: "list",
              items: [
                "Lack of personal support or long response times",
                "Unclear or difficult-to-understand costs",
                "Time-consuming administrative processes",
                "A preference for digital collaboration",
                "Changing accounting and advisory requirements",
              ],
            },
            { type: "paragraph", text: "A good accounting partner should suit your business, your needs and the way you work." },
          ],
        },
        {
          h: "When is the right time to switch?",
          p: [],
          blocks: [
            { type: "paragraph", text: "Many businesses choose to change their accounting firm at the beginning of a new financial year. This makes it easier to clearly separate responsibilities between the previous and the new accounting firm." },
            { type: "paragraph", text: "However, switching during the current financial year is also possible." },
            { type: "paragraph", text: "Under Art. 404 of the Swiss Code of Obligations, a mandate agreement can generally be terminated at any time. However, termination at an inopportune time may result in claims for damages. You should therefore review your existing mandate agreement and the specific circumstances beforehand." },
            { type: "paragraph", text: "**Important when switching at year-end:** Your previous accounting firm may, for example, still prepare the 2026 annual financial statements, while your new accounting firm takes over the ongoing bookkeeping for 2027. Responsibilities should be clearly agreed upon." },
          ],
        },
        {
          h: "Checklist: Documents you will need",
          p: [],
          blocks: [
            { type: "paragraph", text: "To ensure continuity in your bookkeeping, the following documents should be made available:" },
            {
              type: "table",
              label: "Documents required when changing your accounting firm",
              headers: ["Area", "Required documents"],
              rows: [
                ["Financial accounting", "Chart of accounts, trial balance, accounting journal, general ledger accounts and supporting documents"],
                ["Annual financial statements", "Previous annual financial statements and relevant closing documents"],
                ["Outstanding invoices", "Accounts receivable and accounts payable lists"],
                ["VAT", "Previous VAT returns and relevant correspondence"],
                ["Payroll accounting", "Payslips, payroll data and social insurance documents"],
                ["Taxes", "Tax returns, tax assessments and outstanding tax matters"],
                ["Administration", "Powers of attorney, access permissions and an overview of upcoming deadlines"],
              ],
            },
            { type: "paragraph", text: "The documents actually required depend on your business and the scope of services previously provided." },
            { type: "paragraph", text: "Art. 400 of the Swiss Code of Obligations governs the agent's obligations to account for their activities and hand over relevant records and assets. Documents intended solely for internal use may be exempt from these obligations." },
          ],
        },
        {
          h: "How to change your accounting firm",
          p: [],
          blocks: [
            {
              type: "list",
              variant: "numbered",
              items: [
                "**Discuss the new arrangement.** First, clarify which services you will need going forward and how you would like to work with your new accounting partner.",
                "**Terminate the existing mandate.** Agree on a handover date and notify your previous accounting firm of the termination, preferably in writing.",
                "**Transfer documents and data.** Ensure that all relevant accounting data is transferred in full and in a suitable format.",
                "**Clarify responsibilities and powers of attorney.** Determine who will be responsible for outstanding annual financial statements, VAT returns, tax returns and social insurance declarations. Update the necessary powers of attorney and access permissions accordingly.",
                "**Start working with your new accounting partner.** Once the necessary arrangements have been made, ongoing accounting support can begin. Any outstanding work from the previous financial year should be completed in accordance with the agreed division of responsibilities.",
              ],
            },
            { type: "paragraph", text: "Your statutory bookkeeping and record retention obligations remain in effect regardless of the change of accounting firm. Read more in our [guide to record retention obligations](/ratgeber/aufbewahrungspflicht-geschaeftsunterlagen)." },
          ],
        },
        {
          h: "Changing your accounting firm with StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "Are you looking for more personal support, straightforward communication or a more digitally organised accounting process?" },
            { type: "paragraph", text: "StartSaldo supports Swiss SMEs, start-ups and self-employed individuals with [financial accounting](/finanzbuchhaltung), payroll administration, VAT, taxes and [annual financial statements](/jahresabschluss)." },
            { type: "paragraph", text: "We would be happy to discuss your current situation and help you organise the transition to a new accounting firm." },
            { type: "paragraph", text: "**Questions about your situation?**" },
            { type: "cta", label: "Book a free initial consultation", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[Swiss Code of Obligations – Art. 400, 404 and 958f](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de)" },
            { type: "paragraph", text: "[SECO SME Portal – Outsourcing or managing your own bookkeeping](https://www.kmu.admin.ch/de/buchhaltung-auslagern-oder-selbst-fuehren)" },
            { type: "paragraph", text: "[Swiss Federal Tax Administration (FTA) – Online services and access permissions](https://www.estv.admin.ch/de/onlineservices-der-estv)" },
            { type: "paragraph", text: "*Last updated: December 2026. This article provides a general overview and does not replace individual professional advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "jahresende-2026-checkliste-kmu",
    title: "Jahresende 2026: 7 Dinge, die Schweizer KMU jetzt prüfen sollten",
    desc: "Die praktische Jahresend-Checkliste für Schweizer KMU und Start-ups: Belege, Buchungen, Abgrenzungen, Lohn, MWST und Steuern rechtzeitig vorbereiten.",
    seoTitle: "Jahresende 2026: Checkliste für Schweizer KMU | StartSaldo",
    metaDescription: "Jahresende 2026: 7 Prüfpunkte für Schweizer KMU zu Belegen, Buchungen, Lager, AHV, MWST und Steuern – mit klarer Checkliste für den Jahresabschluss.",
    category: "Jahresabschluss",
    date: "2026-12-09",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Das Geschäftsjahr 2026 geht zu Ende. Wer jetzt fehlende Belege sammelt, offene Buchungen klärt und die Lohn- und MWST-Unterlagen vorbereitet, erleichtert sich den späteren Jahresabschluss. Gleichzeitig lohnt es sich, mögliche steuerliche Gestaltungsmöglichkeiten rechtzeitig und im gesetzlichen Rahmen zu prüfen. Diese Checkliste richtet sich vor allem an Schweizer KMU und GmbHs mit Geschäftsjahresende am 31. Dezember 2026.",
    ],
    sections: [
      {
        h: "1. Fehlende Belege und Rechnungen sammeln",
        p: [],
        blocks: [
          { type: "paragraph", text: "Haben Sie sämtliche Geschäftsbelege des laufenden Jahres erfasst? Gerade bei kleinen Unternehmen bleiben einzelne Spesenbelege, Kreditkartenabrechnungen oder Lieferantenrechnungen manchmal liegen." },
          { type: "paragraph", text: "Prüfen Sie insbesondere:" },
          {
            type: "list",
            items: [
              "Eingangs- und Ausgangsrechnungen",
              "Geschäftliche Spesen und Kreditkartenbelege",
              "Bank- und Zahlungsdienstleisterabrechnungen",
              "Belege für grössere Anschaffungen",
              "Noch fehlende Rechnungen von Lieferanten",
            ],
          },
          { type: "paragraph", text: "Je vollständiger die Unterlagen sind, desto weniger Rückfragen entstehen bei der Abschlussvorbereitung." },
        ],
      },
      {
        h: "2. Buchungen und Konten abstimmen",
        p: [],
        blocks: [
          { type: "paragraph", text: "Gesammelte Belege allein reichen nicht aus. Die dazugehörigen Geschäftsfälle müssen auch vollständig und korrekt verbucht sein." },
          { type: "paragraph", text: "Vergleichen Sie Ihre Buchhaltung deshalb mit den vorhandenen Bank-, Kreditkarten- und Kassenunterlagen. Achten Sie auf:" },
          {
            type: "list",
            items: [
              "Noch nicht verbuchte Geschäftsfälle",
              "Doppelte oder unklare Buchungen",
              "Nicht zugeordnete Zahlungseingänge",
              "Offene Kontenabstimmungen",
            ],
          },
          { type: "paragraph", text: "Die Geschäftsfälle aus den letzten Dezemberwochen werden nach dem Jahreswechsel ergänzt. Entscheidend ist, dass der spätere [Jahresabschluss](/jahresabschluss) das gesamte Geschäftsjahr korrekt abbildet." },
        ],
      },
      {
        h: "3. Offene Rechnungen und Abgrenzungen prüfen",
        p: [],
        blocks: [
          { type: "paragraph", text: "Welche Kundenrechnungen sind noch offen? Welche Lieferantenrechnungen wurden noch nicht bezahlt?" },
          { type: "paragraph", text: "Eine aktuelle Übersicht hilft nicht nur bei der Buchhaltung, sondern auch bei der Liquiditätsplanung für Anfang 2027." },
          { type: "paragraph", text: "Ausserdem sollten bereits erbrachte, aber noch nicht verrechnete Leistungen sowie geschäftsjahresübergreifende Aufwendungen und Erträge geprüft werden." },
          { type: "paragraph", text: "**Wichtig:** Nicht allein das Zahlungsdatum entscheidet darüber, welchem Geschäftsjahr ein Aufwand oder Ertrag zuzuordnen ist. Bei einer GmbH müssen die anwendbaren Rechnungslegungsvorschriften berücksichtigt werden." },
        ],
      },
      {
        h: "4. Warenlager und Anlagevermögen kontrollieren",
        p: [],
        blocks: [
          { type: "paragraph", text: "Falls Ihr Unternehmen Waren oder Materialien lagert, sollten Sie die Inventur zum Bilanzstichtag vorbereiten. Auch grössere Anschaffungen und Verkäufe von Geschäftsanlagen gehören auf die Liste." },
          { type: "paragraph", text: "Prüfen Sie beispielsweise, ob:" },
          {
            type: "list",
            items: [
              "Das Warenlager vollständig erfasst werden kann",
              "Neue Anlagen korrekt dokumentiert sind",
              "Verkäufe oder Ausbuchungen von Anlagen erfasst wurden",
              "Notwendige Wertberichtigungen und Abschreibungen geprüft werden müssen",
            ],
          },
          { type: "paragraph", text: "Diese Informationen bilden eine wichtige Grundlage für eine korrekte Bilanz." },
        ],
      },
      {
        h: "5. SVA, AHV und Versicherungen vorbereiten",
        p: [],
        blocks: [
          { type: "paragraph", text: "Für Unternehmen mit Mitarbeitenden bringt das Jahresende zusätzliche administrative Arbeiten." },
          { type: "paragraph", text: "Kontrollieren Sie insbesondere die Lohnabrechnungen, einen allfälligen 13. Monatslohn, vereinbarte Bonuszahlungen sowie offene Ferien- und Überstundenansprüche." },
          { type: "paragraph", text: "Ausserdem sollten Sie die Jahresmeldungen an die zuständigen Stellen vorbereiten:" },
          {
            type: "list",
            items: [
              "**AHV-Ausgleichskasse bzw. SVA:** Definitive Lohndeklaration für das Beitragsjahr 2026",
              "**Unfallversicherung (UVG):** Effektive Lohnsummen und notwendige Jahresmeldungen",
              "**Pensionskasse (BVG):** Relevante Lohn- und Personaländerungen",
              "**Weitere Versicherungen:** Beispielsweise Krankentaggeldversicherung, falls vorhanden",
            ],
          },
          { type: "paragraph", text: "Die AHV-Lohndeklaration für 2026 muss grundsätzlich **bis zum 30. Januar 2027** bei der Ausgleichskasse eingehen. Für andere Versicherungen gelten die jeweiligen Meldebedingungen und Fristen." },
          { type: "paragraph", text: "Nicht alles muss also bis zum 31. Dezember erledigt sein. Wichtig ist, dass die Daten rechtzeitig vollständig vorliegen." },
        ],
      },
      {
        h: "6. MWST-Abrechnungen überprüfen",
        p: [],
        blocks: [
          { type: "paragraph", text: "MWST-pflichtige Unternehmen sollten prüfen, ob die bisher abgerechneten Umsätze und Vorsteuern mit der Finanzbuchhaltung übereinstimmen." },
          { type: "paragraph", text: "Besonders relevant sind:" },
          {
            type: "list",
            items: [
              "Vollständige Erfassung der steuerbaren Umsätze",
              "Korrekte Behandlung von Auslandgeschäften",
              "Nachvollziehbare Vorsteuerabzüge",
              "Unstimmigkeiten zwischen Buchhaltung und MWST-Abrechnungen",
            ],
          },
          { type: "paragraph", text: "Die ESTV verlangt eine Abstimmung der MWST-Abrechnungen mit dem Jahresabschluss. Festgestellte Fehler sind nach den geltenden Regeln zu berichtigen." },
          { type: "paragraph", text: "Der endgültige Abgleich erfolgt anhand der vollständigen Jahreszahlen – nicht zwingend schon im Dezember." },
          { type: "paragraph", text: "Weitere Informationen finden Sie auch in unserem [Ratgeber zur MWST-Pflicht in der Schweiz](/ratgeber/mwst-pflicht-schweiz)." },
        ],
      },
      {
        h: "7. Legale Steueroptimierung rechtzeitig prüfen",
        p: [],
        blocks: [
          { type: "paragraph", text: "Zum Jahresende lohnt sich ein Blick auf die steuerliche Situation Ihres Unternehmens." },
          { type: "paragraph", text: "Dabei geht es nicht darum, künstlich Kosten zu erzeugen oder beliebige Buchungen vorzunehmen. Ziel ist es, gesetzlich zulässige Möglichkeiten korrekt zu nutzen." },
          { type: "paragraph", text: "Mögliche Prüfpunkte sind:" },
          {
            type: "list",
            items: [
              "Wurden sämtliche geschäftsmässig begründeten Aufwendungen berücksichtigt?",
              "Sind zulässige Abschreibungen auf Geschäftsanlagen korrekt erfasst?",
              "Sind notwendige Wertberichtigungen oder sachlich begründete Rückstellungen zu prüfen?",
              "Wurden Aufwendungen und Erträge periodengerecht zugeordnet?",
              "Gibt es geplante Investitionen, deren wirtschaftlicher und steuerlicher Zeitpunkt vorab besprochen werden sollte?",
            ],
          },
          { type: "paragraph", text: "Nicht jede Abschreibung oder Rückstellung ist automatisch steuerlich abzugsfähig. Die Zulässigkeit hängt vom konkreten Sachverhalt und den geltenden Vorschriften ab." },
          { type: "paragraph", text: "**Unser Tipp:** Steuerliche Fragen möglichst noch vor dem Bilanzstichtag mit Ihrem Treuhänder besprechen. Manche Entscheidungen lassen sich nach dem Jahreswechsel nicht mehr rückwirkend gestalten." },
        ],
      },
      {
        h: "Was bis Ende Dezember vorbereitet sein sollte",
        p: [],
        blocks: [
          {
            type: "table",
            label: "Zeitplan für die Jahresendvorbereitung 2026",
            headers: ["Zeitpunkt", "Schwerpunkt"],
            rows: [
              ["Jetzt im Dezember 2026", "Fehlende Belege, offene Buchungen und Konten prüfen; Lohn- und Steuerfragen klären"],
              ["Zum Bilanzstichtag", "Inventar, Bestände und relevante Geschäftsfälle vollständig dokumentieren"],
              ["Anfang 2027", "Letzte Dezemberbelege ergänzen, Jahresabschluss erstellen und erforderliche Deklarationen einreichen"],
            ],
          },
          { type: "paragraph", text: "Ein guter Jahresabschluss beginnt mit einer gut organisierten laufenden Buchhaltung. Nicht jeder Punkt muss im Dezember fertig abgeschlossen sein – aber offene Aufgaben sollten bekannt und Verantwortlichkeiten geklärt sein." },
        ],
      },
      {
        h: "Unterstützung durch StartSaldo",
        p: [],
        blocks: [
          { type: "paragraph", text: "**Ist Ihre Buchhaltung für 2026 noch nicht auf dem aktuellen Stand?**" },
          { type: "paragraph", text: "StartSaldo unterstützt Schweizer KMU, GmbHs und Start-ups bei der [Finanzbuchhaltung](/finanzbuchhaltung), Lohnadministration, MWST und beim [Jahresabschluss](/jahresabschluss)." },
          { type: "paragraph", text: "Wir helfen Ihnen, offene Arbeiten zu ordnen, fehlende Unterlagen zu identifizieren und den Jahresabschluss fachlich vorzubereiten. Auch mögliche steuerliche Gestaltungsspielräume können wir gemeinsam prüfen." },
          { type: "paragraph", text: "**Sie möchten das Geschäftsjahr 2026 sauber abschliessen und gut vorbereitet ins neue Jahr starten?**" },
          { type: "cta", label: "Jetzt kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[SECO KMU-Portal – Buchhaltungspflicht für Handelsgesellschaften](https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften)" },
          { type: "paragraph", text: "[SVA Schwyz – Lohnbeiträge und Lohndeklaration](https://www.sva-sz.ch/dienstleistungen/ahv-beitraege/lohnbeitraege)" },
          { type: "paragraph", text: "[Suva – Lohndeklaration](https://www.suva.ch/de-ch/versicherung/loehne-und-praemien/lohndeklaration)" },
          { type: "paragraph", text: "[ESTV – MWST-Jahresabstimmung](https://www.estv.admin.ch/de/mwst-jahresabstimmung)" },
          { type: "paragraph", text: "[Kanton Schwyz – Steuerwissen für Unternehmen](https://www.sz.ch/verwaltung/finanzdepartement/steuerverwaltung/unternehmen/steuerwissen.html/8756-8758-8802-10332-10354-13198-13201)" },
          { type: "paragraph", text: "*Stand: Dezember 2026. Dieser Beitrag bietet allgemeine Informationen und ersetzt keine individuelle steuerliche oder rechtliche Beratung.*" },
        ],
      },
    ],
    en: {
      title: "Year-end 2026: 7 things Swiss SMEs should review now",
      desc: "A practical year-end checklist for Swiss SMEs and start-ups: prepare receipts, bookkeeping, accruals, payroll, VAT and taxes in good time.",
      seoTitle: "Year-end 2026 checklist for Swiss SMEs | StartSaldo",
      metaDescription: "Year-end 2026: 7 checks for Swiss SMEs covering receipts, bookkeeping, inventory, AHV, VAT and taxes, with a clear year-end checklist.",
      category: "Year-end accounts",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "The 2026 financial year is drawing to a close. Collecting missing receipts, clarifying outstanding entries and preparing payroll and VAT documents now will make the subsequent year-end accounts easier. It is also worth reviewing potential tax planning options in good time and within the legal framework. This checklist is intended primarily for Swiss SMEs and GmbHs whose financial year ends on 31 December 2026.",
      ],
      sections: [
        {
          h: "1. Collect missing receipts and invoices",
          p: [],
          blocks: [
            { type: "paragraph", text: "Have you recorded all business receipts for the current year? Particularly in small companies, individual expense receipts, credit card statements or supplier invoices are sometimes left outstanding." },
            { type: "paragraph", text: "Check in particular:" },
            {
              type: "list",
              items: [
                "Incoming and outgoing invoices",
                "Business expenses and credit card receipts",
                "Bank and payment service provider statements",
                "Receipts for major purchases",
                "Supplier invoices still outstanding",
              ],
            },
            { type: "paragraph", text: "The more complete your documents are, the fewer queries will arise when preparing the year-end accounts." },
          ],
        },
        {
          h: "2. Reconcile entries and accounts",
          p: [],
          blocks: [
            { type: "paragraph", text: "Collected receipts alone are not enough. The associated business transactions must also be recorded completely and correctly." },
            { type: "paragraph", text: "Compare your bookkeeping with the available bank, credit card and cash records. Look out for:" },
            {
              type: "list",
              items: [
                "Business transactions not yet recorded",
                "Duplicate or unclear entries",
                "Unallocated incoming payments",
                "Outstanding account reconciliations",
              ],
            },
            { type: "paragraph", text: "Transactions from the last weeks of December will be added after the turn of the year. The key point is that the subsequent [annual accounts](/jahresabschluss) accurately reflect the entire financial year." },
          ],
        },
        {
          h: "3. Review outstanding invoices and accruals",
          p: [],
          blocks: [
            { type: "paragraph", text: "Which customer invoices are still outstanding? Which supplier invoices have not yet been paid?" },
            { type: "paragraph", text: "An up-to-date overview helps not only with bookkeeping, but also with liquidity planning for early 2027." },
            { type: "paragraph", text: "You should also review services already provided but not yet invoiced, as well as expenses and income spanning financial years." },
            { type: "paragraph", text: "**Important:** The payment date alone does not determine the financial year to which an expense or income item belongs. For a GmbH, the applicable financial reporting rules must be observed." },
          ],
        },
        {
          h: "4. Check inventory and fixed assets",
          p: [],
          blocks: [
            { type: "paragraph", text: "If your company stocks goods or materials, you should prepare the inventory count for the balance sheet date. Major purchases and sales of business assets also belong on the list." },
            { type: "paragraph", text: "For example, check whether:" },
            {
              type: "list",
              items: [
                "Inventory can be recorded in full",
                "New assets are correctly documented",
                "Asset disposals or write-offs have been recorded",
                "Necessary impairment adjustments and depreciation need to be reviewed",
              ],
            },
            { type: "paragraph", text: "This information provides an important basis for an accurate balance sheet." },
          ],
        },
        {
          h: "5. Prepare SVA, AHV and insurance information",
          p: [],
          blocks: [
            { type: "paragraph", text: "For companies with employees, year-end brings additional administrative work." },
            { type: "paragraph", text: "Check payroll records in particular, any 13th-month salary, agreed bonus payments and outstanding holiday and overtime entitlements." },
            { type: "paragraph", text: "You should also prepare annual reports for the relevant bodies:" },
            {
              type: "list",
              items: [
                "**AHV compensation office or SVA:** Final salary declaration for the 2026 contribution year",
                "**Accident insurance (UVG):** Actual payroll totals and required annual reports",
                "**Occupational pension fund (BVG):** Relevant salary and personnel changes",
                "**Other insurance:** For example daily sickness benefits insurance, where applicable",
              ],
            },
            { type: "paragraph", text: "The AHV salary declaration for 2026 must generally reach the compensation office **by 30 January 2027**. The respective reporting conditions and deadlines apply to other insurance providers." },
            { type: "paragraph", text: "Not everything therefore has to be completed by 31 December. The important thing is that complete data is available in good time." },
          ],
        },
        {
          h: "6. Review VAT returns",
          p: [],
          blocks: [
            { type: "paragraph", text: "VAT-registered companies should check whether the turnover and input tax reported to date match their financial accounting records." },
            { type: "paragraph", text: "The following points are particularly relevant:" },
            {
              type: "list",
              items: [
                "Complete recording of taxable turnover",
                "Correct treatment of international transactions",
                "Traceable input tax deductions",
                "Discrepancies between bookkeeping and VAT returns",
              ],
            },
            { type: "paragraph", text: "The Federal Tax Administration requires VAT returns to be reconciled with the annual accounts. Any errors identified must be corrected in accordance with the applicable rules." },
            { type: "paragraph", text: "The final reconciliation is based on complete annual figures – not necessarily already in December." },
            { type: "paragraph", text: "You can find further information in our [guide to VAT liability in Switzerland](/ratgeber/mwst-pflicht-schweiz)." },
          ],
        },
        {
          h: "7. Review lawful tax planning in good time",
          p: [],
          blocks: [
            { type: "paragraph", text: "Year-end is a good time to review your company's tax situation." },
            { type: "paragraph", text: "This is not about artificially generating costs or making arbitrary entries. The aim is to make correct use of legally permissible options." },
            { type: "paragraph", text: "Possible points to review include:" },
            {
              type: "list",
              items: [
                "Have all commercially justified expenses been taken into account?",
                "Has permissible depreciation on business assets been recorded correctly?",
                "Do necessary impairment adjustments or factually justified provisions need to be reviewed?",
                "Have expenses and income been allocated to the correct period?",
                "Are planned investments due whose commercial and tax timing should be discussed in advance?",
              ],
            },
            { type: "paragraph", text: "Not every depreciation charge or provision is automatically tax-deductible. Eligibility depends on the specific circumstances and applicable regulations." },
            { type: "paragraph", text: "**Our tip:** Discuss tax matters with your accountant before the balance sheet date wherever possible. Some decisions can no longer be made retrospectively after the turn of the year." },
          ],
        },
        {
          h: "What should be prepared by the end of December",
          p: [],
          blocks: [
            {
              type: "table",
              label: "Schedule for year-end preparation 2026",
              headers: ["Timing", "Focus"],
              rows: [
                ["Now in December 2026", "Review missing receipts, outstanding entries and accounts; clarify payroll and tax matters"],
                ["At the balance sheet date", "Fully document inventory, stock levels and relevant business transactions"],
                ["Early 2027", "Add final December receipts, prepare annual accounts and submit required declarations"],
              ],
            },
            { type: "paragraph", text: "Good annual accounts start with well-organised ongoing bookkeeping. Not every item has to be completed in December – but outstanding tasks should be known and responsibilities clarified." },
          ],
        },
        {
          h: "Support from StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "**Is your bookkeeping for 2026 not yet up to date?**" },
            { type: "paragraph", text: "StartSaldo supports Swiss SMEs, GmbHs and start-ups with [financial accounting](/finanzbuchhaltung), payroll administration, VAT and [annual accounts](/jahresabschluss)." },
            { type: "paragraph", text: "We help you organise outstanding work, identify missing documents and prepare the annual accounts professionally. We can also review potential tax planning options with you." },
            { type: "paragraph", text: "**Would you like to close the 2026 financial year properly and start the new year well prepared?**" },
            { type: "cta", label: "Book a free initial consultation now", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[SECO SME Portal – bookkeeping obligations for commercial companies (German)](https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften)" },
            { type: "paragraph", text: "[SVA Schwyz – salary contributions and salary declaration (German)](https://www.sva-sz.ch/dienstleistungen/ahv-beitraege/lohnbeitraege)" },
            { type: "paragraph", text: "[Suva – salary declaration (German)](https://www.suva.ch/de-ch/versicherung/loehne-und-praemien/lohndeklaration)" },
            { type: "paragraph", text: "[Federal Tax Administration – annual VAT reconciliation (German)](https://www.estv.admin.ch/de/mwst-jahresabstimmung)" },
            { type: "paragraph", text: "[Canton of Schwyz – tax information for companies (German)](https://www.sz.ch/verwaltung/finanzdepartement/steuerverwaltung/unternehmen/steuerwissen.html/8756-8758-8802-10332-10354-13198-13201)" },
            { type: "paragraph", text: "*Last updated: December 2026. This article provides general information and does not replace individual tax or legal advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "buchhaltung-selber-machen-oder-auslagern",
    title: "Buchhaltung selber machen oder auslagern? Entscheidungshilfe für Schweizer KMU",
    desc: "Selber führen, teilweise oder vollständig auslagern? Eine Entscheidungshilfe für Schweizer KMU und Start-ups mit Vergleich und fünf Leitfragen.",
    seoTitle: "Buchhaltung selber machen oder auslagern? | StartSaldo",
    metaDescription: "Buchhaltung selber machen oder auslagern? Vergleichen Sie die drei Modelle und finden Sie mit fünf Fragen die passende Lösung für Ihr KMU.",
    category: "Buchhaltung",
    date: "2026-11-21",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Schweizer GmbHs und KMU können ihre Buchhaltung selbst führen oder an einen Treuhänder auslagern. Entscheidend sind die verfügbaren Fachkenntnisse, die Zeit und der tatsächliche Aufwand. Oft ist eine Kombination sinnvoll: Das Unternehmen übernimmt einfache administrative Aufgaben, während ein Treuhänder die fachlich anspruchsvolleren Arbeiten betreut.",
    ],
    sections: [
      {
        h: "Buchhaltung selber führen oder auslagern: Die drei Möglichkeiten",
        p: [],
        blocks: [
          {
            type: "table",
            label: "Vergleich: Buchhaltung selber machen, teilweise oder vollständig auslagern",
            headers: ["Modell", "Vorteile", "Zu beachten"],
            rows: [
              ["Selber machen", "Direkter Überblick, weniger externe Kosten", "Fachwissen und regelmässiger Zeitaufwand erforderlich"],
              ["Teilweise auslagern", "Flexible Aufgabenteilung, fachliche Unterstützung", "Klare Zuständigkeiten notwendig"],
              ["Vollständig auslagern", "Weniger interner Bearbeitungsaufwand", "Externe Kosten und laufende Informationsübergabe"],
            ],
          },
          { type: "paragraph", text: "Die passende Lösung hängt davon ab, wie Ihr Unternehmen organisiert ist und welche Arbeiten intern zuverlässig erledigt werden können." },
        ],
      },
      {
        h: "Buchhaltung selber machen: Gesetzliche Pflichten",
        p: [],
        blocks: [
          { type: "paragraph", text: "Eine Schweizer GmbH darf ihre Buchhaltung selbst führen. Sie ist jedoch gemäss Art. 957 ff. des Obligationenrechts zur ordnungsgemässen Buchführung und Rechnungslegung verpflichtet." },
          { type: "paragraph", text: "Dazu gehören insbesondere eine vollständige Bilanz, eine Erfolgsrechnung sowie die nachvollziehbare Dokumentation der Geschäftsfälle." },
          { type: "paragraph", text: "Die gesetzlichen Anforderungen gelten auch dann, wenn die Buchhaltung an einen externen Treuhänder ausgelagert wird. Die Verantwortung für die Organisation des Rechnungswesens bleibt bei der Unternehmensführung." },
        ],
      },
      {
        h: "Wann sich eine externe Buchhaltung lohnt",
        p: [],
        blocks: [
          { type: "paragraph", text: "Eine selbst geführte Buchhaltung kann sinnvoll sein, wenn die Geschäftsfälle überschaubar sind, ausreichend Fachwissen vorhanden ist und die notwendigen Arbeiten regelmässig erledigt werden können." },
          { type: "paragraph", text: "Professionelle Unterstützung wird besonders interessant, wenn:" },
          {
            type: "list",
            items: [
              "Die Anzahl der Geschäftsfälle zunimmt.",
              "Mitarbeitende beschäftigt werden und Lohnabrechnungen anfallen.",
              "MWST-Abrechnungen oder Jahresabschlussarbeiten mehr Fachwissen erfordern.",
              "Die Buchhaltung neben dem Tagesgeschäft zu viel Zeit beansprucht.",
              "Wiederholt Unsicherheiten oder Rückfragen auftreten.",
            ],
          },
          { type: "paragraph", text: "Ein Treuhänder kann interne Kapazitäten entlasten und fachliche Aufgaben übernehmen. Dafür benötigt er vollständige Unterlagen und eine klare Absprache über die Verantwortlichkeiten." },
        ],
      },
      {
        h: "Teilweise auslagern: Ein praktischer Mittelweg",
        p: [],
        blocks: [
          { type: "paragraph", text: "Nicht jede GmbH muss ihre gesamte Buchhaltung abgeben. Eine mögliche Aufteilung sieht so aus:" },
          { type: "paragraph", text: "**Ihr Unternehmen übernimmt:**" },
          { type: "list", items: ["Kundenrechnungen erstellen", "Belege sammeln und digital bereitstellen", "Offene Zahlungen überwachen"] },
          { type: "paragraph", text: "**Der Treuhänder übernimmt nach Vereinbarung:**" },
          { type: "list", items: ["Laufende Buchungen und Kontenabstimmungen", "MWST-Abrechnungen", "Lohnbuchhaltung", "Jahresabschluss und Unternehmenssteuererklärung"] },
          { type: "paragraph", text: "Das Schweizer KMU-Portal nennt solche Mischformen ausdrücklich als mögliche Lösung." },
        ],
      },
      {
        h: "Entscheidungshilfe für Ihr KMU",
        p: [],
        blocks: [
          { type: "paragraph", text: "Bevor Sie Ihre Buchhaltung neu organisieren, sollten Sie diese fünf Punkte prüfen:" },
          {
            type: "list",
            variant: "numbered",
            items: [
              "**Zeit:** Können Sie Ihre Buchhaltung laufend und fristgerecht bearbeiten?",
              "**Fachwissen:** Sind die notwendigen Buchhaltungskenntnisse vorhanden?",
              "**Aufwand:** Wie viele Geschäftsfälle, Mitarbeitende und besondere Anforderungen gibt es?",
              "**Kontrolle:** Sind Abstimmungen und notwendige fachliche Prüfungen gewährleistet?",
              "**Wirtschaftlichkeit:** Wäre Ihre Zeit im Kerngeschäft besser eingesetzt?",
            ],
          },
          { type: "paragraph", text: "Wenn Zeit oder Fachkenntnisse fehlen, lohnt es sich, eine externe Betreuung zu prüfen. Wenn Sie nicht alle Arbeiten abgeben möchten, kann eine teilweise Auslagerung die passende Lösung sein." },
          { type: "paragraph", text: "Auch die Kosten sollten berücksichtigt werden. Eine Orientierung bietet unser [Ratgeber zu den Treuhandkosten einer GmbH](/ratgeber/treuhaender-kosten-gmbh-schweiz)." },
        ],
      },
      {
        h: "Buchhaltung mit StartSaldo organisieren",
        p: [],
        blocks: [
          { type: "paragraph", text: "StartSaldo unterstützt Schweizer KMU, GmbHs und Start-ups bei der Finanzbuchhaltung, MWST, Lohnadministration und beim Jahresabschluss." },
          { type: "paragraph", text: "Wir bieten persönliche Betreuung und digital organisierte Zusammenarbeit. Gemeinsam klären wir, welche Aufgaben Sie intern behalten möchten und welche Arbeiten wir übernehmen können." },
          { type: "paragraph", text: "**Sie möchten Ihre Buchhaltung vereinfachen und den passenden Betreuungsumfang finden?**" },
          { type: "cta", label: "Jetzt kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[SECO KMU-Portal – Buchhaltung auslagern oder selbst führen?](https://www.kmu.admin.ch/de/buchhaltung-auslagern-oder-selbst-fuehren)" },
          { type: "paragraph", text: "[SECO KMU-Portal – Buchhaltungspflicht für Handelsgesellschaften](https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften)" },
          { type: "paragraph", text: "*Stand: November 2026. Dieser Ratgeber bietet allgemeine Informationen und ersetzt keine individuelle Buchhaltungs- oder Steuerberatung.*" },
        ],
      },
    ],
    en: {
      title: "Doing your own bookkeeping or outsourcing it? A guide for Swiss SMEs",
      desc: "Do it yourself, outsource part of it or outsource it all? A guide for Swiss SMEs and start-ups, with a comparison and five key questions.",
      seoTitle: "Do your own bookkeeping or outsource it? | StartSaldo",
      metaDescription: "Should you do your own bookkeeping or outsource it? Compare three approaches and use five questions to find the right solution for your SME.",
      category: "Accounting",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "Swiss GmbHs and SMEs can keep their own accounts or outsource their bookkeeping to an external accountant. The decisive factors are the available expertise, time and actual workload. A combination is often useful: the company handles simple administrative tasks while an external accountant takes care of the more specialised work.",
      ],
      sections: [
        {
          h: "Doing your own bookkeeping or outsourcing it: the three options",
          p: [],
          blocks: [
            {
              type: "table",
              label: "Comparison: doing your own bookkeeping, partial outsourcing and full outsourcing",
              headers: ["Approach", "Advantages", "Points to consider"],
              rows: [
                ["Do it yourself", "Direct overview, lower external costs", "Expertise and regular time commitment required"],
                ["Partial outsourcing", "Flexible division of tasks, professional support", "Clear responsibilities required"],
                ["Full outsourcing", "Less in-house processing work", "External costs and ongoing information handover"],
              ],
            },
            { type: "paragraph", text: "The right solution depends on how your company is organised and which tasks can reliably be completed in-house." },
          ],
        },
        {
          h: "Doing your own bookkeeping: legal obligations",
          p: [],
          blocks: [
            { type: "paragraph", text: "A Swiss GmbH may keep its own accounts. However, under Article 957 et seq. of the Swiss Code of Obligations, it must maintain proper bookkeeping and financial reporting." },
            { type: "paragraph", text: "This includes, in particular, a complete balance sheet, an income statement and traceable documentation of business transactions." },
            { type: "paragraph", text: "The statutory requirements also apply when bookkeeping is outsourced. Responsibility for organising the accounting system remains with the company's management." },
          ],
        },
        {
          h: "When external bookkeeping support is worthwhile",
          p: [],
          blocks: [
            { type: "paragraph", text: "Keeping your own accounts can make sense when business transactions are manageable, sufficient expertise is available and the necessary work can be completed regularly." },
            { type: "paragraph", text: "Professional support becomes particularly attractive when:" },
            {
              type: "list",
              items: [
                "The number of business transactions increases.",
                "Employees are hired and payroll must be prepared.",
                "VAT returns or year-end work require more expertise.",
                "Bookkeeping takes too much time alongside day-to-day business.",
                "Uncertainties or questions arise repeatedly.",
              ],
            },
            { type: "paragraph", text: "An external accountant can ease internal capacity constraints and take over specialist tasks. This requires complete documents and a clear agreement on responsibilities." },
          ],
        },
        {
          h: "Partial outsourcing: a practical middle ground",
          p: [],
          blocks: [
            { type: "paragraph", text: "Not every GmbH needs to outsource its entire bookkeeping. One possible division of tasks looks like this:" },
            { type: "paragraph", text: "**Your company handles:**" },
            { type: "list", items: ["Issuing customer invoices", "Collecting receipts and providing them digitally", "Monitoring outstanding payments"] },
            { type: "paragraph", text: "**The external accountant handles, as agreed:**" },
            { type: "list", items: ["Ongoing entries and account reconciliations", "VAT returns", "Payroll accounting", "Annual accounts and the corporate tax return"] },
            { type: "paragraph", text: "The Swiss SME Portal explicitly mentions such mixed approaches as a possible solution." },
          ],
        },
        {
          h: "Decision guide for your SME",
          p: [],
          blocks: [
            { type: "paragraph", text: "Before reorganising your bookkeeping, you should review these five points:" },
            {
              type: "list",
              variant: "numbered",
              items: [
                "**Time:** Can you keep your bookkeeping up to date and meet deadlines?",
                "**Expertise:** Is the necessary bookkeeping knowledge available?",
                "**Workload:** How many business transactions, employees and special requirements are there?",
                "**Control:** Are reconciliations and the necessary professional checks ensured?",
                "**Cost-effectiveness:** Would your time be better spent on your core business?",
              ],
            },
            { type: "paragraph", text: "If you lack time or expertise, it is worth considering external support. If you do not want to outsource every task, partial outsourcing may be the right solution." },
            { type: "paragraph", text: "Costs should also be considered. Our [German guide to external accounting costs for a GmbH](/ratgeber/treuhaender-kosten-gmbh-schweiz) provides guidance." },
          ],
        },
        {
          h: "Organising your bookkeeping with StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "StartSaldo supports Swiss SMEs, GmbHs and start-ups with financial accounting, VAT, payroll administration and annual accounts." },
            { type: "paragraph", text: "We offer personal support and digitally organised cooperation. Together, we clarify which tasks you would like to keep in-house and which work we can take over." },
            { type: "paragraph", text: "**Would you like to simplify your bookkeeping and find the right level of support?**" },
            { type: "cta", label: "Book a free initial consultation now", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[SECO SME Portal – outsource bookkeeping or do it yourself? (German)](https://www.kmu.admin.ch/de/buchhaltung-auslagern-oder-selbst-fuehren)" },
            { type: "paragraph", text: "[SECO SME Portal – bookkeeping obligations for commercial companies (German)](https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften)" },
            { type: "paragraph", text: "*Last updated: November 2026. This guide provides general information and does not replace individual accounting or tax advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "treuhaender-kosten-gmbh-schweiz",
    title: "Was kostet ein Treuhänder für eine GmbH in der Schweiz?",
    desc: "Was kostet ein Treuhänder für eine GmbH? Schweizer Richtpreise und die wichtigsten Faktoren für einen fairen Kostenvergleich.",
    seoTitle: "Treuhänder-Kosten für GmbHs in der Schweiz – StartSaldo",
    metaDescription: "Was kostet ein Treuhänder für eine GmbH in der Schweiz? Aktuelle Richtpreise, Kostenfaktoren und Tipps für die Wahl des passenden Treuhänders.",
    category: "Buchhaltung",
    date: "2026-11-21",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Für eine kleine Schweizer GmbH nennt eine Preisübersicht von Gryps **Treuhandkosten zwischen CHF 1'500 und CHF 3'800 pro Jahr**. Der Durchschnitt im untersuchten Beispiel liegt bei CHF 2'400. Wie viel Ihre GmbH tatsächlich bezahlt, hängt von der Anzahl Geschäftsfälle und den gewünschten Dienstleistungen ab.",
    ],
    sections: [
      {
        h: "Treuhandkosten für eine GmbH im Überblick",
        p: [],
        blocks: [
          { type: "paragraph", text: "Eine im Mai 2026 aktualisierte Erhebung von Gryps unter mehr als 70 Treuhändern in der Deutschschweiz nennt folgende Richtwerte:" },
          {
            type: "table",
            label: "Richtpreise für Treuhandkosten einer GmbH",
            headers: ["Leistung", "Richtpreis"],
            rows: [
              ["Kleine GmbH: Buchhaltung inklusive Jahresabschluss und weiterer definierter Leistungen", "CHF 1'500–3'800 pro Jahr"],
              ["Durchschnitt im untersuchten Beispiel", "CHF 2'400 pro Jahr"],
              ["Einmalige Einrichtung", "CHF 300–500"],
              ["Einfache Buchhaltungsarbeiten", "Ab ca. CHF 80 pro Stunde"],
              ["Anspruchsvollere Buchhaltungs- und Beratungsarbeiten", "Ca. CHF 120–250 pro Stunde"],
            ],
          },
          { type: "paragraph", text: "Das Kostenbeispiel basiert auf einer GmbH mit zwei Mitarbeitenden und rund 10–20 Belegen monatlich. Es umfasst die laufende Buchhaltung, den Jahresabschluss, die Unternehmenssteuererklärung und die MWST-Abrechnung." },
          { type: "paragraph", text: "Ob die vollständige Lohnadministration eingeschlossen ist, geht aus diesem Beispiel nicht eindeutig hervor." },
          { type: "paragraph", text: "**Wichtig:** Es handelt sich um Markt-Richtwerte eines Drittanbieters, nicht um Preisangaben von StartSaldo." },
        ],
      },
      {
        h: "Diese Faktoren beeinflussen die Treuhandkosten",
        p: [],
        blocks: [
          { type: "paragraph", text: "**Anzahl und Art der Geschäftsfälle**" },
          { type: "paragraph", text: "Je mehr Rechnungen, Bankbewegungen und weitere Geschäftsfälle verarbeitet werden müssen, desto grösser ist in der Regel der Buchhaltungsaufwand." },
          { type: "paragraph", text: "**Umfang der Betreuung**" },
          { type: "paragraph", text: "Übernimmt der Treuhänder nur den Jahresabschluss oder auch die laufende Finanzbuchhaltung, MWST-Abrechnungen und Steuererklärungen? Die vereinbarten Leistungen beeinflussen den Preis wesentlich." },
          { type: "paragraph", text: "**Lohnbuchhaltung**" },
          { type: "paragraph", text: "Bei Unternehmen mit Mitarbeitenden kommen Lohnabrechnungen, Sozialversicherungsmeldungen und weitere administrative Aufgaben hinzu." },
          { type: "paragraph", text: "**Organisation der Unterlagen**" },
          { type: "paragraph", text: "Vollständige und gut organisierte Belege können Rückfragen und zusätzliche Bearbeitungsarbeiten reduzieren." },
          { type: "paragraph", text: "Auch besondere Geschäftsfälle wie Auslandtransaktionen oder Kryptowährungen können zusätzlichen Aufwand verursachen." },
        ],
      },
      {
        h: "Pauschale und Stundenhonorar",
        p: [],
        blocks: [
          { type: "paragraph", text: "Bei einem **Pauschalpreis** lassen sich die wiederkehrenden Kosten besser planen. Entscheidend ist, welche Arbeiten im vereinbarten Betrag enthalten sind." },
          { type: "paragraph", text: "Bei einem **Stundenhonorar** wird der tatsächlich geleistete Aufwand verrechnet. Das bietet Flexibilität, kann aber die Budgetplanung erschweren." },
          { type: "paragraph", text: "Beide Modelle können sinnvoll sein. Manche Treuhandbüros kombinieren eine Pauschale für Standardarbeiten mit einem Stundenhonorar für zusätzliche Leistungen." },
        ],
      },
      {
        h: "Checkliste: Treuhandofferten richtig vergleichen",
        p: [],
        blocks: [
          { type: "paragraph", text: "Bevor Sie sich für ein Angebot entscheiden, sollten Sie folgende Punkte klären:" },
          {
            type: "list",
            items: [
              "Ist die laufende Finanzbuchhaltung enthalten?",
              "Sind Jahresabschluss und Unternehmenssteuererklärung eingeschlossen?",
              "Werden MWST und Lohnbuchhaltung separat verrechnet?",
              "Fallen Kosten für die Einrichtung oder Datenübernahme an?",
              "Wie werden zusätzliche Arbeiten abgerechnet?",
            ],
          },
          { type: "paragraph", text: "**Unser Tipp:** Vergleichen Sie die gesamten voraussichtlichen Jahreskosten und nicht nur eine monatliche Pauschale." },
          { type: "paragraph", text: "Möchten Sie wissen, ob sich die eigene Buchhaltung oder eine Auslagerung eher lohnt? Lesen Sie dazu auch unseren Ratgeber [«Buchhaltung selber machen oder auslagern?»](/ratgeber/buchhaltung-selber-machen-oder-auslagern)." },
        ],
      },
      {
        h: "Buchhaltungsbetreuung mit StartSaldo",
        p: [],
        blocks: [
          { type: "paragraph", text: "StartSaldo unterstützt Schweizer KMU, GmbHs und Start-ups bei der Finanzbuchhaltung, MWST, Lohnadministration und beim Jahresabschluss." },
          { type: "paragraph", text: "Wir verbinden persönliche Betreuung mit digital organisierter Zusammenarbeit. Dabei können Sie einzelne Arbeiten abgeben oder eine umfassendere Buchhaltungsbetreuung vereinbaren." },
          { type: "paragraph", text: "**Sie möchten die Kosten und den passenden Leistungsumfang für Ihre GmbH klären?**" },
          { type: "cta", label: "Jetzt kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[Gryps – Treuhand-Preise in der Schweiz](https://www.gryps.ch/produkte/treuhaender-21/kosten-treuhaender/), aktualisiert am 21. Mai 2026." },
          { type: "paragraph", text: "[SECO KMU-Portal – Buchhaltung auslagern oder selbst führen?](https://www.kmu.admin.ch/de/buchhaltung-auslagern-oder-selbst-fuehren)" },
          { type: "paragraph", text: "*Stand: November 2026. Die Preisangaben sind unverbindliche Richtwerte und keine StartSaldo-Tarife.*" },
        ],
      },
    ],
  },
  {
    slug: "gmbh-oder-einzelfirma",
    title: "GmbH oder Einzelfirma: Was passt zu Ihrem Start?",
    desc: "Haftung, Kapital, Buchführung und Handelsregister im Vergleich – die wichtigsten Unterschiede für KMU und Start-ups in der Schweiz.",
    category: "Gründung",
    date: "2026-11-21",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Die Einzelfirma lässt sich ohne gesetzliches Mindestkapital gründen, dafür haften Sie persönlich für die Geschäftsverbindlichkeiten. Eine GmbH benötigt mindestens CHF 20'000 vollständig einbezahltes Stammkapital und einen Handelsregistereintrag. Dafür haftet grundsätzlich das Gesellschaftsvermögen, wobei persönliche Verantwortlichkeiten bei Pflichtverletzungen möglich bleiben.",
    ],
    sections: [
      {
        h: "GmbH und Einzelfirma im Vergleich",
        p: [],
        blocks: [
          {
            type: "table",
            label: "Vergleich zwischen Einzelfirma und GmbH",
            headers: ["Kriterium", "Einzelfirma", "GmbH"],
            rows: [
              ["Mindestkapital", "Keines", "CHF 20'000"],
              ["Haftung", "Persönlich und unbeschränkt", "Grundsätzlich Gesellschaftsvermögen"],
              ["Handelsregister", "Grundsätzlich ab CHF 100'000 Jahresumsatz bei kaufmännischem Gewerbe", "Obligatorisch"],
              ["Buchhaltung", "Unter CHF 500'000 Umsatz vereinfacht möglich", "Ordentliche Buchführung"],
              ["Besteuerung", "Gewinn als persönliches Einkommen", "Gesellschaft und Gesellschafter getrennt"],
            ],
          },
        ],
      },
      {
        h: "Haftung und Gründung",
        p: [],
        blocks: [
          { type: "paragraph", text: "Eine Einzelfirma eignet sich häufig für einen unkomplizierten Einstieg in die Selbstständigkeit. Sie benötigt weder ein gesetzliches Mindestkapital noch eine notarielle Gründung." },
          { type: "paragraph", text: "Bei einer GmbH sind eine öffentliche Beurkundung und die Eintragung ins Handelsregister erforderlich. Die Gesellschaft entsteht rechtlich erst mit diesem Eintrag." },
          { type: "paragraph", text: "Der wichtigste Unterschied liegt in der Haftung: Bei einer Einzelfirma haften Sie grundsätzlich auch mit Ihrem Privatvermögen. Bei einer GmbH haftet für Gesellschaftsschulden grundsätzlich die Gesellschaft selbst." },
        ],
      },
      {
        h: "Buchhaltung und Steuern",
        p: [],
        blocks: [
          { type: "paragraph", text: "Einzelfirmen mit weniger als CHF 500'000 Umsatzerlös im letzten Geschäftsjahr dürfen eine vereinfachte Buchhaltung über Einnahmen, Ausgaben und Vermögenslage führen." },
          { type: "paragraph", text: "Eine GmbH unterliegt dagegen den ordentlichen Buchführungsvorschriften und muss eine Jahresrechnung erstellen." },
          { type: "paragraph", text: "Auch steuerlich unterscheiden sich die Rechtsformen:" },
          {
            type: "list",
            items: [
              "**Einzelfirma:** Der Geschäftsgewinn wird beim Inhaber als Einkommen besteuert. Bei anerkannter selbstständiger Erwerbstätigkeit fallen entsprechende Sozialversicherungsbeiträge an.",
              "**GmbH:** Gewinn und Kapital werden auf Gesellschaftsebene besteuert. Löhne und allfällige Dividenden werden beim Empfänger nach den anwendbaren Regeln besteuert.",
            ],
          },
          { type: "paragraph", text: "Welche Rechtsform steuerlich sinnvoller ist, hängt unter anderem vom erwarteten Gewinn, dem Wohn- und Unternehmensstandort sowie den persönlichen Verhältnissen ab." },
        ],
      },
      {
        h: "Entscheidungshilfe für Ihre Gründung",
        p: [],
        blocks: [
          { type: "paragraph", text: "**Eine Einzelfirma kann sinnvoll sein**, wenn Sie alleine starten, wenig Gründungsaufwand wünschen und die persönliche Haftung für Sie tragbar ist." },
          { type: "paragraph", text: "**Eine GmbH kann besser passen**, wenn Sie das unternehmerische Risiko stärker vom Privatvermögen trennen, mit weiteren Gesellschaftern arbeiten oder eine eigenständige Gesellschaft aufbauen möchten." },
          { type: "paragraph", text: "Die Entscheidung sollte nicht allein von den Gründungskosten abhängen." },
        ],
      },
      {
        h: "Unterstützung durch StartSaldo",
        p: [],
        blocks: [
          { type: "paragraph", text: "StartSaldo begleitet Schweizer KMU und Start-ups bei der Wahl der passenden Rechtsform, der [GmbH-Gründung](/gruendung-startups) und der anschliessenden Buchhaltung." },
          { type: "paragraph", text: "**Sie möchten Ihre Möglichkeiten besprechen?**" },
          { type: "cta", label: "Kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[SECO KMU-Portal – Einzelunternehmen](https://www.kmu.admin.ch/de/rechtsform-einzelunternehmen)" },
          { type: "paragraph", text: "[SECO KMU-Portal – GmbH](https://www.kmu.admin.ch/de/rechtsform-gesellschaft-mit-beschraenkter-haftung-gmbh)" },
          { type: "paragraph", text: "[SECO KMU-Portal – Buchhaltungspflicht](https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften)" },
          { type: "paragraph", text: "*Stand: November 2026. Dieser Artikel dient der allgemeinen Information und ersetzt keine individuelle Beratung.*" },
        ],
      },
    ],
    en: {
      title: "GmbH or sole proprietorship: which suits your start?",
      desc: "Liability, capital, bookkeeping and the commercial register compared – the key differences for SMEs and start-ups in Switzerland.",
      category: "Formation",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "A sole proprietorship can be formed without statutory minimum capital, but you are personally liable for business obligations. A GmbH requires at least CHF 20,000 in fully paid-up share capital and registration in the commercial register. In return, the company's assets are generally liable, although personal responsibility may still arise in the event of breaches of duty.",
      ],
      sections: [
        {
          h: "GmbH and sole proprietorship compared",
          p: [],
          blocks: [
            {
              type: "table",
              label: "Comparison between a sole proprietorship and a GmbH",
              headers: ["Criterion", "Sole proprietorship", "GmbH"],
              rows: [
                ["Minimum capital", "None", "CHF 20,000"],
                ["Liability", "Personal and unlimited", "Generally the company's assets"],
                ["Commercial register", "Generally required from CHF 100,000 annual turnover for a commercial business", "Mandatory"],
                ["Bookkeeping", "Simplified accounts possible below CHF 500,000 turnover", "Proper financial accounting"],
                ["Taxation", "Profit as personal income", "Company and shareholders taxed separately"],
              ],
            },
          ],
        },
        {
          h: "Liability and formation",
          p: [],
          blocks: [
            { type: "paragraph", text: "A sole proprietorship is often suitable for a straightforward start to self-employment. It requires neither statutory minimum capital nor notarised formation." },
            { type: "paragraph", text: "A GmbH requires a public deed and entry in the commercial register. The company only comes into legal existence with this registration." },
            { type: "paragraph", text: "The most important difference is liability: with a sole proprietorship, you are generally also liable with your private assets. With a GmbH, the company itself is generally liable for its debts." },
          ],
        },
        {
          h: "Bookkeeping and taxes",
          p: [],
          blocks: [
            { type: "paragraph", text: "Sole proprietorships with revenue below CHF 500,000 in the last financial year may keep simplified accounts of income, expenses and financial position." },
            { type: "paragraph", text: "A GmbH, by contrast, is subject to proper bookkeeping requirements and must prepare annual financial statements." },
            { type: "paragraph", text: "The legal forms also differ for tax purposes:" },
            {
              type: "list",
              items: [
                "**Sole proprietorship:** Business profit is taxed as the owner's income. Recognised self-employment also gives rise to the relevant social security contributions.",
                "**GmbH:** Profit and capital are taxed at company level. Salaries and any dividends are taxed for the recipient under the applicable rules.",
              ],
            },
            { type: "paragraph", text: "Which legal form is more advantageous for tax purposes depends on factors including expected profit, place of residence, company location and personal circumstances." },
          ],
        },
        {
          h: "Decision guide for your company formation",
          p: [],
          blocks: [
            { type: "paragraph", text: "**A sole proprietorship can make sense** if you are starting alone, want minimal formation work and consider personal liability manageable." },
            { type: "paragraph", text: "**A GmbH may be a better fit** if you want to separate business risk more strongly from private assets, work with other shareholders or build an independent company." },
            { type: "paragraph", text: "The decision should not depend on formation costs alone." },
          ],
        },
        {
          h: "Support from StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "StartSaldo supports Swiss SMEs and start-ups in choosing the right legal form, [forming a GmbH](/gruendung-startups) and organising their subsequent bookkeeping." },
            { type: "paragraph", text: "**Would you like to discuss your options?**" },
            { type: "cta", label: "Book a free initial consultation", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[SECO SME Portal – sole proprietorship (German)](https://www.kmu.admin.ch/de/rechtsform-einzelunternehmen)" },
            { type: "paragraph", text: "[SECO SME Portal – GmbH (German)](https://www.kmu.admin.ch/de/rechtsform-gesellschaft-mit-beschraenkter-haftung-gmbh)" },
            { type: "paragraph", text: "[SECO SME Portal – bookkeeping obligations (German)](https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften)" },
            { type: "paragraph", text: "*Last updated: November 2026. This article provides general information and does not replace individual advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "mwst-pflicht-schweiz",
    title: "Ab wann muss mein Unternehmen MWST abrechnen?",
    desc: "Umsatzgrenze, freiwillige Unterstellung und Abrechnungsmethoden: so klären KMU und Start-ups ihre Mehrwertsteuerpflicht in der Schweiz.",
    category: "Steuern & MWST",
    date: "2026-11-21",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Schweizer Unternehmen werden grundsätzlich ab CHF 100'000 jährlichem Umsatz aus massgebenden, nicht von der Steuer ausgenommenen Leistungen mehrwertsteuerpflichtig. Dabei zählt der relevante weltweite Umsatz. Auch unterhalb dieser Grenze kann eine freiwillige Anmeldung möglich sein.",
    ],
    sections: [
      {
        h: "Die Umsatzgrenze von CHF 100'000",
        p: [],
        blocks: [
          { type: "paragraph", text: "Für die Beurteilung der MWST-Pflicht zählt nicht ausschliesslich der Umsatz in der Schweiz." },
          { type: "paragraph", text: "Auch Leistungen im Ausland können für die Umsatzgrenze relevant sein. Bestimmte von der MWST ausgenommene Leistungen werden dagegen nicht berücksichtigt." },
          { type: "paragraph", text: "**Wichtig:** Nicht jeder Umsatz zählt automatisch zur massgebenden Grenze. Die Art der erbrachten Leistungen muss berücksichtigt werden." },
        ],
      },
      {
        h: "Beginn der MWST-Pflicht und Anmeldung",
        p: [],
        blocks: [
          { type: "paragraph", text: "Bei einer Neugründung ist entscheidend, ob voraussichtlich innerhalb der nächsten zwölf Monate die massgebende Umsatzgrenze erreicht wird. Ist dies bereits bei Aufnahme der Tätigkeit absehbar, kann die Steuerpflicht von Beginn an bestehen." },
          { type: "paragraph", text: "Bei einem bestehenden Unternehmen, das bisher von der Steuerpflicht befreit war, beginnt die obligatorische Steuerpflicht grundsätzlich nach Ablauf des Geschäftsjahres, in dem die Umsatzgrenze erreicht wurde." },
          { type: "paragraph", text: "Die Anmeldung erfolgt bei der Eidgenössischen Steuerverwaltung (ESTV)." },
          { type: "paragraph", text: "[MWST-Pflicht prüfen und Unternehmen anmelden – ESTV](https://www.estv.admin.ch/de/mwst-anmelden)" },
        ],
      },
      {
        h: "Freiwillige MWST-Anmeldung",
        p: [],
        blocks: [
          { type: "paragraph", text: "Auch unterhalb der Umsatzgrenze können sich Unternehmen unter den gesetzlichen Voraussetzungen freiwillig registrieren lassen." },
          { type: "paragraph", text: "Das kann beispielsweise interessant sein, wenn grössere Investitionen anstehen und ein Vorsteuerabzug möglich ist." },
          { type: "paragraph", text: "Eine freiwillige Anmeldung ist jedoch nicht automatisch finanziell vorteilhaft. Auch der zusätzliche Abrechnungsaufwand und die Zusammensetzung der Kundschaft sollten berücksichtigt werden." },
        ],
      },
      {
        h: "Effektive Methode oder Saldosteuersatz?",
        p: [],
        blocks: [
          { type: "paragraph", text: "MWST-pflichtige Unternehmen können je nach Voraussetzungen unterschiedliche Abrechnungsmethoden anwenden." },
          {
            type: "table",
            label: "Vergleich der MWST-Abrechnungsmethoden",
            headers: ["Methode", "Funktionsweise"],
            rows: [
              ["Effektive Methode", "Geschuldete Umsatzsteuer abzüglich abzugsfähiger Vorsteuer"],
              ["Saldosteuersatzmethode", "Vereinfachte Berechnung anhand des Umsatzes und des anwendbaren Saldosteuersatzes"],
            ],
          },
          { type: "paragraph", text: "Die Saldosteuersatzmethode ist an gesetzliche Voraussetzungen und Umsatzgrenzen gebunden." },
          { type: "paragraph", text: "Welche Methode sinnvoll ist, hängt unter anderem von der Geschäftstätigkeit und der Kostenstruktur Ihres Unternehmens ab." },
        ],
      },
      {
        h: "MWST-Checkliste für Ihr KMU",
        p: [],
        blocks: [
          { type: "paragraph", text: "Prüfen Sie regelmässig:" },
          {
            type: "list",
            items: [
              "Den massgebenden Jahresumsatz inklusive relevanter Auslandleistungen",
              "Ob Ihre Leistungen steuerbar, von der Steuer ausgenommen oder steuerbefreit sind",
              "Ob eine Anmeldung oder freiwillige Unterstellung sinnvoll ist",
              "Welche Abrechnungsmethode zu Ihrem Unternehmen passt",
              "Ob die notwendigen Belege und Informationen vollständig vorliegen",
            ],
          },
        ],
      },
      {
        h: "Unterstützung durch StartSaldo",
        p: [],
        blocks: [
          { type: "paragraph", text: "StartSaldo unterstützt Schweizer KMU und Start-ups bei der Prüfung der MWST-Pflicht, der Anmeldung und den laufenden [MWST-Abrechnungen](/mwst)." },
          { type: "paragraph", text: "**Sie möchten Ihre Mehrwertsteuersituation klären?**" },
          { type: "cta", label: "Kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[ESTV – MWST-Steuerpflicht](https://www.estv.admin.ch/de/mwst-steuerpflicht)" },
          { type: "paragraph", text: "[ESTV – MWST-Anmeldung](https://www.estv.admin.ch/de/mwst-anmelden)" },
          { type: "paragraph", text: "[ESTV – Saldosteuersatzmethode](https://www.estv.admin.ch/de/mwst-saldosteuersaetze-pauschalsteuersaetze)" },
          { type: "paragraph", text: "*Stand: November 2026. Dieser Artikel dient der allgemeinen Information und ersetzt keine individuelle Steuerberatung.*" },
        ],
      },
    ],
    en: {
      title: "When does my company have to register for VAT?",
      desc: "Turnover threshold, voluntary registration and settlement methods: how Swiss SMEs and start-ups clarify their VAT liability.",
      category: "Tax & VAT",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "Swiss companies generally become liable for VAT once their annual turnover from relevant supplies that are not exempt from tax reaches CHF 100,000. The relevant worldwide turnover counts. Voluntary registration may also be possible below this threshold.",
      ],
      sections: [
        {
          h: "The CHF 100,000 turnover threshold",
          p: [],
          blocks: [
            { type: "paragraph", text: "Turnover in Switzerland is not the only factor used to assess VAT liability." },
            { type: "paragraph", text: "Supplies made abroad may also be relevant to the turnover threshold. Certain supplies exempt from VAT, on the other hand, are not included." },
            { type: "paragraph", text: "**Important:** Not all turnover automatically counts towards the relevant threshold. The type of supplies made must be taken into account." },
          ],
        },
        {
          h: "Start of VAT liability and registration",
          p: [],
          blocks: [
            { type: "paragraph", text: "For a new business, the key question is whether the relevant turnover threshold is expected to be reached within the next twelve months. If this is already foreseeable when the activity begins, VAT liability may apply from the outset." },
            { type: "paragraph", text: "For an existing business previously exempt from VAT liability, mandatory liability generally begins after the end of the financial year in which the turnover threshold was reached." },
            { type: "paragraph", text: "Registration is completed with the Federal Tax Administration (FTA)." },
            { type: "paragraph", text: "[Check VAT liability and register a company – FTA (German)](https://www.estv.admin.ch/de/mwst-anmelden)" },
          ],
        },
        {
          h: "Voluntary VAT registration",
          p: [],
          blocks: [
            { type: "paragraph", text: "Companies below the turnover threshold may also register voluntarily, subject to the statutory requirements." },
            { type: "paragraph", text: "This may be attractive, for example, when major investments are planned and input tax can be deducted." },
            { type: "paragraph", text: "However, voluntary registration is not automatically financially beneficial. The additional reporting work and the composition of the customer base should also be considered." },
          ],
        },
        {
          h: "Effective method or net tax rate method?",
          p: [],
          blocks: [
            { type: "paragraph", text: "Depending on the applicable requirements, VAT-registered companies can use different reporting methods." },
            {
              type: "table",
              label: "Comparison of VAT reporting methods",
              headers: ["Method", "How it works"],
              rows: [
                ["Effective method", "Output VAT due less deductible input tax"],
                ["Net tax rate method", "Simplified calculation based on turnover and the applicable net tax rate"],
              ],
            },
            { type: "paragraph", text: "The net tax rate method is subject to statutory requirements and turnover limits." },
            { type: "paragraph", text: "Which method is appropriate depends on factors including your business activity and cost structure." },
          ],
        },
        {
          h: "VAT checklist for your SME",
          p: [],
          blocks: [
            { type: "paragraph", text: "Review regularly:" },
            {
              type: "list",
              items: [
                "Relevant annual turnover, including relevant supplies made abroad",
                "Whether your supplies are taxable, exempt from tax or zero-rated",
                "Whether registration or voluntary liability is appropriate",
                "Which reporting method suits your company",
                "Whether the necessary receipts and information are complete",
              ],
            },
          ],
        },
        {
          h: "Support from StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "StartSaldo supports Swiss SMEs and start-ups in assessing VAT liability, registering and preparing ongoing [VAT returns](/mwst)." },
            { type: "paragraph", text: "**Would you like to clarify your VAT situation?**" },
            { type: "cta", label: "Book a free initial consultation", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[FTA – VAT liability (German)](https://www.estv.admin.ch/de/mwst-steuerpflicht)" },
            { type: "paragraph", text: "[FTA – VAT registration (German)](https://www.estv.admin.ch/de/mwst-anmelden)" },
            { type: "paragraph", text: "[FTA – net tax rate method (German)](https://www.estv.admin.ch/de/mwst-saldosteuersaetze-pauschalsteuersaetze)" },
            { type: "paragraph", text: "*Last updated: November 2026. This article provides general information and does not replace individual tax advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "aufbewahrungspflicht-geschaeftsunterlagen",
    title: "Wie lange müssen Geschäftsunterlagen aufbewahrt werden?",
    desc: "Zehn Jahre Aufbewahrungspflicht, elektronische Belege und was das für KMU und Start-ups bedeutet – ein Überblick für die Schweiz.",
    category: "Buchhaltung",
    date: "2026-11-21",
    cta: "Kostenloses Erstgespräch vereinbaren",
    defaultNote: false,
    lead: [
      "Geschäftsbücher, Buchungsbelege, Geschäftsberichte und Revisionsberichte müssen in der Schweiz grundsätzlich **zehn Jahre ab Ablauf des Geschäftsjahres** aufbewahrt werden. Eine elektronische Archivierung ist möglich, sofern die gesetzlichen Anforderungen eingehalten werden. Für bestimmte Unterlagen, beispielsweise im Zusammenhang mit Immobilien und der MWST, gelten längere Fristen.",
    ],
    sections: [
      {
        h: "Aufbewahrungsfristen im Überblick",
        p: [],
        blocks: [
          {
            type: "table",
            label: "Aufbewahrungsfristen für Geschäftsunterlagen",
            headers: ["Unterlagen", "Aufbewahrungsfrist"],
            rows: [
              ["Geschäftsbücher und Buchungsbelege", "Grundsätzlich 10 Jahre"],
              ["Geschäftsberichte und Revisionsberichte", "Grundsätzlich 10 Jahre"],
              ["MWST-relevante Geschäftsunterlagen zu unbeweglichen Gegenständen", "20 Jahre"],
              ["Unterlagen mit besonderen gesetzlichen Pflichten", "Je nach Vorschrift länger"],
            ],
          },
          { type: "paragraph", text: "Die allgemeine Aufbewahrungspflicht ist in Art. 958f des Obligationenrechts geregelt." },
          { type: "paragraph", text: "**Beispiel:** Endet Ihr Geschäftsjahr am 31. Dezember 2026, müssen die entsprechenden Buchhaltungsunterlagen grundsätzlich bis zum 31. Dezember 2036 aufbewahrt werden." },
        ],
      },
      {
        h: "Papier oder digitale Archivierung?",
        p: [],
        blocks: [
          { type: "paragraph", text: "Geschäftsbücher und Buchungsbelege dürfen auch elektronisch aufbewahrt werden." },
          { type: "paragraph", text: "Dabei müssen insbesondere folgende Anforderungen erfüllt sein:" },
          {
            type: "list",
            items: [
              "Die Unterlagen bleiben vollständig und nachvollziehbar.",
              "Ihre Integrität ist gewährleistet; nachträgliche Veränderungen müssen entsprechend den gesetzlichen Vorgaben erkennbar sein.",
              "Die Dokumente können während der gesamten Aufbewahrungsfrist gelesen und geprüft werden.",
              "Bei veränderbaren elektronischen Datenträgern werden die zusätzlichen Anforderungen der Geschäftsbücherverordnung eingehalten.",
            ],
          },
          { type: "paragraph", text: "Geschäftsberichte und Revisionsberichte müssen nach den gesetzlichen Vorgaben schriftlich und unterzeichnet aufbewahrt werden." },
          { type: "paragraph", text: "**Wichtig:** Eine gewöhnliche Speicherung in der Cloud allein garantiert noch keine gesetzeskonforme Archivierung." },
        ],
      },
      {
        h: "Längere Aufbewahrungsfrist bei Immobilien",
        p: [],
        blocks: [
          { type: "paragraph", text: "Für Geschäftsunterlagen im Zusammenhang mit unbeweglichen Gegenständen schreibt das Mehrwertsteuergesetz eine Aufbewahrungsfrist von 20 Jahren vor." },
          { type: "paragraph", text: "Dies kann beispielsweise Unterlagen betreffen, die für die mehrwertsteuerliche Behandlung von Investitionen in Geschäftsliegenschaften relevant sind." },
          { type: "paragraph", text: "Bei besonderen Sachverhalten oder noch nicht eingetretener Verjährung können weitere Anforderungen bestehen." },
        ],
      },
      {
        h: "Checkliste für die digitale Ablage",
        p: [],
        blocks: [
          { type: "paragraph", text: "Für eine gut organisierte Dokumentenablage sollten Sie:" },
          {
            type: "list",
            items: [
              "Buchungsbelege und Geschäftsbücher geordnet nach Geschäftsjahren ablegen.",
              "Die entsprechenden Aufbewahrungsfristen berücksichtigen.",
              "Die langfristige Lesbarkeit der Dateien sicherstellen.",
              "Zugriffsberechtigungen und den Schutz vor unbemerkten Änderungen organisieren.",
              "Auch bei einem Wechsel der Buchhaltungsbetreuung auf eine vollständige Datenübergabe achten.",
            ],
          },
        ],
      },
      {
        h: "Digitale Zusammenarbeit mit StartSaldo",
        p: [],
        blocks: [
          { type: "paragraph", text: "StartSaldo unterstützt KMU und Start-ups bei der Organisation ihrer [Finanzbuchhaltung](/finanzbuchhaltung) und der digitalen Dokumentenablage." },
          { type: "paragraph", text: "Für die Speicherung von Dokumenten und Daten nutzen wir Proton, einen Schweizer Anbieter für datenschutzorientierte digitale Dienste." },
          { type: "paragraph", text: "Dabei ist zwischen geschützter Speicherung und den zusätzlichen gesetzlichen Anforderungen an eine revisionssichere Archivierung zu unterscheiden." },
          { type: "paragraph", text: "**Sie möchten Ihre Buchhaltung und Dokumentenablage besser organisieren?**" },
          { type: "cta", label: "Kostenloses Erstgespräch vereinbaren", to: "/termin" },
        ],
      },
      {
        h: "Quellen und Stand",
        p: [],
        blocks: [
          { type: "paragraph", text: "[SECO KMU-Portal – Elektronische Aufbewahrung der Geschäftsbücher](https://www.kmu.admin.ch/de/elektronische-aufbewahrung-der-geschaeftsbuecher)" },
          { type: "paragraph", text: "[ESTV – MWST-Kontrolle und Aufbewahrung](https://www.estv.admin.ch/de/mwst-kontrolle)" },
          { type: "paragraph", text: "Art. 958f OR und Geschäftsbücherverordnung (GeBüV)" },
          { type: "paragraph", text: "*Stand: November 2026. Dieser Beitrag bietet allgemeine Informationen und ersetzt keine individuelle rechtliche oder steuerliche Beratung.*" },
        ],
      },
    ],
    en: {
      title: "How long must business records be kept?",
      desc: "A ten-year retention period, electronic records and what this means for SMEs and start-ups – an overview for Switzerland.",
      category: "Accounting",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "In Switzerland, accounting books, vouchers, annual reports and audit reports must generally be kept for **ten years from the end of the financial year**. Electronic archiving is possible provided the statutory requirements are met. Longer periods apply to certain documents, for example in connection with real estate and VAT.",
      ],
      sections: [
        {
          h: "Retention periods at a glance",
          p: [],
          blocks: [
            {
              type: "table",
              label: "Retention periods for business records",
              headers: ["Records", "Retention period"],
              rows: [
                ["Accounting books and vouchers", "Generally 10 years"],
                ["Annual reports and audit reports", "Generally 10 years"],
                ["VAT-relevant business records relating to immovable property", "20 years"],
                ["Records subject to special statutory obligations", "Longer depending on the provision"],
              ],
            },
            { type: "paragraph", text: "The general retention obligation is set out in Article 958f of the Swiss Code of Obligations." },
            { type: "paragraph", text: "**Example:** If your financial year ends on 31 December 2026, the relevant accounting records must generally be kept until 31 December 2036." },
          ],
        },
        {
          h: "Paper or digital archiving?",
          p: [],
          blocks: [
            { type: "paragraph", text: "Accounting books and vouchers may also be kept electronically." },
            { type: "paragraph", text: "In particular, the following requirements must be met:" },
            {
              type: "list",
              items: [
                "The records remain complete and traceable.",
                "Their integrity is ensured; subsequent changes must be recognisable in accordance with statutory requirements.",
                "The documents can be read and reviewed throughout the retention period.",
                "For modifiable electronic storage media, the additional requirements of the Ordinance on Keeping and Retaining Accounting Books are met.",
              ],
            },
            { type: "paragraph", text: "Annual reports and audit reports must be retained in writing and signed in accordance with statutory requirements." },
            { type: "paragraph", text: "**Important:** Ordinary cloud storage alone does not guarantee legally compliant archiving." },
          ],
        },
        {
          h: "Longer retention period for real estate",
          p: [],
          blocks: [
            { type: "paragraph", text: "The VAT Act requires business records relating to immovable property to be kept for 20 years." },
            { type: "paragraph", text: "This may apply, for example, to documents relevant to the VAT treatment of investments in commercial property." },
            { type: "paragraph", text: "Additional requirements may apply in special circumstances or where limitation periods have not yet expired." },
          ],
        },
        {
          h: "Checklist for digital filing",
          p: [],
          blocks: [
            { type: "paragraph", text: "For well-organised document filing, you should:" },
            {
              type: "list",
              items: [
                "File vouchers and accounting books in an orderly manner by financial year.",
                "Take the applicable retention periods into account.",
                "Ensure that files remain readable over the long term.",
                "Organise access rights and protection against unnoticed changes.",
                "Ensure a complete data handover when changing your accounting provider.",
              ],
            },
          ],
        },
        {
          h: "Digital cooperation with StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "StartSaldo supports SMEs and start-ups in organising their [financial accounting](/finanzbuchhaltung) and digital document filing." },
            { type: "paragraph", text: "We use Proton, a Swiss provider of privacy-focused digital services, to store documents and data." },
            { type: "paragraph", text: "A distinction must be made between secure storage and the additional statutory requirements for audit-compliant archiving." },
            { type: "paragraph", text: "**Would you like to organise your bookkeeping and document filing more effectively?**" },
            { type: "cta", label: "Book a free initial consultation", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[SECO SME Portal – electronic retention of accounting books (German)](https://www.kmu.admin.ch/de/elektronische-aufbewahrung-der-geschaeftsbuecher)" },
            { type: "paragraph", text: "[FTA – VAT audits and record retention (German)](https://www.estv.admin.ch/de/mwst-kontrolle)" },
            { type: "paragraph", text: "Article 958f of the Swiss Code of Obligations and the Ordinance on Keeping and Retaining Accounting Books (GeBüV)" },
            { type: "paragraph", text: "*Last updated: November 2026. This article provides general information and does not replace individual legal or tax advice.*" },
          ],
        },
      ],
    },
  },
];

export type GuideLang = "de" | "en";
export const articlesForLang = (lang: GuideLang) => articles.filter((a) => lang === "de" || a.en);
export const localize = (a: Article, lang: GuideLang) => {
  const content = lang === "en" && a.en ? a.en : a;
  return {
    slug: a.slug,
    date: a.date,
    title: content.title,
    desc: content.desc,
    category: content.category,
    sections: content.sections,
    lead: content.lead,
    seoTitle: content.seoTitle,
    metaDescription: content.metaDescription,
    cta: content.cta,
    defaultNote: content.defaultNote,
  };
};
export const articleBySlug = (slug: string, lang: GuideLang = "de") => articles.find((a) => a.slug === slug && (lang === "de" || a.en));
