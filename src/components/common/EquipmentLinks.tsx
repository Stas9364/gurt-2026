import Link from "next/link";
import { Container } from "@/components/layout/Container";

export interface EquipmentLink {
  label: string;
  href: string;
}

interface EquipmentLinksProps {
  links: readonly EquipmentLink[];
  title?: string;
}

export function EquipmentLinks({
  links,
  title = "Оборудование для этой услуги",
}: EquipmentLinksProps) {
  if (links.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-border bg-surface/30 py-16">
      <Container>
        <div className="relative overflow-hidden border border-border bg-surface">
          <div
            aria-hidden="true"
            className="absolute left-0 top-0 h-full w-[3px] bg-[var(--accent)]"
          />
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 h-16 w-16 border-r border-t border-[rgba(var(--accent-rgb),0.25)]"
          />

          <div className="grid md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="px-6 py-8 sm:px-9 sm:py-10">
              <div className="mb-4 flex items-center gap-3">
                <span className="font-mono-tech text-xs tracking-[0.24em] text-[var(--accent)]">
                  ПРОИЗВОДСТВО
                </span>
                <span className="h-px w-10 bg-[rgba(var(--accent-rgb),0.35)]" />
              </div>
              <h2 className="max-w-xl font-inter text-2xl font-700 uppercase leading-tight tracking-tight text-foreground sm:text-3xl">
                {title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Посмотрите станки и технические параметры, на которых выполняется эта операция.
              </p>
            </div>

            <div className="flex min-w-0 flex-col justify-center gap-3 border-t border-border p-4 md:min-w-72 md:border-l md:border-t-0 md:p-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex items-center justify-between gap-5 border border-border bg-[var(--bg-deep)] px-5 py-4 text-left transition-all duration-200 hover:border-[rgba(var(--accent-rgb),0.55)] hover:bg-[rgba(var(--accent-rgb),0.06)]"
              >
                <span>
                  <span className="block font-mono-tech text-xs uppercase tracking-[0.18em] text-muted-foreground">
                    Перейти к разделу
                  </span>
                  <span className="mt-1 block text-sm font-500 text-foreground transition-colors group-hover:text-[var(--accent)]">
                    {link.label}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 shrink-0 items-center justify-center border border-border text-lg text-[var(--accent)] transition-all group-hover:border-[var(--accent)] group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
            ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
