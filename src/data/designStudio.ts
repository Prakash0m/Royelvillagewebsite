import type { LocalizedText } from "@/types";

export type DesignCategory = "all" | "3d-modeling" | "tv-cabinets" | "doors" | "windows";

export interface DesignOption {
  id: string;
  code: string;
  category: Exclude<DesignCategory, "all">;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  finishes: { en: string[]; ar: string[] };
}

export const designStudioItems: DesignOption[] = [
  {
    id: "rv-3d-01",
    code: "RV-3D-01",
    category: "3d-modeling",
    title: {
      en: "3D Living & Majlis Visualization",
      ar: "تصميم ثلاثي الأبعاد للصالة والمجلس",
    },
    description: {
      en: "See your space transform from clean CAD wireframe modeling into photorealistic lighting, stone, and furniture before work begins.",
      ar: "شاهد مساحتك قبل التنفيذ عبر تحويل المخطط ثلاثي الأبعاد إلى تصميم واقعي كامل بالإضاءة والخامات والأثاث.",
    },
    image: "/images/studio/3d-living-transition.jpg",
    imageAlt: {
      en: "Diagonal 3D wireframe to photorealistic luxury living room render",
      ar: "تحول ثلاثي الأبعاد من نموذج هندسي إلى صالة معيشة فاخرة واقعية",
    },
    finishes: {
      en: ["3D Modeling", "Material Study", "Lighting Preview"],
      ar: ["نمذجة 3D", "دراسة الخامات", "معاينة الإضاءة"],
    },
  },
  {
    id: "rv-3d-02",
    code: "RV-3D-02",
    category: "3d-modeling",
    title: {
      en: "3D Isometric Suite Floor Plan",
      ar: "مخطط جناح نوم ثلاثي الأبعاد",
    },
    description: {
      en: "Full cutaway 3D suite planning unifying bedroom proportions, walk-in walnut dressing closet, and travertine spa bathroom.",
      ar: "تخطيط معماري ثلاثي الأبعاد يجمع غرفة النوم وغرفة الملابس الخشبية والحمام الرخامي بانسجام كامل.",
    },
    image: "/images/studio/3d-suite-cutaway.jpg",
    imageAlt: {
      en: "3D isometric cutaway floor plan model of a luxury bedroom suite and bathroom",
      ar: "نموذج ثلاثي الأبعاد مقطعي لجناح نوم فاخر وغرفة ملابس وحمام",
    },
    finishes: {
      en: ["Floor Plan 3D", "Closet Layout", "Spa Bath View"],
      ar: ["مخطط 3D", "توزيع الخزائن", "تصور الحمام"],
    },
  },
  {
    id: "rv-tv-01",
    code: "RV-TV-01",
    category: "tv-cabinets",
    title: {
      en: "Fluted Oak & Cream Marble TV Unit",
      ar: "وحدة تلفاز خشب بلوط محزز ورخام كريمي",
    },
    description: {
      en: "Floating matte cream console paired with backlit veined marble centerpiece and warm illuminated glass display towers.",
      ar: "وحدة عائمة باللون الكريمي المطفي مع خلفية رخامية مضاءة ورفوف عرض زجاجية داخل ألواح خشب محززة.",
    },
    image: "/images/studio/tv-fluted-oak.jpg",
    imageAlt: {
      en: "Modern luxury TV cabinet with fluted oak slats and backlit cream marble",
      ar: "خزانة تلفاز عصرية بخشب البلوط المحزز ورخام كريمي مضاء",
    },
    finishes: {
      en: ["Fluted Oak", "Backlit Marble", "Warm LED"],
      ar: ["بلوط محزز", "رخام مضاء", "إضاءة دافئة"],
    },
  },
  {
    id: "rv-tv-02",
    code: "RV-TV-02",
    category: "tv-cabinets",
    title: {
      en: "Smoked Walnut & Dark Marble TV Wall",
      ar: "جدار تلفاز جوز مدخن ورخام داكن",
    },
    description: {
      en: "Statement bookmatched charcoal-and-gold marble framed by deep smoked walnut slats and under-lit floating black cabinetry.",
      ar: "رخام داكن بعروق ذهبية متناظرة تحيط به ألواح الجوز المدخن المحززة مع وحدة سفلية عائمة بإضاءة مخفية.",
    },
    image: "/images/studio/tv-smoked-walnut.jpg",
    imageAlt: {
      en: "Luxury dark walnut and gold-veined black marble floating TV cabinet wall",
      ar: "جدار تلفاز فاخر بخشب الجوز الداكن ورخام أسود بعروق ذهبية",
    },
    finishes: {
      en: ["Smoked Walnut", "Bookmatched Stone", "Floating Console"],
      ar: ["جوز مدخن", "رخام متناظر", "وحدة عائمة"],
    },
  },
  {
    id: "rv-tv-03",
    code: "RV-TV-03",
    category: "tv-cabinets",
    title: {
      en: "Curved Monochrome Marble Media Wall",
      ar: "خزانة تلفاز منحنية بالأبيض والأسود",
    },
    description: {
      en: "Signature sculpted S-curve fluted wall with warm golden LED contour and glossy curved console from our Qatar interior showcase.",
      ar: "تصميم منحني انسيابي مع إضاءة خطية ذهبية ووحدة سفلية أنيقة بالأبيض والأسود من أعمالنا الداخلية في قطر.",
    },
    image: "/images/interiors/rv-tv-marble.jpg",
    imageAlt: {
      en: "Curved black and white media console with veined marble wall",
      ar: "وحدة تلفاز منحنية بالأبيض والأسود مع جدار رخامي",
    },
    finishes: {
      en: ["Curved Joinery", "Golden LED", "Gloss Console"],
      ar: ["نجارة منحنية", "إضاءة ذهبية", "تشطيب لامع"],
    },
  },
  {
    id: "rv-dr-01",
    code: "RV-DR-01",
    category: "doors",
    title: {
      en: "Floor-to-Ceiling Fluted Pivot Door",
      ar: "باب محوري محزز بارتفاع كامل",
    },
    description: {
      en: "Architectural full-height fluted oak pivot door with slim brushed bronze frame and sculptural tall handle for luxury hallways.",
      ar: "باب محوري معماري بارتفاع كامل من خشب البلوط المحزز مع إطار برونزي مصقول ومقبض طولي أنيق.",
    },
    image: "/images/studio/door-fluted-pivot.jpg",
    imageAlt: {
      en: "Full-height fluted oak and bronze pivot door in warm plaster hallway",
      ar: "باب محوري بارتفاع كامل من خشب البلوط والبرونز داخل ممر جصي دافئ",
    },
    finishes: {
      en: ["Pivot Hinge", "Fluted Oak", "Brushed Bronze"],
      ar: ["مفصلة محورية", "بلوط محزز", "برونز مصقول"],
    },
  },
  {
    id: "rv-dr-02",
    code: "RV-DR-02",
    category: "doors",
    title: {
      en: "Smoked Glass & Walnut Sliding Door",
      ar: "باب سحاب زجاج مدخن وإطار جوز",
    },
    description: {
      en: "Minimalist bronze-framed smoked glass sliding door ideal for walk-in wardrobes, en-suite transitions, and contemporary bedrooms.",
      ar: "باب سحاب أنيق من الزجاج المدخن وإطار داكن مثالي لغرف الملابس والأجنحة المعاصرة.",
    },
    image: "/images/studio/door-glass-sliding.jpg",
    imageAlt: {
      en: "Modern smoked glass sliding wardrobe door with dark walnut framing",
      ar: "باب خزانة سحاب من الزجاج المدخن مع إطار خشب الجوز",
    },
    finishes: {
      en: ["Smoked Glass", "Slim Frame", "Walnut Panel"],
      ar: ["زجاج مدخن", "إطار نحيف", "خشب الجوز"],
    },
  },
  {
    id: "rv-wn-01",
    code: "RV-WN-01",
    category: "windows",
    title: {
      en: "Slim Black Arched Interior Window",
      ar: "نافذة مقوسة بإطار ألمنيوم نحيف",
    },
    description: {
      en: "Elegant floor-to-ceiling arched glazing paired with honed travertine deep sill and soft linen drapery to maximize natural light.",
      ar: "نافذة مقوسة بارتفاع كامل مع عتبة من حجر الترافرتين وستائر كتان شفافة لإبراز الإضاءة الطبيعية.",
    },
    image: "/images/studio/window-arched-slim.jpg",
    imageAlt: {
      en: "Floor-to-ceiling slim black aluminum arched window with travertine sill",
      ar: "نافذة مقوسة بإطار ألمنيوم أسود نحيف وعتبة رخامية",
    },
    finishes: {
      en: ["Arched Profile", "Matte Black", "Travertine Sill"],
      ar: ["إطار مقوس", "أسود مطفي", "عتبة ترافرتين"],
    },
  },
  {
    id: "rv-wn-02",
    code: "RV-WN-02",
    category: "windows",
    title: {
      en: "Full-Height Sheer & Velvet Window Bay",
      ar: "واجهة نافذة كاملة مع ستائر مزدوجة",
    },
    description: {
      en: "Tall aluminum-framed bedroom window styled with recessed curtain pelmet, crisp sheer daylight voile, and tailored velvet blackout.",
      ar: "نافذة واسعة بارتفاع كامل مع بيت ستارة مخفي وطبقات كتان نهارية ومخملية معتمة لخصوصية مثالية.",
    },
    image: "/images/studio/window-olive-bay.jpg",
    imageAlt: {
      en: "Tall modern bedroom window bay dressed with sheer white and olive velvet drapes",
      ar: "نافذة غرفة نوم واسعة بستائر نهارية بيضاء ومخملية زيتونية",
    },
    finishes: {
      en: ["Full-Height Glass", "Recessed Pelmet", "Dual Drapery"],
      ar: ["زجاج كامل", "بيت ستارة مخفي", "ستائر مزدوجة"],
    },
  },
];
