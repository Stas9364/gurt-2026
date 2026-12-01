"use client";

import dynamic from "next/dynamic";
import { memo, useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
const ImageGalleryDialog = dynamic(
  () => import("@/components/common/ImageGalleryDialog").then((module) => module.ImageGalleryDialog),
  { ssr: false }
);

interface PortfolioCardProps {
  title: string;
  material: string;
  industry: string;
  category: string;
  dimensions?: string;
  tolerance?: string;
  image?: string;
  images?: readonly string[];
  className?: string;
}

export const PortfolioCard = memo(function PortfolioCard({
  title,
  material,
  industry,
  category,
  dimensions,
  tolerance,
  image,
  images,
  className,
}: PortfolioCardProps) {
  const galleryImages = useMemo(() => {
    const normalizedImages = (images ?? []).filter(Boolean);

    if (normalizedImages.length > 0) {
      return normalizedImages;
    }

    return image ? [image] : [];
  }, [image, images]);

  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={cn(
          "group relative flex w-full flex-col overflow-hidden border border-border bg-surface text-left",
          "cursor-pointer transition-all duration-300 hover:border-[rgba(var(--accent-rgb),0.4)]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[rgba(var(--accent-rgb),0.45)] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          className
        )}
      >
        <div className="relative flex h-52 items-center justify-center overflow-hidden bg-(--bg-deep)">
          <div className="grid-bg-fine absolute inset-0 opacity-40" />
          <div className="relative text-center">
            <div className="font-inter text-6xl font-700 leading-none text-[rgba(var(--accent-rgb),0.06)]">
              {category.toUpperCase().slice(0, 2)}
            </div>
            <div className="mt-1 font-mono-tech text-sm tracking-widest text-muted-foreground">[ФОТО]</div>
          </div>
          <div className="absolute inset-0 bg-[rgba(var(--accent-rgb),0.06)] opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute top-3 left-3">
            <Badge className="rounded-none border border-[rgba(var(--accent-rgb),0.3)] bg-[rgba(0,0,0,0.7)] px-2 py-0.5 font-mono-tech text-sm tracking-widest text-(--accent)">
              {category}
            </Badge>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <h3 className="mb-3 font-inter text-lg font-700 uppercase tracking-wide leading-tight text-foreground transition-colors group-hover:text-(--accent)">
            {title}
          </h3>

          <div className="mt-auto grid grid-cols-2 gap-2">
            <div>
              <p className="mb-0.5 font-mono-tech text-sm text-muted-foreground">МАТЕРИАЛ</p>
              <p className="text-sm text-foreground">{material}</p>
            </div>
            <div>
              <p className="mb-0.5 font-mono-tech text-sm text-muted-foreground">ОТРАСЛЬ</p>
              <p className="text-sm text-foreground">{industry}</p>
            </div>
            {dimensions && (
              <div>
                <p className="mb-0.5 font-mono-tech text-sm text-muted-foreground">ГАБАРИТЫ</p>
                <p className="font-mono-tech text-sm text-foreground">{dimensions}</p>
              </div>
            )}
            {tolerance && (
              <div>
                <p className="mb-0.5 font-mono-tech text-sm text-muted-foreground">ДОПУСК</p>
                <p className="font-mono-tech text-sm text-(--accent)">{tolerance}</p>
              </div>
            )}
          </div>
        </div>
      </button>

      <ImageGalleryDialog
        open={isOpen}
        onOpenChange={setIsOpen}
        title={title}
        subtitle={category}
        images={galleryImages}
        emptyHint="ДОБАВЬТЕ ИЗОБРАЖЕНИЯ В ПОЛЯ `image` ИЛИ `images`"
      />
    </>
  );
});
