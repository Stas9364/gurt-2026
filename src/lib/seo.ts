import type { Metadata } from "next";
import { contactInfo } from "@/data/contact-info";
import { contactsData } from "@/data/contacts";

const SITE_NAME = "ГУРТ";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const DEFAULT_OG_IMAGE = "/og-image.jpg";
const ORGANIZATION_NAME = contactsData.company.name;

type PageMetadataInput = {
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  images?: string[];
  noIndex?: boolean;
};

type JsonLd = Record<string, unknown>;

type ServiceJsonLdInput = {
  name: string;
  description: string;
  path: string;
};

type BreadcrumbJsonLdItem = {
  name: string;
  path: string;
};

function toAbsoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

export function getSiteUrl() {
  return SITE_URL;
}

export function getOrganizationName() {
  return ORGANIZATION_NAME;
}

export function createPageMetadata({
  title,
  description,
  path = "/",
  keywords,
  images,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const canonical = toAbsoluteUrl(path);
  const resolvedImages = (images?.length ? images : [DEFAULT_OG_IMAGE]).map(
    toAbsoluteUrl,
  );

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title,
      description,
      url: canonical,
      locale: "ru_RU",
      images: resolvedImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: resolvedImages,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export function createOrganizationJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: ORGANIZATION_NAME,
    url: SITE_URL,
    telephone: contactInfo.phone.href.replace("tel:", ""),
    email: contactInfo.email.value,
    address: {
      "@type": "PostalAddress",
      streetAddress: contactsData.company.address,
      addressLocality: "Могилев",
      addressCountry: "BY",
    },
  };
}

export function createWebsiteJsonLd(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "ru-BY",
    publisher: {
      "@type": "Organization",
      name: ORGANIZATION_NAME,
    },
  };
}

export function createServiceJsonLd({
  name,
  description,
  path,
}: ServiceJsonLdInput): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    serviceType: name,
    url: toAbsoluteUrl(path),
    provider: {
      "@type": "Organization",
      name: ORGANIZATION_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "Беларусь",
    },
  };
}

export function createBreadcrumbJsonLd(items: BreadcrumbJsonLdItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path),
    })),
  };
}
