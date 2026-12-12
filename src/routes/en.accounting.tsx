import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/accounting")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["finanzbuchhaltung"].de, en: servicePaths["finanzbuchhaltung"].en } },
  head: () => serviceHead("finanzbuchhaltung", "en"),
  component: () => <ServicePage lang="en" slug="finanzbuchhaltung" />,
});
