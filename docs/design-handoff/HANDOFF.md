# Inn Oasis — redesign handoff (Realto / Housen layout)

Read this before changing any UI. It describes the approved redesign of the public site and how it maps onto the existing Next.js code.

## What is in this folder

- `design/home.html` and `design/property.html`: standalone previews of the approved design. Open them in a browser and narrow the window to about 390px to see the phone layout. They are the visual spec: sizes, colours, type and copy come from here. The markup is hand-written inline CSS from a design tool, so do not paste it into the app; rebuild it with our components and Tailwind.
- `design/images/`: the five assets the previews use. All of them already exist in the repo (`public/images/`, `src/app/icon.svg`, `src/components/logo.tsx`); use the repo's copies.
- Design canvas (editable, with phone frames): https://claude.ai/artifact/Jou66Ez7k9SQ5n4R9L8eg3
- Design system (tokens, rules, components; typography already updated for this design): https://claude.ai/artifact/C4NjgoHzJYs958Q5AMY2Mm

## Ground rules

1. The content rules in the design system README still hold: only owner-confirmed facts; "Rent on enquiry" and "Availability on enquiry" as defaults; gallery order Front, Living room, Kitchen, Bedroom, Bathroom, Laundry, Facilities; one WhatsApp number (+61 469 549 559) from site config; prices in AUD or IDR with the period ("From Rp 14.400.000 / year").
2. Anything in square brackets in the previews is a placeholder and must not ship: `[Front photo]` and the other photo slots (use the media library), `[Enquiry email]` (site config, still to be confirmed by the owner), `[Map embed]`, and the whole tenant review block.
3. Data keeps coming from the database (Area, Property, RateOption, Facility, Photo, Enquiry). Only static copy may be hard-coded.
4. Accessibility: real buttons, links and labels; touch targets of at least 44px; focus ring 2px forest with 2px offset (ivory on dark grounds); text contrast of at least 4.5:1 (checked pairs in section 2); respect `prefers-reduced-motion`.

## 1. Typography (do this first)

Replace Inter with Archivo (variable, with its width axis) and add Playfair Display Italic as the accent face.

`src/app/layout.tsx`:

```tsx
import { Archivo, Playfair_Display } from "next/font/google";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"], // keep the width axis (62–125) so font-stretch works
  variable: "--font-archivo",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

// <html lang="en" className={`${archivo.variable} ${playfair.variable}`}>
```

`src/app/globals.css` (Tailwind 4):

```css
@theme inline {
  --font-sans: var(--font-archivo), ui-sans-serif, system-ui, sans-serif;
  --font-accent: var(--font-playfair), Georgia, serif;
}

@utility stretch-wide { font-stretch: 112%; } /* headings, statements, card and panel titles, buttons */
@utility stretch-normal { font-stretch: 100%; } /* the Home hero and accent words */

body { font-stretch: 106%; } /* running text and UI */
```

Remove the `@fontsource-variable/inter` import and dependency once nothing uses it.

| Role | Size | Weight | Stretch | Tracking | Line height |
|---|---|---|---|---|---|
| Home hero H1 | clamp(40px, 6.1vw, 78px) | 700 | 100% | -0.035em | 1.06 |
| Section title, page title | clamp(34px, 4.2vw, 54px) | 400 | 112% | -0.03em | 1.06 |
| CTA band title | clamp(38px, 5vw, 66px) | 400 | 112% | -0.035em | 1.04 |
| Property title | clamp(34px, 4vw, 50px) | 500 | 112% | -0.035em | 1.04 |
| Statement | clamp(21px, 2.4vw, 30px) | 500 | 112% | -0.015em | 1.4 |
| Price on detail page | clamp(26px, 2.6vw, 32px) | 600 | 106% | -0.025em | 1.15 |
| Panel title | 22px | 600 | 112% | -0.02em | 28px |
| Card title | 20px (21px in "How it works") | 600 | 112% | -0.02em | 26px |
| Body | 16px (15px in short blurbs) | 400 | 106% | 0 | 26px |
| Small, buttons, chips | 14px | 400 to 500 | 106% to 112% | 0 | 20px |
| Eyebrow (uppercase) | 11px to 12px | 600 | 106% | 0.14em | 16px |
| Accent word | the heading's size | 400 | 100% | -0.01em | heading's |

