import type { PropertyItem } from "@/types";

/**
 * Editable Property Showcase data.
 * No prices, square-meter areas, exact addresses, or availability claims are invented.
 * Set `siteConfig.features.showPropertyShowcase = false` in src/config/site.ts if
 * property listings are not part of Royal Village Qatar's active services.
 */
export const properties: PropertyItem[] = [
  {
    id: "property-placeholder-1",
    title: {
      en: "Signature Family Villa Concept (Placeholder)",
      ar: "نموذج فيلا عائلية راقية (تجريبي)",
    },
    propertyType: {
      en: "Residential Villa",
      ar: "فيلا سكنية",
    },
    location: {
      en: "Qatar — [Confirmed Area]",
      ar: "قطر — [المنطقة المؤكدة]",
    },
    statusLabel: {
      en: "Inquiry Template",
      ar: "نموذج استفسار",
    },
    description: {
      en: "[Editable Listing Summary: Add verified property layout, finish highlights, and inquiry availability once confirmed.]",
      ar: "[ملخص عقار قابل للتعديل: أضف وصف المخطط والتشطيبات وحالة التوفر بعد تأكيد البيانات الرسمية.]",
    },
    image: "/images/interiors/rv-bedroom-walnut.jpg",
    imageAlt: {
      en: "Warm fluted walnut tufted luxury bedroom interior",
      ar: "غرفة نوم فاخرة بتصميم خشب الجوز المحزز وإضاءة دافئة",
    },
    specs: [
      { label: { en: "Area", ar: "المساحة" }, value: { en: "[Editable]", ar: "[قابل للتعديل]" } },
      { label: { en: "Bedrooms", ar: "غرف النوم" }, value: { en: "[Editable]", ar: "[قابل للتعديل]" } },
      { label: { en: "Availability", ar: "التوفر" }, value: { en: "[Confirm]", ar: "[بانتظار التأكيد]" } },
    ],
    isPlaceholder: true,
  },
  {
    id: "property-placeholder-2",
    title: {
      en: "Contemporary Residence Option (Placeholder)",
      ar: "خيار سكني معاصر (تجريبي)",
    },
    propertyType: {
      en: "Modern Residence",
      ar: "مسكن عصري",
    },
    location: {
      en: "Qatar — [Confirmed Area]",
      ar: "قطر — [المنطقة المؤكدة]",
    },
    statusLabel: {
      en: "Inquiry Template",
      ar: "نموذج استفسار",
    },
    description: {
      en: "[Editable Listing Summary: Replace with verified residential unit information, viewing schedule, and contact terms.]",
      ar: "[ملخص عقار قابل للتعديل: استبدله بمعلومات الوحدة السكنية الموثقة ومواعيد المعاينة.]",
    },
    image: "/images/interiors/project-west-bay-living.jpg",
    imageAlt: {
      en: "Placeholder architectural plate of a contemporary residential living space",
      ar: "لوحة تصور معماري تجريبية لمساحة معيشة عصرية",
    },
    specs: [
      { label: { en: "Area", ar: "المساحة" }, value: { en: "[Editable]", ar: "[قابل للتعديل]" } },
      { label: { en: "Configuration", ar: "التكوين" }, value: { en: "[Editable]", ar: "[قابل للتعديل]" } },
      { label: { en: "Availability", ar: "التوفر" }, value: { en: "[Confirm]", ar: "[بانتظار التأكيد]" } },
    ],
    isPlaceholder: true,
  },
];
