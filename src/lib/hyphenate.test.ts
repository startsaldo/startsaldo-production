import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { softHyphenate } from "./hyphenate";

describe("softHyphenate", () => {
  it("adds compound soft hyphens to long German and English terms", () => {
    assert.equal(
      softHyphenate("Jahresabschluss und Unternehmenssteuererklärung"),
      "Jahres\u00ADabschluss und Unternehmens\u00ADsteuer\u00ADerklärung",
    );
    assert.equal(softHyphenate("Datenschutzerklärung"), "Datenschutz\u00ADerklärung");
    assert.equal(softHyphenate("Unterschriftenbeglaubigung"), "Unterschriften\u00ADbeglaubigung");
    assert.equal(softHyphenate("Zeichnungsberechtigungseinträge"), "Zeichnungs\u00ADberechtigungs\u00ADeinträge");
    assert.equal(softHyphenate("Processing cryptocurrencies cleanly"), "Processing crypto\u00ADcurrencies cleanly");
  });

  it("leaves ordinary words untouched so they are never unnecessarily hyphenated", () => {
    const plain = "Persönliche Betreuung, digitale Zusammenarbeit für KMU und Start-ups.";
    assert.equal(softHyphenate(plain), plain);
  });
});