import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface EquipmentCategoryCardProps {
  href: string;
  title: string;
  description: string;
  placeholderLabel: string;
  image?: string;
  machineCount: number;
  inventoryPending?: boolean;
  className?: string;
}

export function EquipmentCategoryCard({
  href,
  title,
  description,
  placeholderLabel,
  image,
  machineCount,
  inventoryPending = false,
  className,
}: EquipmentCategoryCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full flex-col overflow-hidden border border-border bg-surface transition-all duration-300 hover:border-[rgba(var(--accent-rgb),0.4)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.18)]",
        className
      )}
    >
      <div className="relative flex h-[400px] items-center justify-center overflow-hidden border-b border-border bg-(--bg-deep)">
        <div className="grid-bg-fine absolute inset-0 opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(var(--accent-rgb),0.14),transparent_58%)] opacity-80" />
        {image ? (
          <Image
            src={image}
            alt={title}
            fill
            unoptimized
            sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="relative text-center">
            <div className="mb-2 font-inter text-6xl font-700 tracking-[0.18em] text-[rgba(var(--accent-rgb),0.12)]">
              {placeholderLabel}
            </div>
            <div className="font-mono-tech text-sm tracking-[0.28em] text-muted-foreground">
              [ИЗОБРАЖЕНИЕ КАТЕГОРИИ]
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="font-mono-tech text-sm uppercase tracking-[0.24em] text-(--accent)">
            {inventoryPending ? "МОДЕЛИ УТОЧНЯЮТСЯ" : `${machineCount} ед.`}
          </span>
          <span className="font-mono-tech text-sm uppercase tracking-[0.24em] text-muted-foreground transition-colors group-hover:text-(--accent)">
            Подробнее
          </span>
        </div>

        <h3 className="mb-3 font-inter text-2xl font-700 uppercase tracking-tight text-foreground transition-colors group-hover:text-(--accent)">
          {title}
        </h3>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-muted-foreground">{description}</p>

        <div className="flex items-center gap-2 font-mono-tech text-sm uppercase tracking-[0.2em] text-foreground">
          Перейти к категории
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
