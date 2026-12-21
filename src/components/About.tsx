import { Target, Users, Handshake, BarChart3 } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const PILLARS = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To level the playing field — giving smaller businesses the same quality of digital marketing firepower that large brands enjoy, focused on real results rather than vanity metrics.',
  },
  {
    icon: Users,
    title: 'Who We Serve',
    text: 'Small businesses, startups, and established brands that want a stronger online presence — whether you are launching your first website or scaling an existing marketing engine.',
  },
  {
    icon: Handshake,
    title: 'Why Work With Us',
    text: 'You get a dedicated partner, not a ticket queue. Clear communication, strategies tailored to your business, and honest advice about what will actually move the needle.',
  },
  {
    icon: BarChart3,
    title: 'How We Measure Success',
    text: 'We define targets together up front — traffic, leads, sales — and report against them transparently, so you always know what your investment is returning.',
  },
];

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="about" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Us"
          title="A marketing partner invested in your growth"
          description="MaxPoint Digital exists to help businesses like yours make every click, follow, and search count. From strategy to execution, we cover the full digital marketing spectrum under one roof."
        />

        <div
          ref={ref}
          className={`reveal ${visible ? 'reveal-visible' : ''} mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4`}
        >
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="group rounded-2xl border border-navy-100 bg-navy-50/50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-xl hover:shadow-navy-900/5"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-brand-400 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-navy-900">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-500">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-navy-900 px-6 py-10 sm:px-12 sm:py-12">
          <div className="mx-auto max-w-3xl text-center">
            <h3 className="font-heading text-2xl font-bold text-white sm:text-3xl">
              &ldquo;Every channel should point at growth.&rdquo;
            </h3>
            <p className="mt-4 text-base leading-relaxed text-navy-100">
              That is the idea behind our name. SEO, social, content, web, and ads work
              best when they pull in the same direction — and our job is to make sure
              they do it for your business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
