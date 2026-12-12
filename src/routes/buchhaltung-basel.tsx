import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, SITE, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/buchhaltung-basel")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["basel"].de, en: servicePaths["basel"].en } },
  head: () => {
    const head = serviceHead("basel", "de");
    return { ...head, links: [...head.links,
      { rel: "alternate", hrefLang: "de", href: SITE + "/buchhaltung-basel" },
      { rel: "alternate", hrefLang: "x-default", href: SITE + "/buchhaltung-basel" },
    ] };
  },
  component: () => <ServicePage lang="de" slug="basel" />,
});
