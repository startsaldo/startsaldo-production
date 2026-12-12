import { Outlet, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/en")({
  staticData: { sitemap: false, sitemapAlternates: { "de": "/", "en": "/en" } },
  component: () => <Outlet />,
});
