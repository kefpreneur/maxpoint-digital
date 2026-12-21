import { Search, Megaphone, PenTool, Globe, Target } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export const SERVICES = [
  {
    id: 'seo',
    title: 'Search Engine Optimization',
    icon: 'search' as const,
    description:
      'Climb the search rankings and attract customers who are actively looking for what you offer. We handle keyword strategy, on-page optimization, and technical improvements that drive lasting organic growth.',
    outcomes: ['Higher search rankings', 'More qualified organic traffic', 'Long-term visibility'],
  },
  {
    id: 'social-media',
    title: 'Social Media Management',
    icon: 'megaphone' as const,
    description:
      'Build a brand your audience follows and trusts. We plan, create, and manage your social presence so every post works toward your business goals — not just your feed.',
    outcomes: ['Consistent brand voice', 'Engaged community growth', 'Content calendars handled end-to-end'],
  },
  {
    id: 'content-marketing',
    title: 'Content Marketing',
    icon: 'pen-tool' as const,
    description:
      'Tell stories that convert. From blog articles to email campaigns, we create content that positions you as the expert and moves readers toward a purchase decision.',
    outcomes: ['Authority in your niche', 'Content that converts', 'Email and blog strategy'],
  },
  {
    id: 'web-development',
    title: 'Website Development',
    icon: 'globe' as const,
    description:
      'A fast, beautiful, conversion-focused website is the foundation of every marketing effort. We design and build sites that look premium and turn visitors into customers.',
    outcomes: ['Modern, responsive design', 'Fast loading and SEO-ready', 'Built to convert visitors'],
  },
  {
    id: 'paid-advertising',
    title: 'Paid Advertising',
    icon: 'target' as const,
    description:
      'Reach the right people at the right moment. We plan, launch, and continuously optimize paid campaigns across search and social to maximize every dollar of your budget.',
    outcomes: ['Precise audience targeting', 'Continuous campaign optimization', 'Transparent performance focus'],
  },
] as const;

export type ServiceId = (typeof SERVICES)[number]['id'];

export const ICON_MAP: Record<string, LucideIcon> = {
  search: Search,
  megaphone: Megaphone,
  'pen-tool': PenTool,
  globe: Globe,
  target: Target,
};

export function serviceTitle(id: string): string {
  return SERVICES.find((s) => s.id === id)?.title ?? id;
}
