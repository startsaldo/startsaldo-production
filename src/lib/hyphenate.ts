const SHY = "\u00AD";

/** Compound break points (Duden Hauptfugen) for long words that can overflow narrow headings or tables. */
const COMPOUNDS: readonly [string, string][] = [
  ["Zeichnungsberechtigungseinträge", `Zeichnungs${SHY}berechtigungs${SHY}einträge`],
  ["Unternehmenssteuererklärung", `Unternehmens${SHY}steuer${SHY}erklärung`],
  ["Unterschriftenbeglaubigung", `Unterschriften${SHY}beglaubigung`],
  ["Kapitaleinzahlungskonto", `Kapital${SHY}einzahlungs${SHY}konto`],
  ["Personaladministration", `Personal${SHY}administration`],
  ["Gesellschaftsvermögen", `Gesellschafts${SHY}vermögen`],
  ["Buchhaltungsübergabe", `Buchhaltungs${SHY}übergabe`],
  ["Datenschutzerklärung", `Datenschutz${SHY}erklärung`],
  ["Sozialversicherungen", `Sozial${SHY}versicherungen`],
  ["Geschäftsunterlagen", `Geschäfts${SHY}unterlagen`],
  ["Unternehmenssteuern", `Unternehmens${SHY}steuern`],
  ["Dokumentenaustausch", `Dokumenten${SHY}austausch`],
  ["Vertragsbedingungen", `Vertrags${SHY}bedingungen`],
  ["Finanzbuchhaltung", `Finanz${SHY}buchhaltung`],
  ["Treuhänderwechsel", `Treuhänder${SHY}wechsel`],
  ["Auslandgeschäften", `Ausland${SHY}geschäften`],
  ["Abschlussarbeiten", `Abschluss${SHY}arbeiten`],
  ["Dokumentenablage", `Dokumenten${SHY}ablage`],
  ["Cryptocurrencies", `Crypto${SHY}currencies`],
  ["cryptocurrencies", `crypto${SHY}currencies`],
  ["Kryptowährungen", `Krypto${SHY}währungen`],
  ["Lohnbuchhaltung", `Lohn${SHY}buchhaltung`],
  ["Jahresabschluss", `Jahres${SHY}abschluss`],
  ["Steuererklärung", `Steuer${SHY}erklärung`],
  ["Jahresrechnung", `Jahres${SHY}rechnung`],
];

const PATTERN = new RegExp(COMPOUNDS.map(([word]) => word).join("|"), "g");
const MAP = new Map<string, string>(COMPOUNDS);

/** Inserts soft hyphens only into long compound words so browsers hyphenate with "-" only when a word cannot fit. */
export function softHyphenate(text: string): string {
  return text.replace(PATTERN, (match) => MAP.get(match) ?? match);
}