import type { Lang } from "@/components/home-copy";
import type { ArticleBlock } from "@/components/ratgeber";
import { ArticleBlocks } from "@/components/ratgeber-page";
import { Reveal } from "@/components/reveal";
import { servicePaths, type GmbhBlock, type ServiceCopy } from "@/components/service-pages";

const toArticleBlock = (block: GmbhBlock, label: string): ArticleBlock =>
  block.type === "table" ? { ...block, label }
    : block.type === "link" ? { type: "paragraph", text: `[${block.label} →](${servicePaths[block.slug].de})` }
    : block;

/** Target-group pages reuse the guide's article column and content blocks, so both look identical. */
export function GmbhSections({ sections, lang }: { sections: NonNullable<ServiceCopy["sections"]>; lang: Lang }) {
  return <section className="section-pad bg-card">
    <div className="section-shell max-w-[720px] min-w-0 space-y-10">
      {sections.map((section) => <section key={section.title}>
        <Reveal>
          <h2 className="text-[24px] font-semibold md:text-[28px]">{section.title}</h2>
          <ArticleBlocks blocks={section.blocks.map((block) => toArticleBlock(block, section.title))} lang={lang} />
        </Reveal>
      </section>)}
    </div>
  </section>;
}
