import { ContactButton } from "@/components/common/ContactButton";
import { Container } from "@/components/layout/Container";
import { PageWrapper } from "@/components/layout/PageWrapper";

export default function NotFound() {
  return (
    <PageWrapper>
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden border-b border-border py-12 sm:py-16">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(var(--accent-rgb),0.14)_0%,transparent_65%)]" />

        <Container>
          <div className="mx-auto max-w-3xl border border-border bg-surface/80 p-8 text-center backdrop-blur-sm sm:p-12">
            <span className="font-mono-tech text-sm tracking-[0.28em] text-(--accent)">
              [ ОШИБКА НАВИГАЦИИ ]
            </span>

            <div className="mt-4 mb-2 font-inter text-7xl font-700 leading-none text-[rgba(var(--accent-rgb),0.2)] sm:text-8xl">
              404
            </div>

            <h1 className="mb-4 font-inter text-3xl font-700 uppercase text-foreground sm:text-4xl">
              Страница не найдена
            </h1>
            <p className="mx-auto mb-8 max-w-xl text-muted-foreground">
              Похоже, ссылка устарела или адрес введён с ошибкой. Вернитесь на главную и продолжите
              навигацию по сайту.
            </p>

            <ContactButton href="/" variant="primary" className="px-10 py-4 text-base">
              На главную →
            </ContactButton>
          </div>
        </Container>
      </section>
    </PageWrapper>
  );
}
