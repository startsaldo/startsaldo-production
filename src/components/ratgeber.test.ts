import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { allArticles, articleAuthor, articleBySlug, articles, articlesForLang, currentEditionSlug, localize, newerEdition, overviewArticles, yearEndEdition, type ArticleContent } from "@/components/ratgeber";

const priceSlug = "treuhaender-kosten-gmbh-schweiz";
const priceArticle = articleBySlug(priceSlug);
if (!priceArticle) throw new Error("Freigegebener Treuhandkosten-Artikel fehlt");

const outsourcingSlug = "buchhaltung-selber-machen-oder-auslagern";
const outsourcingArticle = articleBySlug(outsourcingSlug);
if (!outsourcingArticle) throw new Error("Ratgeber zur Buchhaltungs-Auslagerung fehlt");

const yearEndSlug = "jahresende-2026-checkliste-kmu";
const yearEndArticle = articleBySlug(yearEndSlug);
if (!yearEndArticle) throw new Error("Jahresende-Ratgeber fehlt");

const switchingSlug = "treuhaender-wechseln-schweiz";
const switchingArticle = articleBySlug(switchingSlug);
if (!switchingArticle) throw new Error("Ratgeber zum Treuhänderwechsel fehlt");

const contents: { slug: string; lang: "de" | "en"; content: ArticleContent }[] = articles.flatMap((article) => [
  { slug: article.slug, lang: "de" as const, content: article },
  ...(article.en ? [{ slug: article.slug, lang: "en" as const, content: article.en }] : []),
]);

describe("Einheitlicher Aufbau aller Ratgeber", () => {
  it("enthält zehn deutsche und zehn englische Fassungen", () => {
    assert.equal(articlesForLang("de").length, 10);
    assert.equal(articlesForLang("en").length, 10);
  });

  it("beginnt jede Fassung mit genau einer Kurzfassung", () => {
    for (const { slug, lang, content } of contents) {
      assert.equal(content.lead.length, 1, `${slug}/${lang}: Kurzfassung fehlt`);
      assert.equal(content.sections.some((section) => ["Kurz gesagt", "In short"].includes(section.h)), false, `${slug}/${lang}: doppelte Kurzfassung`);
    }
  });

  it("endet jede Fassung mit StartSaldo-Unterstützung und Quellen", () => {
    for (const { slug, lang, content } of contents) {
      const support = content.sections.at(-2);
      const sources = content.sections.at(-1);
      assert.ok(support?.blocks?.some((block) => block.type === "cta"), `${slug}/${lang}: Abschluss-CTA fehlt`);
      assert.ok(sources && ["Quellen und Stand", "Sources and last updated"].includes(sources.h), `${slug}/${lang}: Quellenabschluss fehlt`);
      assert.ok(sources?.blocks?.some((block) => block.type === "paragraph" && (block.text.startsWith("*Stand:") || block.text.startsWith("*Last updated:"))), `${slug}/${lang}: Stand und Hinweis fehlen`);
    }
  });

  it("hat bei allen Tabellen zu jeder Spalte genau einen Zellwert", () => {
    for (const { slug, lang, content } of contents) {
      for (const block of content.sections.flatMap((section) => section.blocks ?? [])) {
        if (block.type !== "table") continue;
        assert.ok(block.rows.length > 0, `${slug}/${lang}: leere Tabelle`);
        assert.ok(block.rows.every((row) => row.length === block.headers.length), `${slug}/${lang}: unvollständige Tabellenzeile`);
      }
    }
  });
});

