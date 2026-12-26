# Royal Village Qatar — Asset Mapping & Replacement Guide

> **Workspace Inspection Notice:** When this frontend was built, `/Users/omprakeshsharma/Desktop/royalvillage` was empty — no official logo, property photos, interior photos, construction imagery, or local Instagram videos were found. Additionally, the image-generation service was temporarily unavailable (HTTP 503 capacity error).
>
> To deliver a clean, fast, copyright-free, and honest working frontend immediately, bespoke **architectural monograph placeholder plates (SVG)** in the official Royal Village palette (`#123454`, `#91B900`, `#F5F0E7`, `#F8F9F7`) were created and mapped 1-to-1 to the exact asset slots below. **None of these are claimed to be real Royal Village buildings or logos.**

## 1. Official Brand Logo (Active)

Official Royal Village (رويال فيليج) logo imported from user upload, cleanly un-matted to transparent PNGs (preserving original roof, window, dual swooshes, two-tone green accents, and English/Arabic wordmark verbatim). Configured in `src/config/site.ts` (`isPlaceholderLogo: false`).

| Slot | Active File | Dimensions | Where Used |
| :--- | :--- | :--- | :--- |
| Horizontal Light (dark bg) | `public/images/logo/royal-village-horizontal-light.png` | 940×216 | Transparent hero navbar, footer |
| Horizontal Dark (light bg) | `public/images/logo/royal-village-horizontal-dark.png` | 940×216 | Scrolled sticky navbar, mobile drawer |
| Stacked Original Dark | `public/images/logo/royal-village-logo-dark.png` | 737×591 | About section |
| Stacked Original Light | `public/images/logo/royal-village-logo-light.png` | 737×591 | Available for dark hero/banners |
| Square Mark / Favicon | `public/images/logo/royal-village-mark.png` & `src/app/icon.png` | 512×512 | App icon / favicon |

## 2. Full HD Photography (Active Concept Visualizations)

All 13 visual slots now use crisp **Full HD sRGB JPEGs** (`1920×1080` hero, `1600×1200` 4:3 cards, `1200×1600` 3:4 portrait, `1080×1920` 9:16 Reels) automatically optimized to **AVIF/WebP** by Next.js `<Image>` with `qualities: [75, 88, 92]`. Replace any file 1-to-1 with real Royal Village Qatar project photographs using the exact path below.

| Website Section | Current Full HD File | Resolution / Ratio | Data Reference |
| :--- | :--- | :--- | :--- |
| Hero Background (LCP) | `public/images/hero/hero-villa.jpg` | 1920×1080 (16:9) | `src/components/sections/Hero.tsx` |
| About Atrium Portrait | `public/images/gallery/about-architecture.jpg` | 1200×1600 (3:4) | `src/components/sections/About.tsx` |
| Project 1 — Residential Villa Exterior | `public/images/exteriors/project-al-waab-villa.jpg` | 1600×1200 (4:3) | `src/data/projects.ts` |
| Project 2 — Commercial Pavilion | `public/images/exteriors/project-lusail-commercial.jpg` | 1600×1200 (4:3) | `src/data/projects.ts` |
| Project 3 — Courtyard & Terrace | `public/images/exteriors/project-pearl-courtyard.jpg` | 1600×1200 (4:3) | `src/data/projects.ts` |
| Project 4 — Living Room Interior | `public/images/interiors/project-west-bay-living.jpg` | 1600×1200 (4:3) | `src/data/projects.ts` |
| Project 5 — Kitchen & Marble Detail | `public/images/interiors/project-kitchen-marble.jpg` | 1600×1200 (4:3) | `src/data/projects.ts` |
| Project 6 — Majlis Reception Lounge | `public/images/interiors/project-majlis-suite.jpg` | 1600×1200 (4:3) | `src/data/projects.ts` |
| Construction & Finishing Craft | `public/images/gallery/construction-craft.jpg` | 1600×1200 (4:3) | `src/data/services.ts`, `src/data/projects.ts` |
| Reel 1 — Villa Wing & Pool | `public/images/gallery/instagram-reel-1.jpg` | 1080×1920 (9:16) | `src/data/instagram.ts` |
| Reel 2 — Primary Suite | `public/images/gallery/instagram-reel-2.jpg` | 1080×1920 (9:16) | `src/data/instagram.ts` |
| Reel 3 — Rooftop Terrace | `public/images/gallery/instagram-reel-3.jpg` | 1080×1920 (9:16) | `src/data/instagram.ts` |
| Reel 4 — Travertine Spa Bath | `public/images/gallery/instagram-reel-4.jpg` | 1080×1920 (9:16) | `src/data/instagram.ts` |

## 3. Instagram Reels & Local Videos

| Reel Slot | Thumbnail Placeholder | Local Video Slot (Optional) | Data Reference |
| :--- | :--- | :--- | :--- |
| Reel 1 — Villa Entrance Showcase | `public/images/gallery/instagram-reel-1.svg` (9:16) | `public/videos/reel-1.mp4` | `src/data/instagram.ts` |
| Reel 2 — Master Suite Interior | `public/images/gallery/instagram-reel-2.svg` (9:16) | `public/videos/reel-2.mp4` | `src/data/instagram.ts` |
| Reel 3 — Rooftop Terrace | `public/images/gallery/instagram-reel-3.svg` (9:16) | `public/videos/reel-3.mp4` | `src/data/instagram.ts` |
| Reel 4 — Marble Spa Detail | `public/images/gallery/instagram-reel-4.svg` (9:16) | `public/videos/reel-4.mp4` | `src/data/instagram.ts` |

To connect real Instagram Reels:
1. Open `src/data/instagram.ts`.
2. Set `instagramUrl` to the official reel URL (e.g. `https://www.instagram.com/reel/CODE/`).
3. Set `embedUrl` to `https://www.instagram.com/reel/CODE/embed/`.
4. Set `isPlaceholder: false`.
5. Optionally place compressed `.mp4`/`.webm` files in `public/videos/` and set `localVideoUrl`.

## 4. Company Contact & Editable Content Checklist

- `src/config/site.ts` — Update `url`, `contact.whatsappNumber`, `contact.phoneDisplay`, `contact.email`, `contact.address`, `contact.hours`, `contact.googleMapsEmbedUrl`, and `social.*`, flipping the `isPlaceholder*` flags to `false`.
- `src/data/services.ts` — Keep/remove/edit only confirmed Royal Village services.
- `src/data/projects.ts` — Replace placeholder project titles, locations, overview text, and specifications with real projects.
- `src/data/properties.ts` — Populate verified listings (or toggle `siteConfig.features.showPropertyShowcase = false` if property listings are not offered).
- `src/data/testimonials.ts` — Replace placeholder entries with verified client testimonials (or toggle `showTestimonials = false`).
- `src/locales/en.json` & `src/locales/ar.json` — Review all English and Arabic copy.
