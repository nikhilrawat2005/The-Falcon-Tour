# Image Audit Report — The Falcon Tour (`thefalcontour.com`)

> Generated: 2026-12-22T15:34:31.456Z

## Phase 1: Deep Repository & Asset Audit (Before)

- **Total Local Image Files:** 194
- **Total Local Image Size (Before):** 24.03 MB
- **Total `<img>` Tags Scanned (across 171 HTML files):** 1331
- **`<img>` Tags Missing `width`/`height`:** 5
- **Pages with `<link rel="preload" as="image">`:** 0
- **CSS `url()` References:** 1
- **External Image URLs:** 0
- **Infinite Marquee / Carousel Cloning Detected:** Yes (`index.html` `.carousel-row` clones DOM nodes using identical `src`)

### Detected Issues Summary
1. **No AVIF Primary Format & Responsive `srcset`:** Photos are served as single-resolution `.webp` via `<img>` instead of `<picture>` with `<source type="image/avif">` + `<source type="image/webp">`.
2. **Oversized Dimensions & File Sizes:** Many card/blog images are `1200px–1600px` wide (up to `400 KB`) when rendered inside `400px–600px` cards.
3. **Missing Explicit `width`/`height` Attributes:** 5 `<img>` tags lack explicit `width`/`height` attributes (including the 5 hero slideshow images and several card images).
4. **Missing Hero LCP Preload:** `index.html` does not preload the LCP hero banner image (`<link rel="preload" as="image">`).
5. **Logo Asset:** `assets/images/logo.png` is a 79 KB raster PNG instead of an optimized SVG / compact asset.

### Asset Inventory (Before)

