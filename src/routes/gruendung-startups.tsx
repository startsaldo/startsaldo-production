import { createFileRoute } from "@tanstack/react-router";
import { ServicePage } from "@/components/service-page";
import { serviceHead, servicePaths } from "@/components/service-pages";

export const Route = createFileRoute("/gruendung-startups")({
  staticData: { sitemap: true, sitemapAlternates: { de: servicePaths["startups"].de, en: servicePaths["startups"].en } },
  head: () => serviceHead("startups", "de"),
  component: () => <ServicePage lang="de" slug="startups" />,
});
