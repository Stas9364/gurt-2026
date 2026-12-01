import { createElement } from "react";

type SupplyMapRegion = {
  name: string;
  lat: number;
  lng: number;
};

type SupplyMapProps = {
  regions: readonly SupplyMapRegion[];
  zoom?: number;
};

const DEFAULT_MAP_CENTER = { lat: 55.8, lng: 34.8 };
const DEFAULT_MAP_ZOOM = 4;

export function SupplyMap({ regions, zoom = DEFAULT_MAP_ZOOM }: SupplyMapProps) {
  const center = DEFAULT_MAP_CENTER;

  const yandexPoints = regions.map((region) => `${region.lng},${region.lat},pm2rdm`).join("~");
  const supplyMapUrl = `https://yandex.ru/map-widget/v1/?ll=${center.lng},${center.lat}&z=${zoom}${yandexPoints ? `&pt=${encodeURIComponent(yandexPoints)}` : ""}`;

  return (
    <div className="relative h-80 lg:h-96 border border-border bg-surface overflow-hidden">
      {createElement("iframe", {
        title: "Карта поставок Беларусь и Россия",
        src: supplyMapUrl,
        className: "h-full w-full border-0",
        loading: "lazy",
        frameBorder: 0,
        referrerPolicy: "no-referrer-when-downgrade",
      })}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(var(--accent-rgb),0.06)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute left-3 top-3 bg-[rgba(0,0,0,0.65)] px-3 py-2">
        <p className="font-mono-tech text-xs tracking-widest text-white/90">[КАРТА ПОСТАВОК]</p>
        <p className="font-mono-tech text-xs text-white/70 mt-1">{regions.length} точек</p>
      </div>
    </div>
  );
}