describe("Jahresende-Ratgeber 2026", () => {
  it("ist auf Deutsch und Englisch verfügbar", () => {
    assert.ok(articleBySlug(yearEndSlug, "de"));
    assert.ok(articleBySlug(yearEndSlug, "en"));
    assert.equal(localize(yearEndArticle, "de").title, "Jahresende 2026: 7 Dinge, die Schweizer KMU jetzt prüfen sollten");
    assert.equal(localize(yearEndArticle, "en").title, "Year-end 2026: 7 things Swiss SMEs should review now");
  });

  it("enthält in beiden Sprachen genau sieben nummerierte Prüfpunkte", () => {
    for (const lang of ["de", "en"] as const) {
      const content = localize(yearEndArticle, lang);
      const checkpoints = content.sections.filter((section) => /^[1-7]\. /.test(section.h));
      assert.equal(checkpoints.length, 7, `${lang}: Anzahl Prüfpunkte`);
      assert.deepEqual(checkpoints.map((section) => Number(section.h[0])), [1, 2, 3, 4, 5, 6, 7], `${lang}: Reihenfolge`);
    }
  });

  it("nennt die AHV-Einreichefrist vom 30. Januar 2027 in beiden Sprachen", () => {
    assert.ok(JSON.stringify(yearEndArticle.sections).includes("30. Januar 2027"));
    assert.ok(JSON.stringify(yearEndArticle.en?.sections).includes("30 January 2027"));
  });

  it("enthält in beiden Sprachen einen dreizeiligen Zeitplan", () => {
    for (const lang of ["de", "en"] as const) {
      const content = localize(yearEndArticle, lang);
      const table = content.sections.flatMap((section) => section.blocks ?? []).find((block) => block.type === "table");
      assert.equal(table?.type, "table");
      if (table?.type !== "table") return;
      assert.equal(table.headers.length, 2);
      assert.equal(table.rows.length, 3);
    }
  });
});

describe("Ratgeber zur Buchhaltungs-Auslagerung", () => {
  it("vergleicht alle drei Modelle in drei Tabellenspalten", () => {
    const table = outsourcingArticle.sections.flatMap((s) => s.blocks ?? []).find((b) => b.type === "table");
    assert.equal(table?.type, "table");
    if (table?.type !== "table") return;
    assert.equal(table.headers.length, 3);
    assert.deepEqual(table.headers, ["Modell", "Vorteile", "Zu beachten"]);
    assert.equal(table.rows.length, 3);
    assert.ok(table.rows.every((row) => row.length === 3));
  });

  it("enthält fünf nummerierte Entscheidungspunkte", () => {
    const list = outsourcingArticle.sections.flatMap((s) => s.blocks ?? []).find((b) => b.type === "list" && b.variant === "numbered");
    assert.equal(list?.type, "list");
    if (list?.type !== "list") return;
    assert.equal(list.items.length, 5);
  });

  it("hat auf Deutsch und Englisch dieselbe Vergleichsstruktur", () => {
    const english = articleBySlug(outsourcingSlug, "en");
    assert.ok(english?.en);
    const localized = localize(english, "en");
    const table = localized.sections.flatMap((s) => s.blocks ?? []).find((b) => b.type === "table");
    assert.equal(table?.type, "table");
    if (table?.type !== "table") return;
    assert.equal(table.headers.length, 3);
    assert.equal(table.rows.length, 3);
  });
});

describe("Ratgeber zum Treuhänderwechsel", () => {
  it("ist unter der vorgesehenen URL auf Deutsch und Englisch verfügbar", () => {
    assert.equal(switchingArticle.slug, switchingSlug);
    assert.equal(localize(switchingArticle, "de").title, "Treuhänder wechseln in der Schweiz: So gelingt der Wechsel");
    assert.equal(localize(switchingArticle, "en").title, "Changing your accounting firm in Switzerland: How to ensure a smooth transition");
    assert.equal(switchingArticle.date, "2026-12-14");
  });

  it("enthält in beiden Sprachen sieben Unterlagenbereiche und fünf Wechselschritte", () => {
    for (const lang of ["de", "en"] as const) {
      const content = localize(switchingArticle, lang);
      const table = content.sections.flatMap((section) => section.blocks ?? []).find((block) => block.type === "table");
      assert.equal(table?.type, "table");
      if (table?.type === "table") {
        assert.equal(table.headers.length, 2);
        assert.equal(table.rows.length, 7);
      }
      const steps = content.sections.flatMap((section) => section.blocks ?? []).find((block) => block.type === "list" && block.variant === "numbered");
      assert.equal(steps?.type, "list");
      if (steps?.type === "list") assert.equal(steps.items.length, 5);
    }
  });

  it("nennt die Herausgabepflicht, Kündigungsmöglichkeit und drei erreichbare offizielle Quellen", () => {
    const de = JSON.stringify(switchingArticle.sections);
    const en = JSON.stringify(switchingArticle.en?.sections);
    for (const text of [de, en]) {
      assert.ok(text.includes("Art. 400"));
      assert.ok(text.includes("Art. 404"));
      assert.ok(text.includes("https://www.fedlex.admin.ch/eli/cc/27/317_321_377/de"));
      assert.ok(text.includes("https://www.kmu.admin.ch/de/buchhaltung-auslagern-oder-selbst-fuehren"));
      assert.ok(text.includes("https://www.estv.admin.ch/de/onlineservices-der-estv"));
    }
  });
});

