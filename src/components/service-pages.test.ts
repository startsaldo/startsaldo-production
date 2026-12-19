import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { audeliaYears, regionOrder, navOrder, serviceHead, serviceJsonLd, servicePaths, services } from "@/components/service-pages";
import { businessJsonLd } from "@/components/structured-data";

describe("Public contact channels", () => {
  it("omits the mobile number from both language versions of business and service data", () => {
    for (const lang of ["de", "en"] as const) {
      const business = JSON.parse(businessJsonLd(lang).children);
      assert.equal(Object.hasOwn(business, "telephone"), false);
      assert.equal(business.email, "info@startsaldo.ch");
      for (const slug of Object.keys(services) as (keyof typeof services)[]) {
        const schema = JSON.parse(serviceJsonLd(slug, lang).children);
        const provider = schema["@graph"][0].provider;
        assert.equal(Object.hasOwn(provider, "telephone"), false);
        assert.equal(provider.email, "info@startsaldo.ch");
      }
    }
  });
});

describe("Additional regions", () => {
  for (const [company, delegated] of [
    ["Rechnungen erstellen", "Laufende Buchungen bearbeiten"],
    ["Belege digital bereitstellen", "Konten abstimmen"],
    ["Offene Zahlungen überwachen", "MWST-Abrechnungen erstellen"],
    ["Geschäftliche Rückfragen beantworten", "Jahresabschluss vorbereiten und erstellen"],
  ] as const) {
    it(`Lucerne's example keeps ${company} with the company and delegates ${delegated}`, () => {
      const row = services.luzern.de.taskTable?.rows.find(([task]) => task === company);
      assert.deepEqual(row, [company, delegated]);
    });
  }

  for (const [company, delegated] of [
    ["Geschäftliche Unterlagen bereitstellen", "Laufende Finanzbuchhaltung"],
    ["Kundenrechnungen und Zahlungen im Blick behalten", "Konten abstimmen"],
    ["Informationen zu Geschäftsfällen liefern", "MWST-Abrechnungen"],
    ["Unternehmensentscheidungen treffen", "Jahresabschluss und vereinbarte Auswertungen"],
  ] as const) {
    it(`St. Gallen's example keeps ${company} with the company and delegates ${delegated}`, () => {
      const row = services["st-gallen"].de.taskTable?.rows.find(([task]) => task === company);
      assert.deepEqual(row, [company, delegated]);
    });
  }

  for (const [slug, area] of [
    ["zuerich", "Kanton Zürich"], ["luzern", "Kanton Luzern"],
    ["aargau", "Kanton Aargau"], ["st-gallen", "Kanton St. Gallen"],
    ["bern", "Kanton Bern"], ["basel", "Basel-Stadt und Basel-Landschaft"],
  ] as const) {
    it(`${slug} serves the canton digitally from the existing Rothenthurm address`, () => {
      const schema = JSON.parse(serviceJsonLd(slug, "de").children);
      assert.equal(schema["@graph"][0].areaServed.name, area);
      assert.equal(schema["@graph"][0].provider.address.streetAddress, "Schoosstrasse 3");
      assert.equal(schema["@graph"][0].provider.address.addressLocality, "Rothenthurm");
      assert.ok(regionOrder.includes(slug));
      assert.equal(navOrder.includes(slug), false);
    });

    it(`${slug} uses Proton without the previously removed software providers`, () => {
      for (const lang of ["de", "en"] as const) {
        const text = JSON.stringify(services[slug][lang]);
        assert.ok(text.includes("Proton"));
        assert.equal(/bexio|banana/i.test(text), false);
      }
    });

    it(`${slug} has self-referencing canonical and reciprocal language links`, () => {
      for (const lang of ["de", "en"] as const) {
        const head = serviceHead(slug, lang);
        const other = lang === "de" ? "en" : "de";
        assert.equal(head.links.find((link) => link.rel === "canonical")?.href, "https://www.startsaldo.ch" + servicePaths[slug][lang]);
        assert.equal(head.links.find((link) => "hrefLang" in link && link.hrefLang === other)?.href, "https://www.startsaldo.ch" + servicePaths[slug][other]);
      }
    });
  }
});
describe("QR rewrite does not shadow site pages", () => {
  it("lets every sitemap page through while still forwarding 16-character QR codes", async () => {
    const { readFileSync } = await import("node:fs");
    const vercel = JSON.parse(readFileSync("vercel.json", "utf8"));
    const source: string = vercel.rewrites[0].source;
    const group = source.slice(source.indexOf("(") + 1, source.lastIndexOf(")"));
    const rewrite = new RegExp(`^/(?:${group})$`);
    const { getRouter } = await import("@/router");
    const { siteSitemapEntries } = await import("@/lib/sitemap-content");
    const { createMemoryHistory } = await import("@tanstack/react-router");
    const router = getRouter();
    router.update({ history: createMemoryHistory({ initialEntries: ["/"] }), context: router.options.context });
    const paths = siteSitemapEntries(router).map((entry) => entry.path);
    assert.ok(paths.includes("/buchhaltung-bern"));
    for (const path of paths) assert.equal(rewrite.test(path), false, path);
    assert.equal(rewrite.test("/abcdefghij123456"), true);
    assert.equal(rewrite.test("/AbC_-fghij123456"), true);
  });

  it("mirrors the German formation address in English and keeps the former one out of the sitemap", async () => {
    assert.equal(servicePaths.startups.de, "/gruendung-startups");
    assert.equal(servicePaths.startups.en, "/en/formation-startups");
    const { getRouter } = await import("@/router");
    const { siteSitemapEntries } = await import("@/lib/sitemap-content");
    const { createMemoryHistory } = await import("@tanstack/react-router");
    const router = getRouter();
    router.update({ history: createMemoryHistory({ initialEntries: ["/"] }), context: router.options.context });
    const paths = siteSitemapEntries(router).map((entry) => entry.path);
    assert.ok(paths.includes("/en/formation-startups"));
    assert.equal(paths.includes("/en/startups"), false);
  });

  it("counts Audelia's crypto and finance experience in full years since September 2015", () => {
    assert.equal(audeliaYears(new Date(2026, 7, 31)), 10);
    assert.equal(audeliaYears(new Date(2026, 8, 1)), 11);
    assert.equal(audeliaYears(new Date(2026, 11, 17)), 11);
    assert.equal(audeliaYears(new Date(2027, 8, 1)), 12);
  });

  it("addresses all of Switzerland in the titles of non-regional service pages", () => {
    for (const [slug, page] of Object.entries(services)) {
      if (regionOrder.includes(slug as keyof typeof services)) continue;
      for (const lang of ["de", "en"] as const) assert.equal(/Schwyz|Zug\b|Rothenthurm/.test(page[lang].metaTitle), false, `${slug} ${lang}`);
    }
  });
});

