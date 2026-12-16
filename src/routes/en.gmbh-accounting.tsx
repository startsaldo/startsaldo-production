import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/gmbh-accounting")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths.gmbh.de, en: servicePaths.gmbh.en, "x-default": servicePaths.gmbh.de } },
  head: () => serviceHead("gmbh", "en"),
  component: () => <ServicePage lang="en" slug="gmbh" />,
});
