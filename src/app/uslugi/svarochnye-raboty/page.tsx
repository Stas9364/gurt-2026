import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { weldingData } from "@/data/services/welding";
import { ROUTES } from "@/lib/routes";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";
import { ProcessServiceScreen } from "@/screens/services/ProcessServiceScreen";

export const metadata: Metadata = createPageMetadata({
  title: weldingData.meta.title,
  description: weldingData.meta.description,
  path: ROUTES.services.welding,
});

export default function Page() {
  const serviceJsonLd = createServiceJsonLd({
    name: "Сварочные работы",
    description: weldingData.meta.description,
    path: ROUTES.services.welding,
  });
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: ROUTES.home },
    { name: "Сварочные работы", path: ROUTES.services.welding },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <ProcessServiceScreen
        service={weldingData}
        equipmentLinks={[
          { label: "Сварочное оборудование", href: ROUTES.equipment.welding },
        ]}
      />
    </>
  );
}
