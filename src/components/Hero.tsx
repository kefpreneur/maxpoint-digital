import { ArrowRight, ChevronDown } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

const HERO_IMG =
  'https://images.pexels.com/photos/3183131/pexels-photo-3183131.jpeg?auto=compress&cs=tinysrgb&w=1600';

export function Hero() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="home" className="relative overflow-hidden bg-navy-900">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900"
      />
      <div
        aria-hidden="true"
        className="absolute -right-40 top-1/4 h-[480px] w-[480px] rounded-full bg-brand-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-brand-600/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-36 sm:px-6 sm:pt-40 lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8 lg:pb-28 lg:pt-44">
        <div
          ref={ref}
          className={`reveal ${visible ? 'reveal-visible' : ''} lg:col-span-6`}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-500/10 px-4 py-1.5 text-sm font-medium text-brand-300">
            Digital Marketing for Growing Businesses
          </p>
          <h1 className="mt-6 font-heading text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your growth,{' '}
            <span className="relative whitespace-nowrap text-brand-400">
              engineered
              <svg
                aria-hidden="true"
                viewBox="0 0 120 8"
                className="absolute -bottom-2 left-0 w-full text-brand-500/60"
                fill="none"
              >
                <path d="M2 6C30 2 90 2 118 6" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>{' '}
            from every angle
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100">
            MaxPoint Digital helps small businesses, startups, and established brands
            improve their online presence — through SEO, social media, content,
            websites, and paid advertising that all point at one goal: measurable growth.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-brand-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-500/30 transition-all hover:bg-brand-400 hover:shadow-xl hover:shadow-brand-500/40"
            >
              Book a Free Consultation
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-full border border-navy-200/30 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-brand-400/60 hover:text-brand-300"
            >
              Explore Our Services
            </a>
          </div>
        </div>

        <div className="mt-14 lg:col-span-6 lg:mt-0">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand-500/30 to-transparent blur-xl"
            />
            <img
              src={HERO_IMG}
              alt="Marketing strategists analyzing performance charts together during a planning session"
              className="relative aspect-[4/3] w-full rounded-3xl object-cover shadow-2xl shadow-navy-950/50"
              loading="eager"
            />
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-navy-300 transition-colors hover:text-brand-400 lg:block"
      >
        <ChevronDown className="h-7 w-7 animate-bounce" />
      </a>
    </section>
  );
}
