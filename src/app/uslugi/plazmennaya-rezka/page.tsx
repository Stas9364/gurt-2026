import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { plasmaCuttingData } from "@/data/services/plasma-cutting";
import { ROUTES } from "@/lib/routes";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";
import { ProcessServiceScreen } from "@/screens/services/ProcessServiceScreen";

export const metadata: Metadata = createPageMetadata({
  title: plasmaCuttingData.meta.title,
  description: plasmaCuttingData.meta.description,
  path: ROUTES.services.plasmaCutting,
});

export default function Page() {
  const serviceJsonLd = createServiceJsonLd({
    name: "Плазменная резка",
    description: plasmaCuttingData.meta.description,
    path: ROUTES.services.plasmaCutting,
  });
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: ROUTES.home },
    { name: "Плазменная резка", path: ROUTES.services.plasmaCutting },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <ProcessServiceScreen
        service={plasmaCuttingData}
        equipmentLinks={[
          { label: "Оборудование для плазменной резки", href: ROUTES.equipment.plasma },
        ]}
      />
    </>
  );
}
