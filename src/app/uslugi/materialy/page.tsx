import type { Metadata } from "next";
import { MaterialsScreen } from "@/screens/services/MaterialsScreen";
import { materialsData } from "@/data/services/materials";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES } from "@/lib/routes";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: materialsData.meta.title,
  description: materialsData.meta.description,
  path: ROUTES.services.materials,
});

export default function Page() {
  const serviceJsonLd = createServiceJsonLd({
    name: "Обработка материалов",
    description: materialsData.meta.description,
    path: ROUTES.services.materials,
  });

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: ROUTES.home },
    { name: "Обработка материалов", path: ROUTES.services.materials },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <MaterialsScreen />
    </>
  );
}
