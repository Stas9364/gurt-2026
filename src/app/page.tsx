import { HomeScreen } from "@/screens/HomeScreen";
import { JsonLd } from "@/components/seo/JsonLd";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Механообработка в Могилёве по чертежам",
  description:
    "Точная механическая обработка деталей по чертежам и образцам: точение, фрезерование, шлифование, сварка, резка и электроэрозионная обработка.",
  path: "/",
});

export default function Page() {
  const homeServiceJsonLd = createServiceJsonLd({
    name: "Механообработка и производственные услуги",
    description:
      "Токарные, фрезерные и шлифовальные работы, сварка, плазменная резка и электроэрозионная обработка деталей по чертежам и 3D-моделям.",
    path: "/",
  });

  const homeBreadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: "/" },
  ]);

  return (
    <>
      <JsonLd data={homeServiceJsonLd} />
      <JsonLd data={homeBreadcrumbJsonLd} />
      <HomeScreen />
    </>
  );
}
