import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { businessJsonLd, shareMeta } from "@/components/structured-data";

export const Route = createFileRoute("/en/")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/", "en": "/en" } },
  head: () => ({
    meta: [
      { title: "Accountant & Fiduciary Services in Schwyz and Zug | StartSaldo" },
      { name: "description", content: "Accounting, payroll, VAT and annual accounts for SMEs – sole proprietors, GmbHs and start-ups. Personally handled from Rothenthurm, Schwyz. Free consultation." },
      { property: "og:title", content: "Accountant & Fiduciary Services in Schwyz and Zug | StartSaldo" },
      { property: "og:description", content: "Accounting, payroll, VAT and annual accounts for SMEs – sole proprietors, GmbHs and start-ups. Personally handled from Rothenthurm, Schwyz." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.startsaldo.ch/en" },
      ...shareMeta("en"),
    ],
    links: [
      { rel: "canonical", href: "https://www.startsaldo.ch/en" },
      { rel: "alternate", hrefLang: "de", href: "https://www.startsaldo.ch/" },
      { rel: "alternate", hrefLang: "en", href: "https://www.startsaldo.ch/en" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.startsaldo.ch/" },
    ],
    scripts: [businessJsonLd("en")],
  }),
  component: () => <HomePage lang="en" />,
});
