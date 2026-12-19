import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { allFaqItems, faqCategories, homeFaq, homeFaqIds } from "./faq-data";

describe("Central FAQ data", () => {
  it("holds 25 uniquely identified questions in four categories, complete in both languages", () => {
    const items = allFaqItems();
    assert.equal(faqCategories.length, 4);
    assert.equal(items.length, 25);
    assert.equal(new Set(items.map((i) => i.id)).size, 25);
    for (const item of items) for (const lang of ["de", "en"] as const) {
      assert.ok(item[lang].q.endsWith("?"), item.id);
      assert.ok(item[lang].a.length > 0 && item[lang].a.every((p) => p.trim().length > 0), item.id);
    }
    assert.equal(JSON.stringify(items).includes("ß"), false);
  });

  it("shows the five chosen questions on the home page from the same data", () => {
    assert.deepEqual(homeFaq("de").map((i) => i.q), [
      "Was kostet die Buchhaltung bei StartSaldo?",
      "Kann ich meinen Treuhänder auch unter dem Jahr wechseln?",
      "Kann ich auch nur einen Teil meiner Buchhaltung auslagern?",
      "Was passiert, wenn meine bisherige Buchhaltung nicht aktuell oder unvollständig ist?",
      "Gibt es eine Mindestvertragslaufzeit oder Kündigungsfrist?",
    ]);
    assert.equal(homeFaq("en").length, homeFaqIds.length);
    const all = allFaqItems();
    for (const item of homeFaq("de")) assert.deepEqual(item.a, all.find((i) => i.id === item.id)?.de.a);
  });

  it("limits document access to Audelia and Sarah and promises reports on request, not permanent access", () => {
    const all = allFaqItems();
    const access = all.find((i) => i.id === "zugriff-unterlagen");
    const figures = all.find((i) => i.id === "zugriff-zahlen");
    assert.ok(access && figures);
    assert.ok(access.de.a.join(" ").includes("auf Audelia und Sarah beschränkt"));
    assert.ok(access.de.a.join(" ").includes("Daniel"));
    assert.ok(access.en.a.join(" ").includes("limited to Audelia and Sarah"));
    assert.ok(access.en.a.join(" ").includes("Daniel"));
    assert.equal(figures.de.q.includes("jederzeit"), false);
    assert.equal(figures.en.q.includes("at any time"), false);
    assert.ok(figures.de.a.join(" ").includes("auf Anfrage"));
  });

  it("recommends Proton Drive for documents while still allowing email", () => {
    const item = allFaqItems().find((i) => i.id === "belege-uebermitteln");
    assert.ok(item);
    for (const lang of ["de", "en"] as const) {
      const text = item[lang].a.join(" ");
      assert.ok(text.includes("Proton Drive"));
      assert.ok(/E-Mail|email/.test(text));
    }
  });
});
