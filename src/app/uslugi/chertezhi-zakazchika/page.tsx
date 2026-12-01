import type { Metadata } from "next";
import { CustomScreen } from "@/screens/services/CustomScreen";
import { customData } from "@/data/services/custom";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES } from "@/lib/routes";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: customData.meta.title,
  description: customData.meta.description,
  path: ROUTES.services.custom,
});

export default function Page() {
  const serviceJsonLd = createServiceJsonLd({
    name: "Изготовление деталей по чертежам",
    description: customData.meta.description,
    path: ROUTES.services.custom,
  });

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: ROUTES.home },
    { name: "Изготовление деталей по чертежам", path: ROUTES.services.custom },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <CustomScreen />
    </>
  );
}
