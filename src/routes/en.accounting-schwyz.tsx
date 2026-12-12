import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/accounting-schwyz")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["schwyz"].de, en: servicePaths["schwyz"].en } },
  head: () => serviceHead("schwyz", "en"),
  component: () => <ServicePage lang="en" slug="schwyz" />,
});
