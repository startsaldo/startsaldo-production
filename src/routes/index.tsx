import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/home-page";
import { businessJsonLd, shareMeta } from "@/components/structured-data";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/", "en": "/en" } },
  head: () => ({
    meta: [
      { title: "Buchhaltung & Treuhand für Schweizer KMU | StartSaldo" },
      { name: "description", content: "Finanz- und Lohnbuchhaltung, MWST und Jahresabschluss für KMU – Einzelfirmen, GmbHs und Start-ups. Persönlich betreut in der ganzen Schweiz. Erstgespräch kostenlos." },
      { property: "og:title", content: "Buchhaltung & Treuhand für Schweizer KMU | StartSaldo" },
      { property: "og:description", content: "Finanz- und Lohnbuchhaltung, MWST und Jahresabschluss für KMU – Einzelfirmen, GmbHs und Start-ups. Persönlich betreut in der ganzen Schweiz." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.startsaldo.ch/" },
      ...shareMeta("de"),
    ],
    links: [
      { rel: "canonical", href: "https://www.startsaldo.ch/" },
      { rel: "alternate", hrefLang: "de", href: "https://www.startsaldo.ch/" },
      { rel: "alternate", hrefLang: "en", href: "https://www.startsaldo.ch/en" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.startsaldo.ch/" },
    ],
    scripts: [businessJsonLd("de")],
  }),
  component: () => <HomePage lang="de" />,
});
