import { createFileRoute } from "@tanstack/react-router";
import { LegalPage, legalHead } from "@/components/legal-page";

export const Route = createFileRoute("/en/privacy")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/datenschutz", "en": "/en/privacy" } },
  head: () => legalHead("privacy", "en"),
  component: () => <LegalPage kind="privacy" lang="en" />,
});
