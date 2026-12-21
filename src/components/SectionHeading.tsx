import type { ReactNode } from 'react';
import { useReveal } from '@/hooks/useReveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  children,
}: SectionHeadingProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div
      ref={ref}
      className={`max-w-2xl ${alignCls} reveal ${visible ? 'reveal-visible' : ''}`}
    >
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-navy-500">{description}</p>
      )}
      {children}
    </div>
  );
}
