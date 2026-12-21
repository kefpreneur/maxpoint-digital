import { SectionHeading } from '@/components/SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const SAMPLE_PROJECTS = [
  {
    title: 'Sample Project: Neighborhood Bakery',
    image:
      'https://images.pexels.com/photos/34136550/pexels-photo-34136550.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Inviting bakery storefront displaying fresh breads and pastries',
    tags: ['Local SEO', 'Website Development'],
    description:
      'A hypothetical example of a local bakery wanting more walk-in and online orders. This placeholder case study illustrates how we would combine local SEO with a fresh, order-focused website.',
    results: [
      'Illustrative: more local search visibility',
      'Illustrative: easier online ordering flow',
      'Illustrative: stronger first impression',
    ],
  },
  {
    title: 'Sample Project: Fitness Studio',
    image:
      'https://images.pexels.com/photos/40371849/pexels-photo-40371849.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Modern gym interior with rows of exercise equipment',
    tags: ['Social Media', 'Paid Advertising'],
    description:
      'A hypothetical example of a fitness studio seeking steady membership sign-ups. This placeholder shows how coordinated social content and targeted ads could drive trial bookings.',
    results: [
      'Illustrative: consistent content calendar',
      'Illustrative: geo-targeted ad campaigns',
      'Illustrative: more trial-class bookings',
    ],
  },
  {
    title: 'Sample Project: SaaS Startup',
    image:
      'https://images.pexels.com/photos/6804612/pexels-photo-6804612.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Contemporary tech workspace with computers and coding screens',
    tags: ['Content Marketing', 'SEO'],
    description:
      'A hypothetical example of a software startup building organic growth. This placeholder demonstrates how educational content and search optimization could compound into steady sign-ups.',
    results: [
      'Illustrative: educational blog strategy',
      'Illustrative: improved search presence',
      'Illustrative: compounding organic traffic',
    ],
  },
  {
    title: 'Sample Project: Restaurant Group',
    image:
      'https://images.pexels.com/photos/28575445/pexels-photo-28575445.jpeg?auto=compress&cs=tinysrgb&w=940',
    alt: 'Warm restaurant interior with elegant seating and table settings',
    tags: ['Paid Advertising', 'Social Media'],
    description:
      'A hypothetical example of a small restaurant group promoting seasonal menus. This placeholder outlines how geo-targeted campaigns and appetizing social content could boost reservations.',
    results: [
      'Illustrative: seasonal campaign creative',
      'Illustrative: location-based ad targeting',
      'Illustrative: higher reservation interest',
    ],
  },
];

export function Portfolio() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="portfolio" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Work"
          title="Selected projects"
          description="The examples below are sample placeholders that illustrate how we approach different industries. Real client case studies will replace them once available."
        >
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-amber-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-amber-700 ring-1 ring-amber-200">
            <svg
              aria-hidden="true"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="h-3.5 w-3.5"
            >
              <path
                fillRule="evenodd"
                d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.347 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z"
                clipRule="evenodd"
              />
            </svg>
            Sample projects shown as placeholders
          </p>
        </SectionHeading>

        <div
          ref={ref}
          className={`reveal ${visible ? 'reveal-visible' : ''} mt-16 grid gap-8 sm:grid-cols-2`}
        >
          {SAMPLE_PROJECTS.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/10"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 top-4 rounded-full bg-navy-900/90 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-300 backdrop-blur">
                  Placeholder
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-navy-50 px-3 py-1 text-xs font-medium text-navy-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 text-lg font-semibold text-navy-900">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-1.5 border-t border-navy-100 pt-4">
                  {project.results.map((result) => (
                    <li key={result} className="text-sm text-navy-600">
                      {result}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
