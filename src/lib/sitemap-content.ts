import type { getRouter } from "@/router";
import { articlesForLang, localize } from "@/components/ratgeber";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, type SitemapEntry } from "./sitemap";

/** Canonical paths omit trailing slashes except for the home page. */
const canonicalPath = (path: string) => path === "/" ? path : path.replace(/\/$/, "");

export function siteSitemapEntries(router: ReturnType<typeof getRouter>): SitemapEntry[] {
  const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => {
    const route = Object.values(router.routesById).find((route) => isSitemapRouteIncluded(route) && canonicalPath(route.fullPath) === canonicalPath(path));
    const alternates = route?.options.staticData?.sitemapAlternates;
    return { path: canonicalPath(path), ...(alternates ? { alternates } : {}) };
  });
  for (const lang of ["de", "en"] as const) {
    const routeId = lang === "de" ? "/ratgeber/$slug" : "/en/guides/$slug";
    if (!isSitemapRouteIncluded(router.routesById[routeId])) continue;
    for (const article of articlesForLang(lang)) {
      const location = router.buildLocation({ to: routeId, params: { slug: localize(article, lang).slug }, search: () => ({}), hash: "" });
      const path = sitemapPathForLocation(router, location, routeId);
      if (!path) throw new Error(`Cannot resolve public guide: ${article.slug}`);
      const alternates = article.en ? {
        de: `/ratgeber/${article.slug}`,
        en: `/en/guides/${localize(article, "en").slug}`,
        "x-default": `/ratgeber/${article.slug}`,
      } : undefined;
      entries.push({ path: canonicalPath(path), ...(alternates ? { alternates } : {}) });
    }
  }
  return entries.sort((a, b) => a.path.localeCompare(b.path));
}