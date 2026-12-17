import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { RatgeberArticle } from "@/components/ratgeber-page";
import { aboutPaths } from "@/components/about-copy";
import { articleAuthor, articleBySlug, guideAuthors, localize } from "@/components/ratgeber";
import { SITE } from "@/components/service-pages";

export const Route = createFileRoute("/en/guides/$slug")({
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const a = articleBySlug(params.slug, "en");
    if (!a) throw notFound();
    // Former German-language addresses of English guides redirect permanently to the English address.
    const slug = localize(a, "en").slug;
    if (slug !== params.slug) throw redirect({ to: "/en/guides/$slug", params: { slug }, statusCode: 301 });
    return a;
  },
  head: ({ loaderData: raw, params }) => {
    if (!raw) return { meta: [{ title: "Article not found | StartSaldo" }, { name: "robots", content: "noindex" }] };
    const a = localize(raw, "en");
    const url = `${SITE}/en/guides/${params.slug}`;
    const alt = `${SITE}/ratgeber/${raw.slug}`;
    return {
      meta: [
        { title: a.seoTitle ?? `${a.title} | StartSaldo` }, { name: "description", content: a.metaDescription ?? a.desc },
        { property: "og:title", content: a.title }, { property: "og:description", content: a.metaDescription ?? a.desc },
        { property: "og:type", content: "article" }, { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "alternate", hrefLang: "de", href: alt },
        { rel: "alternate", hrefLang: "en", href: url },
        { rel: "alternate", hrefLang: "x-default", href: alt },
      ],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            { "@type": "Article", headline: a.title, description: a.desc, datePublished: a.date, dateModified: a.date, inLanguage: "en", mainEntityOfPage: url, author: { "@type": "Person", name: guideAuthors[articleAuthor(raw)].fullName, url: SITE + aboutPaths.en }, publisher: { "@type": "Organization", name: "StartSaldo", url: SITE + "/" } },
            { "@type": "BreadcrumbList", itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: SITE + "/en" },
              { "@type": "ListItem", position: 2, name: "Guides", item: SITE + "/en/guides" },
              { "@type": "ListItem", position: 3, name: a.title, item: url },
            ] },
          ],
        }),
      }],
    };
  },
  component: () => <RatgeberArticle article={Route.useLoaderData()} lang="en" />,
});
