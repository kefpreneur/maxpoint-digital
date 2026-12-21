import { Star, Quote } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const PLACEHOLDER_TESTIMONIALS = [
  {
    quote:
      'Placeholder quote — a short, specific statement about the results and experience a real client would describe working with MaxPoint Digital.',
    name: 'Placeholder Name',
    role: 'Owner, Placeholder Business',
  },
  {
    quote:
      'Placeholder quote — an example of the kind of feedback about communication, strategy, and measurable growth that genuine clients will share here.',
    name: 'Placeholder Name',
    role: 'Founder, Placeholder Startup',
  },
  {
    quote:
      'Placeholder quote — a sample of the type of endorsement covering responsiveness, transparency, and campaign performance that real testimonials will provide.',
    name: 'Placeholder Name',
    role: 'Marketing Lead, Placeholder Brand',
  },
];

function Stars() {
  return (
    <div className="flex gap-1" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-brand-400 text-brand-400" />
      ))}
    </div>
  );
}

export function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="testimonials" className="bg-navy-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What clients will say"
          description="These testimonials are placeholders only. They illustrate the format — no real customer names or endorsements are shown, because none have been collected yet."
        />

        <div
          ref={ref}
          className={`reveal ${visible ? 'reveal-visible' : ''} mt-16 grid gap-6 lg:grid-cols-3`}
        >
          {PLACEHOLDER_TESTIMONIALS.map((t, i) => (
            <figure
              key={i}
              className="relative flex flex-col rounded-2xl border border-navy-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <span className="absolute -top-1 right-6 rounded-b-lg bg-amber-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-amber-700 ring-1 ring-amber-200">
                Placeholder
              </span>
              <Quote className="h-8 w-8 text-brand-200" aria-hidden="true" />
              <Stars />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-navy-600">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-navy-100 pt-5">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 font-heading text-sm font-bold text-brand-400"
                >
                  ?
                </span>
                <div>
                  <p className="text-sm font-semibold text-navy-900">{t.name}</p>
                  <p className="text-xs text-navy-400">{t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs text-navy-400">
          Note: All testimonials above are illustrative placeholders. Real client feedback
          will be added only with the client&rsquo;s verified permission.
        </p>
      </div>
    </section>
  );
}
