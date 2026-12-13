import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/about-page";
import { aboutHead, aboutPaths } from "@/components/about-copy";

export const Route = createFileRoute("/en/about-us")({
  staticData: { sitemap: true, sitemapAlternates: aboutPaths },
  head: () => aboutHead("en"),
  component: () => <AboutPage lang="en" />,
});