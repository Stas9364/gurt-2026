import { FadeIn } from "@/components/common/FadeIn";
import { equipmentData } from "@/data/equipment";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeader } from "@/components/common/SectionHeader";
import { EquipmentCategoryCard } from "@/components/common/EquipmentCategoryCard";
import { ContactButton } from "@/components/common/ContactButton";
import { Container } from "@/components/layout/Container";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { ROUTES } from "@/lib/routes";

export function EquipmentScreen() {
  return (
    <PageWrapper
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Оборудование" },
      ]}
    >
      <PageHero
        eyebrow={equipmentData.hero.eyebrow}
        title={equipmentData.hero.title}
        subtitle={equipmentData.hero.subtitle}
      />

      {/* Stats bar */}
      <div className="border-b border-border bg-surface/50">
        <Container className="py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {equipmentData.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-inter text-3xl font-700 text-gradient-blue">
                  {stat.value}
                  {"unit" in stat && stat.unit && (
                    <span className="text-lg font-400 ml-1 text-(--accent)">{stat.unit}</span>
                  )}
                </div>
                <div className="font-mono-tech text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* Category cards */}
      <section className="py-20">
        <Container>
          <SectionHeader
            index="01"
            eyebrow="Оборудование и технологии"
            title="Выберите направление"
            subtitle="Откройте категорию, чтобы узнать о назначении оборудования и типовых задачах. Для опубликованных моделей доступны характеристики; по новым направлениям состав оборудования уточняется."
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {equipmentData.categories.map((category, index) => (
              <FadeIn key={category.id} delay={index * 0.08} className="h-full">
                <EquipmentCategoryCard
                  href={`${ROUTES.equipment.root}/${category.id}`}
                  title={category.name}
                  description={category.cardDescription}
                  placeholderLabel={category.placeholderLabel}
                  // image={category.image}
                  machineCount={category.items.length}
                  inventoryPending={"inventoryPending" in category && category.inventoryPending}
                  className="h-full"
                />
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>



      {/* CTA */}
      <section className="py-20 border-t border-border">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="font-mono-tech text-sm text-(--accent) tracking-widest">ПОДХОДИТ ПОД ВАШУ ЗАДАЧУ?</span>
              <h2 className="font-inter text-4xl md:text-5xl font-700 uppercase mt-2 mb-4">
                Уточните габариты деталей
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Снабженцы крупных заводов часто ищут подрядчика под конкретные размеры деталей. Если ваши детали укладываются в возможности нашего оборудования — пишите, мы готовы взяться.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <ContactButton
                href={ROUTES.contacts}
                variant="primary"
                className="flex-1 justify-center py-4 text-base"
              >
                Обсудить заказ
              </ContactButton>
              <ContactButton
                href={ROUTES.services.custom}
                variant="outline"
                className="flex-1 justify-center py-4 text-base"
              >
                По чертежам →
              </ContactButton>
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
