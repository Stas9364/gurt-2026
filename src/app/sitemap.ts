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
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const staticPageSettings: Record<
    string,
    Pick<MetadataRoute.Sitemap[number], "changeFrequency" | "priority">
  > = {
    "": { changeFrequency: "weekly", priority: 1 },
    [ROUTES.about]: { changeFrequency: "monthly", priority: 0.7 },
    [ROUTES.contacts]: { changeFrequency: "monthly", priority: 0.9 },
    [ROUTES.portfolio]: { changeFrequency: "monthly", priority: 0.8 },
    [ROUTES.equipment.root]: { changeFrequency: "weekly", priority: 0.8 },
  };

  const serviceRoutes = [
    ROUTES.services.turning,
    ROUTES.services.milling,
    ROUTES.services.custom,
    ROUTES.services.materials,
    ROUTES.services.welding,
    ROUTES.services.plasmaCutting,
    ROUTES.services.electricalDischarge,
  ];

  const staticPages: MetadataRoute.Sitemap = [
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      changeFrequency:
        staticPageSettings[route]?.changeFrequency ??
        ("monthly" as const),
      priority: staticPageSettings[route]?.priority ?? 0.8,
    })),
    ...serviceRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
  ];

  const equipmentCategoryPages: MetadataRoute.Sitemap = equipmentData.categories
    .filter(
      (category) =>
        !("inventoryPending" in category && category.inventoryPending),
    )
    .map((category) => ({
      url: `${siteUrl}${ROUTES.equipment.root}/${category.id}`,
      changeFrequency: "monthly",
      priority: 0.7,
    }));

  return [...staticPages, ...equipmentCategoryPages];
}
