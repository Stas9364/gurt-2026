import { FadeIn } from "@/components/common/FadeIn";
import { PageCta } from "@/components/common/PageCta";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeader } from "@/components/common/SectionHeader";
import { TechSpec } from "@/components/common/TechSpec";
import { Container } from "@/components/layout/Container";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ROUTES } from "@/lib/routes";
import { FaqSection } from "@/components/common/FaqSection";
import { EquipmentLinks } from "@/components/common/EquipmentLinks";

interface ProcessService {
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  capabilities: readonly {
    title: string;
    description: string;
  }[];
  operations: readonly string[];
  accuracy: {
    title: string;
    items: readonly {
      label: string;
      value: string;
      highlight?: boolean;
    }[];
  };
  requestDetails: readonly {
    title: string;
    description: string;
  }[];
  faq?: readonly {
    q: string;
    a: string;
  }[];
}

interface ProcessServiceScreenProps {
  service: ProcessService;
  equipmentLinks: readonly {
    label: string;
    href: string;
  }[];
}

export function ProcessServiceScreen({ service, equipmentLinks }: ProcessServiceScreenProps) {
  return (
    <PageWrapper
      breadcrumbs={[
        { label: "Главная", href: ROUTES.home },
        { label: service.hero.title },
      ]}
    >
      <PageHero
        eyebrow={service.hero.eyebrow}
        title={service.hero.title}
        subtitle={service.hero.subtitle}
      />

      <section className="py-20">
        <Container>
          <SectionHeader
            index="01"
            eyebrow="Возможности"
            title="Виды работ"
          />
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {service.capabilities.map((capability, index) => (
              <FadeIn key={capability.title} delay={index * 0.08} className="h-full">
                <article className="h-full border border-border bg-surface p-8 transition-colors hover:border-[rgba(var(--accent-rgb),0.4)]">
                  <h3 className="mb-3 font-inter text-xl font-700 uppercase tracking-wide text-foreground">
                    {capability.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {capability.description}
                  </p>
                </article>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-surface/30 py-20">
        <Container>
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div>
              <SectionHeader index="02" eyebrow="Операции" title="Виды работ" />
              <FadeIn>
                <ul className="space-y-3">
                  {service.operations.map((operation) => (
                    <li key={operation} className="flex items-center gap-3 text-sm text-foreground">
                      <span className="h-1.5 w-1.5 shrink-0 bg-[var(--accent)]" />
                      {operation}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            </div>
            <div>
              <SectionHeader index="03" eyebrow="Точность" title={service.accuracy.title} />
              <TechSpec items={service.accuracy.items.map((item) => ({ ...item }))} />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeader
            index="04"
            eyebrow="Заявка"
            title="Что приложить для расчёта"
            subtitle="Чем точнее исходные данные, тем проще оценить возможность и параметры выполнения заказа."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {service.requestDetails.map((detail, index) => (
              <FadeIn key={detail.title} delay={index * 0.08}>
                <div className="h-full border border-border bg-surface p-6">
                  <h3 className="mb-2 font-inter text-sm font-600 text-foreground">
                    {detail.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {detail.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      {service.faq && <FaqSection items={service.faq} index="05" />}

      <EquipmentLinks links={equipmentLinks} />

      <PageCta
        title="Обсудим вашу задачу"
        description="Отправьте чертёж или опишите задачу — уточним возможность выполнения и необходимые параметры."
        buttonHref={ROUTES.contacts}
        buttonLabel="Связаться с нами →"
      />
    </PageWrapper>
  );
}
