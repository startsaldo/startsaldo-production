import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { businessJsonLd, shareMeta } from "@/components/structured-data";

export const Route = createFileRoute("/en/")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/", "en": "/en" } },
  head: () => ({
    meta: [
      { title: "Accounting & Fiduciary Services for Swiss SMEs | StartSaldo" },
      { name: "description", content: "Accounting, payroll, VAT and annual accounts for SMEs – sole proprietors, GmbHs and start-ups. Personally handled across Switzerland. Free consultation." },
      { property: "og:title", content: "Accounting & Fiduciary Services for Swiss SMEs | StartSaldo" },
      { property: "og:description", content: "Accounting, payroll, VAT and annual accounts for SMEs – sole proprietors, GmbHs and start-ups. Personally handled across Switzerland." },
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
