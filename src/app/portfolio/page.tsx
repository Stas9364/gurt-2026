import type { Metadata } from "next";
import { PortfolioScreen } from "@/screens/PortfolioScreen";
import { portfolioData } from "@/data/portfolio";
import { JsonLd } from "@/components/seo/JsonLd";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: portfolioData.meta.title,
  description: portfolioData.meta.description,
  path: "/portfolio",
});

export default function Page() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: "/" },
    { name: "Портфолио", path: "/portfolio" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <PortfolioScreen />
    </>
  );
}
