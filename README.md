<div align="center">

<img src="public/brand/logo-black.png" alt="ARK Caterers logo" width="200" />

# ARK Caterers — Website

**A Royal Kitchen · You Celebrate, We Take Care**

The official website of **ARK Caterers, Chennai**: traditional South Indian catering for weddings,
family functions, corporate events and daily office meals.

![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?logo=nextdotjs)
![React](https://img.shields.io/badge/React-19.3-149ECA?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-38BDF8?logo=tailwindcss)
![Motion](https://img.shields.io/badge/Motion-15-FF4D8D)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel)

</div>

---

## Table of contents

1. [About the project](#1-about-the-project)
2. [Feature highlights](#2-feature-highlights)
3. [Tech stack](#3-tech-stack)
4. [Brand system](#4-brand-system)
5. [Pages in detail](#5-pages-in-detail)
6. [The menu system](#6-the-menu-system)
7. [How enquiries work](#7-how-enquiries-work)
8. [Animations & motion](#8-animations--motion)
9. [Project structure](#9-project-structure)
10. [Editing content (no coding needed)](#10-editing-content-no-coding-needed)
11. [Run it locally](#11-run-it-locally)
12. [Environment variables](#12-environment-variables)
13. [Deploy to Vercel](#13-deploy-to-vercel)
14. [SEO & sharing](#14-seo--sharing)
15. [Accessibility & performance](#15-accessibility--performance)
16. [Before-launch checklist](#16-before-launch-checklist)
17. [Troubleshooting](#17-troubleshooting)
18. [Credits](#18-credits)

---

## 1. About the project

ARK Caterers is a Chennai catering kitchen. Its signature is firewood biryani cooked
in its own style. The menu also covers mutton, chicken and seafood dishes, South Indian tiffin,
traditional sweets and live counters.

This website is the business's online home. It is designed to:

- **Show the food and the brand** in the official ARK colours, fonts and logo.
- **Present the full menu without prices**, because every quote is prepared per event.
- **Turn visitors into enquiries**: one tap to call, chat on WhatsApp, or send an enquiry form,
  plus a "build your own menu" shortlist that is sent along with the enquiry.
- **Feel premium**, with motion and interactions throughout, while staying fast and accessible.

| | |
| --- | --- |
| **Business** | ARK Caterers, Chennai, Tamil Nadu |
| **Phone / WhatsApp** | +91 8825 742 506 |
| **Email** | contact@arkcaterers.com |
| **Tagline** | You Celebrate, We Take Care |
| **Seal** | A Royal Kitchen |
| **Catering focus** | Firewood biryani and non-veg feasts, veg on request, corporate & daily meals |

---

## 2. Feature highlights

- 🍛 **8 pages**: Home, About, Services, Menu, Gallery, Reviews, FAQ, Contact, plus a custom 404.
- 📜 **60 dishes in 16 categories and 4 collections**, with veg / non-veg / egg markers and no prices.
- 🧾 **"My Menu" shortlist**: visitors add dishes, then request a quote or send the list on WhatsApp.
- 💬 **Enquiry form → WhatsApp + email**: works with no setup; email turns on with one key in Vercel.
- ✨ **Premium motion**: logo intro, word-by-word headings, parallax, scroll-drawn lines, 3D tilt,
  magnetic buttons, flying "add to menu" dots and page transitions. All of it switches off for
  visitors who ask their device to reduce motion.
- 📱 **Mobile first**: sticky Call / WhatsApp / Get a Quote bar, full-screen mobile menu, swipe gestures.
- 🔎 **SEO ready**: per-page titles and descriptions, sitemap, robots.txt, social share image,
  LocalBusiness and FAQ structured data.
- ⚡ **Static and fast**: every page is pre-rendered; images are optimised and served as AVIF/WebP.

---

## 3. Tech stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **Next.js 16.5** (App Router, Turbopack, Cache Components) | Static pages, image optimisation, built for Vercel |
| UI | **React 19.3** + **TypeScript 5.9** | Type-safe components |
| Styling | **Tailwind CSS 4.3** with brand tokens in `@theme` | Brand colours and fonts available as utility classes |
| Motion | **Motion 15** (`motion/react`, formerly Framer Motion) | Springs, scroll-linked and layout animations |
| Icons | **lucide-react** + custom SVG (WhatsApp, Instagram, diet marks) | Light, consistent line icons |
| Fonts | `next/font/google`: Cormorant Garamond, Plus Jakarta Sans, Cinzel | Self-hosted, no layout shift |
| Email | Web3Forms **or** Resend (via a Next.js Route Handler) | Free tiers, no backend to maintain |
| Hosting | **Vercel** | Zero-config Next.js hosting, preview deploys |

There is no database and no CMS. All content lives in small, well-commented TypeScript files
(see [section 10](#10-editing-content-no-coding-needed)).

---

## 4. Brand system

Built from the **ARK Caterers Black and Gold brand guide v2.0** (December 2026).

### Palette

| Name | Hex | Role | Tailwind class |
| --- | --- | --- | --- |
| ARK Black | `#0C0B0A` | Main colour: page, buttons, text on ivory | `maroon` |
| Royal Gold | `#D4A84B` | Logo, headings and accents on black | `gold` |
| Ivory | `#F7F1E5` | Text on black | `ivory` (black theme) |
| White | `#FFFFFF` | Page of the light theme | `ivory`, `cream` |
| Charcoal | `#23201C` | Panels on black | `sand` (black theme) |
| Antique Gold | `#80601F` | Gold words on ivory, button hovers | `gold-deep`, `burgundy` |

The class names `maroon` and `burgundy` come from the first palette. They stay because the app publishes
colours under those names. The old maroon colours still saved in the app count as "not chosen", so the black
and gold ones show (`oldBrand` in `src/lib/content.ts`). Any other colour picked in the app is used as is.

**Visitors choose the look** with the theme button in the header (`ThemeToggle.tsx`). The choice is remembered.

| Palette | Opens in | Also has |
| --- | --- | --- |
| **Black & Gold** (default) | Dark: black page | Light: white page |
| **Maroon & Gold** (the original look) | Light: ivory page | Dark: wine-black page |

Maroon & Gold is set by `data-palette="maroon"` on `<html>`; its colours are in `src/app/globals.css`. Colours
picked in the app change Black & Gold only.

### Typography

| Font | Use | CSS variable / class |
| --- | --- | --- |
| **Cormorant Garamond** (500–700, italic) | Headings, dish names, menu titles | `font-display` |
| **Plus Jakarta Sans** | Body copy, buttons, forms | `font-sans` (default) |
| **Cinzel** (500–600) | Small caps labels, eyebrows, seals | `.eyebrow` / `font-label` |

### Logo usage

Transparent web versions were cut from the official artwork in `/Logo`:

| File | Use |
| --- | --- |
| `public/brand/logo-gold.png` | Full lockup on black |
| `public/brand/logo-black.png` | Full lockup on ivory / light backgrounds |
| `public/brand/logo-ivory.png` | Full lockup on photos and dark backgrounds |
| `public/brand/submark-*.png` | Round crest only (header, hero, favicon) |

Favicons (`src/app/icon.png`, `apple-icon.png`) and the social share image
(`src/app/opengraph-image.png`) also use the crest on ARK Black. The brand guide asks for a digital
minimum of 64px; the header crest shrinks to 48px when the header turns solid on scroll, so raise
`w-12` in `src/components/layout/Header.tsx` to `w-16` if you want to follow that rule strictly.

### Brand pattern

`public/pattern-arch.svg` is the gold arch pattern from the business card. It appears as a subtle
texture (5–12% opacity) behind dark sections, the footer, the mobile menu and the menu banners.

---

## 5. Pages in detail

| Route | Page | What's on it |
| --- | --- | --- |
| `/` | **Home** | Hero with crest, occasions ribbon, our story with stats, 6 services, 6 signature dishes, the ARK promise, how it works, gallery preview, reviews, service areas, FAQ preview, call to action |
| `/about` | **About** | Who we are, what the crest stands for (Tradition · Heart · Royalty), promises, process, reviews |
| `/services` | **Services** | Sticky service tabs, then 6 detailed sections, each with an "Enquire now" button that pre-selects the event type on the contact form |
| `/menu` | **Menu** | Full menu explorer (see [section 6](#6-the-menu-system)) |
| `/gallery` | **Gallery** | Filterable photo grid (Weddings, Feasts, Biryani, Tiffin, Grills, Sweets) with a swipeable lightbox |
| `/reviews` | **Reviews** | Guest feedback cards (only reviews marked `published: true` show on the live site) |
| `/faq` | **FAQ** | 10 questions & answers, a booking information panel, FAQ structured data |
| `/contact` | **Contact** | Call / WhatsApp / email / location cards, the enquiry form, a Google map |
| `/*` | **404** | On-brand "This plate is empty" page |

**Services offered:** Weddings & Receptions · Birthdays & Family Functions · Corporate Events ·
Corporate & Daily Meals · Bulk Biryani Orders · Live Counters & Desserts.

**On every page:** a header that hides as you scroll down and returns as you scroll up, a footer with
links and contact details, a WhatsApp button (desktop), a Call / WhatsApp / Get a Quote bar (mobile),
a back-to-top button with a scroll-progress ring, and a gold reading-progress bar at the top.

---

## 6. The menu system

**The menu is changed in the ARK Website Editor app, not here.** When the owner taps *Publish*, the app saves
a price-free copy in Firestore (`public/menu`, project `ark-caterers`) and calls `POST /api/menu-updated`,
so the next visitor sees it. `src/lib/liveMenu.ts` reads and checks that copy (kept for one minute), and
`<MenuData>` / `useMenu()` hand it to the menu components. `src/data/menu.ts` and `src/data/packages.ts`
are only the fallback: shown before the first publish, or if Firestore can't be reached.
To test with other data, set `MENU_SOURCE` to an address that returns the same JSON.

**Prices are never shown.** Portion notes
such as "Serves 8–10 per kg" are kept because they help guests plan.

### Structure

| Collection | Categories |
| --- | --- |
| **Meat, Seafood & Egg** | Mutton Preparations · Mutton Biryani · Chicken Preparations · Chicken Biryani · Sea Food · Egg Items |
| **Vegetarian** | Veg Starters · South Indian Tiffin · Veg Main Course · Rice & Accompaniments · Chutneys & Sides |
| **Sweets & Refreshments** | Desserts & Traditional Sweets · Ice Creams & Frozen · Drinks & Refreshments |
| **Counters & Extras** | Live Counters · Finishing Touches & Add-ons |

Each dish has a name, a description, a diet marker (🟩 veg · 🔺 non-veg · 🟡 egg), an optional portion
note and an optional **Signature** badge.

### Page sections

The page is designed **mobile first**: every layout starts from a phone and grows for tablets and
desktops.

The page opens on the **biriyani packages** (`PackagePicker.tsx`, data in `src/data/packages.ts`): a
Chicken / Mutton switch and three cards, Package 1, 2 and 3. Package 2 sits in the middle, larger and
marked as recommended; on phones the cards swipe and start on Package 2. Prices are never shown.

**Customize menu** is a card above the packages, and opens everything below. The view is kept in the URL hash (`src/lib/menuView.ts`), so
Back returns to the packages.

1. **Menu hero**: crest and "Our Menu"; in the Customize view also a **search card** that jumps into
   the explorer and focuses its search box, and four **story-style collection circles** (gold ring)
   that jump to each part of the menu.
2. **Menu explorer** (filters in `MenuFilters.tsx`):
   - On desktop a **left column** stays in view with **search** (matches are highlighted), a **Veg /
     Non-veg filter** and every **category listed vertically** under its collection; it follows your
     scroll. On phones and tablets a sticky bar has the search and a **Filter** button that slides the
     same list in from the left.
   - A numbered **collection header** (01–04) with a gold rule.
   - For each category, a **photo banner** with the title, intro and dish count
     above its dishes.
   - Each dish is a **card** with its diet mark, name, description (two lines on phones, with a
     **More** toggle), tags and a round **+** button. Cards sit in one column on phones and two on
     wider screens.
3. **Chef's signatures**: a swipeable row of signature dishes (native scroll-snap on phones; mouse drag and arrow
   buttons on desktop), each with an Add button.
4. **Good to know**: prices made for you, mix & match, welcome drink, allergies (a swipeable row on
   phones, a grid on desktop).

### "My Menu" shortlist

- Tapping **Add** on any dish saves it to the visitor's shortlist. It is stored in the browser
  (`localStorage`), so it survives page reloads and works across pages.
- Only one chicken and one mutton package can be picked at a time; extra dishes can be added on top.
- A floating **My Menu tray** shows how many packages and dishes are picked. Tapping it opens a sheet with
  the list, **Request a quote for this menu** and **Send on WhatsApp**.
- On the Contact page the shortlist is **attached to the enquiry form automatically**, and dishes can
  be removed there too.

Code: `src/lib/selection.ts` (the store), `src/components/menu/*` (UI), `src/lib/menuEvents.ts`
(tells the tray where each "flying dot" starts).

---

## 7. How enquiries work

```
Visitor fills the form ──► validated in the browser
        │
        ├──► WhatsApp opens with the full enquiry pre-typed  (works with zero setup)
        │
        └──► POST /api/enquiry ──► validated again on the server
                                    ├── honeypot check (silently drops bots)
                                    ├── rate limit (5 enquiries / 10 min per visitor)
                                    └── email via Resend  OR  Web3Forms  (if a key is set)
```

**Form fields:** name*, phone/WhatsApp*, email, event type*, event date, number of guests*, food
preference (pure veg / non-veg / both), service style (banana leaf / buffet / delivery / not sure),
location*, message, and the "My Menu" shortlist. Fields marked * are required.

**After sending**, the visitor sees a thank-you screen with "Open WhatsApp again" and "Call" buttons.

Other ways visitors can reach the business: tap-to-call links, WhatsApp links with a pre-written
message, and `mailto:` links. All of them use the contact details from the app.

---

## 8. Animations & motion

The motion follows a deliberate **"Premium" personality**: slow, soft and elegant, never bouncy or
flashy, to match a royal kitchen. Everything is built with **Motion** (`motion/react`) and a few CSS
keyframes.

### 8.1 Motion identity (`src/components/motion/tokens.ts`)

| Token | Value | Used for |
| --- | --- | --- |
| Signature easing | `cubic-bezier(0.22, 1, 0.36, 1)` | ~80% of all movement: a soft decelerate with no overshoot |
| Exit easing | `cubic-bezier(0.4, 0, 1, 1)` | Things leaving the screen |
| Durations | fast `0.25s` · base `0.55s` · slow `0.9s` | Micro-feedback · UI changes · entrances |
| Springs | `spring` (260/30), `springSoft` (120/20), `springPop` (520/22) | Pills, sheets, button pops |
| Entrance pattern | rise 28–32px + fade in | Every section on scroll |

### 8.2 Reusable motion components

| Component | File | What it does |
| --- | --- | --- |
| `MotionProvider` | `motion/MotionProvider.tsx` | Wraps the site, honours the device's reduce-motion setting, draws the gold scroll-progress bar |
| `Reveal` | `ui/Reveal.tsx` | Fades content in once when it scrolls into view. Variants: `up`, `left`, `right`, `scale`, `blur` |
| `Stagger` / `StaggerItem` | `ui/Reveal.tsx` | Reveals a group of items one after another |
| `SplitWords` | `motion/SplitWords.tsx` | Headings rise word by word out of a mask (screen readers still hear the whole phrase) |
| `Parallax` | `motion/Parallax.tsx` | Moves an image at a different speed from the page |
| `CountUp` | `motion/CountUp.tsx` | Numbers count up from 0 when they come into view |
| `Magnetic` | `motion/Magnetic.tsx` | Buttons lean gently toward the mouse pointer |
| `Tilt` | `motion/Tilt.tsx` | Cards tilt in 3D under the mouse, with a moving gold glare |
| `VelocityMarquee` | `motion/Marquee.tsx` | An endless ribbon that speeds up and reverses with your scroll |

### 8.3 Site-wide motion

| Where | What you see |
| --- | --- |
| **Logo intro** | On the first visit of a browser session, the crest blurs into focus, a gold line draws, the tagline fades in, and the black curtain slides up (about 2s). Pure CSS; shown once per session. |
| **Page transitions** | Each page rises and fades in (`src/app/template.tsx`). |
| **Reading progress** | A thin gold bar at the very top fills as you scroll. |
| **Header** | Turns solid black after 24px. It slides away after about 60px of scrolling down and returns after about 60px up; the 60px threshold prevents flicker. The active page has a gold underline that slides between links. |
| **Mobile menu** | Full-screen black panel; links slide in one after another. |
| **Buttons** | Gold and black buttons have a light **sheen** that sweeps across on hover; hero and call-to-action buttons are **magnetic**. |
| **Back to top** | Pops in after 600px; its gold ring fills with scroll progress; smooth-scrolls to the top. |
| **Floating actions** | WhatsApp button and the mobile action bar rise in shortly after load; the WhatsApp icon has a soft pulse. |

### 8.4 Home page

| Section | Motion |
| --- | --- |
| **Hero** | Heading rises word by word; the background drifts and slowly zooms as you scroll while the text lifts away and fades. The crest floats, follows the mouse for depth, and sits inside a slowly spinning ring of text (*A ROYAL KITCHEN ✦ YOU CELEBRATE, WE TAKE CARE ✦ CHENNAI*). A "Scroll" cue bobs at the bottom. |
| **Occasions ribbon** | Drifts on its own, speeds up and reverses direction with your scroll. |
| **Our story** | Arch photo with parallax; a second photo slides in; the "Chennai" badge floats; stats count up. |
| **Services** | Cards rise in a staggered wave and tilt in 3D with a gold glare. |
| **Signature dishes** | Round photos scale in; on hover a dashed gold ring spins half a turn and the photo zooms. |
| **The ARK promise** | Icons rotate and grow on hover; a gold line draws under the card. |
| **How it works** | A gold thread **draws itself as you scroll** (horizontal on desktop, vertical on phones); numbered circles spin in with a spring. |
| **Gallery preview** | Photos are revealed by a **wipe** from the bottom while zooming from 130% to 100%. |
| **Reviews** | Cards lift with a deeper shadow on hover. |
| **Call to action** | Background parallax; magnetic quote button. |

### 8.5 Menu page

| Element | Motion |
| --- | --- |
| **Menu hero** | The crest springs in with a small turn, the title arrives word by word, the search card rises, and the four collection circles rise in sequence. |
| **Signature row** | Cards slide in from the right as they scroll into view; swipe snaps card by card; arrow buttons glide smoothly on desktop. |
| **Filter & chips** | The Veg / Non-veg pill and the active category chip **slide** to their new spot (shared layout animation). Chips auto-scroll to keep the current category visible. |
| **Search** | The result count animates; matching text is highlighted; dishes that no longer match slide out and the list closes the gap smoothly. |
| **Collection headers** | Rise into place as they scroll into view. |
| **Category banners** | Rise and settle from a slight zoom. |
| **Dish cards** | Rise in a quick cascade; on hover the gold ring brightens and a soft shadow appears; **More** rotates its arrow as the description opens. |
| **Add button** | Press squash, the **+ spins into a ✓**, and a gold ring bursts outward. |
| **Flying dot** | A gold dot **arcs from the dish into the My Menu tray**; the tray count pops; a toast confirms "*Dish* added to your menu". |
| **My Menu sheet** | Springs up from the bottom (phones) or the side (desktop); items slide in and out; drag the handle down to close. |
| **Empty search** | The crest gently rocks with a friendly message. |

### 8.6 Other pages

| Page | Motion |
| --- | --- |
| **Inner page heroes** | Title rises word by word; background parallax with a slow zoom. |
| **Gallery** | The filter pill slides; photos re-arrange smoothly when filtering; clicking a photo **zooms it out of its tile** into the lightbox; swipe or use the arrow keys between photos, which slide left and right. |
| **Contact form** | Missing fields make the form **shake** and error messages slide open; on success a green tick pops with a ripple. |
| **FAQ** | Plus icons rotate into ✕ when an answer opens. |

### 8.7 Accessibility of motion

- **Reduce motion:** `MotionConfig reducedMotion="user"` plus CSS media queries turn off movement,
  parallax, the marquee, floating, spinning and the logo intro for anyone who has *Reduce motion*
  turned on in their device settings. Content still appears, just without the movement.
- Animations only use `transform`, `opacity`, `clip-path` and `filter`, which are cheap for the
  browser and cause no layout shift.
- Scroll reveals run **once**, so content never disappears again as you scroll back.
- Mouse-only effects (tilt, magnetic, emblem depth) are ignored on touch screens.

### 8.8 Tuning the motion

| Want to… | Change |
| --- | --- |
| Make everything faster or slower | `dur` and `ease` in `src/components/motion/tokens.ts` |
| Remove the logo intro | Delete the `.intro` block in `src/app/layout.tsx` (and its CSS in `globals.css`) |
| Change how soon reveals trigger | `viewport.margin` in `src/components/ui/Reveal.tsx` |
| Stop the header hiding on scroll | Remove the `useMotionValueEvent` block in `src/components/layout/Header.tsx` |
| Change ribbon speed | `baseVelocity` in `src/components/motion/Marquee.tsx` |
| Change tilt strength | `max` prop of `<Tilt>` (degrees, default 7) |

---

## 9. Project structure

```
ARK-Caterers-Website/
├─ Logo/                         Original logo artwork (source files, 4500px)
├─ public/
│  ├─ brand/                     Web logos (gold / black / ivory, full + crest)
│  └─ pattern-arch.svg           Brand arch pattern
├─ src/
│  ├─ app/                       Pages (Next.js App Router)
│  │  ├─ layout.tsx              Fonts, header, footer, intro, structured data
│  │  ├─ template.tsx            Page transition
│  │  ├─ globals.css             Brand tokens, utilities, intro & sheen CSS
│  │  ├─ page.tsx                Home
│  │  ├─ about/ services/ menu/ gallery/ reviews/ faq/ contact/
│  │  ├─ api/enquiry/route.ts    Enquiry email endpoint
│  │  ├─ api/visit/route.ts      Counts visitors for the app's Analytics screen
│  │  ├─ sitemap.ts robots.ts manifest.ts not-found.tsx
│  │  └─ icon.png apple-icon.png opengraph-image.png
│  ├─ components/
│  │  ├─ layout/                 Header, Footer, PageHero, FloatingActions, BackToTop
│  │  ├─ home/                   Home page sections (also reused on other pages)
│  │  ├─ menu/                   Menu hero, signature row, explorer, tray, Add button
│  │  ├─ gallery/                Gallery grid + lightbox
│  │  ├─ contact/                Enquiry form
│  │  ├─ motion/                 Motion tokens & reusable motion components
│  │  └─ ui/                     Buttons, Reveal, headings, ornament, icons
│  ├─ data/
│  │  ├─ menu.ts                 Built-in dishes & categories (no prices)
│  │  └─ images.ts               Photo list & gallery
│  ├─ content/
│  │  └─ defaults.json           Built-in words, photos, contact details and colours
│  └─ lib/
│     ├─ content.ts              The shape of that content, and its checks
│     ├─ liveSite.ts liveMenu.ts Read what the app published
│     ├─ visitor.ts              A visitor's area, device and browser
│     ├─ enquiry.ts              Enquiry validation & message formatting
│     ├─ selection.ts            "My Menu" shortlist store
│     └─ menuEvents.ts           Add-to-menu event (for the flying dot)
├─ .env.example                  Environment variables template
└─ next.config.ts                Next.js config (image domains, Turbopack)
```

---

## 10. Editing content (no coding needed)

**Everything is changed in the ARK Website Editor app**: words, photos, menu, services, gallery, reviews,
questions, contact details, colours, announcements, the order of the home page and the text Google shows.
Press *Publish* there; no code or redeploy is needed.

How it reaches the site:

1. The app saves a copy in Firestore (`public/site` and `public/menu`, project `ark-caterers`) and calls
   `POST /api/menu-updated`.
2. `src/lib/liveSite.ts` and `src/lib/liveMenu.ts` read and check it, and keep it for one minute.
3. `<SiteProvider>` / `useSite()` hand it to the components.

`src/content/defaults.json` holds the built-in words. They show before the first publish, if Firestore
can't be reached, and for anything missing or wrong in the published copy. **Editing that file does not
change anything the app has already published.**

**Adding something new that can be edited:** add it to `defaults.json` and `src/lib/content.ts`, use it in
the component, then follow *Change what can be edited* in the app's README so it shows up in the app.

**Visitors:** `src/components/Visits.tsx` tells `POST /api/visit` when a page opens, every 30 seconds while it
is on screen, and when it is left. The route keeps one Firestore document per visit (`visits/{id}`): the area
(from Vercel's location headers), device, browser, page and times. No name or IP address is kept, only a random
number in the visitor's browser. The app's *Analytics* screen shows them live. Only the live website is counted;
to test, set `VISITS_SOURCE` to a Firestore emulator:
`http://127.0.0.1:8080/v1/projects/ark-caterers/databases/(default)/documents`.

**Testing with other content:** set `SITE_SOURCE` or `MENU_SOURCE` to an address that returns the same JSON.

---

## 11. Run it locally

Requirements: **Node.js 20+** (tested on Node 24) and npm.

```bash
git clone https://github.com/arkcaterers/ARK-Caterers-Website.git
cd ARK-Caterers-Website
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the development server with live reload |
| `npm run build` | Create the production build (checks types too) |
| `npm start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |

> **Tip:** the logo intro shows once per browser session. Open a new private window to see it again.

---

## 12. Environment variables

Copy `.env.example` to `.env.local` for local work, and add the same keys in
**Vercel → Project → Settings → Environment Variables**.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Your live domain, e.g. `https://arkcaterers.com` (sitemap, social previews, Google data) |
| `WEB3FORMS_ACCESS_KEY` | Option A | Free key from [web3forms.com](https://web3forms.com) to email enquiries to you. Easiest. |
| `RESEND_API_KEY` | Option B | Key from [resend.com](https://resend.com) (needs your domain verified) |
| `ENQUIRY_FROM_EMAIL` | with Resend | Sender, e.g. `ARK Caterers Website <website@arkcaterers.com>` |
| `ENQUIRY_TO_EMAIL` | Optional | Where enquiries go (default `contact@arkcaterers.com`) |

Set **one** of Option A or B. With neither, the form still works through WhatsApp.
**Never commit real keys**; `.env*` files are git-ignored (except `.env.example`).

---

## 13. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) → **Add New → Project** → import
   `arkcaterers/ARK-Caterers-Website`. The framework (Next.js) is detected automatically.
2. Add the environment variables from [section 12](#12-environment-variables).
3. Click **Deploy**.
4. Add your domain under **Settings → Domains** and follow Vercel's DNS instructions.
5. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.

From then on, **every push to `main` deploys automatically**, and every pull request gets its own
preview link.

---

## 14. SEO & sharing

- Unique **title and description** on every page, plus canonical URLs.
- **`/sitemap.xml`** and **`/robots.txt`**, generated automatically (`/api/` is excluded from crawling).
- **Structured data**: `FoodEstablishment` (name, phone, email, cuisines, service areas) on every
  page and `FAQPage` on the FAQ page, which helps Google show rich results.
- **Social share image** (`opengraph-image.png`): the ARK logo on ARK Black when the link is
  shared on WhatsApp, Facebook and others.
- **Web app manifest** and icons, so the site can be added to a phone's home screen in brand colours.
- Keywords target searches such as *caterers in Chennai*, *wedding catering Chennai*,
  *South Indian catering* and *biryani catering Chennai*.

After launch, add the site to **Google Search Console** and submit `https://<your-domain>/sitemap.xml`,
and link the website from the **Google Business Profile**.

---

## 15. Accessibility & performance

**Accessibility**
- Semantic landmarks, a "Skip to content" link, one `h1` per page.
- All controls are reachable by keyboard; `Esc` closes the menu sheet and the lightbox; arrow keys
  move through gallery photos.
- Form fields have labels; errors are linked to their fields with `aria-describedby`, and focus moves
  to the first field that needs attention.
- Veg / non-veg / egg markers have text labels for screen readers.
- Gold text on ivory uses the darker `gold-deep` shade for readable contrast.
- Motion respects *Reduce motion* (see [8.7](#87-accessibility-of-motion)).

**Performance**
- All pages are **pre-rendered as static HTML**; only the small `/api/` routes run on the server.
- `next/image` serves responsive **AVIF / WebP** images with lazy loading.
- Fonts are self-hosted with `next/font` (no flash, no layout shift).
- Animations are GPU-friendly (`transform` / `opacity`) and scroll listeners are passive.

---

## 16. Before-launch checklist

- [ ] Replace the **sample reviews** with real ones and set `published: true`
      (in the app). Samples that are switched off are hidden on the live site.
- [ ] Confirm **opening hours** and **service areas** in the app. They are placeholders.
- [ ] Add a **street address** if you want one shown (in the app: Phone and address).
- [ ] Replace the **stock photos** with real event and food photos (`src/data/images.ts`).
- [ ] Add **Facebook / YouTube** links (in the app).
- [ ] Review all **copy** (story, services, promises, FAQs) for accuracy.
- [ ] Set `NEXT_PUBLIC_SITE_URL` and an **email key** in Vercel.
- [ ] Send a **test enquiry** and confirm both WhatsApp and email arrive.
- [ ] Connect the **domain** and submit the sitemap to Google Search Console.

---

## 17. Troubleshooting

| Problem | Fix |
| --- | --- |
| Enquiry emails don't arrive | Check that `WEB3FORMS_ACCESS_KEY` (or `RESEND_API_KEY`) is set in Vercel, then redeploy. With Resend, make sure the sender domain is verified. Check Vercel → Logs for "Enquiry email failed". |
| WhatsApp doesn't open after sending | The browser may have blocked the pop-up. The thank-you screen has an **Open WhatsApp again** button. |
| Images don't load | Remote images must come from `images.unsplash.com` (allowed in `next.config.ts`), or be placed in `public/`. |
| The logo intro doesn't show | It shows once per browser session, and never when *Reduce motion* is on. |
| "My Menu" is empty on another device | The shortlist is saved in each visitor's own browser, by design. |
| Changes don't show on the live site | Check the deployment status in Vercel, then hard-refresh (Ctrl + Shift + R). |
| Build fails | Run `npm run build` locally to see the error; most often it's a missing comma or quote in a data file. |

---

## 18. Credits

- **Brand identity, logo and menu:** ARK Caterers.
- **Placeholder photography:** [Unsplash](https://unsplash.com), free to use under the Unsplash
  License. To be replaced with ARK's own photos.
- **Icons:** [Lucide](https://lucide.dev).
- **Fonts:** Cormorant Garamond, Plus Jakarta Sans and Cinzel via Google Fonts.
- **Motion:** [Motion](https://motion.dev) for React.

---

<div align="center">

**ARK Caterers** · Chennai, Tamil Nadu · +91 8825 742 506 · contact@arkcaterers.com

*You Celebrate, We Take Care.*

© ARK Caterers. All rights reserved.

</div>
