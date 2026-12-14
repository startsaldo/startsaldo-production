import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/faq-page";
import { faqHead, faqPaths } from "@/components/faq-data";

export const Route = createFileRoute("/en/faq")({
  staticData: { sitemap: true, sitemapAlternates: faqPaths },
  head: () => faqHead("en"),
  component: () => <FaqPage lang="en" />,
});
