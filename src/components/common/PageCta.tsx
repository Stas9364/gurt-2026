import type { ReactNode } from "react";
import { ContactButton } from "@/components/common/ContactButton";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

interface PageCtaProps {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  topSlot?: ReactNode;
  sectionClassName?: string;
  containerClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
  buttonClassName?: string;
  buttonExternal?: boolean;
}

export function PageCta({
  title,
  description,
  buttonLabel,
  buttonHref,
  topSlot,
  sectionClassName,
  containerClassName,
  titleClassName,
  descriptionClassName,
  buttonClassName,
  buttonExternal = false,
}: PageCtaProps) {
  return (
    <section className={cn("border-t border-border py-20", sectionClassName)}>
      <Container className={cn("text-center", containerClassName)}>
        {topSlot}
        <h2
          className={cn(
            "mb-4 font-inter text-4xl font-700 uppercase md:text-5xl",
            titleClassName,
          )}
        >
          {title}
        </h2>
        <p className={cn("mx-auto mb-8 max-w-lg text-muted-foreground", descriptionClassName)}>
          {description}
        </p>
        <ContactButton
          href={buttonHref}
          variant="primary"
          className={cn("px-10 py-4 text-base", buttonClassName)}
          external={buttonExternal}
        >
          {buttonLabel}
        </ContactButton>
      </Container>
    </section>
  );
}
