import type { Locale } from "@/types";

/**
 * Centralized site & brand configuration for Royal Village Qatar.
 * Replace every clearly marked placeholder value below with official verified
 * company details before production launch.
 */
export const siteConfig = {
  // Update this to your official production domain (used for canonical URLs, sitemap, OG)
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://royalvillage.qa",

  brand: {
    nameEn: "Royal Village",
    nameAr: "رويال فيليج",
    countryEn: "Qatar",
    countryAr: "قطر",
    // Official brand palette matching Royal Village identity
    colors: {
      navy: "#123454",
      navyDeep: "#0C2339",
      green: "#91B900",
      greenAccessible: "#536B00",
      white: "#FFFFFF",
      background: "#F8F9F7",
      cream: "#F5F0E7",
      darkText: "#102B46",
    },
    // Official Royal Village logo assets (extracted cleanly from uploaded master logo)
    logoLightPath: "/images/logo/royal-village-horizontal-light.png",
    logoDarkPath: "/images/logo/royal-village-horizontal-dark.png",
    logoStackedLightPath: "/images/logo/royal-village-logo-light.png",
    logoStackedDarkPath: "/images/logo/royal-village-logo-dark.png",
    logoMarkPath: "/images/logo/royal-village-mark.png",
    isPlaceholderLogo: false,
  },

  contact: {
    // Verified WhatsApp & contact details from official Royal Village Qatar assets
    whatsappNumber: "97450227735",
    phoneDisplay: "+974 50227735",
    isPlaceholderPhone: false,
    email: "info@royalvillage.co",
    isPlaceholderEmail: false,
    address: {
      en: "Barwa Al Wakrah, Doha, Qatar",
      ar: "بروة الوكرة، الدوحة، قطر",
    },
    hours: {
      en: "Sat – Thu: [Editable Working Hours]",
      ar: "السبت – الخميس: [ساعات العمل القابلة للتعديل]",
    },
    // Verified Google Maps coordinates & links for Royal Village trading and Contracting
    geo: {
      lat: 25.2115569,
      lng: 51.5776813,
    },
    googleMapsUrl:
      "https://www.google.com/maps/place/Royal+Village+trading+and+Contracting/@25.2119793,51.6398461,10803a,35y,270h,43.31t/data=!3m1!1e3!4m14!1m7!3m6!1s0x3e45cf8b90dbd7cb:0x5b798ed8b20447ad!2sRoyal+Village+trading+and+Contracting!8m2!3d25.2115569!4d51.5776813!16s%2Fg%2F11vwlbk68f!3m5!1s0x3e45cf8b90dbd7cb:0x5b798ed8b20447ad!8m2!3d25.2115569!4d51.5776813!16s%2Fg%2F11vwlbk68f?authuser=0&entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    // Default Satellite View embed (t=k = satellite, t=m = roadmap, z=18 zoomed to exact pin)
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=25.2115569,51.5776813&t=k&z=18&ie=UTF8&iwloc=&output=embed",
    googleMapsRoadEmbedUrl:
      "https://maps.google.com/maps?q=25.2115569,51.5776813&t=m&z=17&ie=UTF8&iwloc=&output=embed",
  },

  social: {
    // Official verified Royal Village Qatar social profiles
    instagramUrl: "https://www.instagram.com/royalvillage.qa/",
    instagramHandle: "@royalvillage.qa",
    facebookUrl: "https://www.facebook.com/profile.php?id=61569295718651",
    linktreeUrl: "https://linktr.ee/royalvillage.qa",
    linkedinUrl: "",
    youtubeUrl: "",
    isPlaceholderSocial: false,
  },

  locales: ["en", "ar"] as readonly Locale[],
  defaultLocale: "en" as Locale,

  // Feature flags allowing easy toggling for future backend integration
  features: {
    showPropertyShowcase: true,
    showTestimonials: true,
    showPlaceholderNotices: true,
    apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "",
  },
} as const;

export function getSiteName(locale: Locale): string {
  return locale === "ar"
    ? `${siteConfig.brand.nameAr} ${siteConfig.brand.countryAr}`
    : `${siteConfig.brand.nameEn} ${siteConfig.brand.countryEn}`;
}
