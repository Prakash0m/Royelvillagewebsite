import type { Metadata, Viewport } from "next";
import { Inter, Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale } from "@/lib/utils";
import type { Locale } from "@/types";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { FloatingWhatsApp } from "@/components/ui/WhatsAppButton";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-arabic",
  display: "swap",
});

export function generateStaticParams() {
  return siteConfig.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: siteConfig.brand.colors.navy,
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isValidLocale(raw) ? raw : "ar";
  const dict = getDictionary(locale);

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: dict.meta.siteTitle,
      template: `%s | ${dict.common.brandName}`,
    },
    description: dict.meta.siteDescription,
    keywords:
      locale === "ar"
        ? [
            "رويال فيليج قطر",
            "تشطيبات داخلية وخارجية قطر",
            "ديكورات الدوحة",
            "تصميم داخلي قطر",
            "تصميم مجالس قطر",
            "تجديد فلل قطر",
            "واجهات فلل قطر",
            "Royal Village Qatar",
          ]
        : [
            "Royal Village Qatar",
            "Royal Village trading and Contracting",
            "interior finishes Qatar",
            "exterior finishes Qatar",
            "interior decoration Doha",
            "villa renovation Qatar",
            "majlis design Doha",
            "commercial fit-out Qatar",
          ],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        "x-default": "/ar",
        ar: "/ar",
        en: "/en",
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "ar" ? "ar_QA" : "en_US",
      siteName: `${siteConfig.brand.nameEn} ${siteConfig.brand.countryEn}`,
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      images: [
        {
          url: "/images/hero/hero-slide-1.jpg",
          width: 1920,
          height: 1080,
          alt: `${siteConfig.brand.nameEn} Qatar — Luxury Interior & Finishing`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.siteTitle,
      description: dict.meta.siteDescription,
      images: ["/images/hero/hero-slide-1.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  if (!isValidLocale(raw)) {
    notFound();
  }
  const locale: Locale = raw;
  const dict = getDictionary(locale);
  const dir = locale === "ar" ? "rtl" : "ltr";

  // Rich verified Schema.org structured data for Google SEO & AI Search (ChatGPT, Perplexity, AI Overviews)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: "Royal Village trading and Contracting",
    alternateName: [
      siteConfig.brand.nameEn,
      siteConfig.brand.nameAr,
      "رويال فيليج للتجارة والمقاولات",
      siteConfig.social.instagramHandle,
    ],
    description: dict.meta.siteDescription,
    slogan: locale === "ar" ? "تفاصيل تصنع الفرق" : "Details That Make the Difference",
    url: `${siteConfig.url}/${locale}`,
    ...(siteConfig.contact.whatsappNumber
      ? { telephone: siteConfig.contact.phoneDisplay }
      : {}),
    email: siteConfig.contact.email,
    image: `${siteConfig.url}/images/hero/hero-slide-1.jpg`,
    logo: `${siteConfig.url}${siteConfig.brand.logoStackedDarkPath}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Barwa Al Wakrah",
      addressLocality: "Doha",
      addressCountry: "QA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.contact.geo.lat,
      longitude: siteConfig.contact.geo.lng,
    },
    hasMap: siteConfig.contact.googleMapsUrl,
    sameAs: [
      siteConfig.social.instagramUrl,
      siteConfig.social.facebookUrl,
      siteConfig.social.linktreeUrl,
    ].filter(Boolean),
    areaServed: [
      { "@type": "City", name: "Doha" },
      { "@type": "Country", name: "Qatar" },
    ],
    availableLanguage: ["English", "Arabic"],
    knowsAbout: [
      "Interior Finishes",
      "Exterior Finishes",
      "Interior Decoration",
      "Exterior Facade Finishing",
      "Majlis Design",
      "Villa Renovation",
      "Stone and Marble Detailing",
      "Commercial Fit-Out",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name:
        locale === "ar"
          ? "خدمات التشطيبات والديكورات في قطر"
          : "Interior & Exterior Finishing Services in Qatar",
      itemListElement: [
        "Interior Finishes & Decor",
        "Exterior Finishes & Facades",
        "Majlis & Living Spaces",
        "Renovation & Refinishing",
        "Kitchens & Stone Detailing",
        "Commercial Fit-Outs & Decor",
      ].map((serviceName) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: serviceName },
      })),
    },
  };

  // Tiny synchronous pre-paint script preventing Day/Night flash on refresh
  const themeInitScript = `(function(){try{var t=localStorage.getItem('rv-theme');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.dataset.theme='dark';document.documentElement.style.colorScheme='dark';}else{document.documentElement.dataset.theme='light';document.documentElement.style.colorScheme='light';}}catch(e){}})();`;

  return (
    <html
      lang={locale}
      dir={dir}
      suppressHydrationWarning
      className={`${inter.variable} ${notoArabic.variable} antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-rv-bg text-rv-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <a
          href="#main-content"
          className="visually-hidden focus:fixed focus:top-4 focus:start-4 focus:z-[100] focus:rounded-full focus:bg-rv-navy focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          {dict.common.skipToContent}
        </a>

        <ThemeProvider>
          <MotionProvider>
            <Navbar locale={locale} dict={dict} />

            <main id="main-content" className="flex-1">
              {children}
            </main>

            <Footer locale={locale} dict={dict} />

            <FloatingWhatsApp
              label={dict.common.whatsappShort}
              message={dict.whatsappMessages.general}
              ariaLabel={dict.common.whatsappCta}
            />
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
