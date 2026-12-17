import { shareMeta } from "@/components/structured-data";
import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/booking-page";

export const Route = createFileRoute("/termin")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/termin", "en": "/en/appointment" } },
  head: () => ({
    meta: [
      { title: "Kostenloses Erstgespräch buchen | StartSaldo" },
      {
        name: "description",
        content:
          "Buchen Sie ein kostenloses, unverbindliches Erstgespräch mit StartSaldo – persönliche Finanz- und Lohnbuchhaltung für Schweizer KMU und Start-ups.",
      },
      { property: "og:title", content: "Kostenloses Erstgespräch | StartSaldo" },
      {
        property: "og:description",
        content: "Buchen Sie einen Termin für ein Erstgespräch – persönlich und unkompliziert.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.startsaldo.ch/termin" },
      ...shareMeta("de"),
    ],
    links: [
      { rel: "canonical", href: "https://www.startsaldo.ch/termin" },
      { rel: "alternate", hrefLang: "en", href: "https://www.startsaldo.ch/en/appointment" },
    ],
  }),
  component: () => <BookingPage lang="de" />,
});
