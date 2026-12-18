import { Link } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Check, Mail } from "lucide-react";
import type { Lang } from "@/components/home-copy";
import { Reveal } from "@/components/reveal";
import { audeliaYears, servicePaths, services, type Person, type ServiceSlug } from "@/components/service-pages";
import { SiteFooter, SiteHeader } from "@/components/site-nav";
import { articleBySlug, currentEditionSlug, localize } from "@/components/ratgeber";
import { ArticleBlocks } from "@/components/ratgeber-page";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import sarahPhoto from "@/assets/sarah-photo.webp";
import audeliaPhoto from "@/assets/audelia-photo.webp";
import danielPhoto from "@/assets/daniel-photo.webp";
import { GmbhSections } from "@/components/gmbh-sections";
import { softHyphenate } from "@/lib/hyphenate";

/** Ratgeber articles linked from each service/region page (internal linking for search). */
const guidePathSlug = (slug: string, lang: Lang) => {
  const article = articleBySlug(slug, lang);
  return article ? localize(article, lang).slug : slug;
};

const relatedGuides: Record<ServiceSlug, string[]> = {
  gmbh: ["gmbh-gruenden-schweiz", "gmbh-oder-einzelfirma", "mwst-pflicht-schweiz", "treuhaender-wechseln-schweiz"],
  einzelfirma: ["einzelfirma-gruenden-schweiz", "gmbh-oder-einzelfirma", "mwst-pflicht-schweiz", "buchhaltung-selber-machen-oder-auslagern"],
  finanzbuchhaltung: ["treuhaender-wechseln-schweiz", "jahresende-2026-checkliste-kmu", "buchhaltung-selber-machen-oder-auslagern", "treuhaender-kosten-gmbh-schweiz", "aufbewahrungspflicht-geschaeftsunterlagen", "mwst-pflicht-schweiz"],
  lohnbuchhaltung: ["lohnbuchhaltung-auslagern-kleinunternehmen", "treuhaender-wechseln-schweiz", "jahresende-2026-checkliste-kmu", "buchhaltung-selber-machen-oder-auslagern", "aufbewahrungspflicht-geschaeftsunterlagen"],
  mwst: ["treuhaender-wechseln-schweiz", "jahresende-2026-checkliste-kmu", "buchhaltung-selber-machen-oder-auslagern", "mwst-pflicht-schweiz"],
  steuern: ["treuhaender-wechseln-schweiz", "jahresende-2026-checkliste-kmu", "gmbh-oder-einzelfirma", "aufbewahrungspflicht-geschaeftsunterlagen"],
  jahresabschluss: ["treuhaender-wechseln-schweiz", "jahresende-2026-checkliste-kmu", "buchhaltung-selber-machen-oder-auslagern", "aufbewahrungspflicht-geschaeftsunterlagen"],
  krypto: ["aufbewahrungspflicht-geschaeftsunterlagen"],
  startups: ["gmbh-gruenden-schweiz", "einzelfirma-gruenden-schweiz", "gmbh-oder-einzelfirma", "mwst-pflicht-schweiz", "buchhaltung-selber-machen-oder-auslagern", "treuhaender-kosten-gmbh-schweiz"],
  schwyz: ["gmbh-oder-einzelfirma", "mwst-pflicht-schweiz"],
  zug: ["gmbh-oder-einzelfirma", "mwst-pflicht-schweiz"],
  zuerich: ["treuhaender-kosten-gmbh-schweiz", "gmbh-oder-einzelfirma", "mwst-pflicht-schweiz"],
  aargau: ["treuhaender-kosten-gmbh-schweiz", "aufbewahrungspflicht-geschaeftsunterlagen"],
  "st-gallen": ["aufbewahrungspflicht-geschaeftsunterlagen", "mwst-pflicht-schweiz"],
  bern: ["gmbh-oder-einzelfirma", "aufbewahrungspflicht-geschaeftsunterlagen"],
  basel: ["mwst-pflicht-schweiz", "aufbewahrungspflicht-geschaeftsunterlagen"],
  luzern: ["treuhaender-kosten-gmbh-schweiz", "aufbewahrungspflicht-geschaeftsunterlagen", "mwst-pflicht-schweiz"],
  hoefe: ["gmbh-oder-einzelfirma", "aufbewahrungspflicht-geschaeftsunterlagen"],
};

