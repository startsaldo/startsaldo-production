import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/lohnbuchhaltung")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["lohnbuchhaltung"].de, en: servicePaths["lohnbuchhaltung"].en } },
  head: () => serviceHead("lohnbuchhaltung", "de"),
  component: () => <ServicePage lang="de" slug="lohnbuchhaltung" />,
});
