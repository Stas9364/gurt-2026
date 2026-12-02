export const ROUTES = {
  home: "/",
  about: "/about",
  contacts: "/contacts",
  portfolio: "/portfolio",
  equipment: {
    root: "/oborudovanie",
    turning: "/oborudovanie/tokarnye-stanki",
    milling: "/oborudovanie/frezernye-stanki",
    grinding: "/oborudovanie/shlifovalnye-stanki",
    welding: "/oborudovanie/svarochnye-raboty",
    plasma: "/oborudovanie/plazmennaya-rezka",
    electricalDischarge: "/oborudovanie/elektroerozionnye-stanki",
    sheetMetal: "/oborudovanie/listoobrabatyvayushchee-oborudovanie",
  },
  services: {
    root: "/uslugi",
    turning: "/uslugi/tokarnye-raboty",
    milling: "/uslugi/frezernye-raboty",
    custom: "/uslugi/chertezhi-zakazchika",
    materials: "/uslugi/materialy",
    welding: "/uslugi/svarochnye-raboty",
    plasmaCutting: "/uslugi/plazmennaya-rezka",
    electricalDischarge: "/uslugi/elektroerozionnaya-obrabotka",
  },
} as const;

export const SERVICE_LINKS = [
  { label: "Токарные работы", href: ROUTES.services.turning },
  { label: "Фрезерные работы", href: ROUTES.services.milling },
  { label: "По чертежам заказчика", href: ROUTES.services.custom },
  { label: "Материалы", href: ROUTES.services.materials },
  { label: "Сварочные работы", href: ROUTES.services.welding },
  { label: "Плазменная резка", href: ROUTES.services.plasmaCutting },
  { label: "Электроэрозионная обработка", href: ROUTES.services.electricalDischarge },
] as const;
