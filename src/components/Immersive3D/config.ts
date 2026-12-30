import { siteConfig } from "@/config/site";
import type { LocalizedText } from "@/types";

/**
 * Exact Doha Qibla bearing from Royal Village (25.2116° N, 51.5777° E)
 * to the Kaaba (21.4225° N, 39.8262° E): 253.05° clockwise from True North (-Z).
 */
export const DOHA_QIBLA_DEG = 253.05;
export const DOHA_QIBLA_RAD = (DOHA_QIBLA_DEG * Math.PI) / 180;
/** Unit vector pointing toward Makkah in Three.js space (+X East, -Z North). */
export const DOHA_QIBLA_DIR: readonly [number, number, number] = [
  Math.sin(DOHA_QIBLA_RAD), // ~ -0.9566 (West)
  0,
  -Math.cos(DOHA_QIBLA_RAD), // ~ +0.2915 (South)
];

/** Scroll length of the pinned 3D walkthrough (prompt target: 800–900vh). */
export const IMMERSIVE_SCROLL_HEIGHT_VH = 850;
export const IMMERSIVE_SCRUB_SECONDS = 1.0;

/** Optional external GLB override (auto-detected via HEAD request). */
export const VILLA_MODEL_URL = "/models/interior.glb";

export type Vec3 = readonly [number, number, number];

export type VillaStageId =
  | "intro"
  | "entrance"
  | "majlis"
  | "dining"
  | "living"
  | "kitchen"
  | "prayer"
  | "bedroom"
  | "courtyard";

export interface VillaStage {
  id: VillaStageId;
  index: number;
  label: LocalizedText;
  subtitle: LocalizedText;
  /** Scroll progress range [start, end] spanning 0..1 */
  range: readonly [number, number];
  /** Ideal resting progress for clickable progress rail & reduced-motion stills */
  focusProgress: number;
  /** Optional stage title displayed in Intro / Final views */
  heroTitle?: LocalizedText;
}

export interface CameraWaypoint {
  /** Normalized progress along the entire 0..1 walkthrough */
  t: number;
  position: Vec3;
  target: Vec3;
  /** Optional note for blockout inspection */
  note: string;
}

export const VILLA_STAGES: readonly VillaStage[] = [
  {
    id: "intro",
    index: 1,
    label: { en: "Introduction", ar: "المقدمة" },
    subtitle: {
      en: "Scroll to Explore",
      ar: "مرّر للاستكشاف",
    },
    heroTitle: {
      en: "Experience Architecture in a New Dimension",
      ar: "تجربة معمارية ببُعد جديد",
    },
    range: [0.0, 0.1],
    focusProgress: 0.02,
  },
  {
    id: "entrance",
    index: 2,
    label: { en: "Entrance", ar: "المدخل" },
    subtitle: {
      en: "Pivot door, mashrabiya light screen & water basin",
      ar: "باب خشبي محوري، مشربية ضوئية وحوض مائي",
    },
    range: [0.1, 0.21],
    focusProgress: 0.15,
  },
  {
    id: "majlis",
    index: 3,
    label: { en: "Majlis", ar: "المجلس" },
    subtitle: {
      en: "Private guest wing with U-seating & chandelier",
      ar: "جناح ضيافة مستقل بمقاعد دائرية وثريا فاخرة",
    },
    range: [0.21, 0.34],
    focusProgress: 0.28,
  },
  {
    id: "dining",
    index: 4,
    label: { en: "Dining", ar: "صالة الطعام" },
    subtitle: {
      en: "Bookmatched marble table for family gatherings",
      ar: "طاولة رخامية فاخرة للقاءات العائلية",
    },
    range: [0.34, 0.45],
    focusProgress: 0.4,
  },
  {
    id: "living",
    index: 5,
    label: { en: "Family Living", ar: "المعيشة العائلية" },
    subtitle: {
      en: "Deep linen sofas, media wall & courtyard glass",
      ar: "أرائك كتان، جدار تلفاز وإطلالة على الفناء",
    },
    range: [0.45, 0.56],
    focusProgress: 0.51,
  },
  {
    id: "kitchen",
    index: 6,
    label: { en: "Kitchen", ar: "المطبخ" },
    subtitle: {
      en: "Show marble island with separate service kitchen",
      ar: "مطبخ عرض رخامي مع مدخل لمطبخ الخدمة المنفصل",
    },
    range: [0.56, 0.67],
    focusProgress: 0.62,
  },
  {
    id: "prayer",
    index: 7,
    label: { en: "Prayer Room", ar: "المصلّى" },
    subtitle: {
      en: "Calm niche aligned to 253° Qibla (Doha)",
      ar: "محراب هادئ باتجاه القبلة 253° في الدوحة",
    },
    range: [0.67, 0.77],
    focusProgress: 0.72,
  },
  {
    id: "bedroom",
    index: 8,
    label: { en: "Master Suite", ar: "الجناح الرئيسي" },
    subtitle: {
      en: "Upholstered suite, sheer curtains & walk-in wardrobe",
      ar: "غرفة رئيسية بستائر شفافة وغرفة ملابس",
    },
    range: [0.77, 0.88],
    focusProgress: 0.83,
  },
  {
    id: "courtyard",
    index: 9,
    label: { en: "Courtyard", ar: "الفناء الداخلي" },
    subtitle: {
      en: "Pool, palms & privacy walls at dusk",
      ar: "مسبح، نخيل وجدران خصوصية عند الغروب",
    },
    heroTitle: {
      en: "Designed Around Your Lifestyle",
      ar: "مصمَّم ليناسب أسلوب حياتك",
    },
    range: [0.88, 1.0],
    focusProgress: 0.98,
  },
];

