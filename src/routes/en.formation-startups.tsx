import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/en/formation-startups")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["startups"].de, en: servicePaths["startups"].en } },
  head: () => serviceHead("startups", "en"),
  component: () => <ServicePage lang="en" slug="startups" />,
});