describe("Interne Ratgeber-Links", () => {
  it("findet Gründungsratgeber über stabile Kennung und englische Adresse", () => {
    for (const [de, en] of [["gmbh-gruenden-schweiz", "setting-up-gmbh-switzerland"], ["einzelfirma-gruenden-schweiz", "setting-up-sole-proprietorship-switzerland"]] as const) {
      const article = articleBySlug(de);
      assert.ok(article);
      assert.equal(articleBySlug(en, "en"), article);
      assert.equal(articleBySlug(de, "en"), article);
      assert.equal(articleBySlug(en, "de"), undefined);
      assert.equal(localize(article, "de").slug, de);
      assert.equal(localize(article, "en").slug, en);
    }
  });

  it("verweisen ausschliesslich auf vorhandene Beiträge", () => {
    const slugs = new Set(articles.map((article) => article.slug));
    for (const article of articles) {
      for (const match of JSON.stringify(article).matchAll(/\/ratgeber\/([a-z0-9-]+)/g)) {
        assert.ok(slugs.has(match[1] ?? ""), `Unbekannter Ratgeber-Link in ${article.slug}: ${match[1] ?? ""}`);
      }
    }
  });
});

describe("Treuhandkosten-Artikel", () => {
  it("verwendet die freigegebene URL und SEO-Angaben", () => {
    const localized = localize(priceArticle, "de");
    assert.equal(localized.slug, priceSlug);
    assert.equal(localized.seoTitle, "Treuhänder-Kosten für GmbHs in der Schweiz – StartSaldo");
    assert.equal(localized.metaDescription, "Was kostet ein Treuhänder für eine GmbH in der Schweiz? Aktuelle Richtpreise, Kostenfaktoren und Tipps für die Wahl des passenden Treuhänders.");
  });

  it("enthält die fünf freigegebenen Richtpreise", () => {
    const table = priceArticle.sections.flatMap((s) => s.blocks ?? []).find((b) => b.type === "table");
    assert.equal(table?.type, "table");
    if (table?.type !== "table") return;
    assert.equal(table.rows.length, 5);
    assert.deepEqual(table.rows[0], ["Kleine GmbH: Buchhaltung inklusive Jahresabschluss und weiterer definierter Leistungen", "CHF 1'500–3'800 pro Jahr"]);
    assert.deepEqual(table.rows[1], ["Durchschnitt im untersuchten Beispiel", "CHF 2'400 pro Jahr"]);
  });

  it("führt als einzigen Frage-Zwischentitel die Verrechnung bei StartSaldo", () => {
    assert.deepEqual(priceArticle.sections.filter((section) => section.h.includes("?")).map((section) => section.h), ["Wie werden Buchhaltungsdienstleistungen bei StartSaldo verrechnet?"]);
  });

  it("nennt Stundenaufwand oder Angebot, keine Lizenzkosten und jederzeitige Kündigung in beiden Sprachen", () => {
    const de = JSON.stringify(priceArticle.sections.find((section) => section.h.includes("verrechnet")));
    for (const text of ["tatsächlichen Stundenaufwand", "individuelles Angebot", "keine zusätzlichen Lizenzkosten", "auf unbestimmte Zeit", "jederzeit gekündigt", "kostenlosen Erstgespräch"]) assert.ok(de.includes(text), text);
    const en = JSON.stringify(priceArticle.en?.sections.find((section) => section.h === "How does StartSaldo charge for accounting services?"));
    for (const text of ["actual hours worked", "individual quote", "no additional licence costs", "indefinite period", "terminated at any time", "free initial consultation"]) assert.ok(en.includes(text), text);
  });

  it("erscheint mit der freigegebenen englischen Fassung und denselben Richtwerten", () => {
    const en = articleBySlug("accounting-costs-gmbh-switzerland", "en");
    assert.equal(en?.slug, priceSlug);
    const table = en?.en?.sections.flatMap((section) => section.blocks ?? []).find((block) => block.type === "table");
    assert.ok(table && table.type === "table");
    assert.deepEqual(table.rows.map((row) => row[1]), ["CHF 1,500–3,800 per year", "CHF 2,400 per year", "CHF 300–500", "From approx. CHF 80 per hour", "Approx. CHF 120–250 per hour"]);
  });
});

