import Link from "next/link";
import { Container } from "@/components/layout/Container";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className="border-b border-border/80 bg-background/80">
      <Container>
        <nav aria-label="Хлебные крошки" className="py-3">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            {items.map((item, index) => {
              const isLast = index === items.length - 1;

              return (
                <li key={`${item.label}-${index}`} className="flex items-center gap-2">
                  {item.href && !isLast ? (
                    <Link href={item.href} className="transition-colors hover:text-foreground">
                      {item.label}
                    </Link>
                  ) : (
                    <span className={isLast ? "text-foreground" : undefined}>{item.label}</span>
                  )}
                  {!isLast && <span aria-hidden="true">/</span>}
                </li>
              );
            })}
          </ol>
        </nav>
      </Container>
    </div>
  );
}
