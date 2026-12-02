import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EquipmentCategoryScreen } from "@/screens/EquipmentCategoryScreen";
import { equipmentData, getEquipmentCategory } from "@/data/equipment";
import { JsonLd } from "@/components/seo/JsonLd";
import { createBreadcrumbJsonLd, createPageMetadata, createServiceJsonLd } from "@/lib/seo";

interface EquipmentCategoryPageProps {
  params: Promise<{
    category: string;
  }>;
}

export function generateStaticParams() {
  return equipmentData.categories.map((category) => ({
    category: category.id,
  }));
}

export async function generateMetadata({
  params,
}: EquipmentCategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const currentCategory = getEquipmentCategory(category);

  if (!currentCategory) {
    return {};
  }

  return {
    ...createPageMetadata({
      title: currentCategory.meta.title,
      description: currentCategory.meta.description,
      path: `/oborudovanie/${currentCategory.id}`,
      noIndex:
        "inventoryPending" in currentCategory &&
        Boolean(currentCategory.inventoryPending),
    }),
  };
}

export default async function Page({ params }: EquipmentCategoryPageProps) {
  const { category } = await params;
  const currentCategory = getEquipmentCategory(category);

  if (!currentCategory) {
    notFound();
  }

  const path = `/oborudovanie/${currentCategory.id}`;
  const serviceJsonLd = createServiceJsonLd({
    name: currentCategory.name,
    description: currentCategory.meta.description,
    path,
  });

  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: "/" },
    { name: "Оборудование", path: "/oborudovanie" },
    { name: currentCategory.name, path },
  ]);

  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <EquipmentCategoryScreen category={currentCategory} />
    </>
  );
}