const people: Record<Person, { name: string; email: string; photo: string; role: Record<Lang, string> }> = {
  sarah: { name: "Sarah Mogel", email: "sarah@startsaldo.ch", photo: sarahPhoto, role: { de: "Gründerin & Spezialistin für Payroll und Sozialversicherungen", en: "Founder & payroll specialist and social insurance specialist" } },
  audelia: { name: "Audelia Babbev-Pittet", email: "audelia@startsaldo.ch", photo: audeliaPhoto, role: { de: "Gründerin & Finanzbuchhalterin", en: "Founder & financial accountant" } },
  daniel: { name: "Daniel Babbev", email: "daniel@startsaldo.ch", photo: danielPhoto, role: { de: "Gründer und General Manager", en: "Founder and General Manager" } },
};

export function ServicePage({ lang, slug }: { lang: Lang; slug: ServiceSlug }) {
  const p = services[slug][lang];
  const terminTo = lang === "de" ? "/termin" : "/en/appointment";
  const homeTo = lang === "de" ? "/" : "/en";
  const single = p.people.length === 1;
  const contactTitle = lang === "de" ? (single ? "Ihre Ansprechpartnerin" : p.people.includes("daniel") ? "Ihre Ansprechpartner" : "Ihre Ansprechpartnerinnen") : single ? "Your contact person" : "Your contact persons";
  const blockCols = p.blocks.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <main className="bg-background text-foreground">
      <SiteHeader lang={lang} slug={slug} />

      <section className="section-pad bg-band-surface text-band-foreground">
        <div className="section-shell max-w-[900px] text-center">
          <h1 className="hero-reveal hero-reveal-1 heading-xl">
            {softHyphenate(p.title)}
            <span className="block text-band-accent">{softHyphenate(p.titleAccent)}</span>
          </h1>
          <p className="hero-reveal hero-reveal-2 mx-auto mt-6 max-w-[640px] text-base leading-7 text-band-foreground/75 md:text-[18px]">{p.sub}</p>
          {p.intro?.map(paragraph => <p key={paragraph} className="hero-reveal hero-reveal-2 mx-auto mt-4 max-w-[640px] text-base leading-7 text-band-foreground/75 md:text-[18px]">{paragraph}</p>)}
          {p.points && (
            <ul className="hero-reveal hero-reveal-2 mx-auto mt-6 flex w-fit max-w-[560px] flex-col gap-2.5 text-left text-base leading-6 text-band-foreground/75 md:text-[17px]">
              {p.points.map((point) => <li key={point} className="flex items-start gap-2.5"><Check aria-hidden="true" className="guide-check mt-1 size-4 shrink-0" /><span className="min-w-0">{point}</span></li>)}
            </ul>
          )}
          <div className="hero-reveal hero-reveal-3 mt-9 flex justify-center">
            <Button asChild className="h-auto min-h-11 bg-primary px-5 py-3 text-primary-foreground hover:bg-primary-hover">
              <Link to={terminTo}>{lang === "de" ? "Kostenloses Erstgespräch" : "Free initial consultation"}<ArrowRight className="size-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {p.checklist && (
        <section className="section-pad bg-sage-soft">
          <div className="section-shell max-w-[900px]">
            <Reveal className="text-center">
              <h2 className="heading-lg">{p.checklist.title}</h2>
              <p className="mx-auto mt-4 max-w-[600px] text-base leading-7 text-muted-foreground md:text-[18px]">{p.checklist.sub}</p>
            </Reveal>
            <ul className="mt-10 grid gap-4 md:mt-14 md:grid-cols-2 md:gap-x-8">
              {p.checklist.items.map((item, i) => (
                <li key={item}>
                  <Reveal delay={i * 60}>
                    <div className="flex h-full items-start gap-4 rounded-[16px] bg-card p-5">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-md border border-primary/30"><Check className="guide-check size-3.5" strokeWidth={2} /></span>
                      <span className="text-[15px] leading-6">{softHyphenate(item)}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {p.sections ? <GmbhSections sections={p.sections} lang={lang} /> : <><section className="section-pad bg-card">
        <div className="section-shell">
          <Reveal><h2 className="heading-lg text-center">{p.blocksTitle}</h2></Reveal>
          <div className={`mt-10 grid items-stretch gap-5 md:mt-14 md:gap-6 ${blockCols}`}>
            {p.blocks.map((b, i) => (
              <Reveal key={b.title} delay={i * 80} className="h-full min-w-0">
                <article className={`h-full min-w-0 rounded-[20px] bg-sage-soft p-6 md:rounded-[24px] ${p.blocks.length === 3 ? "md:p-7 xl:p-10" : "md:p-10"}`}>
                  <h3 className={`break-words font-semibold ${p.blocks.length === 3 ? "text-[24px] sm:text-[26px] lg:text-[22px] xl:text-[26px]" : "text-[24px] sm:text-[26px] md:text-[30px]"}`}>{softHyphenate(b.title)}</h3>
                  {b.description && <p className="mt-4 text-[15px] leading-7 text-muted-foreground">{b.description}</p>}
                  <div className="my-6 border-t border-border md:my-7" />
                  <ul className="space-y-3.5">
                    {b.items.map((it) => (
                      <li key={it} className="flex gap-3 break-words text-[15px] leading-6">
                        <Check className="guide-check mt-1 size-4 shrink-0" />{it}
                      </li>
                    ))}
                  </ul>
                  {b.source && <a href={b.source.href} target="_blank" rel="noopener noreferrer" className="mt-5 block text-sm font-medium text-primary underline underline-offset-4">{b.source.label}</a>}
                </article>
              </Reveal>
            ))}
          </div>
          {p.taskTable && (
            <Reveal className="mx-auto mt-12 max-w-[900px] min-w-0">
              <h3 className="heading-lg text-center">{p.taskTable.title}</h3>
              <div className="mt-2 text-left"><ArticleBlocks lang={lang} blocks={[{ type: "table", label: p.taskTable.title, headers: p.taskTable.headers, rows: p.taskTable.rows }]} /></div>
              <p className="mt-4 text-sm text-muted-foreground">{p.taskTable.note}</p>
            </Reveal>
          )}
          {p.costs && (
            <Reveal className="mx-auto mt-16 max-w-[900px] min-w-0 md:mt-24">
              <h2 className="heading-lg text-center">{p.costs.title}</h2>
              <p className="mx-auto mt-4 max-w-[600px] text-center text-base leading-7 text-muted-foreground md:text-[18px]">{p.costs.sub}</p>
              <div className="mt-6 text-left"><ArticleBlocks lang={lang} blocks={[{ type: "table", label: p.costs.title, headers: p.costs.headers, rows: p.costs.rows }]} /></div>
              <div className="mt-6 space-y-4 text-left">
                {p.costs.notes.map((note) => <p key={note} className="text-[16px] leading-7 text-foreground/85">{note}</p>)}
                <p className="text-sm leading-6 text-muted-foreground">{p.costs.footnote}</p>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      <section className="section-pad bg-sage-soft">
        <div className="section-shell">
          <Reveal><h2 className="heading-lg text-center">{p.processTitle}</h2></Reveal>
          <div className={`mt-10 grid gap-5 md:mt-14 md:grid-cols-2 md:gap-6 ${p.process.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {p.process.map(([title, text], i) => (
              <Reveal key={title} delay={i * 80} className="h-full">
                <div className="h-full rounded-[20px] bg-card p-6 md:rounded-[24px] md:p-8">
                  <span className="text-sm font-semibold text-primary">0{i + 1}</span>
                  <h3 className="mt-2 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 leading-6 text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      </>}

      <section className={`section-pad ${p.sections ? "bg-sage-soft" : "bg-card"}`}>
        <div className="section-shell">
          <Reveal className="text-center">
            <h2 className="heading-lg">{contactTitle}</h2>
            <p className="mx-auto mt-4 max-w-[350px] text-base leading-7 text-muted-foreground md:mt-5 md:max-w-[680px] md:text-[18px]">{p.personText.replace("{audeliaYears}", String(audeliaYears()))}</p>
          </Reveal>
          <div className={`mx-auto mt-10 grid gap-5 md:mt-14 md:gap-6 ${single ? "max-w-[588px]" : "md:grid-cols-2"}`}>
            {p.people.map((k, i) => {
              const person = people[k];
              return (
                <Reveal key={k} delay={i * 120}>
                  <article className={`overflow-hidden rounded-[20px] ${p.sections ? "bg-card" : "bg-sage-soft"} md:rounded-[24px]`}>
                    <img src={person.photo} alt={person.name} loading="lazy" className="aspect-square w-full object-cover object-top" />
                    <div className="min-w-0 p-6 md:p-8">
                      <h3 className="break-words text-[25px] font-semibold md:text-[28px]">{person.name}</h3>
                      <p className="mt-1 break-words font-semibold text-primary">{person.role[lang]}</p>
                      <a href={`mailto:${person.email}`} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-success"><Mail className="size-4 shrink-0" /><span className="break-all">{person.email}</span></a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className={`section-pad ${p.sections ? "bg-card" : "bg-sage-soft"}`}>
        <div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
          <Reveal><h2 className="heading-lg text-center lg:text-[2.125rem] xl:text-[2.5rem]">{softHyphenate(p.faqTitle)}</h2></Reveal>
          <Reveal delay={120} className="min-w-0">
            <Accordion type="single" collapsible>
              {p.faq.map(([q, a]) => {
                const details = p.faqDetails?.[q];
                return (
                <AccordionItem key={q} value={q}>
                  <AccordionTrigger className="min-h-[72px] text-left text-base hover:no-underline">{q}</AccordionTrigger>
                  <AccordionContent className="max-w-[600px] pb-6 leading-7 text-muted-foreground">
                    {details?.items && <ul className="mb-5 space-y-3">
                      {details.items.map((item) => <li key={item} className="flex items-start gap-3"><Check aria-hidden="true" className="guide-check mt-1.5 size-4 shrink-0" /><span>{item}</span></li>)}
                    </ul>}
                    {a.split("\n\n").map((paragraph, i) => <div key={paragraph} className={i > 0 ? "mt-4" : undefined}>
                      <p>{paragraph}</p>
                      {i === 0 && details?.table && <div className="mb-5"><ArticleBlocks lang={lang} blocks={[{ type: "table", label: q, headers: details.table.headers, rows: details.table.rows }]} /></div>}
                    </div>)}
                    {p.faqGuide?.question === q && <Link to={lang === "de" ? "/ratgeber/$slug" : "/en/guides/$slug"} params={{ slug: guidePathSlug(p.faqGuide.slug, lang) }} className="mt-3 block font-medium text-primary underline underline-offset-4">{p.faqGuide.label}</Link>}
                    {details?.guides?.map((guide) => <Link key={guide.slug} to={lang === "de" ? "/ratgeber/$slug" : "/en/guides/$slug"} params={{ slug: guidePathSlug(guide.slug, lang) }} className="mt-3 block font-medium text-primary underline underline-offset-4">{guide.label}</Link>)}
                    {details?.serviceLinks?.map((item) => <Link key={item.slug} to={servicePaths[item.slug][lang]} className="mt-3 block font-medium text-primary underline underline-offset-4">{item.label}</Link>)}
                  </AccordionContent>
                </AccordionItem>
              ); })}
            </Accordion>
            {p.faqSources && <div className="mt-8 text-sm leading-6 text-muted-foreground">
              <h3 className="font-semibold text-foreground">{p.sections ? (lang === "de" ? "Fachliche Grundlagen" : "Legal and professional references") : (lang === "de" ? "Quellen: Eidgenössische Steuerverwaltung (ESTV)" : "Sources: Federal Tax Administration (FTA)")}</h3>
              <ul className="mt-3 space-y-2">{p.faqSources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="text-primary underline underline-offset-4">{source.label}</a></li>)}</ul>
              {p.sections && <p className="mt-4">{lang === "de" ? "Fachlicher Stand: Dezember 2026." : "Last updated: December 2026."}</p>}
            </div>}
          </Reveal>
        </div>
      </section>

      <section className="section-pad bg-band-surface text-band-foreground">
        <Reveal className="section-shell text-center">
          <CalendarCheck className="mx-auto size-9 text-band-accent" strokeWidth={1.5} />
          <h2 className="heading-lg mt-5">{p.endTitle}</h2>
          <p className="mx-auto mt-4 max-w-[520px] text-band-foreground/75">{p.endSub}</p>
          <Button asChild className="mt-8 h-auto min-h-11 bg-primary px-5 py-3 text-primary-foreground hover:bg-primary-hover">
            <Link to={terminTo}>{lang === "de" ? "Kostenloses Erstgespräch" : "Free initial consultation"}<ArrowRight className="size-4" /></Link>
          </Button>
          <p className="mt-6 text-sm text-band-foreground/75">
            <a href="mailto:info@startsaldo.ch">info@startsaldo.ch</a>
          </p>
          <nav aria-label={lang === "de" ? "Passende Ratgeber-Artikel" : "Related guides"} className="mx-auto mt-8 max-w-[560px] text-sm text-band-foreground/75">
            <p className="font-semibold text-band-foreground">{lang === "de" ? "Passend dazu im Ratgeber:" : "Related guides:"}</p>
            <ul className="mt-2 space-y-1.5">
              {relatedGuides[slug].map((g) => {
                const a = articleBySlug(currentEditionSlug(g), lang);
                if (!a) return null;
                const l = localize(a, lang);
                return <li key={g}>{lang === "de"
                  ? <Link to="/ratgeber/$slug" params={{ slug: a.slug }} className="underline-offset-4 hover:text-band-accent hover:underline">{l.title}</Link>
                  : <Link to="/en/guides/$slug" params={{ slug: l.slug }} className="underline-offset-4 hover:text-band-accent hover:underline">{l.title}</Link>}</li>;
              })}
            </ul>
          </nav>
          <Link to={homeTo} className="mt-6 inline-block text-sm font-semibold text-band-accent">{lang === "de" ? "Zur Startseite" : "Back to home"}</Link>
        </Reveal>
      </section>

      <SiteFooter lang={lang} />
    </main>
  );
}
