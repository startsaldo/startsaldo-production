import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/accounting-lucerne")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["luzern"].de, en: servicePaths["luzern"].en } },
  head: () => {
    const head = serviceHead("luzern", "en");
    return { ...head, links: [...head.links,
      { rel: "alternate", hrefLang: "en", href: "https://www.startsaldo.ch/en/accounting-lucerne" },
      { rel: "alternate", hrefLang: "x-default", href: "https://www.startsaldo.ch/buchhaltung-luzern" },
    ] };
  },
  component: () => <ServicePage lang="en" slug="luzern" />,
});
