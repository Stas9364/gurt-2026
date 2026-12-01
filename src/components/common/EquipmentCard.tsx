"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
const ImageGalleryDialog = dynamic(
  () => import("@/components/common/ImageGalleryDialog").then((module) => module.ImageGalleryDialog),
  { ssr: false }
);

interface EquipmentSpec {
  label: string;
  value: string;
}

interface EquipmentCardProps {
  model: string;
  type: string;
  manufacturer?: string;
  specs: EquipmentSpec[];
  image?: string;
  images?: readonly string[];
  cnc?: boolean;
  isMock?: boolean;
  className?: string;
}

export function EquipmentCard({
  model,
  type,
  manufacturer,
  specs,
  image,
  images,
  cnc = false,
  isMock = false,
  className,
}: EquipmentCardProps) {
  const galleryImages = useMemo(() => {
    const normalizedImages = (images ?? []).filter(Boolean);

    if (normalizedImages.length > 0) {
      return normalizedImages;
    }

    return image ? [image] : [];
  }, [image, images]);

  const [isOpen, setIsOpen] = useState(false);
  const hasRealImages = galleryImages.length > 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "group relative flex h-full w-full min-w-0 flex-col overflow-hidden border border-border bg-surface text-left transition-all duration-300 hover:cursor-pointer hover:border-[rgba(var(--accent-rgb),0.4)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(var(--accent-rgb),0.45)] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className
        )}
      >
        <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-border bg-(--bg-deep)">
          <div className="grid-bg-fine absolute inset-0 opacity-60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(var(--accent-rgb),0.16),transparent_58%)] opacity-80 transition-opacity duration-300 group-hover:opacity-100" />

          {hasRealImages ? (
            <Image
              src={galleryImages[0]}
              alt={`${model} — фото 1`}
              fill
              unoptimized
              sizes="(min-width: 1280px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="relative text-center">
              <div className="mb-1 font-inter text-5xl font-700 leading-none text-[rgba(var(--accent-rgb),0.08)]">
                {type.toUpperCase().slice(0, 3)}
              </div>
              <div className="font-mono-tech text-sm tracking-widest text-muted-foreground">
                [ФОТО СКОРО]
              </div>
            </div>
          )}

          <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/55 via-black/10 to-transparent" />

          <div className="absolute left-3 top-3 flex items-center gap-2">
            {isMock && (
              <Badge className="rounded-none border border-amber-300/30 bg-amber-500/90 px-2 py-0.5 font-mono-tech text-sm tracking-widest text-black">
                ДЕМО
              </Badge>
            )}
            {cnc && (
              <Badge className="rounded-none bg-(--accent) px-2 py-0.5 font-mono-tech text-sm tracking-widest text-white">
                ЧПУ
              </Badge>
            )}
            {hasRealImages && (
              <Badge className="rounded-none border border-white/10 bg-black/45 px-2 py-0.5 font-mono-tech text-sm tracking-widest text-white backdrop-blur-sm">
                {galleryImages.length} ФОТО
              </Badge>
            )}
          </div>

        </div>

        <div className="flex flex-1 flex-col p-5">
          <div className="mb-4">
            <p className="mb-1 font-mono-tech text-sm uppercase tracking-widest text-muted-foreground">
              {manufacturer || type}
            </p>
            <h3 className="font-inter text-xl font-700 uppercase tracking-wide text-foreground transition-colors group-hover:text-(--accent)">
              {model}
            </h3>
          </div>

          <div className="mt-auto space-y-2">
            {specs.map((spec, i) => (
              <div key={i} className="flex items-start justify-between gap-3">
                <span className="text-sm leading-snug text-muted-foreground">{spec.label}</span>
                <span className="font-mono-tech text-sm leading-snug text-foreground text-right">
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute right-0 bottom-0 left-0 h-px bg-linear-to-r from-transparent via-[rgba(255,107,0,0)] to-transparent transition-all duration-500 group-hover:via-[rgba(var(--accent-rgb),0.5)]" />
      </button>

      <ImageGalleryDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        title={model}
        subtitle={type}
        images={galleryImages}
        emptyHint="ДОБАВЬТЕ ИЗОБРАЖЕНИЯ В МАССИВ `images`"
      />
    </>
  );
}
