import { Crosshair, Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
];

const SERVICE_LINKS = [
  { href: '#contact?service=seo', label: 'SEO' },
  { href: '#contact?service=social-media', label: 'Social Media Management' },
  { href: '#contact?service=content-marketing', label: 'Content Marketing' },
  { href: '#contact?service=web-development', label: 'Website Development' },
  { href: '#contact?service=paid-advertising', label: 'Paid Advertising' },
];

const SOCIALS = [
  { icon: Linkedin, label: 'LinkedIn (link to be added)' },
  { icon: Twitter, label: 'X / Twitter (link to be added)' },
  { icon: Instagram, label: 'Instagram (link to be added)' },
  { icon: Facebook, label: 'Facebook (link to be added)' },
];

export function Footer() {
  return (
    <footer className="border-t border-navy-700 bg-navy-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#home" className="flex items-center gap-2.5" aria-label="MaxPoint Digital home">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500">
                <Crosshair className="h-6 w-6 text-white" strokeWidth={2.2} />
              </span>
              <span className="font-heading text-xl font-bold tracking-tight text-white">
                MaxPoint <span className="text-brand-400">Digital</span>
              </span>
            </a>
            <p className="mt-5 text-sm leading-relaxed text-navy-200">
              Digital marketing for small businesses, startups, and established
              brands — SEO, social media, content, websites, and paid advertising,
              all pointed at growth.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#contact"
                  aria-label={label}
                  title="Social profile coming soon"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-navy-800 text-navy-200 transition-colors hover:bg-brand-500 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Footer navigation">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-navy-200 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Our services">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              Services
            </h3>
            <ul className="mt-5 space-y-3">
              {SERVICE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-navy-200 transition-colors hover:text-brand-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-navy-200">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  <span className="block font-medium text-white">Email</span>
                  <span className="italic text-navy-300">[email address to be added]</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  <span className="block font-medium text-white">Phone</span>
                  <span className="italic text-navy-300">[phone number to be added]</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                <span>
                  <span className="block font-medium text-white">Location</span>
                  <span className="italic text-navy-300">[business address or service area to be added]</span>
                </span>
              </li>
            </ul>
            <a
              href="#contact"
              className="mt-6 inline-flex rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-400"
            >
              Book a Consultation
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-8 sm:flex-row">
          <p className="text-xs text-navy-300">
            &copy; {new Date().getFullYear()} MaxPoint Digital. All rights reserved.
          </p>
          <p className="text-xs italic text-navy-400">
            Demonstration website — some content is placeholder pending real business details.
          </p>
        </div>
      </div>
    </footer>
  );
}
