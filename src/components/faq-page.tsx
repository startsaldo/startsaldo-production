import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { Lang } from "@/components/home-copy";
import { faqCategories, faqCopy, faqPaths } from "@/components/faq-data";
import { SiteFooter, SiteHeader } from "@/components/site-nav";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { softHyphenate } from "@/lib/hyphenate";

export function FaqPage({ lang }: { lang: Lang }) {
  const t = faqCopy[lang];
  return (
    <main className="bg-background text-foreground">
      <SiteHeader lang={lang} altTo={faqPaths[lang === "de" ? "en" : "de"]} />
      <section className="section-pad bg-band-surface text-band-foreground">
        <div className="section-shell max-w-[900px] text-center">
          <nav aria-label={lang === "de" ? "Brotkrümelnavigation" : "Breadcrumb"} className="mb-7 text-sm text-band-foreground/65"><Link to={lang === "de" ? "/" : "/en"} className="hover:text-band-accent">{t.breadcrumb}</Link><span aria-hidden="true" className="mx-3">/</span><span aria-current="page">FAQ</span></nav>
          <h1 className="hero-reveal hero-reveal-1 heading-xl">{t.title}</h1>
          <p className="hero-reveal hero-reveal-2 mx-auto mt-6 max-w-[700px] text-base leading-7 text-band-foreground/75 md:text-[18px]">{t.intro}</p>
          <nav aria-label={t.jump} className="hero-reveal hero-reveal-2 mt-8 flex flex-wrap justify-center gap-2.5">
            {faqCategories.map((c) => <a key={c.id} href={`#${c.id}`} className="rounded-full border border-band-foreground/35 px-4 py-2 text-sm font-medium transition-colors hover:border-band-accent hover:text-band-accent">{c.title[lang]}</a>)}
          </nav>
        </div>
      </section>
      {faqCategories.map((c, i) => (
        <section key={c.id} id={c.id} className={`section-pad scroll-mt-16 min-[860px]:scroll-mt-[78px] ${i % 2 === 0 ? "bg-card" : "bg-sage-soft"}`}>
          <div className="section-shell grid gap-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-12">
            <Reveal><h2 className="heading-lg lg:text-[2.125rem] xl:text-[2.5rem]">{softHyphenate(c.title[lang])}</h2></Reveal>
            <Reveal delay={100}>
              <Accordion type="single" collapsible>
                {c.items.map((item) => (
                  <AccordionItem key={item.id} value={item.id} className="border-foreground/15">
                    <AccordionTrigger className="min-h-[72px] text-left text-base hover:no-underline">{item[lang].q}</AccordionTrigger>
                    <AccordionContent className="max-w-[600px] pb-6 leading-7 text-muted-foreground"><div className="space-y-3">{item[lang].a.map((p) => <p key={p}>{p}</p>)}</div></AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>
      ))}
      <section className="section-pad bg-band-surface text-band-foreground"><div className="section-shell max-w-[900px] text-center"><Reveal><h2 className="heading-lg">{t.ctaTitle}</h2><p className="mx-auto mt-6 max-w-[650px] leading-7 text-band-foreground/75">{t.cta}</p><Button asChild className="mt-8 h-auto min-h-11 max-w-full whitespace-normal bg-band-accent px-5 py-3 text-band-surface hover:bg-band-hover"><Link to={lang === "de" ? "/termin" : "/en/appointment"}>{t.button}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link></Button></Reveal></div></section>
      <SiteFooter lang={lang} />
    </main>
  );
}
