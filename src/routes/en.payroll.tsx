import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/payroll")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["lohnbuchhaltung"].de, en: servicePaths["lohnbuchhaltung"].en } },
  head: () => serviceHead("lohnbuchhaltung", "en"),
  component: () => <ServicePage lang="en" slug="lohnbuchhaltung" />,
});
