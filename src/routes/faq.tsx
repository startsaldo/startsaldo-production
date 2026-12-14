import { createFileRoute } from "@tanstack/react-router";
import { FaqPage } from "@/components/faq-page";
import { faqHead, faqPaths } from "@/components/faq-data";

export const Route = createFileRoute("/faq")({
  staticData: { sitemap: true, sitemapAlternates: faqPaths },
  head: () => faqHead("de"),
  component: () => <FaqPage lang="de" />,
});
