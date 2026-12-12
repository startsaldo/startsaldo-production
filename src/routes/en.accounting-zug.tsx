import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/accounting-zug")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["zug"].de, en: servicePaths["zug"].en } },
  head: () => serviceHead("zug", "en"),
  component: () => <ServicePage lang="en" slug="zug" />,
});
