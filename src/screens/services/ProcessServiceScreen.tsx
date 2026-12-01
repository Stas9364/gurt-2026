import { FadeIn } from "@/components/common/FadeIn";
import { PageCta } from "@/components/common/PageCta";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Container } from "@/components/layout/Container";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ROUTES } from "@/lib/routes";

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
  requestDetails: readonly {
    title: string;
    description: string;
  }[];
}

interface ProcessServiceScreenProps {
  service: ProcessService;
}

export function ProcessServiceScreen({ service }: ProcessServiceScreenProps) {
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
          <SectionHeader
            index="02"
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

      <PageCta
        title="Обсудим вашу задачу"
        description="Отправьте чертёж или опишите задачу — уточним возможность выполнения и необходимые параметры."
        buttonHref={ROUTES.contacts}
        buttonLabel="Связаться с нами →"
      />
    </PageWrapper>
  );
}
