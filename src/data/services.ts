import type { ServiceItem } from "@/types";

/**
 * Services aligned with Royal Village Qatar's verified public profile (@royalvillage.qa):
 * "تفاصيل تصنع الفرق — جميع أنواع التشطيبات والديكورات الداخلية والخارجية"
 * ("Details That Make the Difference — All types of interior and exterior finishes & decorations").
 * Review and confirm scope items in detail before production launch.
 */
export const services: ServiceItem[] = [
  {
    id: "interior-finishes",
    slug: "interior-finishes",
    icon: "sofa",
    image: "/images/interiors/rv-bedroom-arch.jpg",
    imageAlt: {
      en: "Luxury serene arched relief bedroom interior finish by Royal Village Qatar",
      ar: "تشطيب داخلي فاخر لغرفة نوم بتصميم قوس جصي من رويال فيليج قطر",
    },
    title: {
      en: "Interior Finishes & Decor",
      ar: "التشطيبات والديكورات الداخلية",
    },
    shortDescription: {
      en: "Complete interior finishing and decorative works crafted around texture, lighting, and precision detailing.",
      ar: "تنفيذ جميع أنواع التشطيبات والديكورات الداخلية بعناية في الخامات والإضاءة ودقة التفاصيل.",
    },
    fullDescription: {
      en: "Aligned with Royal Village Qatar's core identity (@royalvillage.qa) — details that make the difference across residential and commercial interiors. [Add confirmed material brands and project process details here.]",
      ar: "متوافق مع هوية رويال فيليج قطر (@royalvillage.qa) — تفاصيل تصنع الفرق في مختلف المساحات الداخلية السكنية والتجارية. [أضف تفاصيل الخامات ومراحل العمل المعتمدة هنا.]",
    },
    scopePoints: {
      en: [
        "Wall, ceiling & decorative finishing works",
        "Coordinated paint, plaster & stone textures",
        "Detail-oriented interior illumination & trim",
      ],
      ar: [
        "أعمال تشطيب الجدران والأسقف والديكورات الداخلية",
        "تنسيق الدهانات والجص والأحجار الطبيعية",
        "دقة الإضاءة الديكورية والتقاءات التشطيب",
      ],
    },
    isPlaceholder: false,
  },
  {
    id: "exterior-finishes",
    slug: "exterior-finishes",
    icon: "building-2",
    image: "/images/interiors/rv-majlis-full.jpg",
    imageAlt: {
      en: "Interior chandelier, wall molding, and marble feature finish by Royal Village Qatar",
      ar: "تشطيبات الجدران والثريا وجدار الرخام الداخلي من رويال فيليج قطر",
    },
    title: {
      en: "Exterior Finishes & Facades",
      ar: "التشطيبات والديكورات الخارجية",
    },
    shortDescription: {
      en: "All types of exterior decorative finishes, entrance enhancements, and climate-conscious facade treatments.",
      ar: "جميع أنواع التشطيبات والديكورات الخارجية وتجميل الواجهات والمداخل بما يناسب مناخ قطر.",
    },
    fullDescription: {
      en: "Focused on lasting exterior presence, clean architectural lines, and cohesive outdoor detailing for Qatar properties. [Confirm exact facade systems and exterior cladding options here.]",
      ar: "تركيز على الحضور المعماري المتقن والخطوط الهادئة والتفاصيل الخارجية المتماسكة في قطر. [أضف أنظمة الواجهات والتكسيات المعتمدة هنا.]",
    },
    scopePoints: {
      en: [
        "Villa facade finishes & entrance detailing",
        "Outdoor wall, courtyard & terrace treatments",
        "Weather-aware decorative coating coordination",
      ],
      ar: [
        "تشطيبات واجهات الفلل وتفاصيل المداخل",
        "تطوير جدران الأحواش والتراسات الخارجية",
        "تنسيق الخامات والدهانات المقاومة لمناخ قطر",
      ],
    },
    isPlaceholder: false,
  },
  {
    id: "majlis-living-design",
    slug: "majlis-living-design",
    icon: "home",
    image: "/images/interiors/rv-majlis-angle.jpg",
    imageAlt: {
      en: "Contemporary Qatari majlis lounge with bookmatched marble wall and cove lighting",
      ar: "مجلس قطري عصري بجدار رخامي وإضاءة مخفية من رويال فيليج قطر",
    },
    title: {
      en: "Majlis & Living Spaces",
      ar: "المجالس وصالات المعيشة",
    },
    shortDescription: {
      en: "Refined decorative design and finishing for contemporary Qatari majlis lounges, reception halls, and family rooms.",
      ar: "تصميم وتنفيذ ديكورات وتشطيبات المجالس العصرية وصالات الاستقبال وغرف المعيشة العائلية.",
    },
    fullDescription: {
      en: "[Editable Service Overview: Confirm custom furniture, drapery, wall-panel, or decorative lighting packages offered by Royal Village Qatar for majlis and living spaces.]",
      ar: "[وصف خدمة قابل للتعديل: أكّد باقات التصميم الداخلي والأثاث والستائر والإضاءة الديكورية للمجالس وصالات المعيشة.]",
    },
    scopePoints: {
      en: [
        "Balanced reception & family seating layouts",
        "Feature plaster, arches & wall cladding",
        "Warm ambient & cove lighting integration",
      ],
      ar: [
        "توزيع متوازن لجلسات الاستقبال والعائلة",
        "أعمال الجص والأقواس والتكسيات الجدارية",
        "دمج الإضاءة المخفية والدافئة",
      ],
    },
    isPlaceholder: true,
  },
  {
    id: "renovation-upgrades",
    slug: "renovation-upgrades",
    icon: "hammer",
    image: "/images/gallery/construction-craft.jpg",
    imageAlt: {
      en: "Architectural concept plate showing travertine slabs and finishing renewal",
      ar: "لوحة تصور معماري لألواح الحجر ومخططات التجديد والتشطيب",
    },
    title: {
      en: "Renovation & Refinishing",
      ar: "الترميم وتجديد التشطيبات",
    },
    shortDescription: {
      en: "Thoughtful upgrades and finishing renewals that refresh villas, residences, and interior rooms cleanly.",
      ar: "أعمال تجديد وتحديث للتشطيبات ترتقي بمظهر الفلل والمساكن والمساحات القائمة.",
    },
    fullDescription: {
      en: "[Editable Service Overview: Confirm residential and commercial renovation, maintenance, or turnaround timelines offered by Royal Village Qatar.]",
      ar: "[وصف خدمة قابل للتعديل: أكّد نطاق خدمات الترميم والصيانة والتجديد للمساكن والمباني التجارية.]",
    },
    scopePoints: {
      en: [
        "Interior & exterior finish renewal",
        "Kitchen, bathroom & surface upgrades",
        "Detail inspection before handover",
      ],
      ar: [
        "تجديد التشطيبات الداخلية والخارجية",
        "تحديث المطابخ والحمامات والأسطح",
        "مراجعة دقيقة للتفاصيل قبل التسليم",
      ],
    },
    isPlaceholder: true,
  },
  {
    id: "kitchens-stone-details",
    slug: "kitchens-stone-details",
    icon: "compass",
    image: "/images/interiors/project-kitchen-marble.jpg",
    imageAlt: {
      en: "Architectural concept plate of a modern stone kitchen and walnut cabinetry",
      ar: "لوحة تصور معماري لمطبخ عصري بحجر طبيعي وخشب الجوز",
    },
    title: {
      en: "Kitchens & Stone Detailing",
      ar: "المطابخ وتفاصيل الرخام والحجر",
    },
    shortDescription: {
      en: "Clean architectural finishing for kitchens, marble surfaces, vanities, and custom wood accents.",
      ar: "تشطيبات معمارية دقيقة للمطابخ وأسطح الرخام والمغاسل والأعمال الخشبية المخصصة.",
    },
    fullDescription: {
      en: "[Editable Service Overview: Confirm whether Royal Village Qatar supplies custom kitchens, wardrobes, and stone fabrication directly.]",
      ar: "[وصف خدمة قابل للتعديل: أكّد ما إذا كانت رويال فيليج تنفذ المطابخ والخزائن وأعمال الرخام والحجر مباشرة.]",
    },
    scopePoints: {
      en: [
        "Stone, marble & travertine feature detailing",
        "Cabinetry & hardware alignment",
        "Coordinated wet-area finishing",
      ],
      ar: [
        "تفاصيل الرخام والترافرتين والحجر الطبيعي",
        "تناسق الخزائن والتجهيزات والمقابض",
        "تشطيبات متكاملة للمطابخ والحمامات",
      ],
    },
    isPlaceholder: true,
  },
  {
    id: "commercial-fitout",
    slug: "commercial-fitout",
    icon: "briefcase",
    image: "/images/interiors/rv-tv-marble.jpg",
    imageAlt: {
      en: "Luxury sculpted marble TV feature wall with warm ambient LED detailing",
      ar: "جدار تلفاز رخامي فاخر بتفاصيل منحنية وإضاءة دافئة",
    },
    title: {
      en: "Commercial Fit-Outs & Decor",
      ar: "الديكورات والتشطيبات التجارية",
    },
    shortDescription: {
      en: "Composed interior and exterior finishing for offices, retail spaces, and client-facing commercial venues.",
      ar: "تشطيبات وديكورات داخلية وخارجية للمكاتب والمتاجر والمساحات التجارية الموجهة للعملاء.",
    },
    fullDescription: {
      en: "[Editable Service Overview: Confirm commercial sectors served in Qatar (offices, retail showrooms, cafés, or clinics).]",
      ar: "[وصف خدمة قابل للتعديل: أكّد القطاعات التجارية المخدومة في قطر (مكاتب، معارض، محلات أو عيادات).]",
    },
    scopePoints: {
      en: [
        "Reception & client-facing finishing",
        "Exterior storefront & facade clarity",
        "Durable materials built for daily traffic",
      ],
      ar: [
        "تشطيب مناطق الاستقبال وواجهات العرض",
        "وضوح الواجهات التجارية الخارجية",
        "خامات متينة ملائمة للاستخدام اليومي",
      ],
    },
    isPlaceholder: true,
  },
];
