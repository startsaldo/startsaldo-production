import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/tax")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["steuern"].de, en: servicePaths["steuern"].en } },
  head: () => serviceHead("steuern", "en"),
  component: () => <ServicePage lang="en" slug="steuern" />,
});
