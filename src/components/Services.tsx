import { ArrowRight, Check } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { ICON_MAP, SERVICES } from '@/data/services';
import { useReveal } from '@/hooks/useReveal';

export function Services() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="bg-navy-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Services"
          title="Everything you need to grow online"
          description="Five disciplines, one coordinated strategy. Pick a single service or let us build a full-funnel plan around your goals."
        />

        <div
          ref={ref}
          className={`reveal ${visible ? 'reveal-visible' : ''} mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3`}
        >
          {SERVICES.map((service, i) => {
            const Icon = ICON_MAP[service.icon];
            return (
              <article
                key={service.id}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-2xl hover:shadow-navy-900/10 ${
                  i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-400 transition-transform duration-300 group-hover:scale-x-100"
                />
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-600 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <Icon className="h-7 w-7" strokeWidth={2} />
                </span>
                <h3 className="mt-6 text-xl font-semibold text-navy-900">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-navy-500">
                  {service.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {service.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2 text-sm text-navy-600">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      {outcome}
                    </li>
                  ))}
                </ul>
                <a
                  href={`#contact-${service.id}`}
                  className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-500"
                  aria-label={`Book a consultation for ${service.title}`}
                >
                  Book a consultation
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
