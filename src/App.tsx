import { useEffect } from 'react';
import { RouterProvider, useRouter } from './hooks/RouterContext';
import { PageShell } from './components/layout/PageShell';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProcessPage } from './pages/ProcessPage';
import { FAQsPage } from './pages/FAQsPage';
import { BlogPage } from './pages/BlogPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { ContactPage } from './pages/ContactPage';
import { RequestEstimatePage } from './pages/RequestEstimatePage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { business } from './config/business';

function getMeta(pathname: string): { title: string; description: string } {
  const name = business.name;
  if (pathname === '/') {
    return {
      title: `${name} | Carpentry & Construction`,
      description: 'Excellent Carpenters — careful carpentry and construction with clear communication.',
    };
  }
  if (pathname === '/about') return { title: `About | ${name}`, description: 'About Excellent Carpenters and how we work.' };
  if (pathname === '/services') return { title: `Services | ${name}`, description: 'Carpentry and construction services.' };
  if (pathname.startsWith('/services/')) return { title: `Service | ${name}`, description: 'Service details from Excellent Carpenters.' };
  if (pathname === '/projects') return { title: `Projects | ${name}`, description: 'Project portfolio.' };
  if (pathname.startsWith('/projects/')) return { title: `Project | ${name}`, description: 'Project details.' };
  if (pathname === '/process') return { title: `Process | ${name}`, description: 'How projects typically move forward.' };
  if (pathname === '/faqs') return { title: `FAQs | ${name}`, description: 'Frequently asked questions.' };
  if (pathname === '/blog') return { title: `Blog | ${name}`, description: 'Insights and articles.' };
  if (pathname.startsWith('/blog/')) return { title: `Article | ${name}`, description: 'Article from Excellent Carpenters.' };
  if (pathname === '/contact') return { title: `Contact | ${name}`, description: 'Contact Excellent Carpenters.' };
  if (pathname === '/request-estimate') return { title: `Request estimate | ${name}`, description: 'Request a project estimate.' };
  if (pathname === '/privacy') return { title: `Privacy | ${name}`, description: 'Privacy policy template.' };
  if (pathname === '/terms') return { title: `Terms | ${name}`, description: 'Terms of use template.' };
  return { title: `Not found | ${name}`, description: 'Page not found.' };
}

function Routes() {
  const { match, pathname } = useRouter();

  useEffect(() => {
    const { title, description } = getMeta(pathname);
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', description);
  }, [pathname]);

  if (match('/')) return <HomePage />;
  if (match('/about')) return <AboutPage />;
  if (match('/services')) return <ServicesPage />;
  {
    const m = match('/services/:slug');
    if (m) return <ServiceDetailPage slug={m.params.slug} />;
  }
  if (match('/projects')) return <ProjectsPage />;
  {
    const m = match('/projects/:slug');
    if (m) return <ProjectDetailPage slug={m.params.slug} />;
  }
  if (match('/process')) return <ProcessPage />;
  if (match('/faqs')) return <FAQsPage />;
  if (match('/blog')) return <BlogPage />;
  {
    const m = match('/blog/:slug');
    if (m) return <BlogArticlePage slug={m.params.slug} />;
  }
  if (match('/contact')) return <ContactPage />;
  if (match('/request-estimate')) return <RequestEstimatePage />;
  if (match('/privacy')) return <PrivacyPage />;
  if (match('/terms')) return <TermsPage />;
  return <NotFoundPage />;
}

export default function App() {
  return (
    <RouterProvider>
      <PageShell>
        <Routes />
      </PageShell>
    </RouterProvider>
  );
}
