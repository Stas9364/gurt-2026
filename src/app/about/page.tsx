import type { Metadata } from "next";
import { AboutScreen } from "@/screens/AboutScreen";
import { aboutData } from "@/data/about";
import { JsonLd } from "@/components/seo/JsonLd";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: aboutData.meta.title,
  description: aboutData.meta.description,
  path: "/about",
});

export default function Page() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: "/" },
    { name: "О компании", path: "/about" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <AboutScreen />
    </>
  );
}
