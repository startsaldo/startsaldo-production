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
  enSlug?: string;
  date: string;
  en?: ArticleContent;
  /** Overrides the author derived from the category. */
  author?: GuideAuthorId;
};

export type GuideAuthorId = "audelia" | "sarah" | "daniel";

/** Author profiles shown below each article; texts supplied by the owner. */
export const guideAuthors: Record<GuideAuthorId, { name: string; fullName: string; de: { label: string; field: string; text: string; more: string }; en: { label: string; field: string; text: string; more: string } }> = {
  audelia: {
    name: "Audelia",
    fullName: "Audelia Babbev-Pittet",
    de: { label: "Autorin", field: "Finanzbuchhaltung & Firmengründungen", text: "Audelia hat Freude daran, Ordnung in Zahlen zu bringen und Unternehmerinnen und Unternehmer bei ihren buchhalterischen Fragen persönlich zu begleiten.", more: "Mehr über Audelia" },
    en: { label: "Author", field: "Financial Accounting & Company Formation", text: "Audelia enjoys bringing order to numbers and personally supporting business owners with their accounting questions.", more: "Learn more about Audelia" },
  },
  sarah: {
    name: "Sarah",
    fullName: "Sarah Mogel",
    de: { label: "Autorin", field: "Lohnbuchhaltung & Sozialversicherungen", text: "Sarah bringt Berufserfahrung seit 2002 mit und gibt ihr Fachwissen rund um Löhne, Sozialversicherungen und Vorsorge gerne weiter.", more: "Mehr über Sarah" },
    en: { label: "Author", field: "Payroll & Social Security", text: "With professional experience dating back to 2002, Sarah enjoys sharing her knowledge of payroll, social security and pension provision.", more: "Learn more about Sarah" },
  },
  daniel: {
    name: "Daniel",
    fullName: "Daniel Babbev",
    de: { label: "Autor", field: "Digitalisierung & Kryptowährungen", text: "Daniel begeistert sich für Technologien, digitale Lösungen und Kryptowährungen. Als Unternehmer kennt er auch die Herausforderungen der Selbstständigkeit.", more: "Mehr über Daniel" },
    en: { label: "Author", field: "Digitalisation & Cryptocurrencies", text: "Daniel is passionate about technology, digital solutions and cryptocurrencies. As an entrepreneur himself, he understands the challenges of running a business.", more: "Learn more about Daniel" },
  },
};

/** Payroll guides are Sarah's, crypto guides Daniel's, everything else Audelia's. */
export const articleAuthor = (a: Pick<Article, "category" | "author">): GuideAuthorId =>
  a.author ?? (/krypto|crypto/i.test(a.category) ? "daniel" : /lohn|payroll/i.test(a.category) ? "sarah" : "audelia");

