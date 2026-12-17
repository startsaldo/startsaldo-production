import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { createMemoryHistory, createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { getRouter } from "@/router";
import { articles } from "@/components/ratgeber";
import { servicePaths, SITE } from "@/components/service-pages";
import { siteSitemapEntries } from "./sitemap-content";
import { sitemapStaticPaths, sitemapXML } from "./sitemap";

function entries() {
  const router = getRouter();
  router.update({ history: createMemoryHistory({ initialEntries: ["/"] }), context: router.options.context });
  return siteSitemapEntries(router);
}

describe("Automatic sitemap", () => {
  it("includes all public pages once with canonical paths and excludes endpoints", () => {
    const paths = entries().map((entry) => entry.path);
    assert.equal(paths.length, 69);
    assert.equal(new Set(paths).size, paths.length);
    for (const pair of Object.values(servicePaths)) {
      assert.ok(paths.includes(pair.de));
      assert.ok(paths.includes(pair.en));
    }
    for (const path of ["/", "/en", "/ueber-uns", "/en/about-us", "/faq", "/en/faq", "/termin", "/en/appointment", "/ratgeber", "/en/guides", "/impressum", "/datenschutz", "/en/legal-notice", "/en/privacy"]) assert.ok(paths.includes(path), path);
    for (const former of ["/en/termin", "/en/startups"]) assert.equal(paths.includes(former), false, former);
    assert.ok(paths.every((path) => !path.includes("$") && !path.startsWith("/api/") && path !== "/sitemap.xml" && (path === "/" || !path.endsWith("/"))));
  });

  it("adds new local guides automatically and includes English only when available", () => {
    const original = articles[0];
    assert.ok(original);
    articles.push({ ...original, slug: "automatic-sitemap-test", enSlug: "automatic-sitemap-test" });
    try {
      const paths = entries().map((entry) => entry.path);
      assert.ok(paths.includes("/ratgeber/automatic-sitemap-test"));
      assert.ok(paths.includes("/en/guides/automatic-sitemap-test"));
      assert.equal(paths.includes("/en/guides/treuhaender-kosten-gmbh-schweiz"), false);
    } finally { articles.pop(); }
  });

  it("preserves reciprocal language references and never invents modification dates", () => {
    const list = entries();
    for (const entry of list) {
      for (const [lang, path] of Object.entries(entry.alternates ?? {})) {
        const counterpart = list.find((candidate) => candidate.path === path);
        assert.ok(counterpart, path);
        assert.equal(counterpart.alternates?.[lang], path);
      }
      assert.equal(entry.lastmod, undefined);
    }
    assert.equal(list.find((entry) => entry.path === "/")?.alternates?.["en"], "/en");
    const xml = sitemapXML(SITE, list);
    assert.equal(xml.includes("<lastmod>"), false);
    assert.equal(xml.includes("lovable.app"), false);
    assert.equal((xml.match(/<loc>/g) ?? []).length, 69);
  });

  it("gives every English guide an English address of its own", () => {
    const list = entries();
    for (const [de, en] of [["gmbh-gruenden-schweiz", "setting-up-gmbh-switzerland"], ["einzelfirma-gruenden-schweiz", "setting-up-sole-proprietorship-switzerland"], ["lohnbuchhaltung-auslagern-kleinunternehmen", "payroll-outsourcing-small-businesses"], ["treuhaender-wechseln-schweiz", "changing-accounting-firm-switzerland"], ["jahresende-2026-checkliste-kmu", "year-end-2026-checklist-smes"], ["buchhaltung-selber-machen-oder-auslagern", "bookkeeping-in-house-or-outsourced"], ["gmbh-oder-einzelfirma", "gmbh-or-sole-proprietorship"], ["mwst-pflicht-schweiz", "vat-obligation-switzerland"], ["aufbewahrungspflicht-geschaeftsunterlagen", "retention-period-business-records"]]) {
      const german = list.find((entry) => entry.path === `/ratgeber/${de}`);
      const english = list.find((entry) => entry.path === `/en/guides/${en}`);
      assert.ok(german);
      assert.ok(english);
      assert.equal(german.alternates?.["en"], english.path);
      assert.equal(english.alternates?.["de"], german.path);
      assert.equal(list.some((entry) => entry.path === `/en/guides/${de}`), false);
    }
  });

  it("discovers newly added static routes but respects ancestor exclusions", () => {
    const root = createRootRoute({ staticData: { sitemap: false } });
    const page = createRoute({ getParentRoute: () => root, path: "/new-page", staticData: { sitemap: true } });
    const privateParent = createRoute({ getParentRoute: () => root, path: "/private", staticData: { sitemap: "exclude-subtree" } });
    const child = createRoute({ getParentRoute: () => privateParent, path: "child", staticData: { sitemap: true } });
    const router = createRouter({ routeTree: root.addChildren([page, privateParent.addChildren([child])]), history: createMemoryHistory({ initialEntries: ["/"] }) });
    assert.deepEqual(sitemapStaticPaths(router), ["/new-page"]);
  });

  it("escapes XML and rejects unsafe paths", () => {
    assert.ok(sitemapXML(SITE, [{ path: "/a&b" }]).includes("a&amp;b"));
    assert.throws(() => sitemapXML(SITE, [{ path: "//external.example" }]));
    assert.throws(() => sitemapXML(SITE, [{ path: "/page?secret=value" }]));
  });
});