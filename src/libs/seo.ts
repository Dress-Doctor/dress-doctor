import appConfig from "@/configs/app-config";

type MetadataAlternates = {
  canonical?: string;
  languages?: Record<string, string>;
};

export const siteConfig = {
  applicationName: "Dress Doctor",
  siteName: "Dress Doctor Laundry Service",
  title: "Dress Doctor | Laundry & Dry Cleaning in Douala",
  titleTemplate: "%s | Dress Doctor",
  defaultDescription:
    "Laundry and dry-cleaning service in Douala with free pickup and delivery within 24 to 72 hours.",
  shortDescription: "Free pickup and delivery laundry service in Douala.",
  baseUrl: "https://www.dressdoctor.io",
  serviceArea: "Douala, Cameroon",
  businessName: "Dress Doctor Laundry Service",
  ogImage: "/opengraph-image.png",
  twitterImage: "/twitter-image.png",
  keywords: [
    "laundry service Douala",
    "dry cleaning Douala",
    "pickup laundry Douala",
    "dress doctor laundry",
    "laundry pickup and delivery Cameroon",
    "laundry delivery Douala",
    "professional laundry Douala",
    "express laundry Douala",
    "clothes washing Douala",
    "iron and press clothes Douala",
    "monthly laundry plan Douala",
    "wash per KG Douala",
    "wash per piece Douala",
    "stain removal service Douala",
    "home laundry service Douala",
    "laundry service Cameroon",
    "affordable laundry Douala",
    "premium laundry service Douala",
    "eco-friendly laundry Douala",
    "laundry app Douala",
    "laundry pickup Douala",
    "laundry near me Douala",
    "dry cleaning service Cameroon",
    "clothes cleaning Douala",
    "laundry service for families Douala",
    "student laundry plan Douala",
    "laundry subscription Douala",
    "laundry business Douala",
    "local laundry service Douala",
  ],
} as const;

const localeMetadata = {
  en: {
    description:
      "Dress Doctor picks up your clothes anywhere in Douala, cleans them properly, and delivers them back within 24 to 72 hours.",
    homeTitle: "Laundry & Dry Cleaning in Douala",
    ogLocale: "en_CM",
  },
  fr: {
    description:
      "Dress Doctor collecte vos vetements partout a Douala, les nettoie avec soin et vous les livre sous 24 a 72 heures.",
    homeTitle: "Blanchisserie et pressing a Douala",
    ogLocale: "fr_CM",
  },
} as const;

export type SiteLocale = (typeof appConfig.i18Config.locales)[number];

export function normalizeLocale(lang: string): SiteLocale {
  if (appConfig.i18Config.locales.includes(lang)) {
    return lang;
  }

  return appConfig.i18Config.defaultLocale;
}

export function getLocalizedPath(lang: string, pathname = "") {
  const locale = normalizeLocale(lang);
  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;

  if (locale === appConfig.i18Config.defaultLocale) {
    return normalizedPath;
  }

  return normalizedPath === "/" ? `/${locale}` : `/${locale}${normalizedPath}`;
}

export function getLocalizedUrl(lang: string, pathname = "") {
  return new URL(
    getLocalizedPath(lang, pathname),
    siteConfig.baseUrl,
  ).toString();
}

export function getLanguageAlternates(
  pathname = "",
  canonicalLang = appConfig.i18Config.defaultLocale,
): MetadataAlternates {
  const languages = Object.fromEntries(
    appConfig.i18Config.locales.map((locale) => [
      locale,
      getLocalizedPath(locale, pathname),
    ]),
  );

  return {
    canonical: getLocalizedPath(canonicalLang, pathname),
    languages: {
      ...languages,
      "x-default": getLocalizedPath(
        appConfig.i18Config.defaultLocale,
        pathname,
      ),
    },
  };
}

export function getLocaleMetadata(lang: string) {
  return localeMetadata[normalizeLocale(lang) as keyof typeof localeMetadata];
}