The accent (`font-accent italic`) is for one word or a short phrase inside a heading: "Find your place to *stay*", "Explore other *homes*", "Moving in, *step by step.*", "Take the photo *tour*". Charcoal on light grounds, terracotta on dark bands. Never running text, buttons or labels.

## 2. Colour, shape and elevation

No new brand colours: forest `#24473D`, sage `#B2C4B4`, ivory `#F7F5F0`, terracotta `#C88E6C`, clay `#9A5F3F`, charcoal `#22342E`, line `#E3E0D8`, muted `#5B6B65`, sand `#EFEBE2`, white. Two derived values:

- `#86908A` for the borders of form fields and outline round buttons (3.3:1 on white; `line` is too faint to mark a control). Suggested token: `--color-control: #86908a`.
- `sage/40` on ivory (renders as `#D8DFD5`) for the status chip fill ("26 rooms available").

Checked text pairs: muted on ivory 5.2:1, muted on sand 4.7:1, clay on ivory 4.7:1 (clay on sand is only 4.3:1, avoid), sage on forest 5.6:1, charcoal on terracotta 4.7:1, ivory on forest 9.4:1.

Radii and shadows are unchanged: pill, 12, 16, 24, 32; shadow-subtle, shadow-raised, shadow-float, shadow-menu.

## 3. Shared pieces

### Header (`site-header.tsx`, `main-nav.tsx`, `logo.tsx`)

The structure already matches: logo tile and "Inn Oasis", a centred white nav pill (active item in sand with forest text and a terracotta dot), and a white "Enquire now ↗" pill that opens WhatsApp. Only the font changes. Below 768px the nav pill and the CTA collapse into a white "Menu" pill button.

### Footer (`site-footer.tsx`), rebuilt

Charcoal background. Inside the container:

1. A four-column grid with vertical hairlines (ivory at 14%):
   - light logo tile, "Inn Oasis" and a one-line description;
   - "NAVIGATION" eyebrow and pill links (ivory 6% fill, ivory 16% border);
   - "CONTACT", a WhatsApp pill and an email pill (email from site config, still a placeholder);
   - "Yogyakarta is coming soon", an email field with an underline style, and a terracotta "Register interest →" pill with charcoal text.
   Below 1024px the columns stack with horizontal hairlines between them.
2. Meta row under a hairline: © year, "Your sanctuary in the city", House rules, Privacy, Terms.
3. Giant wordmark, decorative (`aria-hidden`): the light logo tile and "Inn Oasis" in Archivo 700, stretch 108%, letter-spacing -0.055em, font-size `min(15.5vw, 204px)`, line-height 0.86, filled with the hero photo through `background-clip: text` (`background-size: 150% auto; background-position: 0% 14%`). It sits in a box `min(12.6vw, 166px)` tall with `overflow: hidden`, so the letters are clipped at the bottom edge.

Open decision: the PRD has no "register interest" flow yet. Either reuse the enquiry endpoint (kind `question`, property "Yogyakarta") or add a new kind with a migration. Ask before building it.

### Buttons

Primary (forest), secondary (forest outline), white (header CTA), light and outline-light (on dark grounds). Height 44px to 52px; label 14px to 15px, weight 500, stretch 112%. The "↗" icon only appears when the link leaves the site (WhatsApp).

## 4. Home (`src/app/page.tsx`)

Sections in order (see `design/home.html`):

