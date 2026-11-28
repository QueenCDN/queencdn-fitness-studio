# Project Brief — Pulse Studio

> Fitness studio website. Fictional brand, built as a portfolio project by **queencdn**.

## 1. Tech Stack

- **Framework:** Astro (latest), static output
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Icons:** Lucide
- **Fonts:** self-hosted via Fontsource (see `docs/design.md`)
- **Content:** classes, schedule, trainers and plans live in data files (`src/content/` or `src/data/`), not hardcoded in components
- **Schedule:** generated from a JSON file, filters on the client side
- **Forms:** Netlify Forms
- **Animations:** CSS and minimal JS, no heavy libraries
- **Language of the site:** English. Keep the structure ready for RU / TR (Astro i18n), translations are optional
- No backend in this version

## 2. Hosting

- **Netlify**, auto-deploy from GitHub (`main` branch)
- Build command: `npm run build`, publish directory: `dist`
- Forms handled by Netlify Forms (`data-netlify="true"`)
- Deploy previews for pull requests

## 3. Concept & Vision

**Idea:** a boutique fitness studio with small group classes: strength, HIIT, boxing, yoga. The site should feel energetic and powerful: dark background, strong condensed type, one bright accent, photos full of motion and sweat.

**Audience:** active people 20–40 who want results and a community, not a crowded gym.

**Personality:** energetic, bold, motivating, confident.

**Key message:** "Train hard. Train together."

**What makes it stand out:** a clear weekly schedule with easy signup and a free first class.

## 4. Pages

### Home
- Hero: bold headline, action photo or short muted video, "Free first class" button
- Class types preview
- Today's / this week's schedule preview
- Trainers preview
- Memberships preview
- Member results and reviews
- Free class call to action

### Schedule
- Weekly schedule grid (desktop) and day list (mobile)
- Filters by class type and trainer
- "Sign up" on each class

### Classes
- Class types: description, intensity level, duration, what to bring

### Trainers
- Trainer cards: photo, name, specialization, classes they lead

### Memberships
- Plans: single class, 8 classes, unlimited monthly; what's included

### Free Class
- Signup form: name, phone, class type, preferred day
- Success state after submit

### Contacts
- Address, map, hours, phone, messengers

### 404
- Styled not-found page

## 5. Key Components

- Header with sticky navigation and "Free class" button
- Footer with hours, address and social links
- Schedule grid, class card, trainer card, plan card, review card
- Class signup and free class forms (Netlify Forms)

## 6. Content & Assets

- Fictional but realistic content: 6 class types, full weekly schedule, 5 trainers, 3 plans in EUR
- Photos from Unsplash / Pexels: training, boxing, yoga, studio interior
- No real brand names or logos

## 7. Definition of Done

- [ ] All pages from section 4 are built
- [ ] Schedule filters work and the schedule is readable on mobile
- [ ] Responsive: 360px, 768px, 1280px, 1920px
- [ ] Lighthouse 90+ (Performance, Accessibility, Best Practices, SEO)
- [ ] Meta title, description, Open Graph image and favicon on every page
- [ ] Forms submit to Netlify Forms and show a success state
- [ ] No placeholder text left
- [ ] Live link added to `README.md`

## 8. Rules for the AI

1. Read `docs/design.md` before writing any code and follow it strictly.
2. Build one section at a time and wait for review before moving on.
3. Do not add pages or features that are not in this brief.
4. Write real content for the fictional brand, never placeholders.
5. Keep components reusable (`src/components/`) and content in data files.
