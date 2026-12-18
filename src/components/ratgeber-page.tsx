import { serviceOrder, services, servicePaths, type ServiceSlug } from "@/components/service-pages";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { SiteFooter, SiteHeader } from "@/components/site-nav";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { aboutPaths } from "@/components/about-copy";
import { articleAuthor, articleBySlug, guideAuthors, newerEdition, overviewArticles, localize, yearEndSlug, yearEndYear, type Article, type ArticleBlock, type GuideLang } from "@/components/ratgeber";
import { softHyphenate } from "@/lib/hyphenate";
import audeliaPhoto from "@/assets/audelia-photo.webp";
import sarahPhoto from "@/assets/sarah-photo.webp";
import danielPhoto from "@/assets/daniel-photo.webp";

const t = {
  de: { h: "Ratgeber", acc: "für KMU und Start-ups", sub: "Klare Antworten auf häufige Fragen zu Gründung, Buchhaltung, Lohn und MWST in der Schweiz.", more: "Weiterlesen", back: "← Ratgeber", note: "Dieser Beitrag gibt einen allgemeinen Überblick und ersetzt keine individuelle Beratung.", q: "Fragen zu Ihrer Situation?", cta: "Kostenloses Erstgespräch", summary: "Kurz gesagt", locale: "de-CH" },
  en: { h: "Guides", acc: "for SMEs and start-ups", sub: "Clear answers to common questions on company formation, accounting, payroll and VAT in Switzerland.", more: "Read more", back: "← Guides", note: "This article gives a general overview and does not replace individual advice.", q: "Questions about your situation?", cta: "Free initial consultation", summary: "In short", locale: "en-GB" },
};

const indexCopy = {
  de: {
    articles: "Alle Ratgeber",
    teamTitle: "Wer steht hinter unseren Ratgebern?",
    teamIntro: "Audelia, Sarah und Daniel erstellen unsere Beiträge und verantworten deren fachliche Inhalte. Jede Person bringt ihre praktische Erfahrung aus ihrem Fachbereich ein.",
    contactTitle: "Fragen oder ein Themenwunsch?",
    contactText: "Ihre Frage wurde nicht beantwortet? Schreiben Sie uns gerne. Oder besprechen Sie Ihr Anliegen in einem kostenlosen Erstgespräch mit uns.",
    email: "E-Mail schreiben",
  },
  en: {
    articles: "All guides",
    teamTitle: "Who is behind our guides?",
    teamIntro: "Audelia, Sarah and Daniel write our guides and are responsible for their specialist content. Each person contributes practical experience from their own field.",
    contactTitle: "Questions or a topic suggestion?",
    contactText: "Didn’t find the answer you were looking for? Feel free to write to us, or discuss your situation with us in a free initial consultation.",
    email: "Write an email",
  },
};

const guideTeam = [
  {
    name: "Audelia Babbev-Pittet",
    photo: audeliaPhoto,
    de: { role: "Gründerin & Finanzbuchhalterin", text: "Sie betreut Finanzbuchhaltung, Firmengründungen und Steuererklärungen und arbeitet seit 2015 im Finanz- und Kryptobereich." },
    en: { role: "Founder & financial accountant", text: "She handles financial accounting, company formations and tax returns, and has worked in finance and crypto since 2015." },
  },
  {
    name: "Sarah Mogel",
    photo: sarahPhoto,
    de: { role: "Gründerin & Spezialistin für Payroll und Sozialversicherungen", text: "Sie arbeitet seit 2002 in der Lohn- und Finanzbuchhaltung und bringt ihre Erfahrung zu Lohn, Sozialversicherungen und Vorsorge ein." },
    en: { role: "Founder & payroll specialist and social insurance specialist", text: "She has worked in payroll and financial accounting since 2002 and contributes her experience in payroll, social insurance and pensions." },
  },
  {
    name: "Daniel Babbev",
    photo: danielPhoto,
    de: { role: "Gründer und General Manager", text: "Er verantwortet die Organisation und Weiterentwicklung von StartSaldo und ist unser Spezialist für Krypto und IT." },
    en: { role: "Founder and General Manager", text: "He is responsible for organisation and ongoing development at StartSaldo and is our crypto and IT specialist." },
  },
] as const;