| File Path | Format | Dimensions | Size (KB) | Refs | Context | Detected Issues |
|---|---|---|---:|---:|---|---|
| `assets/images/europe/4.webp` | webp | 1600x1066 | 680.2 | 8 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (680.2KB) |
| `assets/images/switzerland/swiss-alps-guide.webp` | webp | 1600x1066 | 680.2 | 11 | blog, hero, home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (680.2KB) |
| `assets/images/singapore/2.webp` | webp | 1200x1600 | 487.2 | 10 | blog, package/dest, home-card, hero | No AVIF variant; Oversized (1200px wide for card); Hero >150KB (487.2KB) |
| `assets/images/sri-lanka/3.webp` | webp | 1600x1066 | 466 | 8 | blog, package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (466KB) |
| `assets/images/hero/banner-1.webp` | webp | 1600x900 | 400 | 1 | hero | No AVIF variant; Hero >150KB (400KB); Missing width/height (1x) |
| `assets/images/kerala/2.webp` | webp | 1600x1066 | 375.1 | 5 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (375.1KB) |
| `assets/images/ladakh/3.webp` | webp | 1600x1200 | 374.6 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (374.6KB) |
| `assets/images/phu-quoc/1.webp` | webp | 1600x1200 | 349.6 | 5 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (349.6KB) |
| `assets/images/kashmir/3.webp` | webp | 1600x1066 | 345.1 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (345.1KB) |
| `assets/images/thailand/1.webp` | webp | 1600x900 | 336.6 | 10 | home-card, package/dest, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (336.6KB) |
| `assets/images/malaysia/1.webp` | webp | 1070x1600 | 326.8 | 9 | package/dest | No AVIF variant; Oversized (1070px wide for card); Heavy (326.8KB) |
| `assets/images/bali/2.webp` | webp | 1600x1066 | 311.2 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (311.2KB) |
| `assets/images/hero/banner-2.webp` | webp | 1600x1066 | 302.2 | 1 | hero | No AVIF variant; Hero >150KB (302.2KB); Missing width/height (1x) |
| `assets/images/bali/1.webp` | webp | 1600x1064 | 301.4 | 10 | home-card, package/dest, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (301.4KB) |
| `assets/images/ladakh/1.webp` | webp | 1600x1066 | 299.9 | 10 | home-card, package/dest, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (299.9KB) |
| `assets/images/bali/4.webp` | webp | 1600x1066 | 296.8 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (296.8KB) |
| `assets/images/kashmir/4.webp` | webp | 1600x1200 | 293.5 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (293.5KB) |
| `assets/images/turkey/3.webp` | webp | 1600x1280 | 292.5 | 2 | blog, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (292.5KB) |
| `assets/images/malaysia/3.webp` | webp | 1600x1200 | 288 | 1 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (288KB) |
| `assets/images/malaysia/4.webp` | webp | 1200x1600 | 277.9 | 1 | package/dest | No AVIF variant; Oversized (1200px wide for card); Heavy (277.9KB) |
| `assets/images/vietnam/2.webp` | webp | 1600x1200 | 277.9 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (277.9KB) |
| `assets/images/kerala/1.webp` | webp | 1600x1200 | 273.8 | 9 | package/dest, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (273.8KB) |
| `assets/images/new-zealand/4.webp` | webp | 1600x900 | 270.7 | 2 | package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (270.7KB) |
| `assets/images/sri-lanka/4.webp` | webp | 1600x1066 | 266.5 | 7 | package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (266.5KB) |
| `assets/images/thailand/2.webp` | webp | 1600x1200 | 264.7 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (264.7KB) |
| `assets/images/vietnam/1.webp` | webp | 1600x1200 | 258.5 | 10 | home-card, package/dest, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (258.5KB) |
| `assets/images/hero/banner-5.webp` | webp | 1600x1066 | 255 | 1 | hero | No AVIF variant; Hero >150KB (255KB); Missing width/height (1x) |
| `assets/images/kashmir/1.webp` | webp | 1600x1066 | 248.4 | 10 | home-card, package/dest, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (248.4KB) |
| `assets/images/bhutan/4.webp` | webp | 1600x1066 | 242.2 | 5 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (242.2KB) |
| `assets/images/turkey/1.webp` | webp | 1600x964 | 240.7 | 13 | blog, hero, package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (240.7KB) |
| `assets/images/bhutan/3.webp` | webp | 1600x1066 | 233.9 | 5 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (233.9KB) |
| `assets/images/europe/1.webp` | webp | 1600x1064 | 232.2 | 14 | package/dest, home-card, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (232.2KB) |
| `assets/images/greece/santorini-guide.webp` | webp | 1600x1064 | 232.2 | 4 | hero, blog | No AVIF variant; Hero >150KB (232.2KB) |
| `assets/images/singapore/1.webp` | webp | 1600x1000 | 231.8 | 17 | blog, hero, package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (231.8KB) |
| `assets/images/thailand/3.webp` | webp | 1600x1066 | 229.9 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (229.9KB) |
| `assets/images/malaysia/2.webp` | webp | 1600x1066 | 229.7 | 3 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (229.7KB) |
| `assets/images/phu-quoc/3.webp` | webp | 1600x1066 | 223 | 1 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (223KB) |
| `assets/images/new-zealand/3.webp` | webp | 1600x1064 | 219.4 | 2 | package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (219.4KB) |
| `assets/images/new-zealand/road-trip-guide.webp` | webp | 1600x1064 | 219.4 | 6 | blog, hero, package/dest | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (219.4KB) |
| `assets/images/vietnam/4.webp` | webp | 1600x1066 | 216.2 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (216.2KB) |
| `assets/images/dubai/2.webp` | webp | 1600x1068 | 215.3 | 10 | blog, package/dest, home-card, hero | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (215.3KB) |
| `assets/images/thailand/5.webp` | webp | 1600x1066 | 208.8 | 4 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (208.8KB) |
| `assets/images/almaty/2.webp` | webp | 1600x1066 | 207.6 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (207.6KB) |
| `assets/images/phu-quoc/2.webp` | webp | 1600x900 | 202.6 | 2 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (202.6KB) |
| `assets/images/dubai/4.webp` | webp | 1600x1066 | 190.6 | 6 | package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (190.6KB) |
| `assets/images/dubai/1.webp` | webp | 1600x1066 | 190.2 | 22 | hero, blog, package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (190.2KB) |
| `assets/images/activities/adventure-activities.webp` | webp | 1600x1060 | 189.1 | 1 | blog | No AVIF variant; Heavy (189.1KB) |
| `assets/images/new-zealand/2.webp` | webp | 1600x1060 | 189.1 | 3 | package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (189.1KB) |
| `assets/images/new-zealand/adventure-activities.webp` | webp | 1600x1060 | 189.1 | 11 | hero, blog, package/dest | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (189.1KB) |
| `assets/images/bhutan/2.webp` | webp | 1600x1066 | 188.7 | 5 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (188.7KB) |
| `assets/images/hero/banner-3.webp` | webp | 1600x1068 | 187.8 | 1 | hero | No AVIF variant; Hero >150KB (187.8KB); Missing width/height (1x) |
| `assets/images/bali/3.webp` | webp | 1600x1066 | 184.5 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (184.5KB) |
| `assets/images/kerala/4.webp` | webp | 1600x1066 | 182.7 | 5 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (182.7KB) |
| `assets/images/ladakh/4.webp` | webp | 1600x1066 | 180.8 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (180.8KB) |
| `assets/images/turkey/2.webp` | webp | 1600x776 | 179.9 | 3 | blog, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (179.9KB) |
| `assets/images/thailand/4.webp` | webp | 1600x1064 | 179.5 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (179.5KB) |
| `assets/images/new-zealand/1.webp` | webp | 1600x900 | 179 | 10 | package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (179KB) |
| `assets/images/new-zealand/queenstown-guide.webp` | webp | 1600x900 | 179 | 10 | blog, hero, package/dest | No AVIF variant; Oversized (1600px wide for card); Hero >150KB (179KB) |
| `assets/images/almaty/4.webp` | webp | 1920x1079 | 178.4 | 6 | home-card, package/dest | No AVIF variant; Oversized (1920px wide for card); Heavy (178.4KB) |
| `assets/images/azerbaijan/2.webp` | webp | 1600x1200 | 167.8 | 2 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (167.8KB) |
| `assets/images/ladakh/2.webp` | webp | 1600x1066 | 167.6 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (167.6KB) |
| `assets/images/sri-lanka/2.webp` | webp | 1600x1066 | 166.1 | 9 | blog, package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (166.1KB) |
| `assets/images/azerbaijan/1.webp` | webp | 1280x854 | 160.6 | 7 | package/dest | No AVIF variant; Oversized (1280px wide for card); Heavy (160.6KB) |
| `assets/images/sri-lanka/1.webp` | webp | 1066x1600 | 159.2 | 18 | blog, hero, package/dest, home-card | No AVIF variant; Oversized (1066px wide for card); Hero >150KB (159.2KB) |
| `assets/images/dubai/3.webp` | webp | 1600x1066 | 149.5 | 8 | blog, package/dest, home-card | No AVIF variant; Oversized (1600px wide for card); Heavy (149.5KB) |
| `assets/images/almaty/1.webp` | webp | 1920x1280 | 145.3 | 10 | home-card, package/dest, hero | No AVIF variant; Oversized (1920px wide for card) |
| `assets/images/activities/jet-ski-2785163-600x810.webp` | webp | 600x810 | 140.7 | 13 | activity, home-card, package/dest | No AVIF variant; Heavy (140.7KB) |
| `assets/images/kerala/3.webp` | webp | 1600x900 | 139.2 | 5 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (139.2KB) |
| `assets/images/azerbaijan/4.webp` | webp | 1600x1028 | 137.4 | 1 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (137.4KB) |
| `assets/images/bhutan/1.webp` | webp | 1600x1200 | 137.1 | 9 | package/dest, hero | No AVIF variant; Oversized (1600px wide for card) |
| `assets/images/singapore/4.webp` | webp | 1600x1200 | 135.2 | 7 | package/dest, home-card, hero | No AVIF variant; Oversized (1600px wide for card) |
| `assets/images/europe/3.webp` | webp | 1600x1066 | 132.9 | 11 | package/dest, home-card, hero | No AVIF variant; Oversized (1600px wide for card) |
| `assets/images/italy/rome-travel-guide.webp` | webp | 1600x1066 | 132.9 | 5 | blog, hero, package/dest | No AVIF variant; Oversized (1600px wide for card) |
| `assets/images/kashmir/2.webp` | webp | 1600x1068 | 131.1 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (131.1KB) |
| `assets/images/almaty/3.webp` | webp | 1920x1440 | 131 | 6 | home-card, package/dest | No AVIF variant; Oversized (1920px wide for card); Heavy (131KB) |
| `assets/images/japan/japanese-food-guide.webp` | webp | 554x554 | 128.7 | 4 | blog, hero, package/dest | No AVIF variant |
| `assets/images/japan/mount-fuji-guide.webp` | webp | 700x438 | 122.6 | 12 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/vietnam/3.webp` | webp | 1600x1076 | 115.9 | 6 | home-card, package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (115.9KB) |
| `assets/images/europe/2.webp` | webp | 1225x1600 | 106.4 | 12 | package/dest, home-card, hero | No AVIF variant; Oversized (1225px wide for card) |
| `assets/images/france/paris-travel-guide.webp` | webp | 1225x1600 | 106.4 | 5 | hero, blog, package/dest | No AVIF variant; Oversized (1225px wide for card) |
| `assets/images/japan/osaka-guide.webp` | webp | 678x452 | 103.6 | 11 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/spain/barcelona-guide.webp` | webp | 678x452 | 103.6 | 4 | blog, hero | No AVIF variant |
| `assets/images/usa/usa-budget-guide.webp` | webp | 678x452 | 102.5 | 0 | unused | No AVIF variant; Heavy (102.5KB); Unused or unreferenced in HTML |
| `assets/images/singapore/3.webp` | webp | 1600x1066 | 95.1 | 9 | blog, package/dest, home-card, hero | No AVIF variant; Oversized (1600px wide for card) |
| `assets/images/new-zealand/nz-faqs.webp` | webp | 638x480 | 91.9 | 0 | unused | No AVIF variant; Heavy (91.9KB); Unused or unreferenced in HTML |
| `assets/images/activities/cliff-7330902-600x810.webp` | webp | 600x810 | 90.9 | 3 | activity, home-card | No AVIF variant; Heavy (90.9KB) |
| `assets/images/new-zealand/nz-10-days-itinerary.webp` | webp | 678x452 | 90.6 | 2 | blog, hero | No AVIF variant |
| `assets/images/activities/skyline-luge-163934_1920-600x810.webp` | webp | 600x810 | 89.3 | 4 | activity, home-card, package/dest | No AVIF variant; Heavy (89.3KB) |
| `assets/images/europe/europe-trip-cost.webp` | webp | 678x452 | 88.5 | 0 | unused | No AVIF variant; Heavy (88.5KB); Unused or unreferenced in HTML |
| `assets/images/japan/nara-guide.webp` | webp | 678x452 | 88 | 6 | blog, hero, package/dest | No AVIF variant |
| `assets/images/activities/diver-9328628-600x810.webp` | webp | 600x810 | 87.1 | 12 | activity, home-card | No AVIF variant; Heavy (87.1KB) |
| `assets/images/netherlands/amsterdam-guide.webp` | webp | 678x452 | 87.1 | 5 | blog, hero, package/dest | No AVIF variant |
| `assets/images/new-zealand/hobbiton-guide.webp` | webp | 678x452 | 85.6 | 6 | blog, hero, package/dest | No AVIF variant |
| `assets/images/hero/banner-4.webp` | webp | 1600x1064 | 85.5 | 1 | hero | No AVIF variant; Missing width/height (1x) |
| `assets/images/azerbaijan/3.webp` | webp | 1600x900 | 85.1 | 1 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (85.1KB) |
| `assets/images/turkey/4.webp` | webp | 1600x900 | 85.1 | 1 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (85.1KB) |
| `assets/images/austria/hallstatt-guide.webp` | webp | 678x452 | 82.8 | 4 | hero, blog | No AVIF variant |
| `assets/images/usa/usa-faqs.webp` | webp | 638x480 | 82.1 | 0 | unused | No AVIF variant; Heavy (82.1KB); Unused or unreferenced in HTML |
| `assets/images/iceland/iceland-guide.webp` | webp | 711x431 | 81.7 | 7 | hero, blog, package/dest | No AVIF variant |
| `assets/images/phu-quoc/4.webp` | webp | 1600x1066 | 81.3 | 1 | package/dest | No AVIF variant; Oversized (1600px wide for card); Heavy (81.3KB) |
| `assets/images/japan/japan-itinerary.webp` | webp | 678x452 | 81.2 | 10 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/japan/best-time-to-visit-japan.webp` | webp | 663x461 | 81.1 | 4 | blog, hero, package/dest | No AVIF variant |
| `assets/images/europe/europe-itinerary.webp` | webp | 554x554 | 81 | 5 | package/dest, hero | No AVIF variant |
| `assets/images/logo.png` | png | 768x512 | 78.8 | 339 | logo | Raster PNG logo (>5KB) |
| `assets/images/activities/motocross-2500949-600x810.webp` | webp | 600x810 | 76.5 | 12 | activity, home-card | No AVIF variant |
| `assets/images/japan/japan-travel-tips.webp` | webp | 678x452 | 76.4 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/activities/cable-car-6349067-600x810.webp` | webp | 600x810 | 76.1 | 8 | activity, home-card, package/dest | No AVIF variant |
| `assets/images/usa/national-parks-guide.webp` | webp | 640x479 | 72.6 | 3 | blog, hero, package/dest | No AVIF variant |
| `assets/images/japan/tokyo-guide.webp` | webp | 678x452 | 72.4 | 10 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/new-zealand/nz-travel-tips.webp` | webp | 638x480 | 72.4 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/japan/disneyland-japan.webp` | webp | 638x480 | 67.1 | 4 | blog, hero | No AVIF variant |
| `assets/images/austria/vienna-guide.webp` | webp | 678x452 | 66.8 | 4 | hero, blog | No AVIF variant |
| `assets/images/usa/miami-guide.webp` | webp | 678x452 | 66.7 | 2 | blog, hero | No AVIF variant |
| `assets/images/europe/europe-packing-guide.webp` | webp | 638x480 | 65.9 | 1 | package/dest | No AVIF variant |
| `assets/images/new-zealand/rotorua-guide.webp` | webp | 678x452 | 65.7 | 5 | blog, hero, package/dest | No AVIF variant |
| `assets/images/japan/japan-family-guide.webp` | webp | 678x452 | 63.5 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/usa/usa-honeymoon-guide.webp` | webp | 638x480 | 63.4 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/activities/roller-coaster-1541439-600x810.webp` | webp | 600x810 | 63 | 3 | activity, home-card | No AVIF variant |
| `assets/images/usa/san-francisco-guide.webp` | webp | 593x441 | 62.7 | 5 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/japan/cherry-blossom-guide.webp` | webp | 547x365 | 61.1 | 11 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/new-zealand/new-zealand-travel-guide.webp` | webp | 738x312 | 60.3 | 1 | package/dest | No AVIF variant |
| `assets/images/australia/tasmania-guide.webp` | webp | 738x327 | 60.2 | 5 | blog, hero, package/dest | No AVIF variant |
| `assets/images/japan/japan-faqs.webp` | webp | 499x400 | 59 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/new-zealand/auckland-guide.webp` | webp | 738x414 | 58.8 | 15 | blog, hero, package/dest | No AVIF variant |
| `assets/images/europe/northern-lights-guide.webp` | webp | 713x429 | 57.7 | 5 | hero, blog, package/dest | No AVIF variant |
| `assets/images/usa/usa-shopping-guide.webp` | webp | 738x312 | 57.2 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/usa/east-coast-vs-west-coast.webp` | webp | 547x365 | 55.8 | 2 | blog, hero | No AVIF variant |
| `assets/images/australia/great-ocean-road.webp` | webp | 572x349 | 55.1 | 10 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/australia/australia-family-guide.webp` | webp | 664x462 | 51.7 | 1 | blog | No AVIF variant |
| `assets/images/australia/australia-honeymoon-guide.webp` | webp | 678x452 | 50.9 | 5 | home-card, package/dest, hero | No AVIF variant |
| `assets/images/usa/orlando-guide.webp` | webp | 638x480 | 50 | 3 | blog, hero, package/dest | No AVIF variant |
| `assets/images/australia/australia-food-guide.webp` | webp | 650x399 | 49.5 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/switzerland/interlaken-guide.webp` | webp | 738x354 | 49.2 | 8 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/new-zealand/nz-honeymoon-guide.webp` | webp | 675x390 | 49 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/japan/japan-trip-cost.webp` | webp | 617x324 | 48.8 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/australia/best-time-to-visit-australia.webp` | webp | 476x643 | 48.5 | 3 | hero, blog | No AVIF variant |
| `assets/images/japan/japan-travel-guide.webp` | webp | 387x516 | 47.2 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/usa/usa-food-guide.webp` | webp | 554x554 | 45.2 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/australia/brisbane-guide.webp` | webp | 686x446 | 45 | 4 | hero, blog, package/dest | No AVIF variant |
| `assets/images/australia/great-barrier-reef.webp` | webp | 547x365 | 45 | 8 | hero, blog, package/dest | No AVIF variant |
| `assets/images/usa/route-66-guide.webp` | webp | 706x433 | 45 | 2 | blog, hero | No AVIF variant |
| `assets/images/australia/sydney-guide.webp` | webp | 547x365 | 44.4 | 11 | hero, blog, home-card, package/dest | No AVIF variant |
| `assets/images/new-zealand/milford-sound-guide.webp` | webp | 738x414 | 43.2 | 6 | blog, hero, package/dest | No AVIF variant |
| `assets/images/usa/usa-trip-cost.webp` | webp | 480x277 | 42.9 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/australia/australia-budget.webp` | webp | 638x480 | 42.6 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/czech-republic/prague-guide.webp` | webp | 678x452 | 42.4 | 4 | hero, blog | No AVIF variant |
| `assets/images/japan/japan-visa-guide.webp` | webp | 547x365 | 42.2 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/japan/kyoto-guide.webp` | webp | 528x378 | 41.2 | 9 | blog, hero, package/dest | No AVIF variant |
| `assets/images/australia/australia-shopping-guide.webp` | webp | 545x366 | 40.5 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/new-zealand/nz-food-guide.webp` | webp | 556x359 | 39.9 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/europe/europe-travel-tips.webp` | webp | 560x373 | 39.8 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/europe/europe-travel-guide.webp` | webp | 560x373 | 39.4 | 4 | package/dest, hero | No AVIF variant |
| `assets/images/japan/japan-honeymoon-guide.webp` | webp | 559x357 | 38.7 | 1 | package/dest | No AVIF variant |
| `assets/images/italy/venice-guide.webp` | webp | 639x291 | 38.5 | 5 | blog, hero, package/dest | No AVIF variant |
| `assets/images/usa/grand-canyon-guide.webp` | webp | 515x388 | 37.8 | 9 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/australia/melbourne-guide.webp` | webp | 738x390 | 37.4 | 11 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/australia/gold-coast-guide.webp` | webp | 678x452 | 36.2 | 7 | blog, hero, package/dest | No AVIF variant |
| `assets/images/usa/usa-travel-tips.webp` | webp | 597x335 | 36.2 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/usa/yellowstone-guide.webp` | webp | 597x335 | 36.2 | 2 | blog, hero | No AVIF variant |
| `assets/images/new-zealand/nz-trip-cost.webp` | webp | 627x318 | 35.9 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/usa/washington-dc-guide.webp` | webp | 605x330 | 35.3 | 3 | blog, hero, package/dest | No AVIF variant |
| `assets/images/new-zealand/nz-shopping-guide.webp` | webp | 547x365 | 34.3 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/australia/australia-wildlife-guide.webp` | webp | 678x452 | 33.5 | 6 | hero, blog, package/dest | No AVIF variant |
| `assets/images/new-zealand/christchurch-guide.webp` | webp | 547x365 | 33.4 | 3 | blog, hero, package/dest | No AVIF variant |
| `assets/images/usa/usa-visa-guide.webp` | webp | 480x320 | 32.2 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/usa/usa-travel-guide.webp` | webp | 738x414 | 32.1 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/europe/europe-backpacking-guide.webp` | webp | 556x359 | 30.7 | 1 | package/dest | No AVIF variant |
| `assets/images/usa/disney-world-guide.webp` | webp | 547x365 | 30.6 | 16 | blog, hero | No AVIF variant |
| `assets/images/usa/new-york-guide.webp` | webp | 538x538 | 29.9 | 7 | blog, hero, home-card, package/dest | No AVIF variant |
| `assets/images/activities/desert-7386004-600x810.webp` | webp | 600x810 | 28.5 | 13 | activity, hero, home-card | No AVIF variant |
| `assets/images/new-zealand/best-time-to-visit-nz.webp` | webp | 597x335 | 28.2 | 4 | blog, hero | No AVIF variant |
| `assets/images/usa/usa-family-guide.webp` | webp | 387x516 | 25.8 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/activities/desert-6944217-600x810.webp` | webp | 600x810 | 24.4 | 6 | activity, home-card, package/dest | No AVIF variant |
| `assets/images/australia/australia-faqs.webp` | webp | 638x480 | 24.4 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/australia/australia-travel-guide.webp` | webp | 675x390 | 22.2 | 2 | package/dest | No AVIF variant |
| `assets/images/usa/los-angeles-guide.webp` | webp | 738x399 | 22.1 | 4 | blog, hero, package/dest | No AVIF variant |
| `assets/images/japan/anime-places-japan.webp` | webp | 278x181 | 20.8 | 4 | blog, hero | No AVIF variant |
| `assets/images/usa/las-vegas-guide.webp` | webp | 443x451 | 17.4 | 6 | blog, hero, package/dest | No AVIF variant |
| `assets/images/europe/europe-train-travel-guide.webp` | webp | 288x174 | 17.3 | 3 | hero, blog, package/dest | No AVIF variant |
| `assets/images/usa/usa-packing-guide.webp` | webp | 603x331 | 17.3 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/new-zealand/new-zealand-visa.webp` | webp | 364x139 | 15.8 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/activities/desert-8010545-600x810.webp` | webp | 600x810 | 15 | 4 | activity, home-card, package/dest | No AVIF variant |
| `assets/images/europe/best-time-to-visit-europe.webp` | webp | 328x200 | 13.5 | 2 | hero, blog | No AVIF variant |
| `assets/images/europe/europe-family-trip-guide.webp` | webp | 280x180 | 12.8 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/japan/japan-rail-pass-guide.webp` | webp | 318x159 | 12.2 | 4 | blog, hero, package/dest | No AVIF variant |
| `assets/images/australia/australia-travel-tips.webp` | webp | 275x183 | 11.9 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/japan/japan-shopping-guide.webp` | webp | 531x376 | 11.8 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/australia/australia-road-trip-guide.webp` | webp | 328x200 | 11.5 | 3 | hero, blog | No AVIF variant |
| `assets/images/europe/europe-honeymoon-guide.webp` | webp | 288x174 | 10.9 | 1 | package/dest | No AVIF variant |
| `assets/images/australia/australia-visa.webp` | webp | 259x194 | 9.4 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/usa/best-time-to-visit-usa.webp` | webp | 200x252 | 9.4 | 16 | blog, hero | No AVIF variant |
| `assets/images/europe/europe-visa-guide.webp` | webp | 225x225 | 8.3 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/europe/schengen-visa-faqs.webp` | webp | 225x225 | 8.3 | 0 | unused | No AVIF variant; Unused or unreferenced in HTML |
| `assets/images/australia/australia-packing-guide.webp` | webp | 278x181 | 5.4 | 1 | blog | No AVIF variant |

---

## Phase 4: Before vs. After Summary

| Metric | Before | After | Improvement |
|---|---:|---:|---:|
| **Primary Delivered Image Payload (AVIF + PNG logo)** | 24.03 MB | 9.83 MB | **-59.1%** |
| **Fallback WebP Payload** | 24.03 MB | 10.54 MB | **-56.1%** |
| **Responsive `<picture>` Elements** | 0 | 954 | +954 |
| **`<img>` Tags Missing `width`/`height` (CLS)** | 5 | 0 static (38 dynamic `src=""` lightbox placeholders) | **0 static CLS gaps** |
| **`<img>` Tags Missing `decoding="async"`** | 1331 | 0 | **100% async** |
| **`<img>` Tags Missing `loading`** | — | 0 | **100% covered** |
| **Hero LCP `<link rel="preload" as="image">`** | 0 | 1 | Enabled on `index.html` |
| **Broken Image / Source Paths** | 0 | 0 | **0 broken** |

### Key Engineering Changes Applied
1. **AVIF + WebP Dual-Format Conversion (`sharp`):** Converted all **193** photo assets to AVIF (primary) and optimized WebP (fallback), with responsive `1920w` + `800w` variants for all 5 Hero banner slides.
2. **Responsive `<picture>` Refactor:** Replaced **954** standalone photo `<img>` tags across **165** HTML files with `<picture>` elements serving `image/avif` first, `image/webp` second, and `<img>` fallback.
3. **Zero CLS:** Added explicit `width` and `height` attributes to all `<img>` tags (`0` missing) and `picture { display: contents; }` in `assets/css/journal.css` so container `aspect-ratio` and `object-fit: cover` rules apply identically.
4. **LCP Optimization:** Added `<link rel="preload" as="image" ...>` with `imagesrcset` for `assets/images/hero/banner-1.avif` in `index.html`, set `fetchpriority="high"` + `loading="eager"` on Hero/LCP images, and kept `loading="lazy" decoding="async"` on below-the-fold images.
5. **Verification:** Static HTML/static-site verification confirmed `0` broken `<source>` or `<img>` paths across all 171 HTML files (no JS/TS bundler in this static site).
