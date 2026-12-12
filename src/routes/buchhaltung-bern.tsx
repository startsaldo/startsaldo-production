import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, SITE, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/buchhaltung-bern")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["bern"].de, en: servicePaths["bern"].en } },
  head: () => {
    const head = serviceHead("bern", "de");
    return { ...head, links: [...head.links,
      { rel: "alternate", hrefLang: "de", href: SITE + "/buchhaltung-bern" },
      { rel: "alternate", hrefLang: "x-default", href: SITE + "/buchhaltung-bern" },
    ] };
  },
  component: () => <ServicePage lang="de" slug="bern" />,
});
