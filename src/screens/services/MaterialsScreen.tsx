import { FadeIn } from "@/components/common/FadeIn";
import { materialsData } from "@/data/services/materials";
import { PageHero } from "@/components/common/PageHero";
import { PageCta } from "@/components/common/PageCta";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TechSpec } from "@/components/common/TechSpec";
import { Container } from "@/components/layout/Container";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { FaqSection } from "@/components/common/FaqSection";
import { EquipmentLinks } from "@/components/common/EquipmentLinks";
import { ROUTES } from "@/lib/routes";

export function MaterialsScreen() {
  return (
    <PageWrapper
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Обработка материалов" },
      ]}
    >
      <PageHero
        eyebrow={materialsData.hero.eyebrow}
        title={materialsData.hero.title}
        subtitle={materialsData.hero.subtitle}
      />

      {/* Materials grid */}
      <section className="py-20">
        <Container>
          <SectionHeader index="01" eyebrow="Виды металлов" title="Обрабатываемые материалы" />
          <div className="space-y-6">
            {materialsData.materials.map((mat, i) => (
              <FadeIn key={mat.id} delay={i * 0.08}>
                <div className="group border border-border bg-surface hover:border-[rgba(var(--accent-rgb),0.4)] transition-all overflow-hidden">
                  <div className="grid grid-cols-1 lg:grid-cols-3">
                    <div className="p-8 border-b lg:border-b-0 lg:border-r border-border">
                      <div className="text-4xl mb-3 font-mono-tech">{mat.icon}</div>
                      <h3 className="font-inter text-2xl font-700 uppercase tracking-wide text-foreground mb-4 group-hover:text-[var(--accent)] transition-colors">
                        {mat.name}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {mat.grades.map((grade) => (
                          <span key={grade} className="font-mono-tech text-sm px-2 py-1 border border-border text-muted-foreground">
                            {grade}
                          </span>
                        ))}
                      </div>
                      <div className="mt-4 font-mono-tech text-sm text-muted-foreground">Твёрдость: {mat.hardness}</div>
                    </div>
                    <div className="p-8 border-b lg:border-b-0 lg:border-r border-border">
                      <p className="font-mono-tech text-sm text-[var(--accent)] tracking-widest uppercase mb-2">Применение</p>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{mat.applications}</p>
                      <div className="border-l-2 border-[var(--accent)] pl-4">
                        <p className="text-sm text-muted-foreground italic">{mat.note}</p>
                      </div>
                    </div>
                    <div className="p-8">
                      <TechSpec title="Свойства" items={mat.properties.map((p) => ({ label: p.label, value: p.value }))} />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {/* Note about customer material */}
      <section className="py-16 bg-surface/30 border-y border-border">
        <Container>
          <div className="flex gap-6 items-start border border-[rgba(var(--accent-rgb),0.3)] bg-[rgba(var(--accent-rgb),0.05)] p-8">
            <div className="shrink-0 w-10 h-10 border border-[var(--accent)] flex items-center justify-center text-[var(--accent)]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8v4M12 16h.01" />
              </svg>
            </div>
            <div>
              <h3 className="font-inter text-xl font-700 uppercase text-foreground mb-2">{materialsData.note.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{materialsData.note.text}</p>
            </div>
          </div>
        </Container>
      </section>

      <FaqSection items={materialsData.faq} index="03" />

      <EquipmentLinks
        title="Оборудование для обработки материалов"
        links={[
          { label: "Токарные станки", href: ROUTES.equipment.turning },
          { label: "Фрезерные станки", href: ROUTES.equipment.milling },
          { label: "Шлифовальные станки", href: ROUTES.equipment.grinding },
        ]}
      />

      {/* CTA */}
      <PageCta
        title="Нужна обработка вашего материала?"
        description="Свяжитесь с нами — уточним возможности и рассчитаем стоимость."
        buttonHref="/contacts"
        buttonLabel="Получить расчёт →"
      />
    </PageWrapper>
  );
}
