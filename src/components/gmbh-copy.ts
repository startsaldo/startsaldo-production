import type { ServiceCopy } from "@/components/service-pages";
import type { Lang } from "@/components/home-copy";

/** Approved, fixed GmbH service content in both languages. */
export const gmbhCopy: Record<Lang, ServiceCopy> = {
  "de": {
    "menu": "Buchhaltung für GmbH",
    "title": "Buchhaltung und Treuhand für Ihre GmbH in der Schweiz",
    "titleAccent": "",
    "sub": "Ob frisch gegründet, im Wachstum oder bereits seit mehreren Jahren am Markt – eine GmbH bringt verschiedene buchhalterische, steuerliche und administrative Pflichten mit sich.",
    "intro": [
      "StartSaldo unterstützt Sie bei der laufenden Finanzbuchhaltung, der Lohnadministration, der Mehrwertsteuer, dem Jahresabschluss und der Steuererklärung Ihrer GmbH.",
      "Dabei entscheiden Sie, welche Aufgaben Sie selbst erledigen möchten und welche wir für Sie übernehmen."
    ],
    "sections": [
      {
        "title": "Eine eigene GmbH bringt neue Aufgaben mit sich",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Gerade nach der Gründung einer GmbH oder beim Wechsel von einer Einzelfirma zur GmbH stellen sich häufig neue Fragen:"
          },
          {
            "type": "list",
            "items": [
              "Welche Anforderungen muss meine Buchhaltung erfüllen?",
              "Wie bezahle ich mir als Geschäftsführer einen Lohn?",
              "Darf ich private Ausgaben über das Geschäftskonto bezahlen?",
              "Wann kann ich mir eine Dividende ausschütten?",
              "Welche Unterlagen benötige ich für den Jahresabschluss?",
              "Welche Fristen und formellen Pflichten muss ich beachten?"
            ]
          },
          {
            "type": "paragraph",
            "text": "Wir unterstützen Sie dabei, Ihre Buchhaltung sinnvoll aufzubauen, Geschäftsfälle korrekt zu erfassen und die administrativen Abläufe auf Ihr Unternehmen abzustimmen."
          }
        ]
      },
      {
        "title": "Welche Buchhaltung muss eine GmbH führen?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Eine Schweizer GmbH ist unabhängig von ihrem Umsatz zur ordentlichen Buchführung und Rechnungslegung gemäss Art. 957 ff. des Obligationenrechts verpflichtet."
          },
          {
            "type": "paragraph",
            "text": "Auch eine kleine GmbH mit wenigen Geschäftsfällen muss eine doppelte Buchhaltung führen. Eine vereinfachte Einnahmen-Ausgaben-Rechnung, wie sie bei kleineren Einzelfirmen möglich ist, reicht nicht aus."
          },
          {
            "type": "paragraph",
            "text": "Zur ordnungsgemässen Buchhaltung gehören unter anderem:"
          },
          {
            "type": "list",
            "items": [
              "Vollständige und nachvollziehbare Erfassung der Geschäftsfälle",
              "Abstimmung der Bankkonten und offenen Forderungen und Verbindlichkeiten",
              "Erfassung von Anlagevermögen und Abschreibungen",
              "Zeitliche Abgrenzung von Aufwand und Ertrag",
              "Erstellung der gesetzlich erforderlichen Jahresrechnung"
            ]
          },
          {
            "type": "paragraph",
            "text": "Wir übernehmen die Einrichtung, laufende Führung oder Aufarbeitung Ihrer Finanzbuchhaltung."
          },
          {
            "type": "link",
            "slug": "finanzbuchhaltung",
            "label": "Mehr über unsere Finanzbuchhaltung erfahren"
          }
        ]
      },
      {
        "title": "Gesellschaftsvermögen und Privatvermögen",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Anders als bei einer Einzelfirma ist die GmbH eine eigenständige juristische Person. Das Vermögen der Gesellschaft gehört deshalb nicht automatisch ihren Gesellschaftern."
          },
          {
            "type": "paragraph",
            "text": "Zahlungen zwischen der GmbH und ihren Gesellschaftern müssen nachvollziehbar dokumentiert und korrekt verbucht werden."
          },
          {
            "type": "table",
            "headers": [
              "Situation aus dem Geschäftsalltag",
              "Buchhalterische Behandlung"
            ],
            "rows": [
              [
                "Sie bezahlen eine Geschäftsrechnung mit Ihrem Privatkonto.",
                "Die geschäftliche Ausgabe und die entsprechende Verbindlichkeit gegenüber Ihnen werden erfasst."
              ],
              [
                "Sie bezahlen private Einkäufe über das Geschäftskonto.",
                "Die Zahlung muss korrekt abgegrenzt werden und darf nicht einfach als Geschäftsaufwand verbucht werden."
              ],
              [
                "Sie stellen Ihrer GmbH zusätzliches Geld zur Verfügung.",
                "Je nach Vereinbarung beispielsweise als Gesellschafterdarlehen oder Kapitaleinlage."
              ],
              [
                "Sie beziehen einen Lohn aus Ihrer GmbH.",
                "Verbuchung über die Lohnbuchhaltung unter Berücksichtigung der erforderlichen Abzüge und Beiträge."
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "Insbesondere bei inhabergeführten GmbHs ist eine sorgfältige Führung des Gesellschafterkontokorrents wichtig. Nicht jede Zahlung zwischen Gesellschaft und Gesellschafter ist automatisch steuerlich unproblematisch."
          },
          {
            "type": "paragraph",
            "text": "Wir helfen Ihnen, solche Geschäftsfälle korrekt einzuordnen und Unklarheiten frühzeitig zu klären."
          }
        ]
      },
      {
        "title": "Geschäftsführerlohn oder Dividende?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Wer in seiner eigenen GmbH mitarbeitet, gilt sozialversicherungsrechtlich grundsätzlich als angestellt. Damit unterscheidet sich die Situation wesentlich von jener eines Einzelunternehmers."
          },
          {
            "type": "paragraph",
            "text": "Neben dem Lohn können Gesellschafter unter bestimmten Voraussetzungen auch Dividenden beziehen."
          },
          {
            "type": "table",
            "headers": [
              "Aspekt",
              "Geschäftsführerlohn",
              "Dividende"
            ],
            "rows": [
              [
                "Grundlage",
                "Mitarbeit im Unternehmen",
                "Beteiligung am Unternehmen"
              ],
              [
                "Buchhaltung",
                "Geschäftsmässig begründeter Personalaufwand",
                "Verwendung des verfügbaren Gewinns"
              ],
              [
                "Sozialversicherungen",
                "Grundsätzlich beitragspflichtig",
                "Grundsätzlich keine AHV-Beiträge"
              ],
              [
                "Besteuerung beim Empfänger",
                "Einkommen aus unselbstständiger Erwerbstätigkeit",
                "Beteiligungsertrag, gegebenenfalls Teilbesteuerung"
              ],
              [
                "Verrechnungssteuer",
                "Keine",
                "Grundsätzlich 35 %"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "Eine Dividende darf nicht beliebig anstelle eines angemessenen Lohnes ausbezahlt werden. Bei einem unangemessen tiefen Lohn in Verbindung mit einer überhöhten Dividende kann die Ausgleichskasse einen Teil der Ausschüttung als beitragspflichtigen Lohn einstufen."
          }
        ]
      },
      {
        "title": "Was bedeutet die Verrechnungssteuer von 35 %?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Bei einer gewöhnlichen steuerpflichtigen Dividendenausschüttung muss die GmbH grundsätzlich 35 % Verrechnungssteuer abziehen und an die Eidgenössische Steuerverwaltung (ESTV) abführen."
          },
          {
            "type": "paragraph",
            "text": "Ein vereinfachtes Beispiel:"
          },
          {
            "type": "table",
            "headers": [
              "Beispiel",
              "Betrag"
            ],
            "rows": [
              [
                "Bruttodividende",
                "CHF 10’000"
              ],
              [
                "Verrechnungssteuer (35 %)",
                "CHF 3’500"
              ],
              [
                "Auszahlung an den Gesellschafter",
                "CHF 6’500"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "Unter den gesetzlichen Voraussetzungen kann die Verrechnungssteuer zurückgefordert werden. Bei in der Schweiz wohnhaften Privatpersonen setzt dies insbesondere die ordnungsgemässe Deklaration der Beteiligung und des Ertrags voraus."
          },
          {
            "type": "paragraph",
            "text": "Ob eine Dividendenausschüttung möglich und sinnvoll ist, hängt unter anderem vom verfügbaren Gewinn, den gesetzlichen Reserven und der finanziellen Situation Ihrer GmbH ab."
          },
          {
            "type": "paragraph",
            "text": "Wir unterstützen Sie bei der Lohnbuchhaltung sowie der buchhalterischen und administrativen Abwicklung von Gewinnausschüttungen."
          },
          {
            "type": "link",
            "slug": "lohnbuchhaltung",
            "label": "Mehr über unsere Lohnbuchhaltung erfahren"
          }
        ]
      },
      {
        "title": "Jahresabschluss und Gesellschafterversammlung",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Der Jahresabschluss einer GmbH umfasst mehr als die Zusammenstellung der jährlichen Einnahmen und Ausgaben."
          },
          {
            "type": "paragraph",
            "text": "Zu einer gesetzeskonformen Jahresrechnung gehören grundsätzlich:"
          },
          {
            "type": "list",
            "items": [
              "Bilanz: Übersicht über Vermögen, Verbindlichkeiten und Eigenkapital.",
              "Erfolgsrechnung: Gegenüberstellung von Aufwand und Ertrag.",
              "Anhang: Ergänzende Angaben zur Jahresrechnung.",
              "Gewinnverwendung: Grundlage für den Entscheid über Reserven, Gewinnvortrag und allfällige Dividenden."
            ]
          },
          {
            "type": "paragraph",
            "text": "Die ordentliche Gesellschafterversammlung findet innerhalb von sechs Monaten nach Abschluss des Geschäftsjahres statt. Dabei wird unter anderem die Jahresrechnung genehmigt und über die Verwendung des Bilanzgewinns entschieden."
          },
          {
            "type": "paragraph",
            "text": "Die entsprechenden Beschlüsse sind zu protokollieren. Diese formellen Pflichten gelten auch für eine GmbH mit nur einem Gesellschafter."
          },
          {
            "type": "paragraph",
            "text": "Wir erstellen die Jahresrechnung Ihrer GmbH und stellen Ihnen die buchhalterischen Grundlagen für die Gesellschafterversammlung und die Gewinnverwendung zur Verfügung."
          },
          {
            "type": "link",
            "slug": "jahresabschluss",
            "label": "Mehr über unsere Jahresabschlüsse erfahren"
          }
        ]
      },
      {
        "title": "Steuern und Mehrwertsteuer Ihrer GmbH",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Die GmbH ist ein eigenständiges Steuersubjekt. Sie reicht eine eigene Steuererklärung ein und unterliegt der Gewinnsteuer sowie auf kantonaler und kommunaler Ebene grundsätzlich der Kapitalsteuer."
          },
          {
            "type": "paragraph",
            "text": "Davon getrennt erfolgt die persönliche Besteuerung der Gesellschafter, beispielsweise auf ihrem Lohn oder ihren Dividendeneinkünften."
          },
          {
            "type": "paragraph",
            "text": "Auch die Mehrwertsteuerpflicht muss berücksichtigt werden. Sie richtet sich grundsätzlich nach dem massgebenden weltweiten Umsatz und der Art der erbrachten Leistungen."
          },
          {
            "type": "paragraph",
            "text": "Wir unterstützen Sie bei der Erstellung der Unternehmenssteuererklärung, den MWST-Abrechnungen und der Abstimmung steuerrelevanter Geschäftsfälle."
          }
        ]
      },
      {
        "title": "Unsere Treuhanddienstleistungen für Ihre GmbH",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Wir betreuen neu gegründete und bestehende GmbHs mit individuell abgestimmten Dienstleistungen:"
          },
          {
            "type": "list",
            "items": [
              "Einrichtung und laufende Führung der doppelten Buchhaltung",
              "Aufarbeitung verspäteter oder unvollständiger Buchhaltungen",
              "Geschäftsführerlohn, Lohnbuchhaltung und Sozialversicherungen",
              "MWST-Abrechnungen und Jahresabstimmung",
              "Jahresabschluss mit Bilanz, Erfolgsrechnung und Anhang",
              "Buchhalterische Abwicklung von Dividendenausschüttungen",
              "Steuererklärung für juristische Personen",
              "Unterstützung bei administrativen Abklärungen mit Behörden und Versicherungen"
            ]
          },
          {
            "type": "paragraph",
            "text": "Audelia ist Ihre feste Ansprechpartnerin. Bei Fragen rund um die Lohnbuchhaltung und Sozialversicherungen profitieren Sie zusätzlich von Sarahs langjähriger Berufserfahrung seit August 2002."
          }
        ]
      },
      {
        "title": "Was kostet die Buchhaltung für eine GmbH?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Die Kosten einer GmbH-Buchhaltung hängen wesentlich vom tatsächlichen Arbeitsaufwand ab."
          },
          {
            "type": "paragraph",
            "text": "Eine GmbH ohne Mitarbeitende und mit wenigen Geschäftsfällen benötigt in der Regel weniger buchhalterische Betreuung als ein wachsendes Unternehmen mit Lohnabrechnungen, Auslandgeschäften und komplexeren Geschäftsfällen."
          },
          {
            "type": "paragraph",
            "text": "Für die Kosten sind insbesondere folgende Faktoren relevant:"
          },
          {
            "type": "list",
            "items": [
              "Anzahl und Komplexität der Buchungen",
              "Organisation und Vollständigkeit der Unterlagen",
              "Anzahl der Mitarbeitenden",
              "MWST-Pflicht",
              "Umfang der Abschlussarbeiten",
              "Gewünschte Aufgabenteilung"
            ]
          },
          {
            "type": "paragraph",
            "text": "Je nach Mandat rechnen wir nach Stundenaufwand ab oder erstellen Ihnen ein individuelles Angebot."
          },
          {
            "type": "paragraph",
            "text": "Für unsere Buchhaltungssoftware fallen keine zusätzlichen Kosten an. Unsere Mandate sind unbefristet und jederzeit kündbar."
          }
        ]
      }
    ],
    "blocksTitle": "",
    "blocks": [],
    "processTitle": "",
    "process": [],
    "people": [
      "audelia"
    ],
    "personText": "Audelia ist Ihre feste Ansprechpartnerin. Bei Fragen rund um die Lohnbuchhaltung und Sozialversicherungen profitieren Sie zusätzlich von Sarahs langjähriger Berufserfahrung seit August 2002.",
    "faqTitle": "Häufige Fragen zur GmbH-Buchhaltung",
    "faq": [
      [
        "Braucht meine GmbH eine Buchhaltung, wenn sie noch keinen Umsatz erzielt?",
        "Ja. Die Buchführungs- und Rechnungslegungspflicht besteht unabhängig vom Umsatz. Auch Gründungskosten, Bankgebühren und andere Geschäftsfälle müssen korrekt erfasst werden."
      ],
      [
        "Benötigt meine GmbH zwingend eine Revisionsstelle?",
        "Grundsätzlich unterliegt eine GmbH der Revisionspflicht. Unter bestimmten Voraussetzungen kann auf die eingeschränkte Revision verzichtet werden (Opting-out). Die Buchführungs- und Rechnungslegungspflicht bleibt trotzdem bestehen."
      ],
      [
        "Kann ich meine Buchhaltung selbst führen und nur den Jahresabschluss auslagern?",
        "Ja. Wir können einzelne Aufgaben übernehmen und die Aufgabenteilung individuell mit Ihnen abstimmen."
      ],
      [
        "Wann muss der Jahresabschluss meiner GmbH fertig sein?",
        "Der Geschäftsbericht mit der Jahresrechnung muss innerhalb von sechs Monaten nach Ablauf des Geschäftsjahres erstellt und dem zuständigen Organ zur Genehmigung vorgelegt werden."
      ],
      [
        "Kann StartSaldo meine bestehende GmbH-Buchhaltung übernehmen?",
        "Ja. Eine Übernahme ist auch während des laufenden Geschäftsjahres möglich. Auf Wunsch koordinieren wir die Übergabe direkt mit Ihrem bisherigen Treuhänder."
      ]
    ],
    "endTitle": "Suchen Sie einen Treuhänder für Ihre GmbH?",
    "endSub": "Ob Sie Unterstützung bei der laufenden Buchhaltung benötigen, Ihren ersten Jahresabschluss vorbereiten oder Ihren bisherigen Treuhänder wechseln möchten – gerne besprechen wir mit Ihnen, welche Aufgaben wir übernehmen können.\n\nDas Erstgespräch ist kostenlos, unverbindlich und dauert bis zu 30 Minuten.",
    "metaTitle": "Buchhaltung & Treuhand für GmbH Schweiz | StartSaldo",
    "metaDesc": "Persönliche Buchhaltung für Ihre Schweizer GmbH. Unterstützung bei Geschäftsführerlohn, MWST, Steuern, Jahresabschluss und Dividenden.",
    "faqSources": [
      {
        "label": "Schweizerisches Obligationenrecht – Art. 798 ff., 804, 805, 818 und 957 ff.",
        "href": "https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de"
      },
      {
        "label": "SECO – Buchhaltungspflicht für Handelsgesellschaften",
        "href": "https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften"
      },
      {
        "label": "SECO – GmbH",
        "href": "https://www.kmu.admin.ch/de/rechtsform-gesellschaft-mit-beschraenkter-haftung-gmbh"
      },
      {
        "label": "SECO – Sozialversicherungen",
        "href": "https://www.kmu.admin.ch/de/sozialversicherungen"
      },
      {
        "label": "ESTV – Verrechnungssteuer",
        "href": "https://www.estv.admin.ch/de/verrechnungssteuer"
      }
    ]
  },
  "en": {
    "menu": "GmbH accounting",
    "title": "Accounting Services for Swiss Limited Liability Companies (GmbH)",
    "titleAccent": "",
    "sub": "Whether you have recently established a Swiss GmbH, are growing your business or have been operating for several years, running a limited liability company comes with specific accounting, tax and administrative obligations.",
    "intro": [
      "StartSaldo supports your company with financial accounting, payroll, VAT returns, annual financial statements and corporate tax returns.",
      "Together, we determine which tasks you would like to manage internally and which ones we can take care of."
    ],
    "sections": [
      {
        "title": "Running a Swiss GmbH comes with additional responsibilities",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Establishing a GmbH or converting an existing sole proprietorship into a limited liability company often raises new questions:"
          },
          {
            "type": "list",
            "items": [
              "What accounting requirements apply to my company?",
              "How do I pay myself a salary as a managing director?",
              "Can I use the company bank account for personal expenses?",
              "When can I distribute dividends?",
              "What documents do I need for the annual financial statements?",
              "Which deadlines and formal obligations must I meet?"
            ]
          },
          {
            "type": "paragraph",
            "text": "We help you organise your accounts, record business transactions correctly and establish administrative processes that suit your company."
          }
        ]
      },
      {
        "title": "What accounting requirements apply to a Swiss GmbH?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Under Art. 957 et seq. of the Swiss Code of Obligations, a GmbH must maintain full accounts and prepare financial statements, regardless of its turnover."
          },
          {
            "type": "paragraph",
            "text": "Even a small GmbH with only a few transactions must maintain double-entry accounts. Simplified income and expenditure records, which may be sufficient for smaller sole proprietorships, are not adequate for a GmbH."
          },
          {
            "type": "paragraph",
            "text": "Proper accounting includes:"
          },
          {
            "type": "list",
            "items": [
              "Complete and traceable recording of business transactions",
              "Reconciliation of bank accounts, receivables and liabilities",
              "Recording fixed assets and depreciation",
              "Accruals and deferrals of income and expenses",
              "Preparation of statutory annual financial statements"
            ]
          },
          {
            "type": "paragraph",
            "text": "We can set up your accounting, maintain your ongoing bookkeeping or bring existing records up to date."
          },
          {
            "type": "link",
            "slug": "finanzbuchhaltung",
            "label": "Learn more about our financial accounting services"
          }
        ]
      },
      {
        "title": "Keeping company and personal assets separate",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Unlike a sole proprietorship, a GmbH is a separate legal entity. Its assets do not automatically belong to its shareholders."
          },
          {
            "type": "paragraph",
            "text": "Transactions between the company and its shareholders must therefore be properly documented and accounted for."
          },
          {
            "type": "table",
            "headers": [
              "Everyday situation",
              "Accounting treatment"
            ],
            "rows": [
              [
                "You pay a business invoice using your personal bank account.",
                "The business expense and the corresponding amount owed to you are recorded."
              ],
              [
                "You pay for personal purchases using the company bank account.",
                "The payment must be appropriately classified rather than simply recorded as a business expense."
              ],
              [
                "You provide additional funds to your GmbH.",
                "Depending on the arrangement, this may be recorded as a shareholder loan or capital contribution."
              ],
              [
                "You receive a salary from your GmbH.",
                "The payment is processed through payroll, including the applicable deductions and contributions."
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "Maintaining accurate shareholder current accounts is particularly important for owner-managed companies. Not every payment between a company and its shareholders is automatically acceptable for tax purposes."
          },
          {
            "type": "paragraph",
            "text": "We help you record these transactions correctly and clarify uncertainties."
          }
        ]
      },
      {
        "title": "Managing director’s salary or dividends?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "If you work for your own Swiss GmbH, you are generally considered an employee for social security purposes. This differs significantly from operating as a sole proprietor."
          },
          {
            "type": "paragraph",
            "text": "In addition to receiving a salary, shareholders may receive dividends, provided the applicable requirements are met."
          },
          {
            "type": "table",
            "headers": [
              "Aspect",
              "Managing director’s salary",
              "Dividend"
            ],
            "rows": [
              [
                "Basis",
                "Work performed for the company",
                "Ownership of shares"
              ],
              [
                "Accounting treatment",
                "Justified personnel expense",
                "Distribution of available profits"
              ],
              [
                "Social security",
                "Generally subject to contributions",
                "Generally not subject to OASI/AHV contributions"
              ],
              [
                "Personal taxation",
                "Employment income",
                "Investment income, potentially eligible for partial taxation"
              ],
              [
                "Swiss withholding tax on investment income",
                "Not applicable",
                "Generally 35%"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "Dividends cannot simply be used as a substitute for an appropriate salary. Where an excessively high dividend is combined with an unreasonably low salary, the social security compensation office may reclassify part of the dividend as employment income subject to contributions."
          }
        ]
      },
      {
        "title": "Understanding Switzerland’s 35% withholding tax",
        "blocks": [
          {
            "type": "paragraph",
            "text": "When distributing an ordinary taxable dividend, a Swiss GmbH must generally deduct 35% Swiss withholding tax, also known as anticipatory tax, and remit it to the Swiss Federal Tax Administration (FTA)."
          },
          {
            "type": "paragraph",
            "text": "A simplified example:"
          },
          {
            "type": "table",
            "headers": [
              "Example",
              "Amount"
            ],
            "rows": [
              [
                "Gross dividend",
                "CHF 10,000"
              ],
              [
                "Swiss withholding tax (35%)",
                "CHF 3,500"
              ],
              [
                "Net payment to the shareholder",
                "CHF 6,500"
              ]
            ]
          },
          {
            "type": "paragraph",
            "text": "The withholding tax may be reclaimed if the statutory conditions are met. For individuals resident in Switzerland, this generally requires proper declaration of the shareholding and dividend income."
          },
          {
            "type": "paragraph",
            "text": "Whether a dividend can be distributed depends on the available profits, statutory reserves and the company’s financial position."
          },
          {
            "type": "paragraph",
            "text": "We support you with payroll accounting and the accounting and administrative aspects of dividend distributions."
          },
          {
            "type": "link",
            "slug": "lohnbuchhaltung",
            "label": "Learn more about our payroll accounting services"
          }
        ]
      },
      {
        "title": "Annual financial statements and shareholders’ meetings",
        "blocks": [
          {
            "type": "paragraph",
            "text": "A Swiss GmbH must prepare formal annual financial statements."
          },
          {
            "type": "paragraph",
            "text": "These generally include:"
          },
          {
            "type": "list",
            "items": [
              "Balance sheet: An overview of assets, liabilities and equity.",
              "Profit and loss statement: A summary of income and expenses.",
              "Notes to the accounts: Additional information required under Swiss accounting law.",
              "Profit appropriation: The basis for decisions on reserves, retained earnings and potential dividend distributions."
            ]
          },
          {
            "type": "paragraph",
            "text": "The ordinary shareholders’ meeting must take place within six months of the financial year-end. Shareholders approve the annual financial statements and decide how available profits will be allocated."
          },
          {
            "type": "paragraph",
            "text": "These resolutions must be documented in minutes. The formal requirements also apply to companies with only one shareholder."
          },
          {
            "type": "paragraph",
            "text": "We prepare your annual financial statements and provide the accounting information required for the shareholders’ meeting and profit appropriation decisions."
          },
          {
            "type": "link",
            "slug": "jahresabschluss",
            "label": "Learn more about our annual financial statement services"
          }
        ]
      },
      {
        "title": "Corporate taxes and VAT",
        "blocks": [
          {
            "type": "paragraph",
            "text": "A Swiss GmbH is a separate taxable entity. It files its own corporate tax return and is subject to corporate income tax and, generally, cantonal and municipal capital taxes."
          },
          {
            "type": "paragraph",
            "text": "Shareholders are taxed separately on their personal income, including salaries and dividends."
          },
          {
            "type": "paragraph",
            "text": "VAT obligations must also be considered. These generally depend on the relevant worldwide turnover and the nature of the services or goods supplied."
          },
          {
            "type": "paragraph",
            "text": "We support your company with corporate tax returns, VAT returns and the accounting treatment of tax-related transactions."
          }
        ]
      },
      {
        "title": "Our accounting services for your Swiss GmbH",
        "blocks": [
          {
            "type": "paragraph",
            "text": "We provide individually tailored accounting services for newly established and existing companies:"
          },
          {
            "type": "list",
            "items": [
              "Setting up and maintaining double-entry accounts",
              "Updating incomplete or overdue bookkeeping records",
              "Managing director’s salary, payroll and social security administration",
              "VAT returns and annual VAT reconciliation",
              "Annual financial statements, including the balance sheet, profit and loss statement and notes",
              "Accounting support for dividend distributions",
              "Corporate tax returns",
              "Administrative enquiries with authorities and insurance providers"
            ]
          },
          {
            "type": "paragraph",
            "text": "Audelia is your dedicated point of contact. For payroll and social security matters, you also benefit from Sarah’s extensive professional experience dating back to August 2002."
          }
        ]
      },
      {
        "title": "How much does accounting for a Swiss GmbH cost?",
        "blocks": [
          {
            "type": "paragraph",
            "text": "Accounting costs depend on the actual work involved."
          },
          {
            "type": "paragraph",
            "text": "A company with no employees and only a few transactions generally requires less accounting work than a growing business with payroll, international transactions and more complex financial matters."
          },
          {
            "type": "paragraph",
            "text": "Relevant factors include:"
          },
          {
            "type": "list",
            "items": [
              "Number and complexity of transactions",
              "Organisation and completeness of accounting records",
              "Number of employees",
              "VAT obligations",
              "Scope of year-end accounting work",
              "Agreed division of responsibilities"
            ]
          },
          {
            "type": "paragraph",
            "text": "Depending on the engagement, we charge on an hourly basis or prepare an individual quote."
          },
          {
            "type": "paragraph",
            "text": "There are no additional charges for the accounting software we use. Our engagements are open-ended and may be terminated at any time."
          }
        ]
      }
    ],
    "blocksTitle": "",
    "blocks": [],
    "processTitle": "",
    "process": [],
    "people": [
      "audelia"
    ],
    "personText": "Audelia is your dedicated point of contact. For payroll and social security matters, you also benefit from Sarah’s extensive professional experience dating back to August 2002.",
    "faqTitle": "Frequently asked questions",
    "faq": [
      [
        "Does my GmbH need to maintain accounts if it has not generated any revenue?",
        "Yes. Accounting and financial reporting obligations apply regardless of turnover. Incorporation expenses, bank charges and other business transactions must still be recorded correctly."
      ],
      [
        "Does my Swiss GmbH need an auditor?",
        "A GmbH is generally subject to statutory audit requirements. Under certain conditions, it may opt out of a limited audit. However, its accounting and financial reporting obligations remain in effect."
      ],
      [
        "Can I manage my own bookkeeping and outsource only the annual financial statements?",
        "Yes. We can take care of individual accounting tasks and agree on a division of responsibilities that suits your business."
      ],
      [
        "When must my GmbH’s annual financial statements be ready?",
        "The annual report containing the financial statements must be prepared and submitted to the responsible body for approval within six months of the financial year-end."
      ],
      [
        "Can StartSaldo take over my existing GmbH accounting?",
        "Yes. We can take over your bookkeeping during the financial year. If requested, we can coordinate the handover directly with your previous accounting firm."
      ]
    ],
    "endTitle": "Looking for an accounting partner for your Swiss GmbH?",
    "endSub": "Whether you need ongoing accounting support, are preparing your first annual financial statements or are considering changing accounting firms, we would be happy to discuss your requirements.\n\nOur free, no-obligation initial consultation lasts up to 30 minutes.",
    "metaTitle": "Accounting Services for Swiss GmbHs | StartSaldo",
    "metaDesc": "Accounting services for Swiss GmbHs. Personal support with bookkeeping, payroll, VAT, corporate tax, dividends and annual financial statements.",
    "faqSources": [
      {
        "label": "Swiss Code of Obligations – Art. 798 et seq., 804, 805, 818 and 957 et seq. (German)",
        "href": "https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de"
      },
      {
        "label": "SECO – Compulsory accounting (German)",
        "href": "https://www.kmu.admin.ch/de/buchhaltungspflicht-fuer-handelsgesellschaften"
      },
      {
        "label": "SECO – GmbH (German)",
        "href": "https://www.kmu.admin.ch/de/rechtsform-gesellschaft-mit-beschraenkter-haftung-gmbh"
      },
      {
        "label": "SECO – Social insurance (German)",
        "href": "https://www.kmu.admin.ch/de/sozialversicherungen"
      },
      {
        "label": "ESTV – Swiss withholding tax",
        "href": "https://www.estv.admin.ch/de/verrechnungssteuer"
      }
    ]
  }
};
