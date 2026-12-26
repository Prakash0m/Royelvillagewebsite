import type { ProjectItem } from "@/types";

/**
 * Interior-only portfolio showcasing Royal Village Qatar's uploaded real interior
 * photography (watermarks & outer borders cleanly removed) in Full HD.
 */
export const projects: ProjectItem[] = [
  {
    id: "rv-majlis-barwa",
    slug: "contemporary-courtyard-villa",
    title: {
      en: "Barwa Al Wakrah Majlis — Full Interior",
      ar: "مجلس بروة الوكرة — تشطيب داخلي متكامل",
    },
    category: "villas",
    location: {
      en: "Barwa Al Wakrah, Doha, Qatar",
      ar: "بروة الوكرة، الدوحة، قطر",
    },
    summary: {
      en: "Symmetrical beige majlis featuring custom wall moldings, bookmatched marble centerpiece, fluted side tables, and crystal chandelier cove ceiling.",
      ar: "مجلس متناظر بألوان دافئة يضم قوالب جدارية مخصصة وجدار رخام طبيعي متناظر وطاولات محززة وثريا كريستالية مع سقف بإضاءة مخفية.",
    },
    overview: {
      en: "Delivered interior showcasing balanced reception seating, recessed architectural lighting, fluted charcoal-timber tables with marble tops, and a bookmatched feature stone wall framed by tailored gypsum wall panels.",
      ar: "مشروع داخلي يبرز توازن جلسات الاستقبال مع إضاءة مخفية متقنة وطاولات خشبية محززة بأسطح رخامية وجدار حجري متناظر تحيط به بانوهات جدارية هادئة.",
    },
    coverImage: "/images/interiors/rv-majlis-full.jpg",
    coverAlt: {
      en: "Full view of Barwa Al Wakrah contemporary Qatari majlis interior",
      ar: "لقطة شاملة لمجلس قطري معاصر في بروة الوكرة",
    },
    gallery: [
      {
        src: "/images/interiors/rv-majlis-full.jpg",
        alt: {
          en: "Full symmetrical majlis view with crystal chandelier",
          ar: "واجهة متناظرة كاملة للمجلس مع الثريا",
        },
        caption: {
          en: "Royal Village — Full Majlis Interior",
          ar: "رويال فيليج — المجلس الداخلي الكامل",
        },
      },
      {
        src: "/images/interiors/rv-majlis-angle.jpg",
        alt: {
          en: "Angled view of majlis seating and cove ceiling",
          ar: "زاوية جانبية لجلسات المجلس والسقف المضيء",
        },
        caption: {
          en: "Royal Village — Angled Interior View",
          ar: "رويال فيليج — زاوية جانبية للمجلس",
        },
      },
      {
        src: "/images/interiors/rv-majlis-detail.jpg",
        alt: {
          en: "Close-up of fluted marble side tables and sofa tailoring",
          ar: "تفاصيل الطاولات المحززة بسطح رخامي وتنجيد الكنب",
        },
        caption: {
          en: "Royal Village — Craft & Upholstery Detail",
          ar: "رويال فيليج — دقة التنجيد والطاولات",
        },
      },
    ],
    specifications: [
      {
        label: { en: "Category", ar: "الفئة" },
        value: { en: "Majlis Interior", ar: "تشطيب مجلس داخلي" },
      },
      {
        label: { en: "Location", ar: "الموقع" },
        value: { en: "Barwa Al Wakrah, Qatar", ar: "بروة الوكرة، قطر" },
      },
      {
        label: { en: "Key Elements", ar: "أبرز العناصر" },
        value: { en: "Marble Wall · Cove LED · Custom Seating", ar: "جدار رخامي · إضاءة مخفية · كنب مخصص" },
      },
      {
        label: { en: "Delivered By", ar: "التنفيذ" },
        value: { en: "Royal Village Qatar", ar: "رويال فيليج قطر" },
      },
    ],
    highlights: {
      en: [
        "Symmetrical wall molding panels framing bookmatched natural stone",
        "Custom upholstered majlis seating with crisp contrasting trim",
        "Fluted drum side tables topped with veined marble",
      ],
      ar: [
        "بانوهات جدارية متناظرة تحيط بجدار رخامي فاخر",
        "جلسات مجلس مخصصة بتنجيد متقن وتفاصيل أنيقة",
        "طاولات محززة بأسطح رخامية متناسقة مع ديكور الصالة",
      ],
    },
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "rv-bedroom-olive-suite",
    slug: "warm-travertine-living-residence",
    title: {
      en: "Olive Botanical Relief Bedroom Suite",
      ar: "جناح نوم بتصميم قوس نباتي زيتوني",
    },
    category: "interior-design",
    location: {
      en: "Doha, Qatar",
      ar: "الدوحة، قطر",
    },
    summary: {
      en: "Serene master bedroom pairing sculpted botanical plaster archwork, olive velvet drapery, crystal chandelier, and warm ambient wall lamps.",
      ar: "غرفة نوم رئيسية تجمع بين قوس الجص النباتي المنحوت وستائر المخمل الزيتوني والثريا الكريستالية وإضاءة جانبية دافئة.",
    },
    overview: {
      en: "Tailored bedroom interior design balancing botanical plaster relief art inside an illuminated arch, muted olive upholstery, crisp classical wall moldings, and layered soft lighting.",
      ar: "تصميم داخلي هادئ لغرفة نوم يجمع بين الفن الجصي البارز داخل قوس مضاء وأقمشة مخملية زيتونية مع قوالب جدارية ناعمة وإضاءة دافئة.",
    },
    coverImage: "/images/interiors/rv-bedroom-olive.jpg",
    coverAlt: {
      en: "Luxury olive and cream arched botanical relief bedroom suite",
      ar: "جناح نوم فاخر باللون الزيتوني والكريمي وقوس جصي مزخرف",
    },
    gallery: [
      {
        src: "/images/interiors/rv-bedroom-olive.jpg",
        alt: {
          en: "Full olive chandelier bedroom view",
          ar: "إطلالة شاملة لغرفة النوم والثريا",
        },
      },
      {
        src: "/images/interiors/rv-bedroom-arch.jpg",
        alt: {
          en: "Serene cream arched relief bedroom design",
          ar: "تصميم غرفة نوم بقوس جصي هادئ",
        },
      },
      {
        src: "/images/interiors/rv-bedroom-walnut.jpg",
        alt: {
          en: "Warm fluted walnut tufted bedroom design",
          ar: "تصميم غرفة نوم بخشب الجوز المحزز",
        },
      },
    ],
    specifications: [
      {
        label: { en: "Category", ar: "الفئة" },
        value: { en: "Master Bedroom", ar: "غرفة نوم رئيسية" },
      },
      {
        label: { en: "Location", ar: "الموقع" },
        value: { en: "Doha, Qatar", ar: "الدوحة، قطر" },
      },
      {
        label: { en: "Palette", ar: "لوحة الألوان" },
        value: { en: "Warm Cream · Olive Green · Soft Brass", ar: "كريمي دافئ · زيتوني · نحاسي ناعم" },
      },
      {
        label: { en: "Brand", ar: "الهوية" },
        value: { en: "Royal Village Qatar", ar: "رويال فيليج قطر" },
      },
    ],
    highlights: {
      en: [
        "Illuminated plaster arch with custom botanical relief texture",
        "Floor-to-ceiling olive velvet drapery softening daylight",
        "Statement crystal chandelier balanced by bedside wall sconces",
      ],
      ar: [
        "قوس جصي مضاء بزخارف نباتية بارزة مخصصة",
        "ستائر مخملية زيتونية ممتدة من السقف إلى الأرض",
        "ثريا كريستالية أنيقة متوازنة مع وحدات إضاءة جانبية",
      ],
    },
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "rv-tv-wall-marble",
    slug: "limestone-fin-commercial-pavilion",
    title: {
      en: "Sculpted Marble TV Wall & Lounge",
      ar: "جدار تلفاز رخامي بتصميم منحني عصري",
    },
    category: "commercial",
    location: {
      en: "Doha, Qatar",
      ar: "الدوحة، قطر",
    },
    summary: {
      en: "Architectural curved black-and-white media console paired with veined marble cladding, dark fluted paneling, and warm contour LED illumination.",
      ar: "وحدة تلفاز منحنية بالأبيض والأسود مع تكسية رخامية معرّقة وألواح داكنة محززة وإضاءة خطية دافئة.",
    },
    overview: {
      en: "Custom media feature wall showcasing smooth curved joinery, high-contrast veined stone surface, recessed display shelving, and golden pendant accents suitable for villas or executive reception lounges.",
      ar: "تنفيذ جدار تلفاز مخصص يجمع بين النجارة المنحنية الناعمة والرخام المعرّق ورفوف العرض المضاءة بما يناسب الفلل أو صالات الاستقبال الراقية.",
    },
    coverImage: "/images/interiors/rv-tv-marble.jpg",
    coverAlt: {
      en: "Sculpted curved marble TV feature wall with warm LED contour lighting",
      ar: "جدار تلفاز رخامي منحني بإضاءة مخفية دافئة",
    },
    gallery: [
      {
        src: "/images/interiors/rv-tv-marble.jpg",
        alt: {
          en: "Curved marble media feature wall",
          ar: "واجهة جدار التلفاز الرخامي المنحني",
        },
      },
      {
        src: "/images/interiors/rv-majlis-sofa.jpg",
        alt: {
          en: "Wall molding and custom seating detail",
          ar: "تفاصيل البانوهات الجدارية والكنب المخصص",
        },
      },
    ],
    specifications: [
      {
        label: { en: "Category", ar: "الفئة" },
        value: { en: "Feature Wall & Joinery", ar: "جدار مميز ونجارة" },
      },
      {
        label: { en: "Location", ar: "الموقع" },
        value: { en: "Doha, Qatar", ar: "الدوحة، قطر" },
      },
      {
        label: { en: "Key Materials", ar: "الخامات الرئيسية" },
        value: { en: "Veined Marble · Fluted Panels · Warm LED", ar: "رخام معرّق · ألواح محززة · إضاءة دافئة" },
      },
      {
        label: { en: "Brand", ar: "الهوية" },
        value: { en: "Royal Village Qatar", ar: "رويال فيليج قطر" },
      },
    ],
    highlights: {
      en: [
        "Fluid S-curve backlit edge framing the dark fluted accent wall",
        "High-gloss monochrome floating console with concealed lower lighting",
        "Sculpted gold pendant pair adding refined vertical rhythm",
      ],
      ar: [
        "حافة منحنية مضاءة تفصل بانسيابية بين الرخام والألواح المحززة",
        "وحدة سفلية عصرية بالأبيض والأسود مع إضاءة مخفية ناعمة",
        "وحدتا إضاءة معلقتان باللون الذهبي لإضفاء توازن راقٍ",
      ],
    },
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "rv-bedroom-arch-suite",
    slug: "sculpted-majlis-reception-suite",
    title: {
      en: "Arched Relief Sanctuary Bedroom",
      ar: "غرفة نوم بقوس جصي وإضاءة دافئة",
    },
    category: "residential",
    location: {
      en: "Doha, Qatar",
      ar: "الدوحة، قطر",
    },
    summary: {
      en: "Minimalist bouclé headboard suite framed by sculpted tree relief art inside a glowing backlit arch and symmetrical vertical orb sconces.",
      ar: "جناح نوم هادئ بخامة البوكليه مع عمل جصي بارز داخل قوس مضاء ووحدات إضاءة كروية متناظرة.",
    },
    overview: {
      en: "A serene contemporary bedroom composition highlighting soft ivory textures, crisp indirect perimeter lighting, custom wall art relief, and warm bedside symmetry.",
      ar: "تكوين معاصر وهادئ لغرفة النوم يبرز نعومة خامات العاج والإضاءة المخفية المحيطية مع لوحة جصية بارزة وتماثل مريح بجانب السرير.",
    },
    coverImage: "/images/interiors/rv-bedroom-arch.jpg",
    coverAlt: {
      en: "Serene arched relief bedroom with glowing orb sconces",
      ar: "غرفة نوم هادئة بقوس جصي بارز وإضاءة جانبية كروية",
    },
    gallery: [
      {
        src: "/images/interiors/rv-bedroom-arch.jpg",
        alt: {
          en: "Backlit arched relief bedroom wall",
          ar: "جدار القوس المضاء في غرفة النوم",
        },
      },
      {
        src: "/images/interiors/rv-bedroom-walnut.jpg",
        alt: {
          en: "Fluted walnut bedroom suite",
          ar: "غرفة نوم بخشب الجوز المحزز",
        },
      },
    ],
    specifications: [
      {
        label: { en: "Category", ar: "الفئة" },
        value: { en: "Residential Bedroom", ar: "غرفة نوم سكنية" },
      },
      {
        label: { en: "Location", ar: "الموقع" },
        value: { en: "Doha, Qatar", ar: "الدوحة، قطر" },
      },
      {
        label: { en: "Finish Direction", ar: "طابع التشطيب" },
        value: { en: "Textured Relief · Bouclé · Orb Lighting", ar: "جص بارز · بوكليه · إضاءة كروية" },
      },
      {
        label: { en: "Brand", ar: "الهوية" },
        value: { en: "Royal Village Qatar", ar: "رويال فيليج قطر" },
      },
    ],
    highlights: {
      en: [
        "Soft indirect LED glow running inside the sculpted arched niche",
        "Oversized split bouclé headboard uniting bed and nightstands",
        "Balanced vertical glass-orb bedside sconces",
      ],
      ar: [
        "إضاءة مخفية ناعمة داخل تجويف القوس الجصي البارز",
        "لوح سرير واسع من البوكليه يجمع بين السرير والطاولات الجانبية",
        "وحدتا إضاءة زجاجية كروية متناظرة تمنح الغرفة دفئاً",
      ],
    },
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "rv-bedroom-walnut-suite",
    slug: "honed-quartzite-culinary-space",
    title: {
      en: "Fluted Walnut & Tufted Master Bedroom",
      ar: "غرفة نوم فاخرة بألواح الجوز المحزز",
    },
    category: "interior-design",
    location: {
      en: "Doha, Qatar",
      ar: "الدوحة، قطر",
    },
    summary: {
      en: "Warm fluted walnut wall cladding framing segmented stone-tone panels, cream diamond-tufted headboard, and glowing brass bedside pendants.",
      ar: "تكسية جدارية بخشب الجوز المحزز تحيط بألواح هادئة ولوح سرير مبطّن مع وحدات إضاءة معلقة دافئة.",
    },
    overview: {
      en: "An inviting master suite design combining vertical timber rhythm, soft upholstered textures, concealed ceiling wash lighting, and crisp warm minimalist styling.",
      ar: "تصميم متكامل لجناح نوم رئيسي يجمع بين إيقاع الخشب الرأسي وخامات التنجيد الناعمة والإضاءة السقفية المخفية.",
    },
    coverImage: "/images/interiors/rv-bedroom-walnut.jpg",
    coverAlt: {
      en: "Warm fluted walnut bedroom with tufted cream headboard",
      ar: "غرفة نوم فاخرة بألواح الجوز المحزز ولوح سرير مبطّن",
    },
    gallery: [
      {
        src: "/images/interiors/rv-bedroom-walnut.jpg",
        alt: {
          en: "Fluted walnut bedroom suite",
          ar: "غرفة نوم بخشب الجوز المحزز",
        },
      },
      {
        src: "/images/interiors/project-kitchen-marble.jpg",
        alt: {
          en: "Coordinated warm walnut & stone interior finish",
          ar: "تشطيب داخلي متناسق بخشب الجوز والحجر",
        },
      },
    ],
    specifications: [
      {
        label: { en: "Category", ar: "الفئة" },
        value: { en: "Interior Design", ar: "تصميم داخلي" },
      },
      {
        label: { en: "Location", ar: "الموقع" },
        value: { en: "Doha, Qatar", ar: "الدوحة، قطر" },
      },
      {
        label: { en: "Scope", ar: "نطاق العمل" },
        value: { en: "Wall Cladding · Lighting · Headboard", ar: "تكسيات جدارية · إضاءة · تنجيد" },
      },
      {
        label: { en: "Brand", ar: "الهوية" },
        value: { en: "Royal Village Qatar", ar: "رويال فيليج قطر" },
      },
    ],
    highlights: {
      en: [
        "Floor-to-ceiling vertical fluted wood slats flanking the bed wall",
        "Asymmetric padded wall panels with warm top cove lighting",
        "Diamond-tufted cream headboard echoing warm luxury tones",
      ],
      ar: [
        "ألواح خشبية محززة ممتدة من الأرض حتى السقف على جانبي السرير",
        "توزيع متناغم للألواح الوسطية مع إضاءة مخفية علوية",
        "لوح سرير مبطّن بدرجات كريمية دافئة تعزز الفخامة",
      ],
    },
    featured: true,
    isPlaceholder: false,
  },
  {
    id: "rv-majlis-details",
    slug: "private-villa-interior-renewal",
    title: {
      en: "Barwa Al Wakrah — Wall Molding & Craft",
      ar: "بروة الوكرة — تفاصيل البانوهات والتشطيب",
    },
    category: "renovation",
    location: {
      en: "Barwa Al Wakrah, Doha, Qatar",
      ar: "بروة الوكرة، الدوحة، قطر",
    },
    summary: {
      en: "Up-close view of tailored wall molding proportions, custom sofa frame joinery, and fluted marble side tables.",
      ar: "نظرة قريبة على دقة توزيع البانوهات الجدارية وتشطيب هياكل الكنب المخصصة والطاولات الرخامية المحززة.",
    },
    overview: {
      en: "Craft-focused interior finishing showing clean wall panel corners, matte warm paint transitions, precision wood-and-fabric sofa arms, and fluted side table finishes.",
      ar: "تشطيب داخلي يركّز على دقة التفاصيل في زوايا البانوهات الجدارية وتدرج الدهانات وأذرع الكنب الخشبية والمكسوّة والطاولات المحززة.",
    },
    coverImage: "/images/interiors/rv-majlis-detail.jpg",
    coverAlt: {
      en: "Close-up of fluted marble side table and custom majlis seating",
      ar: "تفصيل طاولة جانبية رخامية محززة وتنجيد الكنب المخصص",
    },
    gallery: [
      {
        src: "/images/interiors/rv-majlis-detail.jpg",
        alt: {
          en: "Fluted table and sofa armrest craftsmanship",
          ar: "دقة تنفيذ الطاولة المحززة وذراع الكنب",
        },
      },
      {
        src: "/images/interiors/rv-majlis-sofa.jpg",
        alt: {
          en: "Full wall molding elevation behind custom seating",
          ar: "الواجهة الجدارية المزخرفة خلف جلسات المجلس",
        },
      },
    ],
    specifications: [
      {
        label: { en: "Category", ar: "الفئة" },
        value: { en: "Finishing Craft", ar: "تفاصيل التشطيب" },
      },
      {
        label: { en: "Location", ar: "الموقع" },
        value: { en: "Barwa Al Wakrah, Qatar", ar: "بروة الوكرة، قطر" },
      },
      {
        label: { en: "Focus", ar: "التركيز" },
        value: { en: "Wall Moldings · Upholstery · Tables", ar: "بانوهات · تنجيد · طاولات رخامية" },
      },
      {
        label: { en: "Brand", ar: "الهوية" },
        value: { en: "Royal Village Qatar", ar: "رويال فيليج قطر" },
      },
    ],
    highlights: {
      en: [
        "Sharp mitered molding junctions paired with soft recessed downlights",
        "Custom dark-timber sofa framing accented with crisp white trims",
        "Stone-topped fluted drum tables matching carpet and upholstery tones",
      ],
      ar: [
        "التقاءات دقيقة لزوايا البانوهات مع إضاءة سقفية مدروسة",
        "إطارات خشبية داكنة للكنب بتفاصيل بيضاء متباينة وأنيقة",
        "طاولات دائرية محززة بأسطح رخامية متناسقة مع ألوان الأثاث",
      ],
    },
    featured: true,
    isPlaceholder: false,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
