import type { Metadata } from "next";
import { TurningScreen } from "@/screens/services/TurningScreen";
import { turningData } from "@/data/services/turning";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES } from "@/lib/routes";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: turningData.meta.title,
  description: turningData.meta.description,
  path: ROUTES.services.turning,
});

export default function Page() {
  const serviceJsonLd = createServiceJsonLd({
    name: "Токарная обработка",
    description: turningData.meta.description,
    path: ROUTES.services.turning,
  });

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: ROUTES.home },
    { name: "Токарная обработка", path: ROUTES.services.turning },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <TurningScreen />
    </>
  );
}