describe("Datenspeicherung und Sprache", () => {
  it("beschreibt Proton nur beim Aufbewahrungsratgeber und nennt keine entfernten Software-Namen", () => {
    const retention = articleBySlug("aufbewahrungspflicht-geschaeftsunterlagen");
    assert.ok(retention);
    assert.ok(JSON.stringify(retention).includes("Proton, einen Schweizer Anbieter für datenschutzorientierte digitale Dienste"));
    for (const removedSoftware of ["Bana" + "na", "Bex" + "io"]) assert.ok(!JSON.stringify(articles).includes(removedSoftware));
  });

  it("verwendet in deutschen Texten kein «ß»", () => {
    for (const article of articles) assert.ok(!JSON.stringify({ ...article, en: undefined }).includes("ß"), article.slug);
  });
});

describe("Ratgeber Lohnbuchhaltung auslagern", () => {
  const payroll = articleBySlug("lohnbuchhaltung-auslagern-kleinunternehmen");
  it("ist auf Deutsch und Englisch mit den gelieferten Titeln verfügbar", () => {
    assert.ok(payroll?.en);
    assert.equal(payroll.title, "Lohnbuchhaltung auslagern: Wann lohnt es sich für Schweizer Kleinunternehmen?");
    assert.equal(payroll.en.title, "Payroll outsourcing in Switzerland: A practical guide for SMEs and start-ups");
  });
  it("führt in beiden Sprachen sieben Versicherungs- und sieben Informationszeilen", () => {
    for (const content of [payroll, payroll?.en]) {
      const tables = (content?.sections ?? []).flatMap((s) => s.blocks ?? []).filter((b) => b.type === "table");
      assert.deepEqual(tables.map((t) => t.type === "table" ? t.rows.length : 0), [7, 7]);
    }
  });
  it("hält die Arbeitgeberverantwortung fest", () => {
    assert.ok(JSON.stringify(payroll?.sections).includes("entbindet den Arbeitgeber nicht von seiner Verantwortung"));
  });
});

