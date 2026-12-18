import { LegalLinks } from "@/components/legal-page";
import { Link } from "@tanstack/react-router";
import { copy, type Lang } from "@/components/home-copy";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, CheckCircle2, ClipboardCheck, Cloud, Mail, Menu, Moon, Star, Sun, UserRound, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { softHyphenate } from "@/lib/hyphenate";
import audeliaPhotoUrl from "@/assets/audelia-photo.webp";
import sarahPhotoUrl from "@/assets/sarah-photo.webp";
import danielPhotoUrl from "@/assets/daniel-photo.webp";
import audeliaWorkingUrl from "@/assets/audelia-working.webp";
import teamHeroUrl from "@/assets/team-hero.webp";
import { useSiteTheme } from "@/hooks/use-site-theme";
import startsaldoLogoLightUrl from "@/assets/startsaldo-logo.png";
import startsaldoLogoDarkUrl from "@/assets/startsaldo-logo-dark.png";
import { FooterServiceLinks, GuideNavLink, MainNavLinks, MobileServiceLinks, ServicesMenu } from "@/components/site-nav";
import { servicePaths } from "@/components/service-pages";
import { faqCopy, faqPaths, homeFaq } from "@/components/faq-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


function TeamPhoto({ photo, alt }: { photo: string; alt: string }) {
  return (
    <img
      src={photo}
      alt={alt}
      decoding="async"
      fetchPriority="high"
      className="aspect-square w-full object-cover object-top"
    />
  );
}



