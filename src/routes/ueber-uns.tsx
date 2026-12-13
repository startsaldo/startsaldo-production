import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/about-page";
import { aboutHead, aboutPaths } from "@/components/about-copy";

export const Route = createFileRoute("/ueber-uns")({
  staticData: { sitemap: true, sitemapAlternates: aboutPaths },
  head: () => aboutHead("de"),
  component: () => <AboutPage lang="de" />,
});