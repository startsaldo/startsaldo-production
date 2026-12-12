import { createFileRoute } from "@tanstack/react-router";
import { RatgeberIndex } from "@/components/ratgeber-page";
import { SITE } from "@/components/service-pages";

const title = "Ratgeber Buchhaltung, MWST & Gründung | StartSaldo";
const desc = "Fachbeiträge für Schweizer KMU und Start-ups: Gründung, Buchhaltung, Lohn und Mehrwertsteuer verständlich erklärt.";

export const Route = createFileRoute("/ratgeber/")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/ratgeber", "en": "/en/guides", "x-default": "/ratgeber" } },
  head: () => ({
    meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "website" }, { property: "og:url", content: SITE + "/ratgeber" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: SITE + "/ratgeber" },
      { rel: "alternate", hrefLang: "de", href: SITE + "/ratgeber" },
      { rel: "alternate", hrefLang: "en", href: SITE + "/en/guides" },
      { rel: "alternate", hrefLang: "x-default", href: SITE + "/ratgeber" },
    ],
  }),
  component: () => <RatgeberIndex lang="de" />,
});
