import type { Metadata } from "next";
import { EquipmentScreen } from "@/screens/EquipmentScreen";
import { equipmentData } from "@/data/equipment";
import { JsonLd } from "@/components/seo/JsonLd";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: equipmentData.meta.title,
  description: equipmentData.meta.description,
  path: "/oborudovanie",
});

export default function Page() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: "/" },
    { name: "Оборудование", path: "/oborudovanie" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <EquipmentScreen />
    </>
  );
}