1. **Hero.** Centred: muted "Welcome to Inn Oasis Accommodation"; H1 "Your Home Away From Home," then "Across [logo tile] Borders" on the next line, the tile being `inn-oasis-mark.svg` at 0.8em with radius 25% and a soft shadow, inline in the text; then the `home-search.tsx` pill (segment min-width `clamp(84px, 10.6vw, 140px)`, 48px round charcoal search button). The hero photo `hero-melbourne.webp` runs full-bleed, height `clamp(380px, 50vw, 660px)`, pulled up 104px under the search pill, with an ivory gradient overlay that fades it into the page at the top and bottom (the one gradient the README allows on the hero).
2. **About.** Laid over the faded bottom of the photo (negative margin `clamp(76px, 13vw, 168px)`): SectionLabel "About Inn Oasis" and the existing `statement` paragraph.
3. **How it works** (new). A hairline, then three columns (`repeat(auto-fit, minmax(min(280px, 100%), 1fr))`): a 56px solid icon (forest shape, terracotta dot, sage base line), title, 15px muted text, secondary pill.
   - "Find your area": "Browse by country, then by area, from Melbourne CBD to Gunung Pati in Semarang." → "Explore areas" (anchor `#areas`)
   - "Look inside first": "Every home shows its photos in the same order: front, living room, kitchen, bedroom, bathroom, laundry and facilities." → "See a home"
   - "Enquire in one step": "Send an enquiry or message our admin on WhatsApp. We confirm every viewing with you personally." → "Chat on WhatsApp ↗"
4. **Explore by area** (new, `id="areas"`). Centred section title and "16 homes in seven areas, and Yogyakarta coming soon." (computed from the database). Grid `repeat(auto-fit, minmax(min(max(148px, 22%), 100%), 1fr))`: four columns on desktop, two on phones. Each area is a circular link to `/homes?area=<slug>` containing the country eyebrow, the area name (`clamp(17px, 1.8vw, 23px)`, 600, stretch 112%) and "N homes":
   - with an area photo: the photo under a charcoal overlay of 30% to 50%, ivory text;
   - without a photo: a forest or sage circle (alternating) with the small house glyph;
   - with no homes yet (Yogyakarta): a sand circle with a dashed `#86908A` border and a white "Coming soon" chip in clay.
5. **Featured homes.** Title and lead on the left, secondary "View all 16" on the right. `property-card.tsx` in four columns (cards 3:5), two columns from 768px to 1023px, and a horizontal scroll-snap row on phones (cards 80% wide). Card: cover photo (first in gallery order) or a forest fallback with a faint house glyph; chips top-left (status; "Female only" in terracotta when `tenantGender` is female); title; pin with "Area, postcode"; facts line; a hairline; price ("From Rp 14.400.000 / year" or "Rent on enquiry"); proximity line.
6. **Every home, one chat away** (new). Centred title; a phone mockup (a static mini version of the phone Home, 276×572, white frame with radius 46) flanked on desktop by two photo tiles (220×330, radius 24) and two faded sage tiles; a statement that starts with "ONE WHATSAPP NUMBER" in clay uppercase; a primary "Chat on WhatsApp ↗" button (52px) with the number in muted below. The mockup can be a static component or an exported image.
7. **What our tenants say.** Build the layout but keep the section hidden until there are real reviews used with permission (render nothing when the list is empty). Layout: 4:5 photo with radius 24 on the left, quote 19px to 23px weight 500, avatar with name and role, round previous and next buttons; on desktop the next card peeks in from the right edge.
8. **CTA band.** Full-bleed `cta-night.webp` at 70% opacity under two charcoal scrims (left to right, and bottom up into the footer colour); title "Find your place to *stay*" with the accent word in terracotta; 17px ivory text at 82%; light "Send an enquiry →" and outline-light "Chat on WhatsApp ↗". It runs straight into the footer without a gap.

## 5. Home details (`src/app/homes/[slug]/page.tsx`)

See `design/property.html`, built with the Kos Putri Inn Oasis data from the PRD.

