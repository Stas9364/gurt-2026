import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { electricalDischargeData } from "@/data/services/electrical-discharge";
import { ROUTES } from "@/lib/routes";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";
import { ProcessServiceScreen } from "@/screens/services/ProcessServiceScreen";

export const metadata: Metadata = createPageMetadata({
  title: electricalDischargeData.meta.title,
  description: electricalDischargeData.meta.description,
  path: ROUTES.services.electricalDischarge,
});

export default function Page() {
  const serviceJsonLd = createServiceJsonLd({
    name: "Электроэрозионная обработка",
    description: electricalDischargeData.meta.description,
    path: ROUTES.services.electricalDischarge,
  });
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: ROUTES.home },
    { name: "Электроэрозионная обработка", path: ROUTES.services.electricalDischarge },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <ProcessServiceScreen
        service={electricalDischargeData}
        equipmentLinks={[
          { label: "Электроэрозионные станки", href: ROUTES.equipment.electricalDischarge },
        ]}
      />
    </>
  );
}
