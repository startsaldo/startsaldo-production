import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/buchhaltung-zug")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["zug"].de, en: servicePaths["zug"].en } },
  head: () => serviceHead("zug", "de"),
  component: () => <ServicePage lang="de" slug="zug" />,
});
