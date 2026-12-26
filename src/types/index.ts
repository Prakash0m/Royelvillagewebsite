export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export type ProjectCategory =
  | "all"
  | "residential"
  | "villas"
  | "interior-design"
  | "commercial"
  | "renovation";

export type ServiceIconName =
  | "building-2"
  | "home"
  | "sofa"
  | "hammer"
  | "compass"
  | "briefcase";

export interface ServiceItem {
  id: string;
  slug: string;
  icon: ServiceIconName;
  image: string;
  imageAlt: LocalizedText;
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  scopePoints: { en: string[]; ar: string[] };
  isPlaceholder?: boolean;
}

export interface ProjectSpecification {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  location: LocalizedText;
  summary: LocalizedText;
  overview: LocalizedText;
  coverImage: string;
  coverAlt: LocalizedText;
  gallery: Array<{
    src: string;
    alt: LocalizedText;
    caption?: LocalizedText;
  }>;
  specifications: ProjectSpecification[];
  highlights: { en: string[]; ar: string[] };
  featured: boolean;
  isPlaceholder: boolean;
}

export interface PropertyItem {
  id: string;
  title: LocalizedText;
  propertyType: LocalizedText;
  location: LocalizedText;
  statusLabel: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  specs: Array<{
    label: LocalizedText;
    value: LocalizedText;
  }>;
  isPlaceholder: boolean;
}

export interface InstagramReelItem {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  categoryLabel: LocalizedText;
  thumbnail: string;
  thumbnailAlt: LocalizedText;
  // Source platform for icon & external watch link (defaults to "instagram")
  source?: "instagram" | "pinterest";
  // Official public Instagram or Pinterest post/reel URL
  instagramUrl: string;
  // Official public embed URL, e.g. Instagram /embed/ or Pinterest ext/embed.html?id=...
  embedUrl?: string;
  // Optional local MP4/WebM video file in /public/videos/
  localVideoUrl?: string;
  // When true, plays fixed directly inside the 9:16 card box with zero extra text or hover zoom
  inlinePlayer?: boolean;
  durationLabel?: string;
  isPlaceholder: boolean;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
  category: Exclude<ProjectCategory, "all">;
  aspect: "landscape" | "portrait" | "square" | "tall";
  isPlaceholder: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: LocalizedText;
  authorLabel: LocalizedText;
  contextLabel: LocalizedText;
  isPlaceholder: boolean;
}

export interface Dictionary {
  meta: {
    siteTitle: string;
    siteDescription: string;
    homeTitle: string;
    homeDescription: string;
    aboutTitle: string;
    aboutDescription: string;
    servicesTitle: string;
    servicesDescription: string;
    projectsTitle: string;
    projectsDescription: string;
    contactTitle: string;
    contactDescription: string;
  };
  common: {
    brandName: string;
    brandTagline: string;
    placeholderTag: string;
    placeholderBanner: string;
    learnMore: string;
    viewDetails: string;
    exploreProjects: string;
    contactUs: string;
    whatsappCta: string;
    whatsappShort: string;
    inquireWhatsapp: string;
    close: string;
    previous: string;
    next: string;
    pause: string;
    play: string;
    backToProjects: string;
    switchLanguage: string;
    skipToContent: string;
    openMenu: string;
    closeMenu: string;
    navAriaLabel: string;
    footerAriaLabel: string;
    breadcrumbHome: string;
    scrollIndicator: string;
  };
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    properties: string;
    media: string;
    contact: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    whatsappHint: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    body: string;
    missionTitle: string;
    missionBody: string;
    visionTitle: string;
    visionBody: string;
    valuesTitle: string;
    values: Array<{ title: string; description: string }>;
    cta: string;
    imageCaption: string;
    editNote: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scopeTitle: string;
    editNote: string;
    inquireService: string;
    viewAll: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    editNote: string;
    categories: Record<ProjectCategory, string>;
    viewAll: string;
    specsTitle: string;
    highlightsTitle: string;
    overviewTitle: string;
    galleryTitle: string;
    relatedTitle: string;
    emptyCategory: string;
    ctaTitle: string;
    ctaBody: string;
  };
  properties: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
    inquireButton: string;
  };
  instagram: {
    eyebrow: string;
    title: string;
    subtitle: string;
    watchOnInstagram: string;
    viewProfile: string;
    playPreview: string;
    embedNotice: string;
    embedPlaceholderTitle: string;
    embedPlaceholderBody: string;
    loadEmbed: string;
    localVideoLabel: string;
    unavailableTitle: string;
    unavailableBody: string;
    editNote: string;
  };
  whyChooseUs: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: Array<{ title: string; description: string; icon: string }>;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
      deliverable: string;
    }>;
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openLightbox: string;
    counterTemplate: string;
  };
  testimonials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclaimer: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formHeading: string;
    frontendOnlyNote: string;
    nameLabel: string;
    nameHint: string;
    nameError: string;
    phoneLabel: string;
    phoneHint: string;
    phoneError: string;
    emailLabel: string;
    emailHint: string;
    emailError: string;
    serviceLabel: string;
    servicePlaceholder: string;
    serviceError: string;
    messageLabel: string;
    messageHint: string;
    messageError: string;
    submitButton: string;
    resetButton: string;
    demoSuccessTitle: string;
    demoSuccessBody: string;
    sendViaWhatsapp: string;
    infoTitle: string;
    phoneTitle: string;
    emailTitle: string;
    addressTitle: string;
    hoursTitle: string;
    mapTitle: string;
    mapPlaceholderTitle: string;
    mapPlaceholderBody: string;
    directWhatsappTitle: string;
    directWhatsappBody: string;
    requiredLabel: string;
  };
  footer: {
    description: string;
    quickLinks: string;
    servicesHeading: string;
    contactHeading: string;
    socialHeading: string;
    rights: string;
    placeholderFootnote: string;
    languageLabel: string;
  };
  whatsappMessages: {
    general: string;
    hero: string;
    service: string;
    project: string;
    property: string;
    contactForm: string;
  };
}