export function RatgeberIndex({ lang }: { lang: GuideLang }) {
  const c = t[lang];
  const ic = indexCopy[lang];
  return (
    <main className="bg-background text-foreground">
      <SiteHeader lang={lang} altTo={lang === "de" ? "/en/guides" : "/ratgeber"} />
      <section className="section-pad bg-band-surface text-band-foreground">
        <div className="section-shell max-w-[900px] text-center">
          <h1 className="hero-reveal hero-reveal-1 heading-xl">{c.h}<span className="block text-band-accent">{c.acc}</span></h1>
          <p className="hero-reveal hero-reveal-2 mx-auto mt-6 max-w-[640px] text-base leading-7 text-band-foreground/75 md:text-[18px]">{c.sub}</p>
        </div>
      </section>
      <section aria-labelledby="guide-team-title" className="section-pad bg-card">
        <div className="section-shell">
          <Reveal>
            <div className="mx-auto max-w-[760px] text-center">
              <h2 id="guide-team-title" className="heading-lg">{ic.teamTitle}</h2>
              <p className="mt-5 text-base leading-7 text-muted-foreground md:text-[18px]">{ic.teamIntro}</p>
            </div>
          </Reveal>
          <div className="mt-10 grid items-stretch gap-4 md:grid-cols-3 md:gap-5 lg:mt-12">
            {guideTeam.map((person, i) => (
              <Reveal key={person.name} delay={i * 80} className="h-full">
                <article className="grid h-full grid-cols-[104px_minmax(0,1fr)] gap-4 rounded-[20px] bg-sage-soft p-4 md:block md:p-6">
                  <img src={person.photo} alt={person.name} width={1145} height={1374} loading="lazy" decoding="async" className="aspect-square w-full self-start rounded-[12px] object-cover object-top md:rounded-[16px]" />
                  <div className="min-w-0">
                    <h3 className="break-words text-[20px] font-semibold leading-tight md:mt-5 md:text-[24px]">{person.name}</h3>
                    <p className="mt-1 text-sm font-semibold leading-5 text-primary md:mt-2 md:text-[15px] md:leading-6">{person[lang].role}</p>
                  </div>
                  <p className="col-span-2 mt-1 text-[15px] leading-6 text-muted-foreground md:col-span-1 md:mt-4">{person[lang].text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section aria-label={ic.articles} className="section-pad bg-sage-soft">
        <div className="section-shell grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {overviewArticles(lang).map((raw, i) => {
            const a = localize(raw, lang);
            const cls = "flex h-full flex-col rounded-[20px] bg-card p-6 transition-colors hover:bg-sage md:rounded-[24px] md:p-8";
            const inner = (<>
              <span className="self-start rounded-md bg-warm-soft px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-warm-accent">{a.category}</span>
              <h2 className="mt-3 text-[22px] font-semibold leading-tight">{a.title}</h2>
              <p className="mt-3 flex-1 text-[15px] leading-6 text-muted-foreground">{a.desc}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">{c.more}<ArrowRight className="size-4" /></span>
            </>);
            return (
              <Reveal key={a.slug} delay={i * 80} className="h-full">
                {lang === "de"
                  ? <Link to="/ratgeber/$slug" params={{ slug: a.slug }} className={cls}>{inner}</Link>
                  : <Link to="/en/guides/$slug" params={{ slug: a.slug }} className={cls}>{inner}</Link>}
              </Reveal>
            );
          })}
        </div>
      </section>
      <section aria-labelledby="guide-contact-title" className="section-pad bg-card">
        <Reveal className="section-shell max-w-[760px] text-center">
          <h2 id="guide-contact-title" className="heading-lg">{ic.contactTitle}</h2>
          <p className="mx-auto mt-5 max-w-[650px] text-base leading-7 text-muted-foreground md:text-[18px]">{ic.contactText}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild className="h-auto min-h-11 max-w-full whitespace-normal bg-primary px-5 py-3 text-primary-foreground hover:bg-primary-hover">
              <a href="mailto:info@startsaldo.ch"><Mail aria-hidden="true" className="size-4 shrink-0" />{ic.email}</a>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-11 max-w-full whitespace-normal px-5 py-3">
              <Link to={lang === "de" ? "/termin" : "/en/appointment"}>{c.cta}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link>
            </Button>
          </div>
          <a href="mailto:info@startsaldo.ch" className="mt-5 inline-block break-all font-semibold text-primary underline-offset-4 hover:underline">info@startsaldo.ch</a>
        </Reveal>
      </section>
      <SiteFooter lang={lang} />
    </main>
  );
}

/** Service pages linked from each article (internal linking for search). */
const relatedServices: Record<string, ServiceSlug[]> = {
  "gmbh-gruenden-schweiz": ["startups", "gmbh", "finanzbuchhaltung", "lohnbuchhaltung"],
  "einzelfirma-gruenden-schweiz": ["startups", "einzelfirma", "finanzbuchhaltung", "steuern"],
  "lohnbuchhaltung-auslagern-kleinunternehmen": ["lohnbuchhaltung", "finanzbuchhaltung"],
  "treuhaender-wechseln-schweiz": ["finanzbuchhaltung", "lohnbuchhaltung", "jahresabschluss", "mwst", "steuern"],
  "jahresende-2026-checkliste-kmu": ["finanzbuchhaltung", "jahresabschluss", "lohnbuchhaltung", "mwst", "steuern"],
  "buchhaltung-selber-machen-oder-auslagern": ["finanzbuchhaltung", "jahresabschluss", "mwst", "lohnbuchhaltung", "startups"],
  "treuhaender-kosten-gmbh-schweiz": ["gmbh", "finanzbuchhaltung", "jahresabschluss", "mwst", "lohnbuchhaltung"],
  "gmbh-oder-einzelfirma": ["gmbh", "einzelfirma", "startups", "steuern"],
  "mwst-pflicht-schweiz": ["mwst", "finanzbuchhaltung", "einzelfirma"],
  "aufbewahrungspflicht-geschaeftsunterlagen": ["finanzbuchhaltung", "jahresabschluss"],
};

const contentLinkClass = "warm-link font-medium text-primary underline decoration-primary/30 underline-offset-4";

function ContentLink({ href, children, lang }: { href: string; children: ReactNode; lang: GuideLang }) {
  const path = href.replace("https://www.startsaldo.ch", "");
  const service = serviceOrder.find((sv) => servicePaths[sv].de === path);
  if (service) return <Link to={servicePaths[service][lang]} className={contentLinkClass}>{children}</Link>;
  if (path === "/termin") return <Link to={lang === "de" ? "/termin" : "/en/appointment"} className={contentLinkClass}>{children}</Link>;
  const guide = path.match(/^\/ratgeber\/([^/]+)$/);
  if (guide?.[1]) {
    const slug = guide[1];
    const article = articleBySlug(slug);
    return lang === "en" && article?.en
      ? <Link to="/en/guides/$slug" params={{ slug: localize(article, "en").slug }} className={contentLinkClass}>{children}</Link>
      : <Link to="/ratgeber/$slug" params={{ slug }} className={contentLinkClass}>{children}</Link>;
  }
  return <a href={href} target="_blank" rel="noopener noreferrer" className={contentLinkClass}>{children}</a>;
}

/** Render the supplied article's simple inline Markdown without injecting HTML. */
function InlineText({ text, lang }: { text: string; lang: GuideLang }): ReactNode {
  return text.split(/(\*\*[\s\S]+?\*\*|\*[^*]+?\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={i} className="font-semibold text-foreground"><InlineText text={part.slice(2, -2)} lang={lang} /></strong>;
    if (part.startsWith("*") && part.endsWith("*")) return <em key={i}><InlineText text={part.slice(1, -1)} lang={lang} /></em>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <ContentLink key={i} href={link[2] ?? ""} lang={lang}>{link[1]}</ContentLink>;
    return part;
  });
}

export function ArticleBlocks({ blocks, lang, compact = false }: { blocks: ArticleBlock[]; lang: GuideLang; compact?: boolean }) {
  return (
    <div className="mt-4 space-y-4">
      {blocks.map((block, i) => {
        if (block.type === "paragraph") {
          const secondary = block.text.startsWith("*Quelle:") || block.text.startsWith("*Hinweis:") || block.text.startsWith("*Stand:") || block.text.startsWith("*Last updated:");
          return <p key={i} className={`${secondary || compact ? "text-sm text-muted-foreground" : "text-[16px] text-foreground/85"} leading-7`}><InlineText text={block.text} lang={lang} /></p>;
        }
        if (block.type === "table") {
          const twoColumns = block.headers.length === 2;
          // Long column titles do not fit the narrow label column on phones, so label and value stack instead.
          const stacked = twoColumns || block.headers.some((header) => header.length > 24);
          const cellPadding = twoColumns ? "px-4 py-3.5 sm:px-5 sm:py-4" : "px-3 py-3.5 sm:px-4 sm:py-4";
          return (
            <div key={i} className="overflow-hidden rounded-[20px] border border-border bg-card pt-0">
              <div role="group" aria-label={block.label} className="divide-y divide-border sm:hidden">
                {block.rows.map((row, rowIndex) => (
                  <dl key={row[0] ?? rowIndex} className="space-y-3 px-4 py-5 text-[14px] leading-6">
                    {row.map((cell, cellIndex) => (
                      <div key={cellIndex} className={stacked ? "space-y-1.5" : "grid grid-cols-[92px_minmax(0,1fr)] gap-3"}>
                        <dt className="font-semibold text-primary">{block.headers[cellIndex]}</dt>
                        <dd className={`min-w-0 break-words ${twoColumns && cellIndex > 0 ? "font-semibold text-foreground" : "text-foreground/85"}`}>{softHyphenate(cell)}</dd>
                      </div>
                    ))}
                  </dl>
                ))}
              </div>
              <table aria-label={block.label} className="hidden w-full table-fixed border-collapse text-left text-[13px] leading-6 sm:table sm:text-[14px]">
                <colgroup>{block.headers.map((header, index) => <col key={header} className={index === 0 ? (twoColumns ? "w-[58%]" : "w-[28%]") : undefined} />)}</colgroup>
                <thead className="bg-sage-soft text-primary">
                  <tr>{block.headers.map((header) => <th key={header} scope="col" className={`${cellPadding} break-words font-semibold`}>{softHyphenate(header)}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {block.rows.map((row, rowIndex) => (
                    <tr key={row[0] ?? rowIndex}>
                      {row.map((cell, cellIndex) => cellIndex === 0
                        ? <th key={cellIndex} scope="row" className={`${cellPadding} break-words font-normal text-foreground/85`}>{softHyphenate(cell)}</th>
                        : <td key={cellIndex} className={`${cellPadding} break-words ${twoColumns ? "font-semibold text-foreground" : "text-foreground/85"}`}>{softHyphenate(cell)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        if (block.type === "list") {
          if (block.variant === "numbered") {
            return (
              <ol key={i} className="space-y-3 rounded-[20px] bg-sage-soft p-5 md:p-6">
                {block.items.map((item, index) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-6">
                    <span aria-hidden="true" className="guide-number mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold">{index + 1}</span>
                    <span><InlineText text={item} lang={lang} /></span>
                  </li>
                ))}
              </ol>
            );
          }
          return (
            <ul key={i} className="space-y-3 rounded-[20px] bg-sage-soft p-5 md:p-6">
              {block.items.map((item) => <li key={item} className="flex gap-3 text-[15px] leading-6"><Check className="guide-check mt-1 size-4 shrink-0" strokeWidth={1.75} /><span><InlineText text={item} lang={lang} /></span></li>)}
            </ul>
          );
        }
        if (block.type === "faq") {
          return (
            <Accordion key={i} type="single" collapsible className="rounded-[20px] border border-border bg-sage-soft px-5 md:px-6">
              {block.items.map((item) => (
                <AccordionItem key={item.question} value={item.question} className="last:border-b-0">
                  <AccordionTrigger className="min-h-[68px] gap-4 text-left text-base hover:no-underline">{item.question}</AccordionTrigger>
                  <AccordionContent className="max-w-[620px] pb-6 text-[15px] leading-7 text-muted-foreground"><InlineText text={item.answer} lang={lang} /></AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          );
        }
        return (
          <Link key={i} to={lang === "de" ? block.to : "/en/appointment"} className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">
            {block.label}<ArrowRight className="size-4 shrink-0" />
          </Link>
        );
      })}
    </div>
  );
}

const authorPhotos = { audelia: audeliaPhoto, sarah: sarahPhoto, daniel: danielPhoto };

export function RatgeberArticle({ article, lang }: { article: Article; lang: GuideLang }) {
  const c = t[lang];
  const a = localize(article, lang);
  const date = new Date(a.date).toLocaleDateString(c.locale, { day: "numeric", month: "long", year: "numeric" });
  const newer = newerEdition(article);
  const newerLocal = newer ? localize(newer, lang) : undefined;
  const related = relatedServices[yearEndYear(article.slug) ? yearEndSlug(2026) : article.slug] ?? [];
  const authorId = articleAuthor(article);
  const author = guideAuthors[authorId];
  const altTo = lang === "de" ? (article.en ? `/en/guides/${localize(article, "en").slug}` : "/en/guides") : `/ratgeber/${article.slug}`;
  return (
    <main className="bg-background text-foreground">
      <SiteHeader lang={lang} altTo={altTo} />
      <section className="section-pad bg-band-surface text-band-foreground">
        <div className="section-shell max-w-[820px]">
          <Link to={lang === "de" ? "/ratgeber" : "/en/guides"} className="text-sm text-band-foreground/70 hover:text-band-accent">{c.back}</Link>
          <div className="hero-reveal hero-reveal-1 mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold">
            <span className="uppercase tracking-wide text-band-accent">{a.category}</span>
            <time dateTime={a.date} className="guide-date rounded-md px-2.5 py-1.5">{date}</time>
          </div>
          <h1 className="hero-reveal hero-reveal-1 mt-3 heading-lg">{softHyphenate(a.title)}</h1>
          <p className="hero-reveal hero-reveal-2 mt-5 text-base leading-7 text-band-foreground/75 md:text-[18px]">{a.desc}</p>
        </div>
      </section>
      <article className="section-pad bg-card">
        <div className="section-shell max-w-[720px] space-y-10">
          {newerLocal && (
            <p className="rounded-[20px] bg-sage-soft p-5 text-[15px] leading-6 text-foreground/85 md:rounded-[24px] md:p-6">
              {lang === "de" ? "Dies ist eine frühere Ausgabe. Zur aktuellen Checkliste: " : "This is an earlier edition. Go to the current checklist: "}
              {lang === "de"
                ? <Link to="/ratgeber/$slug" params={{ slug: newerLocal.slug }} className={contentLinkClass}>{newerLocal.title}</Link>
                : <Link to="/en/guides/$slug" params={{ slug: newerLocal.slug }} className={contentLinkClass}>{newerLocal.title}</Link>}
            </p>
          )}
          <Reveal><section aria-labelledby="article-summary" className="rounded-[20px] border border-border bg-sage-soft p-5 md:rounded-[24px] md:p-7">
            <h2 id="article-summary" className="text-xs font-semibold uppercase tracking-wide text-primary">{c.summary}</h2>
            <div className="mt-3 space-y-4">{a.lead.map((p) => <p key={p} className="text-[16px] leading-7 text-foreground/85 md:text-[17px]"><InlineText text={p} lang={lang} /></p>)}</div>
          </section></Reveal>
          {a.sections.map((s, sectionIndex) => {
            const isSources = sectionIndex === a.sections.length - 1;
            return (
              <section key={s.h} className={isSources ? "border-t border-border pt-8" : undefined}>
                <Reveal>
                  <h2 className={isSources ? "text-[20px] font-semibold md:text-[22px]" : "text-[24px] font-semibold md:text-[28px]"}>{s.h}</h2>
                  {s.blocks ? <ArticleBlocks blocks={s.blocks} lang={lang} compact={isSources} /> : s.p.map((p) => <p key={p} className="mt-4 text-[16px] leading-7 text-foreground/85">{p}</p>)}
                </Reveal>
              </section>
            );
          })}
          {a.defaultNote !== false && <Reveal><p className="text-sm text-muted-foreground">{c.note}</p></Reveal>}
          <Reveal><aside aria-labelledby="article-author" className="grid grid-cols-[72px_minmax(0,1fr)] gap-x-4 gap-y-3 rounded-[20px] bg-sage-soft p-5 sm:grid-cols-[104px_minmax(0,1fr)] sm:gap-x-6 md:rounded-[24px] md:p-7">
            <img src={authorPhotos[authorId]} alt={author.fullName} width={1145} height={1374} loading="lazy" decoding="async" className="aspect-square w-full self-start rounded-[12px] object-cover object-top md:rounded-[16px]" />
            <div className="min-w-0 self-center sm:self-start">
              <p className="text-xs font-semibold uppercase tracking-wide text-primary">{author[lang].label}</p>
              <h2 id="article-author" className="mt-1.5 text-[18px] font-semibold leading-snug md:text-[20px]">{author.name} – {author[lang].field}</h2>
            </div>
            <div className="col-span-2 sm:col-span-1 sm:col-start-2">
              <p className="text-[15px] leading-6 text-foreground/85">{author[lang].text}</p>
              <Link to={aboutPaths[lang]} hash={authorId} className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline">{author[lang].more}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link>
            </div>
          </aside></Reveal>
          {related.length > 0 && (
            <Reveal><nav aria-label={lang === "de" ? "Passende Leistungen" : "Related services"} className="border-t border-border pt-6 text-[15px]">
              <p className="font-semibold">{lang === "de" ? "Passende Leistungen von StartSaldo:" : "Related StartSaldo services:"}</p>
              <ul className="mt-2 space-y-1.5">
                {related.map((sv) => <li key={sv}><Link to={servicePaths[sv][lang]} className="text-primary underline-offset-4 hover:underline">{services[sv][lang].menu}</Link></li>)}
              </ul>
            </nav></Reveal>
          )}
        </div>
      </article>
      <section className="section-pad bg-sage-soft">
        <Reveal className="section-shell max-w-[720px] text-center">
          <h2 className="heading-lg">{c.q}</h2>
          <Button asChild className="mt-8 h-auto min-h-11 max-w-full whitespace-normal bg-primary px-5 py-3 text-primary-foreground hover:bg-primary-hover">
            <Link to={lang === "de" ? "/termin" : "/en/appointment"}>{a.cta ?? c.cta}<ArrowRight className="size-4" /></Link>
          </Button>
        </Reveal>
      </section>
      <SiteFooter lang={lang} />
    </main>
  );
}
