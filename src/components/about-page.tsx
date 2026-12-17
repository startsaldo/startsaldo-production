import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Mail } from "lucide-react";
import type { Lang } from "@/components/home-copy";
import { aboutCopy, aboutPaths } from "@/components/about-copy";
import { SiteFooter, SiteHeader } from "@/components/site-nav";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import audeliaPhoto from "@/assets/audelia-photo.webp";
import sarahPhoto from "@/assets/sarah-photo.webp";
import danielPhoto from "@/assets/daniel-photo.webp";

const portraits = [
  { id: "audelia", name: "Audelia Babbev-Pittet", photo: audeliaPhoto, email: "audelia@startsaldo.ch" },
  { id: "sarah", name: "Sarah Mogel", photo: sarahPhoto, email: "sarah@startsaldo.ch" },
  { id: "daniel", name: "Daniel Babbev", photo: danielPhoto, email: "daniel@startsaldo.ch" },
];

export function AboutPage({ lang }: { lang: Lang }) {
  const t = aboutCopy[lang];
  return (
    <main className="bg-background text-foreground">
      <SiteHeader lang={lang} altTo={aboutPaths[lang === "de" ? "en" : "de"]} />
      <section className="section-pad bg-band-surface text-band-foreground">
        <div className="section-shell max-w-[900px] text-center">
          <nav aria-label={lang === "de" ? "Brotkrümelnavigation" : "Breadcrumb"} className="mb-7 text-sm text-band-foreground/65"><Link to={lang === "de" ? "/" : "/en"} className="hover:text-band-accent">{t.breadcrumb}</Link><span aria-hidden="true" className="mx-3">/</span><span aria-current="page">{t.title}</span></nav>
          <h1 className="hero-reveal hero-reveal-1 heading-xl">{t.title}</h1>
          <p className="hero-reveal hero-reveal-2 mx-auto mt-6 max-w-[700px] text-base leading-7 text-band-foreground/75 md:text-[18px]">{t.intro}</p>
        </div>
      </section>
      <section className="section-pad bg-card">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal><h2 className="heading-lg">{t.storyTitle}</h2></Reveal>
          <Reveal delay={100}><div className="space-y-5 text-base leading-7 text-muted-foreground md:text-[18px]">{t.story.map((p) => <p key={p}>{p}</p>)}</div></Reveal>
        </div>
      </section>
      <section className="section-pad bg-sage-soft">
        <div className="section-shell">
          <Reveal><h2 className="heading-lg text-center">{t.teamTitle}</h2></Reveal>
          <div className="mt-10 grid items-start gap-6 lg:mt-14 lg:grid-cols-3">
            {portraits.map((person, i) => {
              const bio = t.people[i];
              if (!bio) return null;
              return <Reveal key={person.name} delay={i * 80}><article id={person.id} className="scroll-mt-20 overflow-hidden rounded-[20px] bg-card min-[860px]:scroll-mt-[94px] md:rounded-[24px]">
                <img src={person.photo} alt={person.name} loading="lazy" decoding="async" className="aspect-square w-full object-cover object-top" />
                <div className="p-6 md:p-8"><h3 className="text-[25px] font-semibold">{person.name}</h3><p className="mt-2 font-semibold text-primary">{bio.role}</p>
                  <div className="mt-5 space-y-4 leading-7 text-muted-foreground">
                    {bio.paragraphs.map((p, n) => <div key={p}><p>{p}</p>{n === 0 && bio.qualifications.length > 0 && <div className="my-5"><p className="font-semibold text-foreground">{t.qualificationsTitle}</p><ul className="mt-3 space-y-2">{bio.qualifications.map((q) => <li key={q} className="flex gap-2"><Check aria-hidden="true" className="guide-check mt-1.5 size-4 shrink-0" strokeWidth={1.75} /><span>{q}</span></li>)}</ul></div>}</div>)}
                  </div>
                  <a href={`mailto:${person.email}`} className="mt-6 inline-flex items-center gap-2 font-semibold text-primary hover:text-success"><Mail aria-hidden="true" className="size-4 shrink-0" /><span className="break-all">{person.email}</span></a>
                </div>
              </article></Reveal>;
            })}
          </div>
        </div>
      </section>
      <section className="section-pad bg-card">
        <div className="section-shell grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16"><Reveal><h2 className="heading-lg">{t.workTitle}</h2></Reveal><Reveal delay={100}><div className="space-y-5 text-base leading-7 text-muted-foreground md:text-[18px]">{t.work.map((p) => <p key={p}>{p}</p>)}</div><Link to={lang === "de" ? "/finanzbuchhaltung" : "/en/accounting"} className="mt-7 inline-flex items-center gap-2 font-semibold text-primary hover:text-success">{t.services}<ArrowRight aria-hidden="true" className="size-4" /></Link></Reveal></div>
      </section>
      <section className="section-pad bg-sage-soft">
        <div className="section-shell"><Reveal><h2 className="heading-lg text-center">{t.valuesTitle}</h2></Reveal><ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{t.values.map(([title, text], i) => <li key={title}><Reveal delay={i * 60} className="h-full"><div className="h-full rounded-[20px] bg-card p-6 md:p-8"><Check aria-hidden="true" className="guide-check mb-4 size-5" strokeWidth={1.75} /><h3 className="text-xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-muted-foreground">{text}</p></div></Reveal></li>)}</ul></div>
      </section>
      <section className="section-pad bg-card"><div className="section-shell max-w-[900px] text-center"><Reveal><h2 className="heading-lg">{t.futureTitle}</h2><div className="mx-auto mt-6 max-w-[700px] space-y-5 text-base leading-7 text-muted-foreground md:text-[18px]">{t.future.map((p) => <p key={p}>{p}</p>)}</div></Reveal></div></section>
      <section className="section-pad bg-band-surface text-band-foreground"><div className="section-shell max-w-[900px] text-center"><Reveal><h2 className="heading-lg">{t.ctaTitle}</h2><div className="mx-auto mt-6 max-w-[650px] space-y-4 leading-7 text-band-foreground/75">{t.cta.map((p) => <p key={p}>{p}</p>)}</div><p className="mt-5 font-semibold text-band-accent">{t.signoff}</p><Button asChild className="mt-8 h-auto min-h-11 max-w-full whitespace-normal bg-band-accent px-5 py-3 text-band-surface hover:bg-band-hover"><Link to={lang === "de" ? "/termin" : "/en/appointment"}>{t.button}<ArrowRight aria-hidden="true" className="size-4 shrink-0" /></Link></Button></Reveal></div></section>
      <SiteFooter lang={lang} />
    </main>
  );
}