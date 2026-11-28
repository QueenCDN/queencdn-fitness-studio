# Design Rules

> Read this file before writing any code. These rules are mandatory for every page and component.
> The design direction (palette, fonts, references) will be added below after the design session.

## ❌ Forbidden

- Purple-blue (or any "AI startup") gradients
- Emojis used as icons
- Three identical cards in a row as the default layout for every section
- Everything centered on every section
- Glassmorphism, frosted glass cards, 3D blobs and abstract "AI" shapes
- Generic marketing copy: "Revolutionize your experience", "Unlock your potential", "Seamless solutions", "Elevate your…"
- Lorem ipsum or any placeholder text
- Random stock illustrations (3D characters, flat people)
- More than 2 font families
- More than 3 main colors plus 1 accent
- Heavy shadows, glowing borders, neon outlines (unless the design direction asks for it)
- Animations on every element, autoplay carousels, parallax overload
- Inventing extra pages, sections or features that are not in `docs/prompt.md`

## ✅ Required

- A limited palette: 2–3 main colors and 1 accent, used consistently
- Strong, expressive typography: large headings, clear size hierarchy
- Asymmetric and varied layouts: alternate section structures, use grids with intent
- Real photos (Unsplash / Pexels) that match the brand mood
- Icons only from one set (Lucide)
- Concrete, believable content: names, prices, addresses, hours, numbers
- Generous whitespace and a consistent spacing scale
- Subtle motion only: fade/slide on scroll, smooth hover states
- Mobile first: every section must look intentional on a 360px screen
- Accessible contrast (WCAG AA), visible focus states, alt text on images

## Design Direction

> Approved direction for Pulse Studio (fictional studio in Lisbon, prices in EUR, phone +351).

### Mood / References

- **"Night session":** a dark, warm-lit training floor at 7 pm, with chalk dust, sweat and a heartbeat on the monitor. The site should feel powerful and fast, but never chaotic.
- Dark base with rare light sections for rhythm (trainers and reviews sit on light bone, because portraits look better on light backgrounds).
- One loud accent, "Pulse orange". It is used for actions, the pulse line and intensity only, never as decoration everywhere.
- Huge condensed uppercase headlines set close to the photos, with tight leading. Layouts are asymmetric and cropped hard.
- No gradients except a black-to-transparent overlay on photos (for text contrast). No glow, no neon outlines, no glass.

### Colors

| Role | Name | HEX |
|------|------|-----|
| Background | Night | `#0E0E0C` |
| Surface (cards, schedule cells) | Graphite | `#1A1A17` |
| Text on dark | Chalk | `#F3F1EA` |
| Muted text on dark | Ash | `#A3A196` |
| Light section background | Bone | `#ECE9E0` |
| Text on light | Night | `#0E0E0C` |
| Accent | Pulse orange | `#FF4F1F` |

- Accent on dark backgrounds is for buttons, links on hover, the pulse line and intensity bars. Button text on the accent is Night (`#0E0E0C`) for AA contrast.
- On Bone, use the accent only as fills or bars, never for small text (its contrast is too low there).
- Borders are hairlines: `#F3F1EA` at 12% opacity on dark, `#0E0E0C` at 15% on light.

### Typography

| Use | Font | Weights |
|-----|------|---------|
| Headings, numbers, labels | Bebas Neue (`@fontsource/bebas-neue`) | 400 (single weight) |
| Body, UI, schedule details | Archivo (`@fontsource-variable/archivo`) | 400, 500, 600, 700 |

- Archivo replaces Inter. It has a sporty, slightly condensed feel that pairs better with Bebas and reads well in the dense schedule.
- Scale: hero H1 `clamp(4.5rem, 14vw, 12rem)` with line-height 0.85; H2 `clamp(3rem, 7vw, 6rem)` with line-height 0.9; H3 2rem in Bebas; body 1rem/1.6; small labels in Archivo 600, 0.75rem, uppercase, tracking 0.12em.
- Times and prices are set in Bebas with tabular figures (for example `07:00`, `€129`).

### Spacing & Radius

- 4px base scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 / 128.
- Section padding: 64px on mobile, 96px on tablet, 128px on desktop. Container max 1320px with a 20px side gutter on mobile.
- Radius: 0 by default. Sharp edges everywhere, with 2px only on inputs and focus rings. Buttons are square.
- Shadows: none. Depth comes from photo overlays and the Graphite surface.
- Focus ring: 2px Pulse orange with a 2px offset.

### Photo Style

- Unsplash: real training moments shot in low, warm, directional light. Motion includes slight blur, flying chalk, sweat, wrapped hands and kettlebells. Classes covered: boxing, strength, HIIT, yoga, plus the studio interior.
- Photos are darkened with a black overlay where text sits on them. Crops are tight and cinematic. Avoid cheesy smiling poses and white-background gym stock.
- Trainer portraits share one style: waist-up, on a light neutral background, used on Bone sections.

### Signature Moves

1. **Pulse line.** A thin ECG/heartbeat line in Pulse orange draws itself once in the hero, then reappears as a small divider and in the logo (a "P" mark with a heartbeat cut through it). It is the brand's one graphic motif.
2. **Intensity bars.** Each class shows intensity as 5 vertical bars (like a signal meter) filled in orange. This appears on class cards, in the schedule and on the Classes page.
3. **Giant type and photo collisions.** Huge Bebas headlines overlap the edge of photos, and some sections use angled photo edges (`clip-path` with a slight diagonal) for a sense of motion. Section layouts alternate: split, full-bleed, offset grid.
4. **Schedule board.** The weekly schedule looks like a studio timetable board: dark Graphite cells, times in big Bebas, class name, trainer, intensity bars and a "Sign up" button. Filters are chips. On mobile it turns into day tabs with a list.
5. **Class ticker.** One slim strip of class names (`STRENGTH · HIIT · BOXING · YOGA ·`) scrolls slowly under the hero. It is CSS only, pauses on hover and is disabled with `prefers-reduced-motion`.

### Components Notes

- **Header:** solid Night background (no backdrop-blur), logo on the left, nav, and an orange "Free class" button. The mobile menu is a full-screen Night overlay.
- **Buttons:** primary has an orange fill with Night text in uppercase Archivo 700 and an arrow icon that shifts on hover. Secondary is a Chalk 1px outline.
- **Cards:** no rounded card stacks. Class cards are photo plus text blocks with hairline separators. Plan cards sit in one row with the middle plan ("8 classes") highlighted by an orange top bar, not by scale or shadow.
- **Socials and messengers:** shown in the footer and contacts (Instagram, Facebook, YouTube, WhatsApp) with `href="#"` or fake numbers, since this is a demo site.
- **Motion:** fade/slide-up on scroll (once), the pulse line draw, and hover states. Nothing else.
- No numbering of sections, steps or items. Use Lucide icons instead.
