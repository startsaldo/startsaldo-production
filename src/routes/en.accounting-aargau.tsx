import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, SITE, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/accounting-aargau")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["aargau"].de, en: servicePaths["aargau"].en } },
  head: () => {
    const head = serviceHead("aargau", "en");
    return { ...head, links: [...head.links,
      { rel: "alternate", hrefLang: "en", href: SITE + "/en/accounting-aargau" },
      { rel: "alternate", hrefLang: "x-default", href: SITE + "/buchhaltung-aargau" },
    ] };
  },
  component: () => <ServicePage lang="en" slug="aargau" />,
});
