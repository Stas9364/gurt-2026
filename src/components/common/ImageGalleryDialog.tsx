"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";

import { ImageGallerySlider } from "@/components/common/ImageGallerySlider";

interface ImageGalleryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle: string;
  images: readonly string[];
  emptyHint?: string;
}

export function ImageGalleryDialog({
  open,
  onOpenChange,
  title,
  subtitle,
  images,
  emptyHint,
}: ImageGalleryDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[calc(100%-2rem)] overflow-hidden border border-white/10 bg-black p-0 text-foreground md:w-[600px] md:max-w-[600px]"
        showCloseButton
      >
        <ImageGallerySlider
          open={open}
          title={title}
          subtitle={subtitle}
          images={images}
          emptyHint={emptyHint}
        />
      </DialogContent>
    </Dialog>
  );
}