/**
 * Collision-free centripetal Catmull-Rom waypoints across all 9 rooms & doorways.
 * Every doorway waypoint is centered inside an opening >= 1.4 m wide.
 * Camera eye level stays around 1.6 m (intro starts at 2.0 m, courtyard ends at 1.8 m).
 */
export const CAMERA_WAYPOINTS: readonly CameraWaypoint[] = [
  // Stage 1 — Intro wide double-height sightline
  { t: 0.0, position: [0.3, 2.0, 9.1], target: [0.1, 1.6, -7.5], note: "Intro wide" },
  { t: 0.07, position: [0.45, 1.8, 8.2], target: [0.0, 1.5, -5.5], note: "Intro hold" },

  // Stage 2 — Entrance foyer (console + water feature on West wall)
  { t: 0.13, position: [0.85, 1.6, 7.6], target: [-2.0, 1.05, 7.2], note: "Entrance hold start" },
  { t: 0.18, position: [1.3, 1.6, 7.0], target: [-1.8, 1.1, 7.0], note: "Entrance water & console" },

  // Transition through 2.2 m arched East doorway (x=3.0, z∈[5.8,8.0]) -> Majlis
  { t: 0.22, position: [2.8, 1.6, 6.9], target: [6.8, 1.35, 5.8], note: "Door: Foyer->Majlis" },

  // Stage 3 — Guest Majlis (West aisle clear of U-sofa & coffee table)
  { t: 0.26, position: [4.5, 1.6, 6.4], target: [7.6, 1.25, 5.4], note: "Majlis hold start" },
  { t: 0.31, position: [4.6, 1.6, 4.6], target: [7.4, 1.25, 5.2], note: "Majlis hold end" },

  // Transition through 1.6 m pocket vestibule (x=3.0, z∈[1.9,3.5]) -> Dining
  { t: 0.35, position: [3.0, 1.6, 2.7], target: [0.2, 1.1, 1.2], note: "Door: Majlis->Dining" },

  // Stage 4 — Family Dining (East aisle clear of 3.2 m table & chairs)
  { t: 0.39, position: [1.95, 1.6, 2.4], target: [-0.2, 1.05, 0.9], note: "Dining hold start" },
  { t: 0.43, position: [1.85, 1.6, 0.2], target: [-0.1, 1.05, 0.9], note: "Dining hold end" },

  // Transition through 4.4 m colonnade (z=-1.5, x∈[-2.2,2.2]) -> Family Living
  { t: 0.46, position: [1.1, 1.6, -1.6], target: [0.8, 1.35, -5.6], note: "Portal: Dining->Living" },

  // Stage 5 — Family Living (West aisle framing sofa, media wall & courtyard glass)
  { t: 0.5, position: [-1.1, 1.6, -3.6], target: [2.4, 1.3, -5.6], note: "Living hold start" },
  { t: 0.54, position: [-1.9, 1.6, -4.3], target: [1.9, 1.35, -6.2], note: "Living courtyard view" },

  // Transition through 2.2 m walnut arch (x=-3.0, z∈[-5.4,-3.2]) -> Show Kitchen
  { t: 0.57, position: [-3.1, 1.6, -4.3], target: [-7.6, 1.15, -4.1], note: "Door: Living->Kitchen" },

  // Stage 6 — Show Kitchen + Service Kitchen pocket doorway glimpse
  { t: 0.61, position: [-4.9, 1.6, -4.8], target: [-9.8, 1.15, -4.4], note: "Kitchen island & service glimpse" },
  { t: 0.64, position: [-5.1, 1.6, -5.5], target: [-8.6, 1.15, -4.1], note: "Kitchen hold end" },

  // Transition through 1.6 m acoustic vestibule (x=-4.1, z=-6.8 -> -7.8)
  { t: 0.67, position: [-4.1, 1.6, -6.7], target: [-4.3, 1.4, -10.5], note: "Door: Kitchen->Vestibule" },
  { t: 0.69, position: [-4.1, 1.6, -7.8], target: [-7.4, 1.3, -9.0], note: "Door: Vestibule->Prayer" },

  // Stage 7 — Prayer Room (aligned to Doha Qibla 253° WSW)
  { t: 0.72, position: [-4.4, 1.6, -9.8], target: [-8.6, 1.25, -8.9], note: "Prayer mihrab Qibla 253°" },
  { t: 0.75, position: [-4.3, 1.6, -10.9], target: [-8.5, 1.2, -9.0], note: "Prayer hold end" },

  // Transition through 1.6 m gallery corridor (x=-4.1, z=-12.0 -> -13.0)
  { t: 0.78, position: [-4.1, 1.6, -12.0], target: [-4.1, 1.5, -15.5], note: "Door: Prayer->Corridor" },
  { t: 0.8, position: [-4.1, 1.6, -13.0], target: [-7.4, 1.3, -15.9], note: "Door: Corridor->Master" },

  // Stage 8 — Master Suite + Walk-in Wardrobe
  { t: 0.83, position: [-4.6, 1.6, -14.8], target: [-8.4, 1.25, -16.5], note: "Master bed & wardrobe" },
  { t: 0.86, position: [-4.6, 1.6, -15.9], target: [-8.2, 1.3, -16.3], note: "Master hold end" },

  // Transition through 3.2 m glass sliders (x=-3.0, z∈[-17.5,-14.3]) -> Courtyard
  { t: 0.89, position: [-2.8, 1.65, -16.0], target: [2.8, 1.4, -12.2], note: "Door: Master->Courtyard" },

  // Stage 9 — Courtyard Dusk Finale (pool, privacy walls, palms, villa glow)
  { t: 0.94, position: [1.8, 1.72, -17.2], target: [0.2, 1.4, -10.8], note: "Courtyard pool approach" },
  { t: 1.0, position: [5.4, 1.82, -17.5], target: [-0.4, 1.65, -10.5], note: "Courtyard final dusk frame" },
];

