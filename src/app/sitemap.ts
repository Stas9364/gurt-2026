import type { MetadataRoute } from "next";
import { equipmentData } from "@/data/equipment";
import { getSiteUrl } from "@/lib/seo";
import { ROUTES } from "@/lib/routes";

const staticRoutes = [
  "",
  ROUTES.about,
  ROUTES.contacts,
  ROUTES.portfolio,
  ROUTES.equipment.root,
  ROUTES.services.turning,
  ROUTES.services.milling,
  ROUTES.services.materials,
  ROUTES.services.custom,
  ROUTES.services.welding,
  ROUTES.services.plasmaCutting,
  ROUTES.services.electricalDischarge,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  const equipmentCategoryPages: MetadataRoute.Sitemap = equipmentData.categories.map(
    (category) => ({
      url: `${siteUrl}${ROUTES.equipment.root}/${category.id}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticPages, ...equipmentCategoryPages];
}
