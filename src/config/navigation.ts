import { categoryLabels, getPublicServices, type ServiceCategory } from './services';

export interface NavItem {
  label: string;
  path: string;
}

export const mainNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Process', path: '/process' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

export const footerNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Process', path: '/process' },
  { label: 'FAQs', path: '/faqs' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
  { label: 'Request Estimate', path: '/request-estimate' },
];

export const legalNav: NavItem[] = [
  { label: 'Privacy', path: '/privacy' },
  { label: 'Terms', path: '/terms' },
];


export function getServiceNavGroups(): { category: ServiceCategory; label: string; items: { title: string; path: string }[] }[] {
  const publicServices = getPublicServices();
  const groups: Record<ServiceCategory, { title: string; path: string }[]> = {
    'carpentry-installation': [],
    'renovation-interiors': [],
    'construction-structural': [],
    outdoor: [],
  };

  for (const s of publicServices) {
    groups[s.category].push({ title: s.title, path: `/services/${s.slug}` });
  }

  return (Object.keys(groups) as ServiceCategory[])
    .map((category) => ({
      category,
      label: categoryLabels[category],
      items: groups[category],
    }))
    .filter((g) => g.items.length > 0);
}
