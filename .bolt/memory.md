# Project memory

## Product intent & audience

- Marketing site for "MaxPoint Digital", a digital marketing agency (SEO, social media management, content marketing, website development, paid advertising).
- Goal: attract potential clients and drive consultation bookings via contact form.
- Audience: small businesses, startups, established brands.
- Sections (all implemented): sticky nav, hero with dual CTAs, About, five Service cards, Portfolio, Testimonials, Contact form, Footer.

## Brand personality & voice

- Professional, premium, modern agency tone; compelling but honest.
- Strict no-invention rule: portfolio items tagged "Placeholder", testimonials show "Placeholder Name" + explanatory note, footer contact details show "to be added" markers rather than invented info.

## Visual design & UX direction

- Palette: navy + white base with orange accents; typography: Sora (display) + Inter (body).
- Premium agency aesthetic: generous spacing, scroll-in reveal animations, hover effects, licensed stock imagery with descriptive alt text, Lucide-style icons.
- Fully responsive mobile→desktop; sticky nav with mobile collapse menu.
- SEO basics: page title, meta description, semantic heading structure.
- Social icons currently point to contact section as neutral placeholders until real profile URLs are provided.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt` global instructions).
- Reusable component architecture; shared site data and reusable hooks; everything wired in App.tsx.
- Service card CTAs deep-link to contact form with that service pre-selected.
- Contact form: full name, email, company, service dropdown, message; full client-side validation with inline errors, success confirmation, honest error + retry.
- Form submits to a real secure database table for consultation requests — visitors can only insert; no public read/delete. Page plainly states email notifications aren't configured yet.
- Build, typecheck, and lint all pass.

## Open questions & assumptions

- Awaiting from user: real social media profile URLs to wire into footer icons; real contact details (phone/email/address) to replace "to be added" markers.
- Previously raised (user hasn't specified): portfolio industries were resolved with generic samples (bakery, fitness studio, SaaS, restaurant); hero uses licensed stock photo.
- Optional next step: connect email notifications for new consultation requests.