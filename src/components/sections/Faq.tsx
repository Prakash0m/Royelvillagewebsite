"use client";

import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Locale } from "@/types";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export interface FaqEntry {
  question: string;
  answer: string;
}

const faqData: Record<Locale, { eyebrow: string; title: string; subtitle: string; items: FaqEntry[] }> = {
  en: {
    eyebrow: "Frequently Asked Questions",
    title: "Clear Answers Before You Start Your Project",
    subtitle:
      "Helpful guidance for homeowners, villa owners, and businesses planning interior or exterior finishing work in Doha and across Qatar.",
    items: [
      {
        question: "What does Royal Village Qatar specialize in?",
        answer:
          "Royal Village Trading and Contracting (@royalvillage.qa) specializes in all types of interior and exterior finishes and decorations in Qatar — combining calm modern design direction, disciplined material selection, and detail-focused execution.",
      },
      {
        question: "Where is Royal Village located in Qatar?",
        answer:
          "Royal Village trading and Contracting is based in Doha, Qatar (verified Google Maps coordinates: 25.2115569, 51.5776813). You can view our live Satellite location directly in the Contact section or open directions on Google Maps.",
      },
      {
        question: "What types of interior and exterior finishing works do you handle?",
        answer:
          "Our core scope covers interior decorative finishes, wall and ceiling treatments, warm lighting integration, stone and plaster detailing, exterior facade finishes, entrance upgrades, courtyard and terrace treatments, and renovation refreshes tailored to Qatar's climate.",
      },
      {
        question: "Do you work on private villas, majlis lounges, and commercial spaces?",
        answer:
          "Yes — our finishing approach is structured for private villas, residential apartments, contemporary Qatari majlis lounges, reception halls, kitchens, bathrooms, and client-facing commercial interiors and facades.",
      },
      {
        question: "How do I start a consultation with Royal Village Qatar?",
        answer:
          "Reach out directly through our WhatsApp button, inquiry form, Instagram (@royalvillage.qa), or Facebook page. Share your area in Qatar, property type, and preferred style to begin a clear step-by-step consultation.",
      },
      {
        question: "Do you communicate in both English and Arabic?",
        answer:
          "Yes. Royal Village serves clients seamlessly in both English and Arabic across consultations, material alignment, and project walkthroughs in Qatar.",
      },
    ],
  },
  ar: {
    eyebrow: "الأسئلة الشائعة",
    title: "إجابات واضحة قبل أن تبدأ مشروعك",
    subtitle:
      "معلومات عملية تساعد ملاك الفلل والمساكن والشركات عند التخطيط لأعمال التشطيبات والديكورات الداخلية والخارجية في الدوحة وقطر.",
    items: [
      {
        question: "في ماذا تتخصص شركة رويال فيليج قطر؟",
        answer:
          "تتخصص رويال فيليج للتجارة والمقاولات (@royalvillage.qa) في جميع أنواع التشطيبات والديكورات الداخلية والخارجية في قطر — حيث تجمع بين هدوء التصميم العصري واختيار الخامات المناسبة ودقة التنفيذ.",
      },
      {
        question: "أين يقع مقر رويال فيليج في قطر؟",
        answer:
          "تقع رويال فيليج للتجارة والمقاولات في الدوحة، قطر (إحداثيات خرائط جوجل الموثقة: 25.2115569, 51.5776813). يمكنك استعراض الموقع عبر القمر الصناعي مباشرة في قسم التواصل أو فتح الاتجاهات على خرائط جوجل.",
      },
      {
        question: "ما أنواع التشطيبات الداخلية والخارجية التي تقدمونها؟",
        answer:
          "يشمل نطاق عملنا الديكورات والتشطيبات الداخلية للجدران والأسقف والإضاءة وتفاصيل الحجر والرخام، إضافةً إلى تشطيبات الواجهات الخارجية والمداخل والأحواش والتراسات وتجديد المساحات القائمة بما يلائم مناخ قطر.",
      },
      {
        question: "هل تنفذون مشاريع الفلل والمجالس والمساحات التجارية؟",
        answer:
          "نعم — نقدم حلول تشطيبات وديكورات تناسب الفلل الخاصة والشقق السكنية والمجالس القطرية المعاصرة وصالات الاستقبال والمطابخ والحمامات إضافة إلى المكاتب والواجهات التجارية.",
      },
      {
        question: "كيف أبدأ استشارة مشروع مع رويال فيليج؟",
        answer:
          "يمكنك التواصل مباشرة عبر زر واتساب أو نموذج الاستفسار أو حساب إنستغرام (@royalvillage.qa) أو صفحتنا على فيسبوك، ومشاركة المنطقة في قطر ونوع العقار والفكرة المفضلة لبدء استشارة واضحة ومنظمة.",
      },
      {
        question: "هل تتوفر الاستشارات باللغتين العربية والإنجليزية؟",
        answer:
          "نعم، تخدم رويال فيليج عملاءها في قطر باللغتين العربية والإنجليزية بسلاسة في جميع مراحل الاستشارة والتنفيذ.",
      },
    ],
  },
};

interface FaqProps {
  locale: Locale;
}

export function Faq({ locale }: FaqProps) {
  const data = faqData[locale];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-rv-border/70 bg-rv-bg py-20 sm:py-24 lg:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={data.eyebrow}
          title={data.title}
          subtitle={data.subtitle}
          align="center"
          locale={locale}
        />

        <div className="mt-12 space-y-3">
          {data.items.map((item, idx) => (
            <Reveal key={item.question} delay={idx * 0.04}>
              <details className="group rv-card-surface overflow-hidden rounded-2xl">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-start font-semibold text-rv-navy transition-colors hover:text-rv-green-text dark:text-white">
                  <span
                    className={cn(
                      "text-[0.98rem] sm:text-base",
                      locale === "ar" ? "leading-[1.6]" : "leading-[1.4]"
                    )}
                  >
                    {item.question}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rv-cream text-rv-navy transition-transform duration-200 group-open:rotate-180 dark:text-white">
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  </span>
                </summary>
                <div className="border-t border-rv-border/70 px-6 pb-5 pt-4 text-sm leading-relaxed text-rv-muted sm:text-[0.95rem]">
                  {item.answer}
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
