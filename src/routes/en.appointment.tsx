import { shareMeta } from "@/components/structured-data";
import { createFileRoute } from "@tanstack/react-router";
import { BookingPage } from "@/components/booking-page";

export const Route = createFileRoute("/en/appointment")({
  staticData: { sitemap: true, sitemapAlternates: { "de": "/termin", "en": "/en/appointment" } },
  head: () => ({
    meta: [
      { title: "Book a free initial consultation | StartSaldo" },
      {
        name: "description",
        content:
          "Choose a time for a free initial consultation with StartSaldo – personal accounting and payroll for Swiss SMEs and start-ups.",
      },
      { property: "og:title", content: "Free initial consultation | StartSaldo" },
      {
        property: "og:description",
        content: "Book a time for an initial consultation – personal and straightforward.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.startsaldo.ch/en/appointment" },
      ...shareMeta("en"),
    ],
    links: [
      { rel: "canonical", href: "https://www.startsaldo.ch/en/appointment" },
      { rel: "alternate", hrefLang: "de", href: "https://www.startsaldo.ch/termin" },
    ],
  }),
  component: () => <BookingPage lang="en" />,
});
