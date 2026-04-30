import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EquipmentCategoryScreen } from "@/screens/EquipmentCategoryScreen";
import { equipmentData, getEquipmentCategory } from "@/data/equipment";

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
    title: currentCategory.meta.title,
    description: currentCategory.meta.description,
  };
}

export default async function Page({ params }: EquipmentCategoryPageProps) {
  const { category } = await params;
  const currentCategory = getEquipmentCategory(category);

  if (!currentCategory) {
    notFound();
  }

  return <EquipmentCategoryScreen category={currentCategory} />;
}
