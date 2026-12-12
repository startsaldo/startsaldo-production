import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/buchhaltung-schwyz")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["schwyz"].de, en: servicePaths["schwyz"].en } },
  head: () => serviceHead("schwyz", "de"),
  component: () => <ServicePage lang="de" slug="schwyz" />,
});
