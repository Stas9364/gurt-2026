"use client";

import { Dialog, DialogContent } from "@/components/ui/dialog";

import { EquipmentImageSlider } from "./EquipmentImageSlider";

interface EquipmentImageDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  model: string;
  type: string;
  images: readonly string[];
}

export function EquipmentImageDialog({
  open,
  onOpenChange,
  model,
  type,
  images,
}: EquipmentImageDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-[calc(100%-2rem)] overflow-hidden border border-white/10 bg-black p-0 text-foreground md:w-[600px] md:max-w-[600px]"
        showCloseButton
      >
        <EquipmentImageSlider open={open} model={model} type={type} images={images} />
      </DialogContent>
    </Dialog>
  );
}