function StatementCard({ title, rows, highlighted = false }: { title: string; rows: string[]; highlighted?: boolean }) {
  return (
    <div className={`statement-card ${highlighted ? "statement-card-highlighted" : ""}`} aria-hidden="true">
      <div className="border-b border-band-foreground/15 pb-2">
        <span className="block whitespace-nowrap text-[8px] font-semibold uppercase leading-none tracking-normal">{title}</span>
      </div>
      <div className="mt-2 space-y-2">
        {rows.map((row, index) => (
          <div key={row} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-1.5 sm:gap-2">
            <span className="truncate whitespace-nowrap text-[7.5px] leading-none text-band-foreground/65 sm:text-[8px]">{row}</span>
            <span className={`h-1 w-8 shrink-0 rounded-full bg-band-foreground/25 sm:w-11 ${index % 2 ? "max-w-7 sm:max-w-8" : "max-w-8 sm:max-w-11"}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function StatementMarquee({ reverse = false, statementCards }: { reverse?: boolean; statementCards: { title: string; rows: string[] }[] }) {
  // Server HTML contains one set only (no repeated text for crawlers);
  // the repeated copies for the endless loop are added in the browser.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const cards = Array.from({ length: mounted ? 12 : 1 }).flatMap(() => statementCards);
  const railRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Fade cards in/out via their own opacity near the rail edges — no mask,
  // no gradient overlay. Cards keep their look and simply become transparent.
  useEffect(() => {
    const rail = railRef.current;
    const track = trackRef.current;
    if (!rail || !track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cardEls = Array.from(track.children) as HTMLElement[];
    const fadeWidth = 170;
    let raf = 0;
    const tick = () => {
      const railRect = rail.getBoundingClientRect();
      const rects = cardEls.map((el) => el.getBoundingClientRect());
      cardEls.forEach((el, i) => {
        const rect = rects[i];
        if (!rect) return;
        const d = Math.min(rect.right - railRect.left, railRect.right - rect.left);
        const t = Math.min(Math.max(d / fadeWidth, 0), 1);
        const eased = t * t * (3 - 2 * t);
        el.style.opacity = (eased * 0.75).toFixed(3);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cards.length]);

  return (
    <div className="statement-rail" ref={railRef}>
      <div ref={trackRef} className={reverse ? "statement-track statement-track-reverse" : "statement-track"}>
        {cards.map((card, index) => <StatementCard key={`${card.title}-${index}`} {...card} highlighted={index % 4 === 1} />)}
      </div>
    </div>
  );
}

export function HomePage({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const { lightMode, toggleTheme } = useSiteTheme();
  const logoUrl = lightMode ? startsaldoLogoLightUrl : startsaldoLogoDarkUrl;
  const themeLabel = lightMode ? t.darkMode : t.lightMode;
  const themeSwitch = <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel} aria-pressed={lightMode} className="shrink-0 text-band-foreground hover:bg-band-foreground/10 hover:text-band-foreground">{lightMode ? <Moon /> : <Sun />}</Button>;
  const other = lang === "de" ? "en" : "de";
  const langLink = (cls: string, onClick?: () => void) => <Link to={other === "en" ? "/en" : "/"} onClick={onClick} hrefLang={other} aria-label={t.switchLabel} className={cls}>{other.toUpperCase()}</Link>;
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);

  // Menü ausblenden beim Herunterscrollen, einblenden beim Hochscrollen.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastScrollY.current;
      lastScrollY.current = y;
      if (y < 100) {
        setHeaderHidden(false);
      } else if (delta > 6) {
        setHeaderHidden(true);
        setMenuOpen(false);
      } else if (delta < -6) {
        setHeaderHidden(false);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const fd = new FormData(form);
    setSending(true);
    setSendError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          firma: fd.get("firma"),
          email: fd.get("email"),
          telefon: fd.get("telefon"),
          nachricht: fd.get("nachricht"),
          lang,
        }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error ?? t.sendFail);
      }
      form.reset();
      setSent(true);
    } catch (err) {
      setSendError(err instanceof Error ? err.message : t.sendFail);
    } finally {
      setSending(false);
    }
  }
  const testiRef = useRef<HTMLDivElement>(null);

  // The feedback rail moves slowly on its own, pauses for direct interaction,
  // and loops through its duplicated card group without a visible jump.
  useEffect(() => {
    const rail = testiRef.current;
    if (!rail) return;
    // Nur zwei Kundenstimmen: auf Desktop statisch nebeneinander, Auto-Lauf nur in der Mobile-Ansicht.
    if (window.matchMedia("(min-width: 768px)").matches) return;
    const cardEls = Array.from(rail.querySelectorAll("[data-testi-card]")) as HTMLElement[];
    const fadeWidth = 400;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let paused = false;
    let dragging = false;
    let hovering = false;
    let lastTouchTime = 0;
    let dragStartX = 0;
    let dragStartScrollLeft = 0;
    let resumeTimer = 0;
    let raf = 0;
    let previousTime = performance.now();
    let autoPosition = rail.scrollWidth / 2;

    const loopPosition = () => {
      const groupWidth = rail.scrollWidth / 2;
      if (!groupWidth) return;
      if (rail.scrollLeft <= 0) rail.scrollLeft += groupWidth;
      else if (rail.scrollLeft >= groupWidth) rail.scrollLeft -= groupWidth;
      autoPosition = rail.scrollLeft;
    };
    const pauseTemporarily = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        if (!dragging && !hovering) paused = false;
      }, 1800);
    };
    const updateFade = () => {
      const railRect = rail.getBoundingClientRect();
      cardEls.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const d = Math.min(rect.right - railRect.left, railRect.right - rect.left);
        const t = Math.min(Math.max(d / fadeWidth, 0), 1);
        const eased = t * t * (3 - 2 * t);
        el.style.opacity = eased.toFixed(3);
      });
    };
    // Fade- und Loop-Updates nur bei echten Scroll-Änderungen (rAF-gedrosselt
    // über das scroll-Event) statt in jedem Animationsframe — vermeidet
    // Layout-Thrashing und Ruckeln während der Touch-Scroll auf Mobile.
    let fadeScheduled = false;
    const onScroll = () => {
      // Nur bei benutzergesteuertem Scrollen synchronisieren: beim Auto-Lauf
      // würde das ganzzahlig gerundete scrollLeft die Sub-Pixel-Position
      // zurücksetzen und den Lauf zum Stillstand bringen.
      if (Math.abs(rail.scrollLeft - autoPosition) > 1) loopPosition();
      if (fadeScheduled) return;
      fadeScheduled = true;
      requestAnimationFrame(() => {
        fadeScheduled = false;
        updateFade();
      });
    };
    const tick = (time: number) => {
      const elapsed = Math.min(time - previousTime, 40);
      previousTime = time;
      if (!paused && !reducedMotion) {
        const groupWidth = rail.scrollWidth / 2;
        autoPosition -= elapsed * 0.012;
        if (autoPosition <= 0) autoPosition += groupWidth;
        rail.scrollLeft = autoPosition;
      }
      raf = requestAnimationFrame(tick);
    };
    const onMouseEnter = () => {
      // Nach einer Berührung feuert der Browser synthetische Maus-Events —
      // diese ignorieren, sonst bleibt der Auto-Lauf auf Touch-Geräten stehen.
      if (performance.now() - lastTouchTime < 800) return;
      hovering = true;
      paused = true;
    };
    const onMouseLeave = () => {
      hovering = false;
      if (!dragging) paused = false;
    };
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      pauseTemporarily();
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
      rail.scrollLeft += delta;
      loopPosition();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      dragging = true;
      paused = true;
      dragStartX = event.clientX;
      dragStartScrollLeft = rail.scrollLeft;
      rail.setPointerCapture(event.pointerId);
      rail.dataset["dragging"] = "true";
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging || event.pointerType !== "mouse") return;
      rail.scrollLeft = dragStartScrollLeft - (event.clientX - dragStartX);
      loopPosition();
    };
    const endPointerDrag = (event: PointerEvent) => {
      if (!dragging || event.pointerType !== "mouse") return;
      dragging = false;
      delete rail.dataset["dragging"];
      if (rail.hasPointerCapture(event.pointerId)) rail.releasePointerCapture(event.pointerId);
      pauseTemporarily();
    };
    const onTouchStart = () => {
      lastTouchTime = performance.now();
      hovering = false;
      paused = true;
    };
    const onTouchEnd = () => {
      pauseTemporarily();
    };

    rail.scrollLeft = autoPosition;
    updateFade();
    rail.addEventListener("scroll", onScroll, { passive: true });
    rail.addEventListener("mouseenter", onMouseEnter);
    rail.addEventListener("mouseleave", onMouseLeave);
    rail.addEventListener("wheel", onWheel, { passive: false });
    rail.addEventListener("pointerdown", onPointerDown);
    rail.addEventListener("pointermove", onPointerMove);
    rail.addEventListener("pointerup", endPointerDrag);
    rail.addEventListener("pointercancel", endPointerDrag);
    rail.addEventListener("touchstart", onTouchStart, { passive: true });
    rail.addEventListener("touchend", onTouchEnd, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resumeTimer);
      rail.removeEventListener("scroll", onScroll);
      rail.removeEventListener("mouseenter", onMouseEnter);
      rail.removeEventListener("mouseleave", onMouseLeave);
      rail.removeEventListener("wheel", onWheel);
      rail.removeEventListener("pointerdown", onPointerDown);
      rail.removeEventListener("pointermove", onPointerMove);
      rail.removeEventListener("pointerup", endPointerDrag);
      rail.removeEventListener("pointercancel", endPointerDrag);
      rail.removeEventListener("touchstart", onTouchStart);
      rail.removeEventListener("touchend", onTouchEnd);
    };
  }, []);
  useEffect(() => {
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      history.replaceState(null, "", window.location.pathname + window.location.search);
      if (target) setTimeout(() => target.scrollIntoView({ block: "start" }), 50);
      else window.scrollTo(0, 0);
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#"]') as HTMLAnchorElement | null;
      const id = a?.getAttribute("href")?.slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  const checks = (items: string[], light = false) => <ul className="mt-7 space-y-3.5">{items.map((item) => <li key={item} className="flex gap-3 text-[15px] leading-6"><Check className={`mt-1 size-4 shrink-0 guide-check`} />{item}</li>)}</ul>;
  return (
    <main className="bg-background text-foreground">
      <header className={`sticky top-0 z-50 border-b border-band-foreground/15 bg-band-surface/95 text-band-foreground backdrop-blur-md transition-transform duration-300 ease-out ${headerHidden ? "-translate-y-full" : "translate-y-0"}`}>
        <div className="section-shell grid h-16 grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-3 min-[860px]:h-[78px] min-[860px]:grid-cols-[auto_minmax(0,1fr)_auto_auto_auto] lg:gap-4">
          <a href="#top" className="block min-w-0" aria-label={t.toTop}>
             <img src={logoUrl} alt="StartSaldo" className="h-auto w-[132px] sm:w-[148px]" />
          </a>
           <nav className="hidden items-center justify-center gap-4 text-[13.5px] min-[860px]:flex lg:gap-7 lg:text-[14px]"><ServicesMenu lang={lang} /><MainNavLinks lang={lang} className="whitespace-nowrap font-medium text-band-foreground transition-colors hover:text-band-accent" /><GuideNavLink lang={lang} className="whitespace-nowrap font-medium text-band-foreground transition-colors hover:text-band-accent" /></nav>
           <Button asChild className="hidden bg-band-accent text-band-surface hover:bg-band-hover min-[860px]:inline-flex"><a href="#kontakt">{t.cta}</a></Button>
           {langLink("ml-1 hidden rounded-button border border-band-foreground/35 px-3 py-2 text-sm font-semibold text-band-foreground transition-colors hover:text-band-accent min-[860px]:inline-flex")}
           {themeSwitch}
           <button aria-label={menuOpen ? t.menuClose : t.menuOpen} aria-expanded={menuOpen} className="grid size-10 shrink-0 place-items-center rounded-button border border-band-foreground/35 bg-transparent text-band-foreground min-[860px]:hidden" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X className="size-5"/> : <Menu className="size-5"/>}</button>
        </div>
         <div className={`absolute inset-x-0 top-full z-40 border-b border-band-foreground/15 bg-band-surface text-band-foreground shadow-[0_24px_40px_-20px_rgba(23,32,28,0.25)] transition-all duration-300 ease-out min-[860px]:hidden ${menuOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-3 opacity-0"}`} aria-hidden={!menuOpen}>
           <nav className="section-shell flex flex-col py-2"><MobileServiceLinks lang={lang} onClick={() => setMenuOpen(false)} /><MainNavLinks lang={lang} onClick={() => setMenuOpen(false)} className="border-b border-band-foreground/15 py-3.5 text-base font-medium" /><GuideNavLink lang={lang} onClick={() => setMenuOpen(false)} className="border-b border-band-foreground/15 py-3.5 text-base font-medium" />{langLink("py-3.5 text-base font-semibold text-band-accent", () => setMenuOpen(false))}</nav>
        </div>
      </header>

      <section
        id="top"
        className="overflow-hidden bg-band-surface text-band-foreground"
      >
        <div className="portrait-hero">
          <img src={teamHeroUrl} alt={lang === "de" ? "Sarah Mogel und Audelia Babbev-Pittet von StartSaldo" : "Sarah Mogel and Audelia Babbev-Pittet of StartSaldo"} width={1278} height={1086} fetchPriority="high" decoding="async" className="portrait-hero-image portrait-hero-fade" />
          <div className="section-shell portrait-hero-layout">
            <div className="portrait-hero-copy">
<h1 className="hero-reveal hero-reveal-2 portrait-hero-heading">{t.h1a}<br/><span className="text-band-accent">{t.h1b}</span></h1>
              <ul className="hero-reveal hero-reveal-3 portrait-hero-sub mt-5 flex max-w-[470px] flex-col gap-2.5 text-base leading-6 text-band-foreground/75 md:text-[17px] max-[1023px]:items-center"><li className="sr-only">{lang === "de" ? "Unsere Leistungen" : "Our services"}</li>{t.heroServices.map((s) => <li key={s} className="flex items-center gap-2.5"><Check className="guide-check size-4 shrink-0" />{s}</li>)}</ul>
              <div className="hero-reveal hero-reveal-4 portrait-hero-actions mt-7 flex flex-wrap gap-3">
                <Button asChild className="h-auto min-h-11 whitespace-normal bg-band-accent px-5 py-3 text-band-surface hover:bg-band-hover"><Link to={lang === "de" ? "/termin" : "/en/appointment"}>{t.heroBtn1}<ArrowRight className="size-4 shrink-0" /></Link></Button>
                <Button variant="outline" asChild className="h-auto min-h-11 whitespace-normal border-band-accent/60 bg-transparent px-5 py-3 text-band-accent hover:bg-band-foreground/10 hover:text-band-accent"><a href="#dienstleistungen">{t.heroBtn2}</a></Button>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-reveal hero-reveal-5 w-full py-5 md:py-6" aria-hidden="true">
          <StatementMarquee reverse statementCards={t.statementCards} />
        </div>

      </section>



      <section id="dienstleistungen" className="section-pad bg-card"><div className="section-shell"><Reveal><div className="text-center"><h2 className="heading-lg">{t.svcTitle}</h2><p className="mx-auto mt-4 max-w-[350px] text-base leading-7 text-muted-foreground md:mt-5 md:max-w-none md:text-[18px]">{t.svcSub}</p></div></Reveal>
        <div className="mt-10 grid items-stretch gap-5 md:mt-14 md:gap-6 lg:grid-cols-2"><Reveal className="h-full"><article className="flex h-full min-w-0 flex-col rounded-[20px] bg-sage-soft p-6 md:rounded-[24px] md:p-10"><h3 className="break-words text-[26px] font-semibold md:text-[30px]">{softHyphenate(t.fin.title)}</h3><p className="mt-4 leading-7 text-muted-foreground">{t.fin.text}</p><div className="my-6 border-t border-border md:my-7"/>{checks(t.fin.items)}<Link to={servicePaths.finanzbuchhaltung[lang]} className="mt-8 inline-flex items-center gap-2 font-semibold text-primary lg:mt-auto lg:pt-8">{t.more} <ArrowRight className="size-4"/></Link></article></Reveal>
          <Reveal delay={120} className="h-full"><article className="flex h-full min-w-0 flex-col rounded-[20px] bg-sage-soft p-6 md:rounded-[24px] md:p-10"><h3 className="break-words text-[26px] font-semibold md:text-[30px]">{softHyphenate(t.pay.title)}</h3><p className="mt-4 leading-7 text-muted-foreground">{t.pay.text}</p><div className="my-6 border-t border-border md:my-7"/>{checks(t.pay.items)}<Link to={servicePaths.lohnbuchhaltung[lang]} className="mt-8 inline-flex items-center gap-2 font-semibold text-primary lg:mt-auto lg:pt-8">{t.more} <ArrowRight className="size-4"/></Link></article></Reveal></div>
        <Reveal><h2 className="heading-lg mt-16 text-center md:mt-24">{t.audTitle}</h2></Reveal>
        <div className="mt-8 grid items-stretch gap-5 md:mt-10 md:grid-cols-2 md:gap-6">{t.aud.map((a, i) => <Reveal key={a.slug} delay={i * 120} className="h-full"><Link to={servicePaths[a.slug][lang]} className="flex h-full min-w-0 flex-col rounded-[20px] bg-sage-soft p-6 transition-colors hover:bg-sage md:rounded-[24px] md:p-8"><h3 className="break-words text-[22px] font-semibold leading-tight md:text-[24px]">{a.title}</h3><p className="mt-3 flex-1 text-[15px] leading-6 text-muted-foreground">{a.text}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">{t.more} <ArrowRight className="size-4"/></span></Link></Reveal>)}</div>
      </div></section>


      <section id="zusammenarbeit" className="section-pad bg-sage-soft"><div className="section-shell grid items-center gap-10 lg:grid-cols-2 lg:gap-16"><Reveal><div><h2 className="heading-lg text-center lg:text-left">{t.workTitle}</h2><p className="mt-4 text-center text-base leading-7 text-muted-foreground md:text-[18px] lg:text-left">{t.workSub}</p><ol className="mt-8 space-y-5">{t.workSteps.split("\n").map((line, i) => { const [title, ...rest] = line.replace(/^\d+\s*/, "").split(" – "); return <li key={i} className="flex gap-4"><span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-foreground">{i + 1}</span><div><h3 className="text-[19px] font-semibold">{title}</h3><p className="mt-1 leading-7 text-muted-foreground">{rest.join(" – ")}</p></div></li>; })}</ol><div className="mt-8 flex justify-center lg:justify-start"><Button asChild className="h-auto min-h-11 bg-primary px-5 py-3 text-primary-foreground hover:bg-primary-hover"><Link to={lang === "de" ? "/termin" : "/en/appointment"}>{t.stepsBtn}<ArrowRight className="size-4 shrink-0" /></Link></Button></div></div></Reveal><Reveal delay={120}><img src={audeliaWorkingUrl} width={1448} height={1086} loading="lazy" decoding="async" alt={t.workAlt} className="w-full rounded-[20px] md:rounded-[24px]" /></Reveal></div></section>

      <section id="team" className="section-pad bg-card"><div className="section-shell"><Reveal><div className="text-center"><h2 className="heading-lg">{t.teamTitle}</h2><p className="mx-auto mt-4 max-w-[350px] text-base leading-7 text-muted-foreground md:mt-5 md:max-w-none md:text-[18px]">{t.teamSub}</p></div></Reveal><div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6 lg:grid-cols-3">{([["Audelia Babbev-Pittet",t.audelia[0],t.audelia[1],audeliaPhotoUrl,"audelia@startsaldo.ch"],["Sarah Mogel",t.sarah[0],t.sarah[1],sarahPhotoUrl,"sarah@startsaldo.ch"],["Daniel Babbev",t.daniel[0],t.daniel[1],danielPhotoUrl,"daniel@startsaldo.ch"]] as const).map(([name,role,bio,photo,email],idx)=>{const last=idx===2;return <Reveal key={name} delay={idx*120} className={`h-full ${last?"md:col-span-2 md:mx-auto md:w-[calc(50%_-_12px)] lg:col-span-1 lg:mx-0 lg:w-auto":""}`}><article className="flex h-full flex-col overflow-hidden rounded-[20px] border border-border bg-card md:rounded-[24px]">{photo ? <TeamPhoto photo={photo} alt={`${t.portrait} ${name}`} /> : <div className="grid aspect-[4/3] place-items-center bg-sage-soft"><div className="text-center"><UserRound className="mx-auto size-12 text-primary/50"/><p className="mt-3 text-sm font-medium text-muted-foreground">{t.portrait} {name}</p></div></div>}<div className="flex min-w-0 flex-1 flex-col p-6 md:p-8"><h3 className="break-words text-[25px] font-semibold md:text-[28px]">{name}</h3><p className="mt-1 break-words font-semibold text-primary">{role.split(" | ").map((part, i) => <span key={i} className={i ? "block" : ""}>{part}</span>)}</p><p className="mt-5 leading-7 text-muted-foreground">{bio}</p>{email ? <a href={`mailto:${email}`} className="mt-auto pt-5 inline-flex items-center gap-2 font-semibold text-primary transition-colors hover:text-success"><Mail className="size-4 shrink-0" /><span className="break-all">{email}</span></a> : null}</div></article></Reveal>;})}</div><div className="mt-10 flex justify-center"><Button asChild variant="outline"><Link to={lang === "de" ? "/ueber-uns" : "/en/about-us"}>{lang === "de" ? "Mehr über StartSaldo" : "More about StartSaldo"}<ArrowRight className="size-4" /></Link></Button></div></div></section>

      <section className="section-pad bg-sage-soft"><div className="section-shell"><Reveal><div className="text-center"><h2 className="heading-lg">{t.testiTitle}</h2></div></Reveal><Reveal className="mt-12"><div ref={testiRef} className="testi-rail" aria-label={t.testiLabel}><div className="testi-track"><div className="testi-group">{t.testimonials.map((testi) => <div key={testi.name} data-testi-card className="w-[280px] shrink-0 sm:w-[310px] md:w-auto"><article className="h-full rounded-[20px] bg-card p-8"><p className="leading-7">{testi.quote}</p><p className="mt-8 text-sm font-medium">{testi.name}</p>{testi.role ? <p className="mt-1 text-sm text-muted-foreground">{testi.role}</p> : null}</article></div>)}</div><div className="testi-group md:hidden" aria-hidden="true">{t.testimonials.map((testi) => <div key={testi.name} data-testi-card className="w-[280px] shrink-0 sm:w-[310px]"><article className="h-full rounded-[20px] bg-card p-8"><p className="leading-7">{testi.quote}</p><p className="mt-8 text-sm font-medium">{testi.name}</p>{testi.role ? <p className="mt-1 text-sm text-muted-foreground">{testi.role}</p> : null}</article></div>)}</div></div></div></Reveal></div></section>

      <section id="faq" className="section-pad bg-card"><div className="section-shell grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><Reveal><div className="text-center"><h2 className="heading-lg">{t.faqTitle}</h2><p className="mt-5 leading-7 text-muted-foreground">{t.faqSub}</p><Link to={faqPaths[lang]} className="mt-5 inline-flex items-center gap-2 font-semibold text-primary hover:text-success">{faqCopy[lang].homeAll} <ArrowRight className="size-4"/></Link></div></Reveal><Reveal delay={120}><Accordion type="single" collapsible>{homeFaq(lang).map(({id,q,a})=><AccordionItem key={id} value={id}><AccordionTrigger className="min-h-[72px] text-left text-base hover:no-underline">{q}</AccordionTrigger><AccordionContent className="max-w-[600px] pb-6 leading-7 text-muted-foreground"><div className="space-y-3">{a.map((p)=><p key={p}>{p}</p>)}</div></AccordionContent></AccordionItem>)}</Accordion></Reveal></div></section>

      <section id="kontakt" className="section-pad bg-band-surface text-band-foreground"><div className="section-shell grid gap-14 lg:grid-cols-[.8fr_1.2fr]"><Reveal><div><div className="text-center"><h2 className="heading-lg">{t.contactTitle}</h2></div><dl className="mt-10 space-y-6"><div><dt className="text-sm text-band-foreground/65">{lang === "de" ? "E-Mail" : "Email"}</dt><dd className="mt-1 font-semibold"><a href="mailto:info@startsaldo.ch" className="transition-colors hover:text-band-accent">info@startsaldo.ch</a></dd></div><div><dt className="text-sm text-band-foreground/65">{t.location}</dt><dd className="mt-1 font-semibold">{t.locationValue}</dd><dd className="mt-3"><a href="https://search.google.com/local/writereview?placeid=ChIJYV3YuEtNhUcRbeOM7T-gjeU" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-band-accent transition-colors hover:text-band-hover"><Star className="size-4 fill-current" strokeWidth={1.5} />{t.googleReview}</a></dd></div></dl></div></Reveal>
        <Reveal delay={120}>
        {sent ? (
          <div role="status" className="flex flex-col items-center px-6 py-10 text-center text-band-foreground md:px-10">
            <span className="grid size-16 place-items-center rounded-full bg-sage-soft"><CheckCircle2 className="size-8 text-success" /></span>
            <h3 className="mt-7 max-w-[460px] text-[24px] font-semibold leading-snug">{t.success}</h3>
            <Button variant="outline" className="mt-8" onClick={() => setSent(false)}>{t.newMsg}</Button>
          </div>
        ) : (
        <form className="text-band-foreground" onSubmit={handleContactSubmit}><div className="grid gap-5 sm:grid-cols-2">{[[t.fName,"name"],[t.fCompany,"firma"],[lang === "de" ? "E-Mail" : "Email","email"],[t.phone,"telefon"]].map(([label,field],i)=><label key={label} className="text-sm font-medium">{label}<input name={field} required={i===0||i===2} type={i===2?"email":i===3?"tel":"text"} className="mt-2 h-[52px] w-full rounded-[10px] border border-input bg-card px-4 text-foreground outline-none transition-colors focus:border-primary"/></label>)}</div><label className="mt-6 block text-sm font-medium">{t.fMessage}<textarea name="nachricht" required className="mt-2 min-h-[140px] w-full resize-y rounded-[10px] border border-input bg-card p-4 text-foreground outline-none transition-colors focus:border-primary"/></label>{sendError && <p role="alert" className="mt-4 text-center text-sm font-medium text-destructive">{sendError}</p>}<Button type="submit" disabled={sending} className="mt-6 w-full bg-band-accent text-band-surface hover:bg-band-hover">{sending ? t.sending : t.submit}</Button><p className="mt-4 text-center text-xs leading-5 text-band-foreground/70">{t.consent}</p></form>
        )}</Reveal></div></section>

      <footer className="bg-footer-surface py-12 text-band-foreground"><div className="section-shell"><div className="grid gap-10 md:grid-cols-[minmax(0,1.35fr)_minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,1fr)]"><div className="min-w-0"><img src={logoUrl} alt="StartSaldo" className="h-auto w-[148px]" /><p className="mt-3 max-w-[22ch] text-sm leading-6 text-band-foreground/65">{t.footerTag}</p></div><nav className="flex flex-col items-start gap-3 text-sm md:mx-auto md:w-fit"><a href="#dienstleistungen">{t.nav[0]?.[0]}</a><MainNavLinks lang={lang} className="hover:text-band-accent" />{langLink("font-semibold text-band-accent")}</nav><FooterServiceLinks lang={lang} /><div className="text-sm leading-7 md:justify-self-end"><a href="mailto:info@startsaldo.ch">info@startsaldo.ch</a><br/>{t.locationValue}</div></div><div className="mt-10 flex flex-row items-center justify-between gap-4 border-t border-band-foreground/15 pt-6 text-xs text-band-foreground/60"><p>© 2026 Digital Trust Solutions GmbH</p><LegalLinks lang={lang} /></div></div></footer>
    </main>
  );
}
