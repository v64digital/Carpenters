

export const business = {
  name: 'Excellent Carpenters',
  tagline: 'Precision craftsmanship for homes and commercial spaces',
  phoneDisplay: '+1 825-394-2382',
  phoneHref: 'tel:+18253942382',
  whatsappDisplay: '+2348071038973',
  whatsappHref: 'https://wa.me/2348071038973',
  email: 'info@v64digital.com' as string,
  address: '' as string,
  serviceAreas: [] as string[],
  socialLinks: [
    { label: 'TikTok', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'Facebook', href: 'https://www.facebook.com/V64digital' },
    { label: 'YouTube', href: 'https://www.youtube.com/@V64digital' },
    { label: 'Instagram', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'LinkedIn', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'X', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'Pinterest', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'Threads', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'Telegram', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'Reddit', href: 'https://www.tiktok.com/@V64digital' },
    { label: 'Snapchat', href: 'https://www.tiktok.com/@V64digital' },
  ] as { label: string; href: string }[],
  developer: {
    name: 'V64 Digital',
    domain: 'V64Digital.com',
    url: 'https://v64digital.com',
    image: '/images/v64-digital.jpg',
  },
  images: {
    hero: '/images/carpentry-hero.jpg',
    team: '/images/carpentry-team.jpg',
    craftsmanship: '/images/carpentry-craftsmanship.jpg',
    service: '/images/carpentry-service.jpg',
  },
  openingHours: '' as string,
  copyrightYear: new Date().getFullYear(),
} as const;

export type BusinessConfig = typeof business;