describe("Jährliche Ausgabe der Jahresend-Checkliste", () => {
  const dec2027 = new Date(2027, 11, 1);

  it("wechselt am 1. Dezember auf die Ausgabe des laufenden Jahres", () => {
    assert.equal(yearEndEdition(new Date(2026, 11, 17)), 2026);
    assert.equal(yearEndEdition(new Date(2027, 10, 30)), 2026);
    assert.equal(yearEndEdition(dec2027), 2027);
    assert.equal(yearEndEdition(new Date(2028, 5, 1)), 2027);
  });

  it("ergänzt die neue Ausgabe mit fortgeschriebenen Jahren und behält die frühere", () => {
    assert.equal(articlesForLang("de", dec2027).length, 11);
    const next = articleBySlug("jahresende-2027-checkliste-kmu", "de", dec2027);
    assert.ok(next);
    assert.equal(next.title, "Jahresende 2027: 7 Dinge, die Schweizer KMU jetzt prüfen sollten");
    assert.equal(next.date, "2027-12-01");
    assert.ok(JSON.stringify(next.sections).includes("30. Januar 2028"));
    assert.ok(!JSON.stringify(next).includes("2026"));
    assert.equal(articleBySlug("year-end-2027-checklist-smes", "en", dec2027), next);
    assert.ok(JSON.stringify(next.en?.sections).includes("30 January 2028"));
    assert.ok(articleBySlug(yearEndSlug, "de", dec2027));
    assert.equal(articleBySlug("jahresende-2027-checkliste-kmu", "de", new Date(2027, 10, 30)), undefined);
  });

  it("listet nur die aktuelle Ausgabe und verweist von der früheren darauf", () => {
    const listed = overviewArticles("de", dec2027).map((article) => article.slug);
    assert.equal(listed.length, 10);
    assert.ok(listed.includes("jahresende-2027-checkliste-kmu"));
    assert.ok(!listed.includes(yearEndSlug));
    assert.equal(newerEdition(yearEndArticle, dec2027)?.slug, "jahresende-2027-checkliste-kmu");
    assert.equal(newerEdition(yearEndArticle, new Date(2026, 11, 17)), undefined);
    assert.equal(currentEditionSlug(yearEndSlug, dec2027), "jahresende-2027-checkliste-kmu");
    assert.equal(currentEditionSlug(priceSlug, dec2027), priceSlug);
  });
});

describe("Inhaltliche Vorgaben der Betreiberin", () => {
  it("erwähnt steueroptimierende Buchungen im Auslagerungs-Ratgeber in beiden Sprachen", () => {
    assert.ok(JSON.stringify(outsourcingArticle.sections).includes("mehr Steuern als nötig"));
    assert.ok(JSON.stringify(outsourcingArticle.en?.sections).includes("more tax than necessary"));
  });

  it("überlässt die Wahl der Rechtsform dem Kunden", () => {
    const article = articleBySlug("gmbh-oder-einzelfirma");
    assert.ok(article);
    const text = JSON.stringify(article);
    assert.ok(text.includes("entscheiden Sie selbst"));
    assert.ok(text.includes("You decide which legal form"));
    assert.ok(!text.includes("bei der Wahl der passenden Rechtsform"));
    assert.ok(!text.includes("in choosing the right legal form"));
  });

  it("rechnet im MWST-Ratgeber In- und Auslandumsatz zusammen und lässt ausgenommene Umsätze weg", () => {
    const article = articleBySlug("mwst-pflicht-schweiz");
    assert.ok(article);
    for (const [content, amounts] of [[article, ["CHF 70'000", "CHF 40'000", "CHF 15'000", "CHF 110'000"]], [article.en, ["CHF 70,000", "CHF 40,000", "CHF 15,000", "CHF 110,000"]]] as const) {
      const table = content?.sections.flatMap((section) => section.blocks ?? []).find((block) => block.type === "table");
      assert.ok(table && table.type === "table");
      assert.deepEqual(table.rows.map((row) => row[1]), amounts);
      const value = (text: string) => Number(text.replace(/\D/g, ""));
      assert.equal(value(amounts[0]) + value(amounts[1]), value(amounts[3]));
    }
  });

  it("nennt Audelia als Autorin, ausser Sarah bei Lohn und Daniel bei Krypto", () => {
    for (const article of allArticles()) {
      assert.equal(articleAuthor(article), article.slug === "lohnbuchhaltung-auslagern-kleinunternehmen" ? "sarah" : "audelia", article.slug);
    }
    assert.equal(articleAuthor({ category: "Krypto-Buchhaltung" }), "daniel");
    assert.equal(articleAuthor({ category: "Lohnbuchhaltung" }), "sarah");
    assert.equal(articleAuthor({ category: "Steuern & MWST" }), "audelia");
  });
});
