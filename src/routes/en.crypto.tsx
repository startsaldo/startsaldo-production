import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/crypto")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["krypto"].de, en: servicePaths["krypto"].en } },
  head: () => serviceHead("krypto", "en"),
  component: () => <ServicePage lang="en" slug="krypto" />,
});