export const articles: Article[] = [
{
  "title": "GmbH gründen in der Schweiz: Ablauf, Kosten und Voraussetzungen",
  "desc": "Vom Stammkapital über das Notariat bis zum Handelsregistereintrag – die wichtigsten Schritte und Kosten einer GmbH-Gründung in der Schweiz.",
  "seoTitle": "GmbH gründen Schweiz: Kosten & Ablauf | StartSaldo",
  "metaDescription": "GmbH gründen in der Schweiz: Ablauf, Kosten, Stammkapital und Gründung mittels Vollmacht verständlich erklärt. Mit Checkliste und amtlichen Quellen.",
  "category": "Gründung",
  "lead": [
    "Für die Gründung einer GmbH in der Schweiz benötigen Sie mindestens CHF 20'000 Stammkapital, eine notarielle Beurkundung und einen Handelsregistereintrag. Zusätzlich fallen Gebühren für das Notariat, das Handelsregister und gegebenenfalls das Kapitaleinzahlungskonto an. Eine Gründung mittels Vollmacht ist nach Absprache mit dem Notariat ebenfalls möglich."
  ],
  "sections": [
    {
      "h": "Voraussetzungen für die Gründung einer GmbH",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Eine GmbH kann von einer oder mehreren natürlichen oder juristischen Personen gegründet werden. Vor der Gründung müssen insbesondere folgende Punkte festgelegt werden:"
        },
        {
          "type": "list",
          "items": [
            "Firmenname mit dem Zusatz «GmbH»",
            "Geschäftszweck und Firmensitz",
            "Gesellschafter und Geschäftsführung",
            "Stammkapital und dessen Aufteilung",
            "Zeichnungsberechtigungen",
            "Revisionsstelle oder Verzicht auf die eingeschränkte Revision (Opting-out), sofern zulässig"
          ]
        },
        {
          "type": "paragraph",
          "text": "Die GmbH muss durch mindestens eine entsprechend vertretungsberechtigte Person mit Wohnsitz in der Schweiz vertreten werden können."
        }
      ]
    },
    {
      "h": "Ablauf einer GmbH-Gründung",
      "p": [],
      "blocks": [
        {
          "type": "list",
          "variant": "numbered",
          "items": [
            "**Firmennamen und Gesellschaftsstruktur festlegen** Prüfen Sie den gewünschten Firmennamen beispielsweise im zentralen Firmenindex Zefix. Legen Sie anschliessend den Geschäftszweck, die Beteiligungsverhältnisse und die Geschäftsführung fest.",
            "**Stammkapital einzahlen** Bei einer Bargründung werden mindestens CHF 20'000 auf ein Kapitaleinzahlungskonto, auch Sperrkonto genannt, überwiesen. Die Bank stellt anschliessend eine Kapitaleinzahlungsbestätigung aus.",
            "**Gründungsunterlagen vorbereiten** Dazu gehören insbesondere die Statuten, die Gründungsurkunde, die Handelsregisteranmeldung, Ausweisdokumente und gegebenenfalls weitere Erklärungen oder Vollmachten.",
            "**Notarielle Beurkundung durchführen** Die Gründung muss öffentlich beurkundet werden. Nach Absprache mit dem Notariat kann sie auch durch eine bevollmächtigte Person erfolgen.",
            "**Handelsregistereintrag vornehmen** Die Gründungsunterlagen werden beim Handelsregisteramt des zukünftigen Sitzkantons eingereicht. Mit der Eintragung entsteht die GmbH als eigenständige juristische Person. Anschliessend kann die Bank das Stammkapital zugunsten der Gesellschaft freigeben."
          ]
        }
      ]
    },
    {
      "h": "Was kostet eine GmbH-Gründung in der Schweiz?",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Die Gründungskosten setzen sich aus verschiedenen Positionen zusammen."
        },
        {
          "type": "table",
          "label": "Kosten einer GmbH-Gründung",
          "headers": [
            "Kostenpunkt",
            "Betrag"
          ],
          "rows": [
            [
              "Stammkapital",
              "Mindestens CHF 20'000"
            ],
            [
              "Notariat gemäss vorliegender Richtofferte",
              "CHF 600–800 zzgl. MWST"
            ],
            [
              "Handelsregister-Grundgebühr",
              "CHF 420"
            ],
            [
              "Eintragung von Personen und Funktionen",
              "Je CHF 20"
            ],
            [
              "Eintragung von Zeichnungsberechtigungen",
              "Je CHF 20"
            ],
            [
              "Eintragung des Opting-outs",
              "CHF 30"
            ],
            [
              "Kapitaleinzahlungskonto",
              "Zur Orientierung ca. CHF 0–250, je nach Bank und Konditionen; höhere Gebühren möglich"
            ],
            [
              "Unterschriftenbeglaubigung",
              "Zur Orientierung ca. CHF 15–30 je Unterschrift; höhere Gebühren möglich"
            ],
            [
              "Handelsregisterauszug und Versand",
              "Je nach Bedarf und Kanton"
            ],
            [
              "Treuhänderische Gründungsbegleitung",
              "Nach Aufwand"
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "Die gesamten Handelsregisterkosten liegen gemäss kantonalen Richtwerten beispielsweise zwischen CHF 500 und CHF 900. Individuelle Statuten, Sacheinlagen oder komplexere Beteiligungsverhältnisse können weitere Kosten verursachen."
        }
      ]
    },
    {
      "h": "Kosten für das Kapitaleinzahlungskonto",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Bei CHF 20'000 Stammkapital können Sie für das Kapitaleinzahlungskonto zur Orientierung mit ca. CHF 0–250 rechnen. Kostenlose Angebote sind häufig an Bedingungen geknüpft, etwa die anschliessende Führung eines Geschäftskontos bei derselben Bank. Je nach Bank, Tarif und Zusatzleistungen können höhere Gebühren anfallen."
        },
        {
          "type": "paragraph",
          "text": "Die Konditionen können sich ändern. Vergleichen Sie auch die späteren Kosten des Geschäftskontos."
        }
      ]
    },
    {
      "h": "GmbH gründen mittels Vollmacht",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Eine GmbH-Gründung kann auch durch eine bevollmächtigte Person organisiert werden. StartSaldo kann Sie nach Absprache mit dem Notariat beim Gründungsprozess vertreten."
        },
        {
          "type": "paragraph",
          "text": "Gemäss den Vorgaben des von uns angefragten Notariats müssen die Handelsregisteranmeldung sowie die Opting-out-Erklärung, sofern erforderlich, weiterhin persönlich durch den Gründer unterzeichnet und die entsprechenden Unterschriften amtlich beglaubigt werden."
        },
        {
          "type": "paragraph",
          "text": "Das Notariat übermittelt die vollständigen Gründungsunterlagen am Tag der Beurkundung direkt an das Handelsregisteramt des zukünftigen Sitzkantons."
        }
      ]
    },
    {
      "h": "Wo kann ich meine Unterschrift beglaubigen lassen?",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Je nach Kanton können Sie Ihre Unterschrift bei der Gemeindeverwaltung, einem Gemeindeammannamt, einem Notariat oder direkt beim Handelsregisteramt beglaubigen lassen."
        },
        {
          "type": "paragraph",
          "text": "Für eine einfache Unterschriftenbeglaubigung dienen ca. CHF 15–30 je Unterschrift als Orientierung. Die Gebühren hängen von der zuständigen Stelle und dem Dokument ab; höhere Gebühren sind möglich."
        },
        {
          "type": "paragraph",
          "text": "Die «Gelbe Identifikation» der Schweizerischen Post bestätigt die Echtheit einer Ausweiskopie, ersetzt jedoch keine amtliche Unterschriftenbeglaubigung."
        }
      ]
    },
    {
      "h": "Was nach der Gründung wichtig ist",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Mit dem Handelsregistereintrag ist die Gründung abgeschlossen. Für die laufende Geschäftstätigkeit sind weitere administrative Aufgaben zu erledigen:"
        },
        {
          "type": "list",
          "items": [
            "Eröffnungsbilanz erstellen",
            "Doppelte Buchhaltung einrichten",
            "Anmeldung als Arbeitgeber bei der Ausgleichskasse, sofern erforderlich",
            "Lohnbuchhaltung und Sozialversicherungen organisieren",
            "MWST-Pflicht prüfen",
            "Steuer- und Abrechnungsfristen festhalten"
          ]
        },
        {
          "type": "paragraph",
          "text": "Auch mitarbeitende Gesellschafter gelten sozialversicherungsrechtlich grundsätzlich als Angestellte ihrer eigenen GmbH."
        }
      ]
    },
    {
      "h": "Häufige Fragen",
      "p": [],
      "blocks": [
        {
          "type": "faq",
          "items": [
            {
              "question": "Kann ich eine GmbH alleine gründen?",
              "answer": "Ja. Eine GmbH kann auch mit nur einem Gesellschafter gegründet werden."
            },
            {
              "question": "Benötige ich zwingend eine Revisionsstelle?",
              "answer": "Unter bestimmten Voraussetzungen kann auf die eingeschränkte Revision verzichtet werden. Dazu müssen unter anderem sämtliche Gesellschafter zustimmen und die Gesellschaft darf im Jahresdurchschnitt höchstens zehn Vollzeitstellen haben."
            },
            {
              "question": "Kann ich eine GmbH in einem anderen Kanton gründen?",
              "answer": "Ja. Die Beurkundung kann grundsätzlich unabhängig vom zukünftigen Firmensitz organisiert werden. Der Handelsregistereintrag erfolgt beim zuständigen Handelsregisteramt am Sitz der Gesellschaft."
            }
          ]
        }
      ]
    },
    {
      "h": "GmbH gründen mit StartSaldo",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Wir begleiten Sie bei der Vorbereitung Ihrer Firmengründung, koordinieren die notwendigen administrativen Schritte und unterstützen Sie auch nach der Gründung bei Ihrer Buchhaltung."
        },
        {
          "type": "paragraph",
          "text": "Mehr zu unserer [Gründungsbegleitung](/gruendung-startups)."
        },
        {
          "type": "cta",
          "label": "Kostenloses Erstgespräch vereinbaren",
          "to": "/termin"
        }
      ]
    },
    {
      "h": "Quellen und Stand",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "[Schweizerisches Obligationenrecht – Art. 772 ff. und Art. 957 ff.](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de)"
        },
        {
          "type": "paragraph",
          "text": "[SECO – Checkliste zur GmbH-Gründung](https://www.kmu.admin.ch/de/checkliste-und-anleitung-wie-gruende-ich-eine-gmbh)"
        },
        {
          "type": "paragraph",
          "text": "[SECO – Kriterien für die Revision](https://www.kmu.admin.ch/de/kriterien-fuer-die-revisionsstelle-und-revisionsart)"
        },
        {
          "type": "paragraph",
          "text": "[Handelsregister – GmbH-Neueintragung mit Bareinlage](https://www.zh.ch/de/wirtschaft-arbeit/handelsregister/gmbh/neu-eintragen-bareinlage.html)"
        },
        {
          "type": "paragraph",
          "text": "[SECO – Handelsregistergebühren](https://www.kmu.admin.ch/de/kostenpflichtiger-eintrag-ins-handelsregister)"
        },
        {
          "type": "paragraph",
          "text": "[Amtliche Unterschriftenbeglaubigung – Gebühren und Voraussetzungen](https://www.bs.ch/themen/persoenliches-und-wohnen/pass-identitaetskarte-und-beglaubigungen/beglaubigung-legalisation)"
        },
        {
          "type": "paragraph",
          "text": "[Notariatsgebühren für Beglaubigungen](https://www.notariate-zh.ch/de/notariat/beglaubigungen/gebuehren)"
        },
        {
          "type": "paragraph",
          "text": "[Kapitaleinzahlungskonto – Konditionen und Gebühren](https://www.ubs.com/ch/de/services/accounts-and-cards/corporate-accounts/capital-deposit-account.html)"
        },
        {
          "type": "paragraph",
          "text": "[Kapitaleinzahlungsbestätigung – Gebührentarif](https://www.zkb.ch/de/unternehmen/konten-karten/konten/kapitaleinzahlungskonto.html)"
        },
        {
          "type": "paragraph",
          "text": "[Schweizerische Post – Gelbe Identifikation](https://www.post.ch/de/geschaeftsloesungen/identifikation/gelbe-identifikation)"
        },
        {
          "type": "paragraph",
          "text": "*Stand: Dezember 2026. Dieser Beitrag gibt einen allgemeinen Überblick und ersetzt keine individuelle Beratung.*"
        }
      ]
    }
  ],
  "defaultNote": false,
  "cta": "Kostenloses Erstgespräch vereinbaren",
  "slug": "gmbh-gruenden-schweiz",
  "enSlug": "setting-up-gmbh-switzerland",
  "date": "2026-12-17",
  "en": {
    "title": "Setting up a GmbH in Switzerland: process, costs and requirements",
    "desc": "From share capital and notarisation to Commercial Register registration – the essential steps and costs involved in establishing a Swiss limited liability company (GmbH).",
    "seoTitle": "GmbH Formation: Costs & Process in Switzerland | StartSaldo",
    "metaDescription": "Set up a Swiss GmbH: understand the process, costs, share capital and formation by power of attorney. With a checklist and official sources.",
    "category": "Business formation",
    "lead": [
      "To establish a GmbH in Switzerland, you need a minimum share capital of CHF 20,000, notarisation and registration with the Commercial Register. Additional costs include notary fees, registration fees and, where applicable, fees for a capital deposit account. Company formation by power of attorney is also possible, subject to agreement with the notary."
    ],
    "sections": [
      {
        "h": "Requirements for establishing a GmbH",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A GmbH can be established by one or more individuals or legal entities."
          },
          {
            "type": "paragraph",
            "text": "Before incorporation, the following details must be determined:"
          },
          {
            "type": "list",
            "items": [
              "Company name including the legal designation “GmbH”",
              "Business purpose and registered office",
              "Shareholders and management",
              "Share capital and its allocation",
              "Signing authorities",
              "Auditor or waiver of the limited audit (opting-out), where permitted"
            ]
          },
          {
            "type": "paragraph",
            "text": "The company must be represented by at least one appropriately authorised person residing in Switzerland."
          }
        ]
      },
      {
        "h": "The GmbH formation process",
        "p": [],
        "blocks": [
          {
            "type": "list",
            "variant": "numbered",
            "items": [
              "**Determine the Company Name and Structure** Check the proposed company name using the central business name index Zefix. Define your business purpose, ownership structure and management responsibilities.",
              "**Deposit the Share Capital** For incorporation through a cash contribution, at least CHF 20,000 must be deposited into a capital deposit account. The bank then issues a capital deposit confirmation.",
              "**Prepare the Formation Documents** The required documents generally include the articles of association, deed of incorporation, Commercial Register application, identification documents and any additional declarations or powers of attorney.",
              "**Complete the Notarial Incorporation** The incorporation must be publicly notarised. Subject to agreement with the notary, this step may also be completed by an authorised representative.",
              "**Register with the Commercial Register** The formation documents are submitted to the Commercial Register office responsible for the company’s registered office. The GmbH becomes an independent legal entity upon registration. The bank can subsequently release the share capital to the company."
            ]
          }
        ]
      },
      {
        "h": "How much does it cost to establish a GmbH in Switzerland?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Business formation costs consist of several components."
          },
          {
            "type": "table",
            "label": "GmbH formation costs",
            "headers": [
              "Cost item",
              "Amount"
            ],
            "rows": [
              [
                "Share capital",
                "At least CHF 20,000"
              ],
              [
                "Notary fees based on an indicative quotation",
                "CHF 600–800 excl. VAT"
              ],
              [
                "Commercial Register base fee",
                "CHF 420"
              ],
              [
                "Registration of individuals and their functions",
                "CHF 20 per entry"
              ],
              [
                "Registration of signing authorities",
                "CHF 20 per entry"
              ],
              [
                "Registration of an audit waiver (opting-out)",
                "CHF 30"
              ],
              [
                "Capital deposit account",
                "Indicative range of approx. CHF 0–250, depending on bank and terms; higher fees may apply"
              ],
              [
                "Official signature certification",
                "Indicative range of approx. CHF 15–30 per signature; higher fees may apply"
              ],
              [
                "Commercial Register extract and postage",
                "Depending on requirements and canton"
              ],
              [
                "Business formation support",
                "Based on actual time required"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "According to published cantonal estimates, total Commercial Register fees may range from approximately CHF 500 to CHF 900. Individual articles of association, contributions in kind or more complex ownership structures may result in additional costs."
          }
        ]
      },
      {
        "h": "Capital deposit account fees",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "For CHF 20,000 in share capital, an indicative range for a capital deposit account is approximately CHF 0–250. Free offers are often subject to conditions, such as subsequently maintaining a business account with the same bank. Higher fees may apply depending on the bank, tariff and additional services."
          },
          {
            "type": "paragraph",
            "text": "Bank fees and conditions are subject to change. It is also worth considering the ongoing costs of the business account."
          }
        ]
      },
      {
        "h": "Establishing a GmbH by power of attorney",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A GmbH formation can also be organised by an authorised representative. StartSaldo can represent you during the formation process, subject to agreement with the notary."
          },
          {
            "type": "paragraph",
            "text": "According to the requirements of the notary we consulted, the founder must still personally sign the Commercial Register application and, where required, the opting-out declaration. The corresponding signatures must be officially certified."
          },
          {
            "type": "paragraph",
            "text": "Under this procedure, the notary submits the complete formation documents on the day of notarisation directly to the Commercial Register office of the canton where the company will have its registered office."
          }
        ]
      },
      {
        "h": "Where can you have your signature certified?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Depending on the canton, official signature certification is available through municipal administration offices, authorised municipal certification offices, notaries or Commercial Register offices."
          },
          {
            "type": "paragraph",
            "text": "For a straightforward signature certification, approximately CHF 15–30 per signature serves as an indicative range. Fees depend on the competent authority and the document; higher fees may apply."
          },
          {
            "type": "paragraph",
            "text": "Swiss Post’s “Yellow Identification” service provides an authenticity-confirmed copy of an identification document. It does not replace official signature certification."
          }
        ]
      },
      {
        "h": "What needs to be done after incorporation?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Once the company has been registered, further administrative and accounting tasks need to be completed:"
          },
          {
            "type": "list",
            "items": [
              "Prepare the opening balance sheet",
              "Set up double-entry bookkeeping",
              "Register as an employer with the social security compensation office, where required",
              "Organise payroll and social insurance",
              "Assess VAT liability",
              "Establish tax and reporting deadlines"
            ]
          },
          {
            "type": "paragraph",
            "text": "Shareholders working for their own GmbH are generally considered employees of the company for social security purposes."
          }
        ]
      },
      {
        "h": "Frequently asked questions",
        "p": [],
        "blocks": [
          {
            "type": "faq",
            "items": [
              {
                "question": "Can I establish a GmbH on my own?",
                "answer": "Yes. A GmbH can be established by a single shareholder."
              },
              {
                "question": "Does a GmbH require an auditor?",
                "answer": "Under certain conditions, a company may waive the limited audit. Among other requirements, all shareholders must agree, and the company must have no more than ten full-time positions on an annual average."
              },
              {
                "question": "Can I establish a GmbH in another Swiss canton?",
                "answer": "Yes. Notarial incorporation can generally be organised independently of the company’s future registered office. Commercial Register registration takes place in the canton where the company is domiciled."
              }
            ]
          }
        ]
      },
      {
        "h": "Establish your GmbH with StartSaldo",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "We support you in preparing your company formation, coordinating the necessary administrative steps and setting up your accounting."
          },
          {
            "type": "paragraph",
            "text": "We are also happy to continue supporting your business after incorporation."
          },
          {
            "type": "paragraph",
            "text": "Learn more about our [business formation support](/gruendung-startups)."
          },
          {
            "type": "cta",
            "label": "Book a free initial consultation",
            "to": "/termin"
          }
        ]
      },
      {
        "h": "Sources and last updated",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "[Swiss Code of Obligations – Articles 772 et seq. and 957 et seq.](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de)"
          },
          {
            "type": "paragraph",
            "text": "[SECO – GmbH formation checklist](https://www.kmu.admin.ch/de/checkliste-und-anleitung-wie-gruende-ich-eine-gmbh)"
          },
          {
            "type": "paragraph",
            "text": "[SECO – Audit requirements](https://www.kmu.admin.ch/de/kriterien-fuer-die-revisionsstelle-und-revisionsart)"
          },
          {
            "type": "paragraph",
            "text": "[Commercial Register – GmbH registration with cash contributions](https://www.zh.ch/de/wirtschaft-arbeit/handelsregister/gmbh/neu-eintragen-bareinlage.html)"
          },
          {
            "type": "paragraph",
            "text": "[SECO – Commercial Register fees](https://www.kmu.admin.ch/de/kostenpflichtiger-eintrag-ins-handelsregister)"
          },
          {
            "type": "paragraph",
            "text": "[Official signature certification – fees and requirements](https://www.bs.ch/themen/persoenliches-und-wohnen/pass-identitaetskarte-und-beglaubigungen/beglaubigung-legalisation)"
          },
          {
            "type": "paragraph",
            "text": "[Notarial certification fees](https://www.notariate-zh.ch/de/notariat/beglaubigungen/gebuehren)"
          },
          {
            "type": "paragraph",
            "text": "[Capital deposit account – terms and fees](https://www.ubs.com/ch/de/services/accounts-and-cards/corporate-accounts/capital-deposit-account.html)"
          },
          {
            "type": "paragraph",
            "text": "[Capital deposit confirmation – fee schedule](https://www.zkb.ch/de/unternehmen/konten-karten/konten/kapitaleinzahlungskonto.html)"
          },
          {
            "type": "paragraph",
            "text": "[Swiss Post – Yellow Identification](https://www.post.ch/de/geschaeftsloesungen/identifikation/gelbe-identifikation)"
          },
          {
            "type": "paragraph",
            "text": "*Last updated: December 2026. This article provides general information and does not replace individual professional advice.*"
          }
        ]
      }
    ],
    "defaultNote": false,
    "cta": "Book a free initial consultation"
  }
},
{
  "title": "Einzelfirma gründen in der Schweiz: Ablauf, Kosten und Anmeldung",
  "desc": "Sich selbstständig machen, ohne Mindestkapital und Notariat – welche administrativen Schritte bei der Gründung einer Einzelfirma tatsächlich notwendig sind.",
  "seoTitle": "Einzelfirma gründen Schweiz: Kosten & Ablauf | StartSaldo",
  "metaDescription": "Einzelfirma gründen in der Schweiz: Ablauf, Kosten, AHV-Anmeldung, Handelsregister und MWST verständlich erklärt. Mit Checkliste und amtlichen Quellen.",
  "category": "Gründung",
  "lead": [
    "Eine Einzelfirma entsteht grundsätzlich mit der Aufnahme der Geschäftstätigkeit. Es ist weder ein gesetzliches Mindestkapital noch eine notarielle Gründung erforderlich. Die zuständige Ausgleichskasse entscheidet über die Anerkennung als selbstständig erwerbende Person. Ab CHF 100'000 Jahresumsatz im letzten Geschäftsjahr ist ein Handelsregistereintrag grundsätzlich obligatorisch."
  ],
  "sections": [
    {
      "h": "Voraussetzungen für die Gründung einer Einzelfirma",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Die Einzelfirma wird von einer natürlichen Person geführt und besitzt keine eigene Rechtspersönlichkeit. Das bedeutet:"
        },
        {
          "type": "list",
          "items": [
            "Kein gesetzliches Mindestkapital",
            "Keine notarielle Beurkundung",
            "Persönliche Haftung mit dem Geschäfts- und Privatvermögen",
            "Besteuerung des Geschäftsgewinns über die persönliche Steuererklärung"
          ]
        },
        {
          "type": "paragraph",
          "text": "Wird ein Firmenname verwendet, muss dieser den Familiennamen des Inhabers enthalten. Je nach Tätigkeit können besondere Bewilligungen erforderlich sein."
        }
      ]
    },
    {
      "h": "Ablauf einer Einzelfirmengründung",
      "p": [],
      "blocks": [
        {
          "type": "list",
          "variant": "numbered",
          "items": [
            "**Geschäftstätigkeit vorbereiten** Definieren Sie Ihre Dienstleistungen, Preise und Zielgruppe. Prüfen Sie ausserdem, ob Ihre Tätigkeit besondere Bewilligungen oder Versicherungen erfordert.",
            "**Geschäftstätigkeit aufnehmen** Sie können grundsätzlich bereits erste Aufträge annehmen und Rechnungen ausstellen, bevor die Anerkennung als selbstständig erwerbende Person vorliegt, sofern keine besonderen Bewilligungspflichten entgegenstehen.",
            "**Anmeldung bei der Ausgleichskasse** Melden Sie Ihre selbstständige Tätigkeit zeitnah bei der zuständigen AHV-Ausgleichskasse an. Diese prüft Ihre tatsächlichen Arbeits- und Auftragsverhältnisse.",
            "**Handelsregisterpflicht und MWST prüfen** Je nach Umsatz und Tätigkeit sind ein Handelsregistereintrag und eine Anmeldung bei der Mehrwertsteuer erforderlich.",
            "**Buchhaltung einrichten** Ein separates Geschäftskonto und eine geordnete Belegablage erleichtern die Trennung zwischen privaten und geschäftlichen Ausgaben erheblich."
          ]
        }
      ]
    },
    {
      "h": "Wann gilt man als selbstständig erwerbend?",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Nicht jede Tätigkeit, die als selbstständig bezeichnet wird, gilt auch sozialversicherungsrechtlich als solche. Die zuständige Ausgleichskasse berücksichtigt unter anderem folgende Kriterien:"
        },
        {
          "type": "list",
          "items": [
            "Auftreten im eigenen Namen und auf eigene Rechnung",
            "Eigenes wirtschaftliches Risiko",
            "Selbstständige Organisation der Arbeit",
            "Tätigkeit für mehrere Auftraggeber",
            "Eigene Betriebsmittel und geschäftliche Investitionen"
          ]
        },
        {
          "type": "paragraph",
          "text": "Die Anerkennung erfolgt anhand der gesamten tatsächlichen Situation. Ein Handelsregistereintrag oder eine eigene Website allein reicht dafür nicht aus. Wer ausschliesslich für einen Auftraggeber tätig ist, sollte insbesondere das Risiko einer Einstufung als unselbstständig erwerbende Person beachten."
        }
      ]
    },
    {
      "h": "Welche Unterlagen benötigt die Ausgleichskasse?",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Je nach Tätigkeit können folgende Nachweise verlangt werden:"
        },
        {
          "type": "list",
          "items": [
            "Bereits ausgestellte Rechnungen",
            "Offerten und Auftragsbestätigungen",
            "Verträge mit Kunden",
            "Nachweise über betriebliche Investitionen",
            "Werbematerial oder eigene Website",
            "Angaben zum voraussichtlichen Einkommen"
          ]
        },
        {
          "type": "paragraph",
          "text": "Die Anmeldung erfolgt in der Regel nach Aufnahme der Geschäftstätigkeit, da konkrete Nachweise für die Beurteilung erforderlich sind."
        }
      ]
    },
    {
      "h": "Was kostet die Gründung einer Einzelfirma?",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Die Einzelfirma gehört zu den Rechtsformen mit den niedrigsten obligatorischen Gründungsgebühren."
        },
        {
          "type": "table",
          "label": "Gründungskosten einer Einzelfirma",
          "headers": [
            "Kostenpunkt",
            "Ohne Handelsregistereintrag",
            "Mit Handelsregistereintrag"
          ],
          "rows": [
            [
              "Mindestkapital",
              "CHF 0",
              "CHF 0"
            ],
            [
              "Notariat",
              "CHF 0",
              "CHF 0"
            ],
            [
              "Handelsregister-Grundgebühr",
              "CHF 0",
              "CHF 80"
            ],
            [
              "Weitere Personen- und Zeichnungsberechtigungseinträge",
              "CHF 0",
              "Je CHF 20, soweit erforderlich"
            ],
            [
              "Unterschriftenbeglaubigung",
              "Nicht erforderlich",
              "Zur Orientierung ca. CHF 15–30; höhere Gebühren möglich"
            ],
            [
              "Anmeldung bei der Ausgleichskasse",
              "Grundsätzlich gebührenfrei",
              "Grundsätzlich gebührenfrei"
            ],
            [
              "MWST-Anmeldung",
              "Grundsätzlich gebührenfrei",
              "Grundsätzlich gebührenfrei"
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "Unterhalb der Handelsregister-Umsatzgrenze kann eine einfache Einzelfirma ohne obligatorische Gründungsgebühren entstehen. Kosten für freiwillige Dienstleistungen, Versicherungen, Geschäftskonten und besondere Bewilligungen sind separat zu berücksichtigen."
        }
      ]
    },
    {
      "h": "Wann muss eine Einzelfirma ins Handelsregister?",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Gemäss Art. 931 OR besteht grundsätzlich eine Eintragungspflicht, wenn im letzten Geschäftsjahr mindestens CHF 100'000 Jahresumsatz erzielt wurden. Für bestimmte freie Berufe und landwirtschaftliche Tätigkeiten bestehen gesetzliche Ausnahmen. Unterhalb dieser Grenze ist ein freiwilliger Eintrag möglich."
        }
      ]
    },
    {
      "h": "Welche Umsatzgrenzen müssen Selbstständige kennen?",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Die verschiedenen Umsatzgrenzen werden häufig miteinander verwechselt."
        },
        {
          "type": "table",
          "label": "Umsatzgrenzen für Einzelfirmen",
          "headers": [
            "Jahresumsatz",
            "Bedeutung"
          ],
          "rows": [
            [
              "Unter CHF 100'000",
              "Handelsregistereintrag grundsätzlich freiwillig"
            ],
            [
              "Ab CHF 100'000",
              "Handelsregistereintrag grundsätzlich obligatorisch, sofern der Umsatz im letzten Geschäftsjahr erreicht wurde"
            ],
            [
              "Ab CHF 100'000 massgebendem MWST-Umsatz",
              "Grundsätzlich obligatorische MWST-Pflicht"
            ],
            [
              "Ab CHF 500'000 Umsatz im letzten Geschäftsjahr",
              "Vollständige Buchführung und Rechnungslegung nach OR"
            ]
          ]
        },
        {
          "type": "paragraph",
          "text": "Die MWST-Pflicht und die Handelsregisterpflicht sind getrennt zu beurteilen. Insbesondere bei der MWST ist bei Neugründungen der voraussichtliche massgebende Umsatz der ersten zwölf Monate zu berücksichtigen."
        },
        {
          "type": "paragraph",
          "text": "Für den Handelsregistereintrag gelten die oben erwähnten gesetzlichen Ausnahmen. Die MWST-Pflicht richtet sich nach dem massgebenden weltweiten Umsatz und der Art der Leistungen; Details finden Sie im [MWST-Ratgeber](/ratgeber/mwst-pflicht-schweiz)."
        }
      ]
    },
    {
      "h": "Buchhaltung, AHV und Steuern",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Auch ohne Handelsregistereintrag besteht eine Buchführungspflicht. Bei einem Umsatz unter CHF 500'000 genügt grundsätzlich eine vereinfachte Buchhaltung über Einnahmen, Ausgaben und Vermögenslage. Der Gewinn der Einzelfirma wird über die persönliche Steuererklärung versteuert und bildet grundsätzlich die Basis für die Berechnung der AHV-, IV- und EO-Beiträge. Selbstständig erwerbende Personen sind nicht obligatorisch der Arbeitslosenversicherung, der Unfallversicherung oder der beruflichen Vorsorge unterstellt. Der persönliche Versicherungsschutz sollte deshalb frühzeitig geprüft werden."
        }
      ]
    },
    {
      "h": "Häufige Fragen",
      "p": [],
      "blocks": [
        {
          "type": "faq",
          "items": [
            {
              "question": "Kann ich eine Einzelfirma neben meiner Festanstellung gründen?",
              "answer": "Ja. Eine selbstständige Tätigkeit im Nebenerwerb ist grundsätzlich möglich. Beachten Sie jedoch Ihre arbeitsvertraglichen Pflichten und melden Sie die selbstständige Tätigkeit bei der zuständigen Ausgleichskasse an."
            },
            {
              "question": "Brauche ich zwingend ein Geschäftskonto?",
              "answer": "Ein separates Geschäftskonto ist grundsätzlich nicht gesetzlich vorgeschrieben, erleichtert jedoch die Buchhaltung und die Abgrenzung privater und geschäftlicher Transaktionen."
            },
            {
              "question": "Muss ich mir als Inhaber einer Einzelfirma einen Lohn auszahlen?",
              "answer": "Nein. Als Inhaber einer Einzelfirma beziehen Sie keinen eigenen Arbeitnehmerlohn. Geldbezüge für private Zwecke werden als Privatentnahmen verbucht."
            }
          ]
        }
      ]
    },
    {
      "h": "Einzelfirma gründen mit StartSaldo",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "Wir unterstützen Sie bei der Anmeldung Ihrer selbstständigen Tätigkeit, dem Handelsregistereintrag, der Abklärung der MWST-Pflicht und der Einrichtung Ihrer Buchhaltung. Auch nach der Gründung begleiten wir Sie gerne bei den laufenden administrativen und buchhalterischen Aufgaben."
        },
        {
          "type": "paragraph",
          "text": "Mehr zu unserer [Gründungsbegleitung](/gruendung-startups)."
        },
        {
          "type": "cta",
          "label": "Kostenloses Erstgespräch vereinbaren",
          "to": "/termin"
        }
      ]
    },
    {
      "h": "Quellen und Stand",
      "p": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "[Schweizerisches Obligationenrecht – Art. 931, 945 und 957](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de)"
        },
        {
          "type": "paragraph",
          "text": "[SECO – Einzelfirma](https://www.kmu.admin.ch/de/rechtsform-einzelunternehmen)"
        },
        {
          "type": "paragraph",
          "text": "[AHV/IV – Merkblatt 2.02: Beiträge der Selbstständigerwerbenden](https://www.ahv-iv.ch/p/2.02.d)"
        },
        {
          "type": "paragraph",
          "text": "[ESTV – MWST-Steuerpflicht](https://www.estv.admin.ch/de/mwst-steuerpflicht)"
        },
        {
          "type": "paragraph",
          "text": "[Handelsregister – Einzelfirma neu eintragen](https://www.zh.ch/de/wirtschaft-arbeit/handelsregister/einzelunternehmen/neu-eintragen.html)"
        },
        {
          "type": "paragraph",
          "text": "[SECO – Handelsregistergebühren](https://www.kmu.admin.ch/de/kostenpflichtiger-eintrag-ins-handelsregister)"
        },
        {
          "type": "paragraph",
          "text": "[Amtliche Unterschriftenbeglaubigung – Gebühren und Voraussetzungen](https://www.bs.ch/themen/persoenliches-und-wohnen/pass-identitaetskarte-und-beglaubigungen/beglaubigung-legalisation)"
        },
        {
          "type": "paragraph",
          "text": "[Notariatsgebühren für Beglaubigungen](https://www.notariate-zh.ch/de/notariat/beglaubigungen/gebuehren)"
        },
        {
          "type": "paragraph",
          "text": "*Stand: Dezember 2026. Dieser Beitrag gibt einen allgemeinen Überblick und ersetzt keine individuelle Beratung.*"
        }
      ]
    }
  ],
  "defaultNote": false,
  "cta": "Kostenloses Erstgespräch vereinbaren",
  "slug": "einzelfirma-gruenden-schweiz",
  "enSlug": "setting-up-sole-proprietorship-switzerland",
  "date": "2026-12-17",
  "en": {
    "title": "Setting up a sole proprietorship in Switzerland: process, costs and registration",
    "desc": "Becoming self-employed without minimum capital or notarisation – the essential administrative steps involved in establishing a sole proprietorship in Switzerland.",
    "seoTitle": "Swiss Sole Proprietorship: Costs & Process | StartSaldo",
    "metaDescription": "Set up a Swiss sole proprietorship: understand the process, costs, social security registration, Commercial Register and VAT obligations.",
    "category": "Business formation",
    "lead": [
      "A sole proprietorship generally comes into existence when you begin your business activities. Neither statutory minimum capital nor notarisation is required. The responsible social security compensation office determines whether you qualify as self-employed. Commercial Register registration generally becomes mandatory once annual turnover reaches CHF 100,000 in the previous financial year."
    ],
    "sections": [
      {
        "h": "Requirements for establishing a sole proprietorship",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A sole proprietorship is operated by an individual and does not have a separate legal personality."
          },
          {
            "type": "paragraph",
            "text": "This means:"
          },
          {
            "type": "list",
            "items": [
              "No statutory minimum capital",
              "No notarisation required",
              "Personal liability extending to business and private assets",
              "Business profits taxed through the owner’s personal tax return"
            ]
          },
          {
            "type": "paragraph",
            "text": "The company name must include the owner’s surname. Depending on the business activity, additional permits may be required."
          }
        ]
      },
      {
        "h": "The sole proprietorship formation process",
        "p": [],
        "blocks": [
          {
            "type": "list",
            "variant": "numbered",
            "items": [
              "**Prepare Your Business Activities** Define your services, pricing and target market. Check whether your business activity requires specific permits or insurance coverage.",
              "**Start Your Business Activities** You can generally accept your first assignments and issue invoices before receiving formal recognition of your self-employed status, provided no specific licensing requirements apply.",
              "**Register with the Social Security Compensation Office** Register your self-employed activity promptly with the responsible social security compensation office (AHV/OASI). The office assesses your actual working arrangements and relationships with your clients.",
              "**Assess Commercial Register and VAT Obligations** Depending on your turnover and business activity, Commercial Register registration and VAT registration may be required.",
              "**Set Up Your Accounting** A separate business bank account and organised document management make it considerably easier to distinguish between private and business expenses."
            ]
          }
        ]
      },
      {
        "h": "When are you considered self-employed in Switzerland?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Not every activity described as self-employment qualifies as such for Swiss social security purposes."
          },
          {
            "type": "paragraph",
            "text": "The responsible compensation office assesses various criteria, including:"
          },
          {
            "type": "list",
            "items": [
              "Operating in your own name and on your own account",
              "Bearing your own financial risk",
              "Independently organising your work",
              "Working for multiple clients",
              "Using your own business resources and making business investments"
            ]
          },
          {
            "type": "paragraph",
            "text": "Recognition is based on the circumstances as a whole. A Commercial Register entry or a business website alone is not sufficient."
          },
          {
            "type": "paragraph",
            "text": "Individuals working exclusively for one client should pay particular attention to the risk of being classified as employees for social security purposes."
          }
        ]
      },
      {
        "h": "Which documents does the compensation office require?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Depending on your business activity, you may be asked to provide:"
          },
          {
            "type": "list",
            "items": [
              "Invoices already issued",
              "Quotations and order confirmations",
              "Contracts with clients",
              "Evidence of business investments",
              "Promotional materials or a business website",
              "Estimated income from self-employment"
            ]
          },
          {
            "type": "paragraph",
            "text": "Registration generally takes place after business activities have commenced, as the compensation office requires evidence of your actual activities."
          }
        ]
      },
      {
        "h": "How much does it cost to establish a sole proprietorship?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "A sole proprietorship is one of the legal structures with the lowest mandatory formation costs in Switzerland."
          },
          {
            "type": "table",
            "label": "Sole proprietorship formation costs",
            "headers": [
              "Cost item",
              "Without Commercial Register entry",
              "With Commercial Register entry"
            ],
            "rows": [
              [
                "Minimum capital",
                "CHF 0",
                "CHF 0"
              ],
              [
                "Notary fees",
                "CHF 0",
                "CHF 0"
              ],
              [
                "Commercial Register base fee",
                "CHF 0",
                "CHF 80"
              ],
              [
                "Additional individual and signing authority entries",
                "CHF 0",
                "CHF 20 per entry, where applicable"
              ],
              [
                "Official signature certification",
                "Not required",
                "Indicative range of approx. CHF 15–30; higher fees may apply"
              ],
              [
                "Social security registration",
                "Generally free",
                "Generally free"
              ],
              [
                "VAT registration",
                "Generally free",
                "Generally free"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "Below the mandatory Commercial Register threshold, a straightforward sole proprietorship may be established without mandatory formation fees. Costs for professional support, insurance, business bank accounts and specific permits must be considered separately."
          }
        ]
      },
      {
        "h": "When is Commercial Register registration mandatory?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Under Article 931 of the Swiss Code of Obligations, registration is generally mandatory if annual turnover reached at least CHF 100,000 in the previous financial year."
          },
          {
            "type": "paragraph",
            "text": "Statutory exceptions apply to certain liberal professions and agricultural activities."
          },
          {
            "type": "paragraph",
            "text": "Below this threshold, voluntary registration is possible."
          }
        ]
      },
      {
        "h": "Which turnover thresholds should self-employed individuals know?",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "The different turnover thresholds are frequently confused."
          },
          {
            "type": "table",
            "label": "Turnover thresholds for sole proprietorships",
            "headers": [
              "Annual turnover",
              "Implications"
            ],
            "rows": [
              [
                "Below CHF 100,000",
                "Commercial Register registration is generally voluntary"
              ],
              [
                "CHF 100,000 or more",
                "Commercial Register registration is generally mandatory if the threshold was reached in the previous financial year"
              ],
              [
                "CHF 100,000 or more in relevant VAT turnover",
                "VAT registration is generally mandatory"
              ],
              [
                "CHF 500,000 or more in the previous financial year",
                "Full bookkeeping and financial reporting under the Swiss Code of Obligations"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "Commercial Register and VAT obligations must be assessed separately. For newly established businesses, expected relevant turnover during the first twelve months is particularly important when assessing VAT liability."
          },
          {
            "type": "paragraph",
            "text": "The statutory exceptions mentioned above apply to Commercial Register registration. VAT liability depends on relevant worldwide turnover and the nature of the supplies; see our [VAT guide](/ratgeber/mwst-pflicht-schweiz) for details."
          }
        ]
      },
      {
        "h": "Accounting, social security and taxes",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "Accounting obligations apply even without Commercial Register registration."
          },
          {
            "type": "paragraph",
            "text": "For sole proprietorships with an annual turnover below CHF 500,000, simplified bookkeeping covering income, expenses and financial position is generally sufficient."
          },
          {
            "type": "paragraph",
            "text": "Business profits are included in the owner’s personal tax return and generally form the basis for calculating contributions to Old-Age and Survivors’ Insurance (OASI/AHV), Disability Insurance (DI/IV) and Income Compensation (IC/EO)."
          },
          {
            "type": "paragraph",
            "text": "Self-employed individuals are not subject to mandatory unemployment insurance, accident insurance or occupational pension provision for their self-employed activity. Personal insurance coverage should therefore be reviewed at an early stage."
          }
        ]
      },
      {
        "h": "Frequently asked questions",
        "p": [],
        "blocks": [
          {
            "type": "faq",
            "items": [
              {
                "question": "Can I establish a sole proprietorship alongside my employment?",
                "answer": "Yes. Self-employment as a secondary occupation is generally possible. However, you should consider your contractual obligations towards your employer and register your self-employed activity with the responsible compensation office."
              },
              {
                "question": "Do I need a separate business bank account?",
                "answer": "A separate business bank account is generally not a legal requirement for a sole proprietorship. However, it makes bookkeeping and the distinction between private and business transactions considerably easier."
              },
              {
                "question": "Do I need to pay myself a salary as the owner of a sole proprietorship?",
                "answer": "No. As the owner of a sole proprietorship, you do not receive an employee salary from your own business. Money withdrawn for personal use is recorded as private withdrawals."
              }
            ]
          }
        ]
      },
      {
        "h": "Establish your sole proprietorship with StartSaldo",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "We support you with registering your self-employed activity, preparing your Commercial Register application, assessing VAT obligations and setting up your accounting."
          },
          {
            "type": "paragraph",
            "text": "We are also happy to assist with your ongoing administrative and accounting responsibilities once your business is established."
          },
          {
            "type": "paragraph",
            "text": "Learn more about our [business formation support](/gruendung-startups)."
          },
          {
            "type": "cta",
            "label": "Book a free initial consultation",
            "to": "/termin"
          }
        ]
      },
      {
        "h": "Sources and last updated",
        "p": [],
        "blocks": [
          {
            "type": "paragraph",
            "text": "[Swiss Code of Obligations – Articles 931, 945 and 957](https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de)"
          },
          {
            "type": "paragraph",
            "text": "[SECO – Sole proprietorships](https://www.kmu.admin.ch/de/rechtsform-einzelunternehmen)"
          },
          {
            "type": "paragraph",
            "text": "[OASI/DI – Leaflet 2.02: Self-employed contributions](https://www.ahv-iv.ch/p/2.02.e)"
          },
          {
            "type": "paragraph",
            "text": "[FTA – VAT liability](https://www.estv.admin.ch/de/mwst-steuerpflicht)"
          },
          {
            "type": "paragraph",
            "text": "[Commercial Register – Sole proprietorship registration](https://www.zh.ch/de/wirtschaft-arbeit/handelsregister/einzelunternehmen/neu-eintragen.html)"
          },
          {
            "type": "paragraph",
            "text": "[SECO – Commercial Register fees](https://www.kmu.admin.ch/de/kostenpflichtiger-eintrag-ins-handelsregister)"
          },
          {
            "type": "paragraph",
            "text": "[Official signature certification – fees and requirements](https://www.bs.ch/themen/persoenliches-und-wohnen/pass-identitaetskarte-und-beglaubigungen/beglaubigung-legalisation)"
          },
          {
            "type": "paragraph",
            "text": "[Notarial certification fees](https://www.notariate-zh.ch/de/notariat/beglaubigungen/gebuehren)"
          },
          {
            "type": "paragraph",
            "text": "*Last updated: December 2026. This article provides general information and does not replace individual professional advice.*"
          }
        ]
      }
    ],
    "defaultNote": false,
    "cta": "Book a free initial consultation"
  }
},
  {
    slug: "lohnbuchhaltung-auslagern-kleinunternehmen",
    enSlug: "payroll-outsourcing-small-businesses",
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
                "You lack the time to keep up to date with the statutory requirements.",
                "Your business is growing and payroll administration is becoming more time-consuming.",
              ],
            },
            { type: "paragraph", text: "Even with a small team, managing payroll can require regular communication with insurance providers, pension funds and Swiss authorities." },
          ],
        },
        {
          h: "Which tasks are part of Swiss payroll accounting?",
          p: [],
          blocks: [
            { type: "paragraph", text: "Payroll involves more than calculating net pay. Depending on the employment relationship, different social security contributions, insurance premiums and tax deductions must be taken into account." },
            {
              type: "table",
              label: "Areas of Swiss payroll accounting",
              headers: ["Area", "Tasks and specific requirements"],
              rows: [
                ["AHV / IV / EO", "Calculating and reporting social security contributions"],
                ["ALV", "Taking unemployment insurance contributions into account"],
                ["FAK", "Family allowances and contributions to family allowance funds"],
                ["BVG / Pension fund", "Taking pension contributions into account where compulsory coverage applies"],
                ["UVG", "Mandatory occupational accident insurance; non-occupational accident coverage generally applies from eight working hours per week with the same employer"],
                ["KTG", "Daily sickness allowance insurance, where applicable"],
                ["Quellensteuer", "Calculating, deducting and reporting withholding tax for employees subject to this tax"],
              ],
            },
            { type: "paragraph", text: "Daily sickness allowance insurance is not generally mandatory under Swiss law, although it may be required under an applicable collective employment agreement." },
            { type: "paragraph", text: "The applicable contributions and deductions depend on factors such as salary, age, employment conditions and insurance arrangements." },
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
            { type: "paragraph", text: "Outsourcing payroll does not release the employer from this responsibility." },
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
            { type: "paragraph", text: "[Information Centre OASI/DI – Social security contributions](https://www.ahv-iv.ch/p/2.01.e)" },
            { type: "paragraph", text: "[SECO SME Portal – Social insurance (German)](https://www.kmu.admin.ch/de/sozialversicherungen)" },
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
    enSlug: "changing-accounting-firm-switzerland",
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
    enSlug: "year-end-2026-checklist-smes",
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
          h: "5. Prepare social insurance and pension information",
          p: [],
          blocks: [
            { type: "paragraph", text: "For companies with employees, year-end brings additional administrative work." },
            { type: "paragraph", text: "Check payroll records in particular, any 13th-month salary, agreed bonus payments and outstanding holiday and overtime entitlements." },
            { type: "paragraph", text: "You should also prepare annual reports for the relevant bodies:" },
            {
              type: "list",
              items: [
                "**Old-Age and Survivors’ Insurance (AHV) compensation office or social insurance office (SVA):** Final salary declaration for the 2026 contribution year",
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
    enSlug: "bookkeeping-in-house-or-outsourced",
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
          { type: "paragraph", text: "**Oft unterschätzt:** Fachgerecht vorgenommene Abschlussbuchungen – etwa zulässige Abschreibungen, Abgrenzungen, Wertberichtigungen oder sachlich begründete Rückstellungen – können die Steuerbelastung im gesetzlichen Rahmen senken. Wer solche Buchungen mangels Fachwissen nicht vornimmt, zahlt unter Umständen mehr Steuern als nötig. Diese Einsparung kann einen Teil der externen Kosten ausgleichen." },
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
          { type: "paragraph", text: "*Stand: Dezember 2026. Dieser Ratgeber bietet allgemeine Informationen und ersetzt keine individuelle Buchhaltungs- oder Steuerberatung.*" },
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
            { type: "paragraph", text: "**Often underestimated:** Properly prepared closing entries – such as permissible depreciation, accruals, impairment adjustments or factually justified provisions – can reduce the tax burden within the legal framework. Anyone who does not make these entries for lack of expertise may pay more tax than necessary. This saving can offset part of the external costs." },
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
            { type: "paragraph", text: "Costs should also be considered. Our [guide to accounting costs for a GmbH](/ratgeber/treuhaender-kosten-gmbh-schweiz) provides guidance." },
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
            { type: "paragraph", text: "*Last updated: December 2026. This guide provides general information and does not replace individual accounting or tax advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "treuhaender-kosten-gmbh-schweiz",
    enSlug: "accounting-costs-gmbh-switzerland",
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
        h: "Wie werden Buchhaltungsdienstleistungen bei StartSaldo verrechnet?",
        p: [],
        blocks: [
          { type: "paragraph", text: "Je nach Mandat rechnen wir nach dem tatsächlichen Stundenaufwand ab oder erstellen Ihnen ein individuelles Angebot." },
          { type: "paragraph", text: "Für die von uns verwendete Buchhaltungssoftware fallen keine zusätzlichen Lizenzkosten an. Unsere Mandate werden auf unbestimmte Zeit abgeschlossen und können jederzeit gekündigt werden." },
          { type: "paragraph", text: "In einem kostenlosen Erstgespräch klären wir gemeinsam, welche Aufgaben Sie selbst übernehmen möchten und welche Dienstleistungen Sie benötigen." },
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
          { type: "paragraph", text: "*Stand: Dezember 2026. Die Preisangaben sind unverbindliche Richtwerte und keine StartSaldo-Tarife.*" },
        ],
      },
    ],
    en: {
      title: "How much does an accountant cost for a GmbH in Switzerland?",
      desc: "Typical Swiss accounting fees and the key factors to consider when comparing accounting and fiduciary services.",
      seoTitle: "Accounting Costs for a Swiss GmbH | StartSaldo",
      metaDescription: "How much does an accountant cost for a GmbH in Switzerland? Discover typical accounting fees, cost factors and how to compare accounting services.",
      category: "Accounting",
      cta: "Book a free initial consultation",
      defaultNote: false,
      lead: [
        "According to a pricing survey by Gryps, **annual accounting costs for a small Swiss GmbH (limited liability company) range from CHF 1,500 to CHF 3,800**, with an average of CHF 2,400 in the example surveyed. Actual costs depend on the number of business transactions and the services required.",
      ],
      sections: [
        {
          h: "Accounting costs for a Swiss GmbH at a glance",
          p: [],
          blocks: [
            { type: "paragraph", text: "A survey of more than 70 fiduciary service providers in German-speaking Switzerland, updated by Gryps in May 2026, provides the following indicative prices:" },
            {
              type: "table",
              label: "Indicative accounting costs for a GmbH",
              headers: ["Service", "Indicative cost"],
              rows: [
                ["Small GmbH: accounting, annual financial statements and selected additional services", "CHF 1,500–3,800 per year"],
                ["Average cost in the example surveyed", "CHF 2,400 per year"],
                ["One-off set-up", "CHF 300–500"],
                ["Basic bookkeeping", "From approx. CHF 80 per hour"],
                ["More complex accounting and advisory services", "Approx. CHF 120–250 per hour"],
              ],
            },
            { type: "paragraph", text: "The example is based on a GmbH with two employees and approximately 10–20 accounting documents per month. It includes ongoing bookkeeping, annual financial statements, the corporate tax return and VAT returns." },
            { type: "paragraph", text: "It is not entirely clear whether comprehensive payroll administration is included." },
            { type: "paragraph", text: "**Important:** These are indicative market prices published by a third party, not StartSaldo’s own rates." },
          ],
        },
        {
          h: "Factors that influence accounting costs",
          p: [],
          blocks: [
            { type: "paragraph", text: "**Number and type of transactions**" },
            { type: "paragraph", text: "The more invoices, bank transactions and other business transactions need to be processed, the greater the accounting workload generally becomes." },
            { type: "paragraph", text: "**Scope of services**" },
            { type: "paragraph", text: "Does your accountant prepare only the annual financial statements, or also manage ongoing bookkeeping, VAT returns and tax returns? The agreed scope of services significantly affects the overall cost." },
            { type: "paragraph", text: "**Payroll accounting**" },
            { type: "paragraph", text: "Companies with employees require additional services, including payslips, social security declarations and other administrative tasks." },
            { type: "paragraph", text: "**Organisation of documents**" },
            { type: "paragraph", text: "Complete and well-organised accounting records can reduce queries and additional work." },
            { type: "paragraph", text: "International transactions or cryptocurrency transactions may require additional accounting effort." },
          ],
        },
        {
          h: "Fixed fees and hourly rates",
          p: [],
          blocks: [
            { type: "paragraph", text: "**Fixed fees** make recurring costs easier to plan. However, it is important to understand exactly which services are included." },
            { type: "paragraph", text: "**Hourly billing** offers greater flexibility, as you pay for the time actually spent on your accounting, but it can make budgeting more difficult." },
            { type: "paragraph", text: "Both pricing models can be suitable depending on your company’s requirements. Some fiduciary service providers combine fixed fees for standard services with hourly rates for additional work." },
          ],
        },
        {
          h: "Checklist: How to compare accounting quotes",
          p: [],
          blocks: [
            { type: "paragraph", text: "Before choosing an accounting provider, clarify the following:" },
            {
              type: "list",
              items: [
                "Is ongoing bookkeeping included?",
                "Are annual financial statements and corporate tax returns included?",
                "Are VAT returns and payroll accounting charged separately?",
                "Are there any set-up or data migration fees?",
                "How is additional work billed?",
              ],
            },
            { type: "paragraph", text: "**Our recommendation:** Compare the expected total annual costs rather than just the monthly fee." },
            { type: "paragraph", text: "If you are considering managing your own bookkeeping, read our guide: [Doing your own bookkeeping or outsourcing it?](/ratgeber/buchhaltung-selber-machen-oder-auslagern)" },
          ],
        },
        {
          h: "How does StartSaldo charge for accounting services?",
          p: [],
          blocks: [
            { type: "paragraph", text: "Depending on the engagement, we bill according to the actual hours worked or prepare an individual quote for you." },
            { type: "paragraph", text: "There are no additional licence costs for the accounting software we use. Our engagements run for an indefinite period and can be terminated at any time." },
            { type: "paragraph", text: "In a free initial consultation, we clarify together which tasks you would like to handle yourself and which services you need." },
          ],
        },
        {
          h: "Accounting services with StartSaldo",
          p: [],
          blocks: [
            { type: "paragraph", text: "StartSaldo supports Swiss SMEs, GmbHs and start-ups with financial accounting, VAT, payroll administration and annual financial statements." },
            { type: "paragraph", text: "We combine personal support with digitally organised collaboration. You can outsource individual accounting tasks or arrange more comprehensive support, depending on your company’s needs." },
            { type: "paragraph", text: "**Would you like to discuss the expected accounting costs and the right scope of services for your GmbH?**" },
            { type: "cta", label: "Book a free initial consultation", to: "/termin" },
          ],
        },
        {
          h: "Sources and last updated",
          p: [],
          blocks: [
            { type: "paragraph", text: "[Gryps – Fiduciary service costs in Switzerland (German)](https://www.gryps.ch/produkte/treuhaender-21/kosten-treuhaender/), updated on 21 May 2026." },
            { type: "paragraph", text: "[SECO SME Portal – Outsourcing or managing your own accounting (German)](https://www.kmu.admin.ch/de/buchhaltung-auslagern-oder-selbst-fuehren)" },
            { type: "paragraph", text: "*Last updated: December 2026. The prices provided are indicative market figures and do not represent StartSaldo’s own rates.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "gmbh-oder-einzelfirma",
    enSlug: "gmbh-or-sole-proprietorship",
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
          { type: "paragraph", text: "Welche Rechtsform zu Ihrem Vorhaben passt, entscheiden Sie selbst. StartSaldo begleitet Schweizer KMU und Start-ups anschliessend bei der [Gründung der GmbH oder Einzelfirma](/gruendung-startups) und bei der laufenden Buchhaltung." },
          { type: "paragraph", text: "**Sie haben sich entschieden und möchten die Gründung besprechen?**" },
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
          { type: "paragraph", text: "*Stand: Dezember 2026. Dieser Artikel dient der allgemeinen Information und ersetzt keine individuelle Beratung.*" },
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
            { type: "paragraph", text: "You decide which legal form suits your project. StartSaldo then supports Swiss SMEs and start-ups in [forming the GmbH or sole proprietorship](/gruendung-startups) and with ongoing bookkeeping." },
            { type: "paragraph", text: "**Have you made your decision and would like to discuss the formation?**" },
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
            { type: "paragraph", text: "*Last updated: December 2026. This article provides general information and does not replace individual advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "mwst-pflicht-schweiz",
    enSlug: "vat-obligation-switzerland",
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
        h: "Rechenbeispiel: So entsteht der massgebende Umsatz",
        p: [],
        blocks: [
          { type: "paragraph", text: "Die fiktive Muster Design GmbH mit Sitz in der Schweiz erzielt in einem Jahr folgende Umsätze:" },
          {
            type: "table",
            label: "Rechenbeispiel zum massgebenden Umsatz",
            headers: ["Umsatz", "Betrag", "Zählt zur Umsatzgrenze?"],
            rows: [
              ["Gestaltungsleistungen für Kunden in der Schweiz", "CHF 70'000", "Ja"],
              ["Gestaltungsleistungen für Unternehmen in Deutschland", "CHF 40'000", "Ja – auch Leistungen im Ausland zählen"],
              ["Vermietung einer Wohnung (von der Steuer ausgenommen)", "CHF 15'000", "Nein"],
              ["Massgebender Umsatz", "CHF 110'000", "Umsatzgrenze erreicht"],
            ],
          },
          { type: "paragraph", text: "Mit Schweizer Kunden erzielt das Unternehmen nur CHF 70'000. Trotzdem ist die Umsatzgrenze erreicht: Massgebend sind CHF 70'000 + CHF 40'000 = CHF 110'000. Die von der Steuer ausgenommenen Mieteinnahmen bleiben unberücksichtigt." },
          { type: "paragraph", text: "**Gegenbeispiel:** Erzielt dasselbe Unternehmen CHF 60'000 in der Schweiz und CHF 25'000 im Ausland, beträgt der massgebende Umsatz CHF 85'000. Es ist von der Steuerpflicht befreit, kann sich aber freiwillig anmelden." },
          { type: "paragraph", text: "**Wichtig:** Dass ein Umsatz zur Umsatzgrenze zählt, bedeutet nicht automatisch, dass darauf Schweizer MWST geschuldet ist. Wie Leistungen an ausländische Kunden abgerechnet werden, hängt von der Art der Leistung und vom Ort der Leistungserbringung ab." },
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
          { type: "paragraph", text: "Dieser Ratgeber erklärt die Grundlagen der MWST-Pflicht. Wenn Sie die Abklärung, die Anmeldung oder die laufenden Abrechnungen abgeben möchten, finden Sie Leistungsumfang und Ablauf der Zusammenarbeit auf unserer Seite [MWST-Abrechnung](/mwst)." },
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
          { type: "paragraph", text: "*Stand: Dezember 2026. Dieser Artikel dient der allgemeinen Information und ersetzt keine individuelle Steuerberatung.*" },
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
          h: "Worked example: how the relevant turnover is determined",
          p: [],
          blocks: [
            { type: "paragraph", text: "The fictitious Muster Design GmbH, based in Switzerland, generates the following turnover in one year:" },
            {
              type: "table",
              label: "Worked example of the relevant turnover",
              headers: ["Turnover", "Amount", "Counts towards the threshold?"],
              rows: [
                ["Design services for clients in Switzerland", "CHF 70,000", "Yes"],
                ["Design services for companies in Germany", "CHF 40,000", "Yes – supplies made abroad also count"],
                ["Letting of a flat (exempt from tax)", "CHF 15,000", "No"],
                ["Relevant turnover", "CHF 110,000", "Threshold reached"],
              ],
            },
            { type: "paragraph", text: "The company generates only CHF 70,000 with Swiss clients. The threshold is nevertheless reached: the relevant turnover is CHF 70,000 + CHF 40,000 = CHF 110,000. The rental income exempt from tax is not taken into account." },
            { type: "paragraph", text: "**Counter-example:** If the same company generates CHF 60,000 in Switzerland and CHF 25,000 abroad, the relevant turnover is CHF 85,000. It is exempt from VAT liability but may register voluntarily." },
            { type: "paragraph", text: "**Important:** The fact that turnover counts towards the threshold does not automatically mean that Swiss VAT is due on it. How supplies to foreign clients are reported depends on the type of supply and the place of supply." },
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
            { type: "paragraph", text: "This guide explains the basics of VAT liability. If you would like to hand over the assessment, registration or ongoing returns, you will find the scope of services and how we work together on our [VAT returns](/mwst) page." },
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
            { type: "paragraph", text: "*Last updated: December 2026. This article provides general information and does not replace individual tax advice.*" },
          ],
        },
      ],
    },
  },
  {
    slug: "aufbewahrungspflicht-geschaeftsunterlagen",
    enSlug: "retention-period-business-records",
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

/** The year-end checklist is written once (2026) and re-issued every year with the years moved on. */
const YEAR_END_FIRST = 2026;
export const yearEndSlug = (year: number) => `jahresende-${year}-checkliste-kmu`;
/** Edition year of a year-end checklist, read from its German slug. */
export const yearEndYear = (slug: string) => {
  const year = slug.match(/^jahresende-(\d{4})-checkliste-kmu$/)?.[1];
  return year ? Number(year) : undefined;
};
/** A new edition appears on 1 December; until then the previous year's edition stays current. */
export const yearEndEdition = (now: Date = new Date()) => Math.max(YEAR_END_FIRST, now.getMonth() === 11 ? now.getFullYear() : now.getFullYear() - 1);

const editions = new Map<number, Article>();
const yearEndArticle = (year: number): Article | undefined => {
  const template = articles.find((a) => a.slug === yearEndSlug(YEAR_END_FIRST));
  if (!template || year === YEAR_END_FIRST) return template;
  const cached = editions.get(year);
  if (cached) return cached;
  const moved = JSON.stringify(template).replace(/\b(2026|2027)\b/g, (y) => String(Number(y) - YEAR_END_FIRST + year));
  const edition = { ...(JSON.parse(moved) as Article), date: `${year}-12-01` };
  editions.set(year, edition);
  return edition;
};

/** All published articles; newer year-end editions sit directly before the older ones. */
export const allArticles = (now: Date = new Date()): Article[] => articles.flatMap((a) => {
  if (a.slug !== yearEndSlug(YEAR_END_FIRST)) return [a];
  const list: Article[] = [];
  for (let year = yearEndEdition(now); year >= YEAR_END_FIRST; year--) {
    const edition = yearEndArticle(year);
    if (edition) list.push(edition);
  }
  return list;
});
/** Maps a stored reference to the year-end checklist onto the edition that is current today. */
export const currentEditionSlug = (slug: string, now: Date = new Date()) => yearEndYear(slug) ? yearEndSlug(yearEndEdition(now)) : slug;
/** The current year-end edition when the given article is an older one. */
export const newerEdition = (a: Article, now: Date = new Date()) => {
  const year = yearEndYear(a.slug);
  return year && year < yearEndEdition(now) ? yearEndArticle(yearEndEdition(now)) : undefined;
};

export const articlesForLang = (lang: GuideLang, now: Date = new Date()) => allArticles(now).filter((a) => lang === "de" || a.en);
/** Articles for the overview: older year-end editions stay reachable but are not listed. */
export const overviewArticles = (lang: GuideLang, now: Date = new Date()) => articlesForLang(lang, now).filter((a) => !newerEdition(a, now));
export const localize = (a: Article, lang: GuideLang) => {
  const content = lang === "en" && a.en ? a.en : a;
  return {
    slug: lang === "en" ? (a.enSlug ?? a.slug) : a.slug,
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
export const articleBySlug = (slug: string, lang: GuideLang = "de", now: Date = new Date()) => allArticles(now).find((a) => (a.slug === slug || (lang === "en" && a.enSlug === slug)) && (lang === "de" || a.en));
