import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { SITE } from "@/components/service-pages";
import { siteSitemapEntries } from "@/lib/sitemap-content";
import { sitemapXML } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries = siteSitemapEntries(router);
        if (entries.length === 0) {
          return new Response("No public sitemap pages configured", { status: 503, headers: { "Cache-Control": "no-store" } });
        }
        return new Response(sitemapXML(SITE, entries), {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});