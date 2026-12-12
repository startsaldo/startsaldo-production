import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/buchhaltung-ausserschwyz")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["hoefe"].de, en: servicePaths["hoefe"].en } },
  head: () => serviceHead("hoefe", "de"),
  component: () => <ServicePage lang="de" slug="hoefe" />,
});
