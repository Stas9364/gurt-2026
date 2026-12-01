"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type WheelEvent } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ImageIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ImageGallerySliderProps {
  open: boolean;
  title: string;
  subtitle: string;
  images: readonly string[];
  emptyHint?: string;
}

export function ImageGallerySlider({
  open,
  title,
  subtitle,
  images,
  emptyHint = "ДОБАВЬТЕ ИЗОБРАЖЕНИЯ В МАССИВ `images`",
}: ImageGallerySliderProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: images.length > 1,
  });

  const totalSlides = Math.max(images.length, 1);
  const hasRealImages = images.length > 0;
  const safeImageIndex = hasRealImages ? Math.min(activeImageIndex, images.length - 1) : 0;

  const updateActiveImageIndex = useCallback(() => {
    if (!emblaApi) {
      return;
    }

    setActiveImageIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!open || !emblaApi) {
      return;
    }

    emblaApi.scrollTo(0, true);
  }, [open, emblaApi]);

  useEffect(() => {
    if (!emblaApi || !hasRealImages) {
      return;
    }

    emblaApi.on("select", updateActiveImageIndex);
    emblaApi.on("reInit", updateActiveImageIndex);

    return () => {
      emblaApi.off("select", updateActiveImageIndex);
      emblaApi.off("reInit", updateActiveImageIndex);
    };
  }, [emblaApi, hasRealImages, updateActiveImageIndex]);

  function showPrevImage() {
    emblaApi?.scrollPrev();
  }

  function showNextImage() {
    emblaApi?.scrollNext();
  }

  function handleWheelScroll(event: WheelEvent<HTMLDivElement>) {
    if (!emblaApi || !hasRealImages || totalSlides <= 1) {
      return;
    }

    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      if (event.deltaY > 0) {
        emblaApi.scrollNext();
      } else {
        emblaApi.scrollPrev();
      }
    }
  }

  return (
    <div
      className="relative flex min-h-[520px] items-center justify-center bg-black md:h-[800px] md:min-h-[800px]"
      onWheel={handleWheelScroll}
    >
      {hasRealImages ? (
        <div ref={emblaRef} className="h-full w-full overflow-hidden">
          <div className="flex h-full">
            {images.map((imageSource, index) => (
              <div
                key={`${title}-image-${index}`}
                className="relative min-h-[520px] min-w-0 flex-[0_0_100%] md:h-[800px] md:min-h-[800px]"
              >
                <Image
                  src={imageSource}
                  alt={`${title} — фото ${index + 1}`}
                  fill
                  unoptimized
                  sizes="100vw"
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex h-full min-h-[520px] w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_top,rgba(var(--accent-rgb),0.18),transparent_58%)] px-8 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
            <ImageIcon className="h-7 w-7 text-white/70" />
          </div>
          <div className="mb-2 font-inter text-4xl font-700 uppercase tracking-[0.12em] text-white/90">
            {subtitle}
          </div>
          <p className="max-w-md font-mono-tech text-sm tracking-[0.24em] text-white/55">{emptyHint}</p>
        </div>
      )}

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <Badge className="rounded-none border border-white/10 bg-black/45 px-2 py-1 font-mono-tech text-xs tracking-[0.24em] text-white backdrop-blur-sm">
          {safeImageIndex + 1} / {totalSlides}
        </Badge>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

      {hasRealImages && totalSlides > 1 && (
        <>
          <div className="absolute inset-y-0 left-0 flex items-center p-3">
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              onClick={showPrevImage}
              className="pointer-events-auto rounded-full border border-white/10 bg-black/35 text-white hover:bg-black/60"
              aria-label="Предыдущее фото"
            >
              <ChevronLeft className="h-5 w-5" />
            </Button>
          </div>

          <div className="absolute inset-y-0 right-0 flex items-center p-3">
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              onClick={showNextImage}
              className="pointer-events-auto rounded-full border border-white/10 bg-black/35 text-white hover:bg-black/60"
              aria-label="Следующее фото"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </>
      )}

      {hasRealImages && totalSlides > 1 && (
        <div className="absolute right-0 bottom-0 left-0 px-5 pb-5">
          <div className="mx-auto grid max-w-3xl grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6">
            {images.map((thumbnailImage, index) => {
              const isActive = index === activeImageIndex;

              return (
                <button
                  key={`${title}-thumb-${index}`}
                  type="button"
                  onClick={() => emblaApi?.scrollTo(index)}
                  className={cn(
                    "group/thumb relative aspect-square overflow-hidden border bg-black/40 transition-all duration-200",
                    isActive
                      ? "border-[rgba(var(--accent-rgb),0.65)] shadow-[0_0_0_1px_rgba(var(--accent-rgb),0.35)]"
                      : "border-white/10 hover:border-[rgba(var(--accent-rgb),0.35)]"
                  )}
                  aria-label={`Открыть фото ${index + 1}`}
                >
                  <Image
                    src={thumbnailImage}
                    alt={`${title} — миниатюра ${index + 1}`}
                    fill
                    unoptimized
                    sizes="96px"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover/thumb:scale-105"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
