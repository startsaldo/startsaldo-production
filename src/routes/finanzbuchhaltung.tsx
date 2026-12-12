import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/finanzbuchhaltung")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["finanzbuchhaltung"].de, en: servicePaths["finanzbuchhaltung"].en } },
  head: () => serviceHead("finanzbuchhaltung", "de"),
  component: () => <ServicePage lang="de" slug="finanzbuchhaltung" />,
});
