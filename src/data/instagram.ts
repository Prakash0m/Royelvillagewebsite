import type { InstagramReelItem } from "@/types";

/**
 * Editable Instagram Reels & local project videos data file.
 *
 * Guidelines:
 * - No Instagram scraping or unauthenticated API calls are performed.
 * - Heavy iframe embeds are never loaded on initial page render; users click to open the modal.
 * - To wire real Reels: set `instagramUrl`, `embedUrl` ("https://www.instagram.com/reel/<CODE>/embed/"),
 *   and set `isPlaceholder: false`.
 * - Optionally add compressed local MP4/WebM files under `/public/videos/` and set `localVideoUrl`.
 */
export const instagramReels: InstagramReelItem[] = [
  {
    id: "reel-01",
    source: "pinterest",
    title: {
      en: "Featured Interior Video",
      ar: "فيديو تصميم داخلي مميز",
    },
    caption: {
      en: "Tap play to load the official Pinterest video embed right here, or open the original pin directly on Pinterest.",
      ar: "اضغط للتشغيل لتحميل تضمين فيديو بنترست الرسمي مباشرة هنا، أو افتح المقطع الأصلي على بنترست.",
    },
    categoryLabel: {
      en: "Pinterest Video",
      ar: "فيديو بنترست",
    },
    thumbnail: "/images/gallery/instagram-reel-1.jpg",
    thumbnailAlt: {
      en: "Vertical preview frame for the featured Pinterest interior design video",
      ar: "إطار معاينة رأسي لفيديو التصميم الداخلي المميز من بنترست",
    },
    instagramUrl: "https://www.pinterest.com/pin/361413938868942324/",
    embedUrl: "https://assets.pinterest.com/ext/embed.html?id=361413938868942324",
    localVideoUrl: "",
    inlinePlayer: true,
    durationLabel: "Reel 01",
    isPlaceholder: false,
  },
  {
    id: "reel-02",
    title: {
      en: "Calm Interior Finishes & Suites",
      ar: "التشطيبات والديكورات الداخلية الهادئة",
    },
    caption: {
      en: "Explore @royalvillage.qa for interior wall finishes, decorative lighting, and modern living suite details in Qatar.",
      ar: "استكشف عبر @royalvillage.qa أحدث التشطيبات الجدارية والإضاءة الديكورية وتفاصيل الغرف العصرية في قطر.",
    },
    categoryLabel: {
      en: "Interior Decor",
      ar: "ديكورات داخلية",
    },
    thumbnail: "/images/gallery/instagram-reel-2.jpg",
    thumbnailAlt: {
      en: "Vertical interior design concept frame of a modern villa bedroom suite",
      ar: "إطار رأسي لتصور جناح نوم عصري داخل فيلا",
    },
    instagramUrl: "https://www.instagram.com/royalvillage.qa/",
    embedUrl: "",
    localVideoUrl: "",
    durationLabel: "Reel 02",
    isPlaceholder: true,
  },
  {
    id: "reel-03",
    title: {
      en: "Barwa Al Wakrah Majlis Interior",
      ar: "مجلس بروة الوكرة الداخلي",
    },
    caption: {
      en: "Details that make the difference — view our real majlis, marble wall, and ceiling cove finishing showcases on Instagram.",
      ar: "تفاصيل تصنع الفرق — شاهد أعمال المجالس وجدران الرخام والأسقف المضيئة على إنستغرام.",
    },
    categoryLabel: {
      en: "Majlis Finish",
      ar: "تشطيب مجالس",
    },
    thumbnail: "/images/gallery/instagram-reel-3.jpg",
    thumbnailAlt: {
      en: "Vertical architectural frame of a shaded rooftop terrace at sunset",
      ar: "إطار رأسي لتصور تراس علوي مظلل عند الغروب",
    },
    instagramUrl: "https://www.instagram.com/royalvillage.qa/",
    embedUrl: "",
    localVideoUrl: "",
    durationLabel: "Reel 03",
    isPlaceholder: true,
  },
  {
    id: "reel-04",
    title: {
      en: "Precision Stone & Spa Details",
      ar: "دقة تفاصيل الحجر والحمامات الفاخرة",
    },
    caption: {
      en: "Browse @royalvillage.qa for close-up marble, travertine, mirror, and bathroom finishing craftsmanship.",
      ar: "تصفّح حساب @royalvillage.qa لمشاهدة تفاصيل تنفيذ الرخام والترافرتين والمرايا وتشطيبات الحمامات.",
    },
    categoryLabel: {
      en: "Craft Detail",
      ar: "تفاصيل تصنع الفرق",
    },
    thumbnail: "/images/gallery/instagram-reel-4.jpg",
    thumbnailAlt: {
      en: "Vertical interior frame of a luxury travertine bathroom vanity",
      ar: "إطار رأسي لتصور حمام فاخر بحجر الترافرتين",
    },
    instagramUrl: "https://www.instagram.com/royalvillage.qa/",
    embedUrl: "",
    localVideoUrl: "",
    durationLabel: "Reel 04",
    isPlaceholder: true,
  },
];
