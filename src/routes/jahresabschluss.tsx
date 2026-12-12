import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/jahresabschluss")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["jahresabschluss"].de, en: servicePaths["jahresabschluss"].en } },
  head: () => serviceHead("jahresabschluss", "de"),
  component: () => <ServicePage lang="de" slug="jahresabschluss" />,
});