- Breadcrumb: Our Homes / country / area (14px muted, current item in charcoal).
- Desktop layout: a `flex-wrap` row with a 24px gap. Left column `flex: 999 1 560px`; right column `flex: 1 1 360px` (about 380px inside the 1152px container).
- Left column:
  1. Main photo (first in gallery order), aspect 1 / 0.9, radius 24, with a category chip top-left ("1 · Front"), a white round share button top-right (48px), and the photo-tour chip bottom-left (white, radius 16, shadow-raised: a 72×56 thumbnail, "Take the photo *tour*", "Front to facilities, in order") that opens the gallery.
  2. Phones only: a horizontal strip of the next thumbnails under the main photo.
  3. Title row: H1 property name, then the location line with a pin and the chips (tenantGender in terracotta, status in sage/40) on the left; the price block on the right (main rate with "/ year", second rate under it). On phones it stacks, so the price summary sits right under the title, as the PRD asks.
  4. Panels (sand, radius 24, padding `clamp(22px, 3vw, 32px)`, a title with a hairline under it):
     - "About this home": `description`.
     - "Facts & features": Facility rows grouped into `room` ("In your room") and `shared` ("Shared facilities") as white pill chips with a forest check. Skip an empty group.
     - "Rent & what's included": main RateOptions as white cards (label such as "Per year", value 26px 600 in forest); add-ons as rows ("+ Rp 1.000.000 / year"); inclusions as check chips; the electricity note; `paymentTerms` under a hairline.
     - "Location": the area line, the proximity chip, then the map (embed comes later; the preview shows a placeholder).
- Right column (desktop): gallery thumbnails (photos 2 and 3 at 4:5, then three small tiles and a charcoal "All photos" tile), then a sticky wrapper (`top: 24px`) holding:
  - "Talk to our team" (white card, radius 24): logo tile, "Inn Oasis admin", "WhatsApp +61 469 549 559"; secondary "Book a free viewing" that scrolls to the form with kind set to inspection (only say "free" where the owner confirmed it, which is true for the Semarang kos); primary "Chat on WhatsApp ↗" with a prefilled message naming the property (PRD F6).
  - The enquiry form (white card, radius 24): a segmented control "Ask a question / Book a viewing" mapped to `kind`; Full name; Email; WhatsApp or phone (country code select and input); Move-in date; Message; a consent checkbox; primary "Send enquiry". Fields are 46px tall, radius 12, border `#86908A`. Keep the existing Zod validation and honeypot.
- Phones: the right column drops below the panels; a floating "Chat on WhatsApp ↗" pill is fixed to the bottom (16px insets, 52px, forest, ivory ring at 28%), and the footer gets 88px of extra bottom padding so it is never covered.
- Below the columns:
  - "Explore other *homes*": three 4:5 cards of other properties, plus the Yogyakarta "Coming soon" card where it fits (sand, dashed border, "Register your interest").
  - "Moving in, *step by step.*": a carousel of a forest tile with a large sage numeral and a text block ("STEP 1 OF 3" eyebrow in clay, title, text, a muted "Next: …" line), with round previous and next buttons. Build the steps from `paymentTerms` (for the kos: free viewing, Rp 2.000.000 booking deposit, balance on move-in) and hide the section for homes whose terms are not confirmed.

## 6. Responsive summary

- From 1024px: as the desktop previews (1152px container, 24px gutters).
- 768px to 1023px: featured cards in two columns; footer columns stack.
- Below 768px: "Menu" button; area circles in two columns; the featured row scrolls sideways; footer stacked; the detail page is one column with the floating WhatsApp pill; the side tiles of the chat section are hidden.

## 7. Order of work (one commit each)

1. Fonts and type utilities (section 1). Check that every page still renders.
2. Header and footer (section 3).
3. Home, sections 1 to 8.
4. Home details page.
5. Responsive and accessibility pass, then Lighthouse mobile (the PRD target is above 90 for Performance and SEO).

After each step run `docker compose up -d --build`, open the local site at 1280px and 390px wide, and compare it with the previews in `design/`.
