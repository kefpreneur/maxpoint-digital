# MaxPoint Digital

> **Your growth, engineered from every angle.**

MaxPoint Digital is a responsive, single-page marketing website for a digital marketing agency serving small businesses, startups, and established brands. It introduces the agency, explains its services, showcases example work, and gives prospective clients a way to request a free consultation.

**Live website:** https://maxpoint-digital-web-30wp.bolt.host  
**Repository:** https://github.com/kefpreneur/maxpoint-digital

## What the project does

The website is designed to turn a visitor's interest into a clear next step: a consultation request. It brings the agency's core services together under one coordinated growth proposition.

### Services presented

- **Search Engine Optimization (SEO):** keyword strategy, on-page optimization, and technical improvements for organic visibility.
- **Social Media Management:** social content planning, publishing, and community growth.
- **Content Marketing:** educational and conversion-focused content, including blog and email strategy.
- **Website Development:** responsive, fast-loading websites designed to support business goals and conversions.
- **Paid Advertising:** campaign planning, audience targeting, and ongoing optimization across search and social.

### Main website sections

- **Home:** agency positioning and calls to action.
- **About:** mission, audience, working approach, and measurement philosophy.
- **Services:** five service cards with outcomes and consultation links.
- **Portfolio:** illustrative project examples for different business types.
- **Testimonials:** a section prepared for verified client feedback.
- **Contact:** a consultation request form connected to Supabase.
- **Footer:** navigation, service links, and business contact placeholders.

## Features

- Responsive layout for mobile, tablet, and desktop.
- Sticky navigation with a collapsible mobile menu.
- Service-specific calls to action that open the contact section with the relevant service preselected.
- Client-side form validation with inline error messages and submission feedback.
- Supabase database integration for storing consultation requests.
- Search-engine metadata, Open Graph and Twitter metadata, canonical URL generation, and ProfessionalService structured data.
- XML sitemap and robots.txt files.
- Accessible page structure, descriptive image text, and a keyboard-accessible skip link.
- Scroll-triggered reveal effects and Lucide icons.

## Technology stack

| Technology | Purpose |
| --- | --- |
| React 18 | UI components and application rendering |
| TypeScript | Typed application code |
| Vite | Development server and production build |
| Tailwind CSS | Styling and responsive layout |
| Supabase | Consultation request storage |
| lucide-react | Icons |
| ESLint | Code linting |

## Getting started

### Prerequisites

- Node.js and npm
- A Supabase project
- The Supabase project URL and anon/publishable key

### 1. Clone the repository

```bash
git clone https://github.com/kefpreneur/maxpoint-digital.git
cd maxpoint-digital
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a file named `.env.local` in the project root:

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Replace the example values with the URL and anon/publishable key from your Supabase project.

> **Security:** These `VITE_*` values are exposed to the browser when the app is built. Use only the Supabase anon/publishable key here, with Row Level Security enabled. Never put your Supabase service-role key or other private credentials in a `VITE_*` variable.

The app checks for both variables when it initializes. Without them, the Supabase client throws a configuration error.

### 4. Set up the Supabase database

The contact form writes to a table named `consultation_requests`.

In your Supabase project, open the **SQL Editor** and run the migration files in timestamp order:

1. `supabase/migrations/20261221132541_create_consultation_requests.sql`
2. `supabase/migrations/20261221144120_revoke_select_on_consultation_requests.sql`

The migrations create the table, enable Row Level Security, allow visitors to submit consultation requests, and remove public read access.

The table stores:

| Column | Description |
| --- | --- |
| `id` | Unique request ID (UUID) |
| `full_name` | Visitor's name |
| `email` | Visitor's email address |
| `company_name` | Company name (optional) |
| `service` | Service selected in the form |
| `message` | Project details or enquiry |
| `created_at` | Submission timestamp |

Visitors can submit requests but cannot read, update, or delete submissions through the public website. Keep administrative access to submitted leads on trusted server-side or Supabase dashboard workflows.

### 5. Start the development server

```bash
npm run dev
```

Vite will print a local URL in the terminal, usually `http://localhost:5173`.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript application type check |

Before submitting changes, it is a good idea to run:

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
maxpoint-digital/
├── public/
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── Navbar.tsx
│   │   ├── Portfolio.tsx
│   │   ├── SectionHeading.tsx
│   │   ├── Services.tsx
│   │   └── Testimonials.tsx
│   ├── data/
│   │   └── services.ts
│   ├── hooks/
│   │   ├── useReveal.ts
│   │   └── useServiceFromHash.ts
│   ├── lib/
│   │   └── supabase.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── supabase/
│   └── migrations/
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig*.json
└── vite.config.ts
```

## Before using this as a production agency website

Some content in the current site is intentionally illustrative and should be replaced with verified business information before launch:

- **Portfolio:** the bakery, fitness studio, SaaS, and restaurant examples are hypothetical placeholders, not completed client projects.
- **Testimonials:** the displayed quotes and identities are placeholders, not real endorsements.
- **Business details:** the footer still needs the agency's real email address, phone number, location or service area, and social profile URLs.
- **SEO configuration:** update `public/sitemap.xml` to use the final production domain, then reference the sitemap in `public/robots.txt`. The canonical URL is generated from the deployed origin.
- **Social preview:** add a branded Open Graph image when one is available.
- **Lead notifications:** consultation requests are saved in Supabase, but automatic email delivery and CRM notifications are not configured. The team must currently review submissions through an authorized database workflow.

The site should not be presented as having verified client results, testimonials, or automated lead notifications until those capabilities and details are genuinely in place.

## Deployment

This is a Vite frontend. To create a production build:

```bash
npm run build
```

Deploy the generated `dist/` directory to a static hosting provider that supports Vite applications. Configure `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in the hosting provider's environment-variable settings before building.

After deployment, verify that:

1. The website loads correctly on mobile and desktop.
2. The consultation form can submit successfully.
3. New submissions appear in the Supabase `consultation_requests` table.
4. Public visitors cannot read stored consultation requests.
5. The sitemap and canonical URL use the production domain.

## Contributing

Suggestions, bug reports, and improvements are welcome. For a substantial change, open an issue first to explain the problem or proposed improvement. When contributing code, keep components focused, preserve the existing TypeScript and Tailwind conventions, and run the lint, type-check, and production build commands before opening a pull request.

## License

No license has been specified in this repository yet. Unless a license is added, do not assume that the code is available for unrestricted reuse or redistribution.

---

Built for **MaxPoint Digital** — making every click, follow, and search count.
