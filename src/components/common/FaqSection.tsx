import { FadeIn } from "@/components/common/FadeIn";
import { SectionHeader } from "@/components/common/SectionHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { createFaqJsonLd } from "@/lib/seo";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqSectionProps {
  items: readonly FaqItem[];
  index?: string;
}

export function FaqSection({ items, index = "05" }: FaqSectionProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <>
      <JsonLd
        data={createFaqJsonLd(
          items.map((item) => ({ question: item.q, answer: item.a })),
        )}
      />
      <section className="border-t border-border bg-surface/30 py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeader index={index} eyebrow="FAQ" title="Частые вопросы" centered />
        <div className="space-y-4">
          {items.map((item, itemIndex) => (
            <FadeIn key={item.q} delay={itemIndex * 0.1}>
              <article className="border border-border bg-surface p-6">
                <h3 className="mb-3 font-inter text-sm font-500 text-[var(--accent)]">
                  {item.q}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
      </section>
    </>
  );
}
