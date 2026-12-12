import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/legal-page";

export const Route = createFileRoute("/datenschutz")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/datenschutz", "en": "/en/privacy" } },
  head: () => legalHead("privacy", "de"),
  component: () => <LegalPage kind="privacy" lang="de" />,
});
