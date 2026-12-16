import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import type { Lang } from "@/components/home-copy";
import { Reveal } from "@/components/reveal";
import { servicePaths, type ServiceCopy } from "@/components/service-pages";

/** Editorial service sections retain the site's alternating surfaces. */
export function GmbhSections({ sections, lang }: { sections: NonNullable<ServiceCopy["sections"]>; lang: Lang }) {
  return sections.map((section, index) => <section key={section.title} className={`section-pad ${index % 2 === 0 ? "bg-card" : "bg-sage-soft"}`}>
    <div className="section-shell max-w-[900px] min-w-0">
      <Reveal><h2 className="heading-lg">{section.title}</h2></Reveal>
      <div className="mt-6 space-y-5">
        {section.blocks.map((block, i) => <Reveal key={i}>
          {block.type === "paragraph" ? <p className="text-base leading-7 text-foreground/85">{block.text}</p>
            : block.type === "list" ? <ul className="grid gap-3 rounded-[20px] border border-border p-5 md:p-7">{block.items.map(item => <li key={item} className="flex gap-3 text-[15px] leading-7"><Check aria-hidden="true" strokeWidth={1.75} className="mt-1.5 size-4 shrink-0 text-success" /><span>{item}</span></li>)}</ul>
            : block.type === "link" ? <Link to={servicePaths[block.slug][lang]} className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline">{block.label}<ArrowRight className="size-4 shrink-0" /></Link>
            : <div className="overflow-hidden rounded-[20px] border border-border">
              <table lang={lang === "de" ? "de-CH" : "en"} aria-label={section.title} className="w-full table-fixed border-collapse text-left text-[13px] leading-6 md:text-[15px]">
                <thead className="bg-sage-soft text-primary"><tr>{block.headers.map(header => <th key={header} scope="col" className="hyphens-auto break-words px-3 py-4 font-semibold md:px-5">{header}</th>)}</tr></thead>
                <tbody className="divide-y divide-border bg-card">{block.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => c === 0 ? <th key={c} scope="row" className="hyphens-auto break-words px-3 py-4 font-medium md:px-5">{cell}</th> : <td key={c} className="hyphens-auto break-words px-3 py-4 text-foreground/85 md:px-5">{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>}
        </Reveal>)}
      </div>
    </div>
  </section>);
}