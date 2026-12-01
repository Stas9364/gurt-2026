import type { Metadata } from "next";
import { MillingScreen } from "@/screens/services/MillingScreen";
import { millingData } from "@/data/services/milling";
import { JsonLd } from "@/components/seo/JsonLd";
import { ROUTES } from "@/lib/routes";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: millingData.meta.title,
  description: millingData.meta.description,
  path: ROUTES.services.milling,
});

export default function Page() {
  const serviceJsonLd = createServiceJsonLd({
    name: "Фрезерная обработка",
    description: millingData.meta.description,
    path: ROUTES.services.milling,
  });

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: ROUTES.home },
    { name: "Фрезерная обработка", path: ROUTES.services.milling },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <MillingScreen />
    </>
  );
}
