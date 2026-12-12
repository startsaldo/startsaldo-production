import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/annual-accounts")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["jahresabschluss"].de, en: servicePaths["jahresabschluss"].en } },
  head: () => serviceHead("jahresabschluss", "en"),
  component: () => <ServicePage lang="en" slug="jahresabschluss" />,
});