export interface VillaHotspot {
  id: string;
  stageId: VillaStageId;
  position: Vec3;
  name: LocalizedText;
  material: LocalizedText;
  detail: LocalizedText;
}

/**
 * Interactive clickable dots marking key Qatari luxury furniture & materials.
 * Clicking reveals name, material specification, and a direct WhatsApp consultation CTA.
 */
export const VILLA_HOTSPOTS: readonly VillaHotspot[] = [
  {
    id: "mashrabiya-screen",
    stageId: "entrance",
    position: [-2.0, 1.85, 3.85],
    name: { en: "Mashrabiya Light Screen", ar: "مشربية ضوئية هندسية" },
    material: {
      en: "Laser-cut dark walnut & brushed brass frame",
      ar: "خشب جوز داكن محفور بالليزر مع إطار نحاس مصقول",
    },
    detail: {
      en: "Filters bright Gulf daylight into serene Islamic geometric shadow patterns while framing family privacy.",
      ar: "تُحوّل ضوء النهار القوي إلى ظلال هندسية إسلامية هادئة مع الحفاظ على خصوصية العائلة.",
    },
  },
  {
    id: "entrance-water-basin",
    stageId: "entrance",
    position: [-2.2, 0.48, 7.3],
    name: { en: "Reflecting Water Basin", ar: "حوض مائي عاكس" },
    material: {
      en: "Honed beige limestone curb & dark basalt bed",
      ar: "حجر جيري بيج مصقول وقاعدة بازلت داكنة",
    },
    detail: {
      en: "Brings gentle acoustic calm beside the tall walnut pivot door and sculpted console.",
      ar: "يضفي هدوءاً صوتياً وبصرياً راقياً بجوار الباب المحوري والكونسول الحجري.",
    },
  },
  {
    id: "majlis-hospitality",
    stageId: "majlis",
    position: [7.1, 0.72, 5.5],
    name: { en: "Dallah, Dates & Mabkhara Set", ar: "طقم الدلة والتمور والمبخرة" },
    material: {
      en: "Bookmatched marble table & brushed brass service",
      ar: "طاولة رخام متطابق العروق وإكسسوارات نحاسية مصقولة",
    },
    detail: {
      en: "Centered within deep cream-linen U-shaped Majlis seating beneath the tiered brass chandelier.",
      ar: "يتوسط جلسة المجلس الدائرية المكسوة بالكتان الفاخر أسفل الثريا النحاسية المتدرجة.",
    },
  },
  {
    id: "dining-table",
    stageId: "dining",
    position: [-0.2, 0.92, 1.0],
    name: { en: "Bookmatched Marble Dining Table", ar: "طاولة طعام رخامية فاخرة" },
    material: {
      en: "Crema Marfil marble slab & fluted walnut legs",
      ar: "لوح رخام كريم مارفيل مع قواعد جوز مخددة",
    },
    detail: {
      en: "3.2 m ten-seat family table anchored beneath a sculptural linear brushed-brass pendant.",
      ar: "طاولة عائلية بطول 3.2 متر لـ 10 مقاعد أسفل وحدة إضاءة خطية من النحاس المصقول.",
    },
  },
  {
    id: "living-media-wall",
    stageId: "living",
    position: [4.05, 1.55, -4.5],
    name: { en: "Fluted Walnut & Marble Media Wall", ar: "جدار تلفاز بالجوز والرخام" },
    material: {
      en: "Slatted dark walnut, veined marble & warm LED cove",
      ar: "شرائح جوز داكن، رخام معرق وإضاءة كوف دافئة",
    },
    detail: {
      en: "Balances concealed storage and warm acoustic warmth facing the courtyard sliding glass.",
      ar: "يجمع بين التخزين المخفي ودفء الخشب في مواجهة الأبواب الزجاجية المطلة على الفناء.",
    },
  },
  {
    id: "kitchen-island",
    stageId: "kitchen",
    position: [-6.4, 1.05, -3.25],
    name: { en: "Architectural Marble Island", ar: "جزيرة مطبخ رخامية معمارية" },
    material: {
      en: "Waterfall cream marble, matte walnut & brushed brass",
      ar: "رخام شلال كريمي، جوز مطفي ونحاس مصقول",
    },
    detail: {
      en: "Dedicated show kitchen island paired with a concealed doorway leading to the separate service kitchen.",
      ar: "مطبخ عرض أنيق يتصل بمدخل مخفي إلى مطبخ الخدمة المنفصل للتحضير اليومي.",
    },
  },
  {
    id: "prayer-mihrab",
    stageId: "prayer",
    position: [-8.25, 1.55, -8.98],
    name: { en: "Qibla Mihrab Niche (253° Doha)", ar: "محراب القبلة (253° الدوحة)" },
    material: {
      en: "Carved warm limestone, brass inlay & halo backlighting",
      ar: "حجر جيري منحوت، تطعيمات نحاسية وإضاءة خلفية هادئة",
    },
    detail: {
      en: "Precisely oriented 253.05° west-southwest toward Makkah from Doha for quiet daily prayer.",
      ar: "موجّه بدقة نحو مكة المكرمة بزاوية 253.05° من الدوحة لأجواء سكينة وخشوع.",
    },
  },
  {
    id: "master-wardrobe",
    stageId: "bedroom",
    position: [-7.5, 1.45, -18.2],
    name: { en: "Smoked-Glass Walk-in Wardrobe", ar: "غرفة ملابس بزجاج مدخّن" },
    material: {
      en: "Dark walnut joinery, bronze glass & warm strip lighting",
      ar: "نجارة جوز داكن، زجاج برونزي وإضاءة شريطية دافئة",
    },
    detail: {
      en: "Custom illuminated cabinetry framed beside sheer curtains opening onto the private pool courtyard.",
      ar: "خزائن مصممة خصيصاً بإضاءة دافئة بجانب الستائر الشفافة المطلة على مسبح الفناء.",
    },
  },
];

export const IMMERSIVE_CTA = {
  whatsappUrl: siteConfig.contact.whatsappNumber
    ? `https://wa.me/${siteConfig.contact.whatsappNumber}`
    : "",
  projectsPath: "/projects",
  finalWhatsappMessage: {
    en: "Hello Royal Village Qatar, I just explored your 3D Interior Experience and would like to book a consultation.",
    ar: "مرحباً رويال فيليج قطر، استعرضت للتو تجربة التصميم الداخلي ثلاثية الأبعاد وأرغب في حجز استشارة.",
  },
} as const;
