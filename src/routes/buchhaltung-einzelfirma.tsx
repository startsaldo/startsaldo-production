import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/buchhaltung-einzelfirma")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths.einzelfirma.de, en: servicePaths.einzelfirma.en, "x-default": servicePaths.einzelfirma.de } },
  head: () => serviceHead("einzelfirma", "de"),
  component: () => <ServicePage lang="de" slug="einzelfirma" />,
});
