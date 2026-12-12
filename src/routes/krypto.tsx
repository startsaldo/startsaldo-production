import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/krypto")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["krypto"].de, en: servicePaths["krypto"].en } },
  head: () => serviceHead("krypto", "de"),
  component: () => <ServicePage lang="de" slug="krypto" />,
});
