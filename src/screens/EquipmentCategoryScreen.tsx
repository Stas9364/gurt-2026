import { FadeIn } from "@/components/common/FadeIn";
import { EquipmentCard } from "@/components/common/EquipmentCard";
import { ContactButton } from "@/components/common/ContactButton";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Container } from "@/components/layout/Container";
import { PageWrapper } from "@/components/layout/PageWrapper";
import type { EquipmentCategory } from "@/data/equipment";
import { ROUTES } from "@/lib/routes";

interface EquipmentCategoryScreenProps {
  category: EquipmentCategory;
}

export function EquipmentCategoryScreen({ category }: EquipmentCategoryScreenProps) {
  const inventoryPending = "inventoryPending" in category && category.inventoryPending;
  const serviceHref = "serviceHref" in category ? category.serviceHref : undefined;
  const serviceLabel =
    "serviceLabel" in category ? category.serviceLabel : "Изготовление по чертежам";

  return (
    <PageWrapper
      breadcrumbs={[
        { label: "Главная", href: "/" },
        { label: "Оборудование", href: "/oborudovanie" },
        { label: category.name },
      ]}
    >
      <PageHero
        eyebrow={category.hero.eyebrow}
        title={category.hero.title}
        subtitle={category.hero.subtitle}
      >
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <ContactButton href="/oborudovanie" variant="outline" className="justify-center px-6 py-3">
            Все категории
          </ContactButton>
          <ContactButton href="/contacts" variant="primary" className="justify-center px-6 py-3">
            Отправить чертёж
          </ContactButton>
        </div>
      </PageHero>

      <section className="py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_0.65fr]">
            <div>
              <SectionHeader
                index="01"
                eyebrow="Описание"
                title="Для каких задач подходит эта категория"
              />
              <FadeIn>
                <p className="max-w-3xl text-base leading-relaxed text-muted-foreground">
                  {category.seoIntro}
                </p>
              </FadeIn>
            </div>

            <FadeIn className="h-full">
              <div className="flex h-full flex-col justify-between border border-border bg-surface p-8">
                <div>
                  <div className="mb-3 font-mono-tech text-sm uppercase tracking-[0.24em] text-(--accent)">
                    {inventoryPending ? "Состав оборудования" : "Состав категории"}
                  </div>
                  <h2 className="mb-4 font-inter text-3xl font-700 uppercase tracking-tight text-foreground">
                    {inventoryPending
                      ? "Модели уточняются"
                      : `${category.items.length} единиц оборудования`}
                  </h2>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {inventoryPending
                      ? "Информация о моделях и технических характеристиках будет добавлена после уточнения состава оборудования."
                      : "Внутри страницы собраны конкретные модели станков, чтобы вы могли быстро оценить габариты, класс оборудования и применимость под свою задачу."}
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3">
                  {category.benefits.map((benefit) => (
                    <div key={benefit} className="border border-border/80 bg-(--bg-deep) px-4 py-3 text-sm text-foreground">
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <SectionHeader
            index="03"
            eyebrow={inventoryPending ? "Информация" : "Модели"}
            title={
              inventoryPending
                ? category.items.length > 0
                  ? `Примеры карточек: ${category.name}`
                  : `Возможности: ${category.name}`
                : `Оборудование в категории "${category.name}"`
            }
            subtitle={
              inventoryPending
                ? category.items.length > 0
                  ? "Это демонстрационные карточки. Замените названия, фотографии и характеристики на фактические данные оборудования перед публикацией."
                  : "Состав оборудования и технические характеристики добавим после уточнения моделей."
                : "Каждая карточка ниже показывает конкретную модель оборудования и базовые технические характеристики."
            }
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {category.items.length > 0 ? (
              category.items.map((item, index) => (
                <FadeIn key={item.model} delay={index * 0.08} className="h-full">
                  <EquipmentCard
                    model={item.model}
                    type={item.type}
                    manufacturer={item.manufacturer}
                    specs={[...item.specs]}
                    images={item.images}
                    cnc={item.cnc}
                    isMock={"isMock" in item && item.isMock}
                    className="h-full"
                  />
                </FadeIn>
              ))
            ) : (
              <div className="border border-border bg-surface p-8 text-sm leading-relaxed text-muted-foreground sm:col-span-2 xl:col-span-3">
                {inventoryPending
                  ? "Карточки оборудования и технические параметры будут опубликованы после уточнения моделей. Возможность выполнения конкретной задачи можно обсудить с нами уже сейчас."
                  : "Для этой категории пока не добавлены модели оборудования."}
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="border-t border-border py-20">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="font-mono-tech text-sm tracking-[0.24em] text-(--accent)">
                ПОДБОР ОБОРУДОВАНИЯ
              </span>
              <h2 className="mt-2 mb-4 font-inter text-4xl font-700 uppercase tracking-tight text-foreground md:text-5xl">
                Подскажем, подходит ли эта категория под ваш заказ
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Если у вас есть чертёж, эскиз или просто размеры детали, мы поможем определить
                оптимальный маршрут обработки и подберём нужный тип станков под объём и требования к
                точности.
              </p>
              {serviceHref && (
                <p className="mt-4 text-sm text-muted-foreground">
                  На этом оборудовании доступна услуга{" "}
                  <a
                    href={serviceHref}
                    className="font-500 text-[var(--accent)] underline decoration-[rgba(var(--accent-rgb),0.35)] underline-offset-4"
                  >
                    «{serviceLabel}»
                  </a>
                  .
                </p>
              )}
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <ContactButton href="/contacts" variant="primary" className="flex-1 justify-center py-4 text-base">
                Обсудить задачу
              </ContactButton>
              <ContactButton
                href={serviceHref || ROUTES.equipment.root}
                variant="outline"
                className="flex-1 justify-center py-4 text-base"
              >
                {serviceHref ? `${serviceLabel} →` : "Назад к категориям"}
              </ContactButton>
            </div>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
