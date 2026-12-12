import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/mwst")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["mwst"].de, en: servicePaths["mwst"].en } },
  head: () => serviceHead("mwst", "de"),
  component: () => <ServicePage lang="de" slug="mwst" />,
});
