# Pulse Studio — Boutique Fitness Studio Website

An energetic website for a small-group fitness studio in Lisbon: a live weekly schedule with filters and class sign-up, six class types, five coaches, three memberships and a free first class.

> Portfolio project by **queencdn**. "Pulse Studio" is a fictional brand created for demonstration purposes. Photos: Unsplash (see `docs/photos.md`).

**Live site:** https://pulse-fonerge.netlify.app

## Design

"Night session": a dark, warm-lit training floor with chalk dust and a heartbeat on the monitor. Night black base with light Bone sections for the coaches, one loud accent (Pulse orange), huge condensed Bebas Neue headlines with Archivo for text. Sharp corners, no shadows, no glass. Signature details: a heartbeat line that draws itself and lives in the logo, 5-bar intensity meters on every class, diagonal photo cuts and a timetable that looks like a studio board. No section numbering anywhere.

## Pages

| Page | Description |
|------|-------------|
| Home | Hero with a live "next class" card, class ticker, class grid, this week's board with day tabs, coaches, memberships, member results, free class call to action |
| Schedule | Full week as a 7-column board (desktop) or day tabs (mobile), filters by class and coach (kept in the URL), sign-up dialog with Netlify Forms |
| Classes | Six classes: description, intensity, duration, level, how it runs, what to bring, coaches, link to filtered schedule |
| Trainers | Five coach profiles with bio, classes, certifications and weekly load |
| Memberships | Drop-in €18, 8 classes €119, unlimited €169, "what's included" comparison and terms |
| Free Class | Three steps and a form (name, phone, class, day) with an in-page success state |
| Contacts | Address, OpenStreetMap map, hours, phone, WhatsApp, socials, directions |
| 404 / Thanks | "Missed the rep" page and a no-JS form fallback |

## Key Features

- Schedule generated from `src/data/schedule.json` (43 classes, two rooms) with client-side filters and today's day opened automatically (Lisbon time)
- "Next class" card computed in the browser from the same JSON
- Netlify Forms (`free-class`, `class-signup`) sent with fetch and an in-page success state; plain POST + `/thanks` without JavaScript
- Subtle motion only: pulse-line draw, slide-up reveal, CSS class ticker; all respect reduced motion
- Lighthouse 95–100 on mobile and 100 on desktop

## Tech Stack

- **Astro 7** (static output) + **TypeScript**
- **Tailwind CSS v4**, design tokens in `src/styles/global.css`
- Data files for classes, trainers, plans, schedule, reviews and page copy (`src/data/`)
- **Lucide** icons, fonts self-hosted via **Fontsource** (Bebas Neue, Archivo)
- **Netlify** hosting and **Netlify Forms**
- SEO: unique titles and descriptions, Open Graph image, sitemap, robots.txt, schema.org (ExerciseGym, Service, Person, BreadcrumbList)

## Getting Started

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # type check + production build to dist/
npm run preview   # preview the build
```

## Author

**queencdn** — turnkey web development