it("hero subtitles stay short and long intros are bullet points", () => {
  for (const [slug, page] of Object.entries(services)) {
    for (const lang of ["de", "en"] as const) {
      const copy = page[lang];
      assert.ok(copy.sub.length <= 160, `${slug}/${lang} subtitle has ${copy.sub.length} characters`);
      assert.equal(copy.intro, undefined, `${slug}/${lang} uses bullet points instead of intro paragraphs`);
      assert.equal(copy.points?.length, page.de.points?.length, `${slug}/${lang} has the same number of points in both languages`);
    }
  }
});

it("leaves the choice of legal form to the client on the formation page", () => {
  const text = JSON.stringify(services.startups);
  for (const removed of ["Unterstützung bei der Wahl der Rechtsform", "die passende Rechtsform", "Support in choosing the right legal structure", "the appropriate legal structure"]) assert.ok(!text.includes(removed), removed);
  assert.ok(text.includes("die von Ihnen gewählte Rechtsform"));
  assert.ok(text.includes("the legal structure you have chosen"));
});

describe("Section headings", () => {
  it("never repeats a section heading as the heading of one of its boxes", () => {
    for (const slug of Object.keys(services) as (keyof typeof services)[]) {
      for (const lang of ["de", "en"] as const) {
        const page = services[slug][lang];
        for (const block of page.blocks ?? []) assert.notEqual(block.title, page.blocksTitle, `${slug}/${lang}`);
      }
    }
  });
});
