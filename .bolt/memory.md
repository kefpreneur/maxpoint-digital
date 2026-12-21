# Project memory

## Product intent & audience

- Marketing site for "MaxPoint Digital", a digital marketing agency (SEO, social media management, content marketing, website development, paid advertising).
- Goal: attract potential clients and drive consultation bookings via contact form.
- Audience: small businesses, startups, established brands.
- Sections (all implemented): sticky nav, hero with dual CTAs, About, five Service cards, Portfolio, Testimonials, Contact form, Footer.

## Brand personality & voice

- Professional, premium, modern agency tone; compelling but honest.
- Strict no-invention rule: no fabricated business claims, ranking guarantees, or invented contact/portfolio details. Placeholder items are labeled as such.

## Visual design & UX direction

- Palette: navy + white base with orange accents; typography: Sora (display) + Inter (body).
- Premium agency aesthetic: generous spacing, scroll-in reveals, hover effects, licensed stock imagery, Lucide-style icons.
- Fully responsive mobile→desktop; sticky nav with mobile collapse menu.
- Accessibility: semantic heading structure (single H1, H2 sections, H3 cards), descriptive image alt text, "Skip to main content" link for keyboard/screen-reader users, service CTAs announce target service to screen readers.

## Decisions, constraints & rationale

- Stack: Vite + React, JSX, Tailwind, lucide-react icons, `@/` path alias (per `.bolt/prompt`).
- Reusable components, shared site data, custom hooks; wired in App.tsx.
- Service card CTAs deep-link to contact form with that service pre-selected via clean hash URLs (`#contact-seo` style, not query strings).
- Contact form: full name, email, company, service dropdown, message; client-side validation with inline errors, success confirmation, honest error + retry.
- Form submits to a secure database table for consultation requests — visitors can only insert; no public read/delete. Page states email notifications aren't configured yet.
- SEO (full audit done): unique title + honest meta description (obsolete keywords tag removed), canonical tag auto-resolving to deployment domain, Open Graph/Twitter tags (no image yet — intentionally omitted until a branded share graphic exists), structured data listing the five services with no invented claims, robots.txt and sitemap.xml created with placeholder domain + inline instructions. No production domain known yet, so canonical/sitemap use dynamic/example values.
- Social icons point to contact section as neutral placeholders until real profile URLs exist.
- Build, typecheck, and lint all pass.

## Open questions & assumptions

- Awaiting from user: real social media profile URLs; real contact details (phone/email/address) to replace "to be added" markers; final production domain (needed to finalize sitemap/robots.txt and confirm canonical); a branded Open Graph share image.
- Optional next step: connect email notifications for new consultation requests.
- Portfolio industries resolved with generic samples (bakery, fitness studio, SaaS, restaurant); hero uses licensed stock photo.