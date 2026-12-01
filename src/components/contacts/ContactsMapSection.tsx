const YANDEX_MAP_CONSTRUCTOR_URL =
  "https://yandex.ru/map-widget/v1/?um=constructor%3Ae314737d743ecb970e1852d6dffe5bfe9478b24ee378802a22b757bc18ec5e68&source=constructor";

export function ContactsMapSection() {
  return (
    <section className="border-t border-border">
      <div className="relative h-80 overflow-hidden">
        <iframe
          title="Карта проезда"
          src={YANDEX_MAP_CONSTRUCTOR_URL}
          className="h-full w-full border-0"
          loading="lazy"
          frameBorder={0}
          referrerPolicy="no-referrer-when-downgrade"
        />

      </div>
    </section>
  );
}
