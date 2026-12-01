import type { Metadata } from "next";
import { ContactsScreen } from "@/screens/ContactsScreen";
import { contactsData } from "@/data/contacts";
import { JsonLd } from "@/components/seo/JsonLd";
import { createBreadcrumbJsonLd, createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: contactsData.meta.title,
  description: contactsData.meta.description,
  path: "/contacts",
});

export default function Page() {
  const breadcrumbJsonLd = createBreadcrumbJsonLd([
    { name: "Главная", path: "/" },
    { name: "Контакты", path: "/contacts" },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <ContactsScreen />
    </>
  );
}
