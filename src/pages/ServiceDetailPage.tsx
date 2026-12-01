import { business } from '../config/business';
import { getServiceBySlug, getRelatedServices } from '../config/services';
import { Link } from '../hooks/RouterContext';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Accordion } from '../components/ui/Accordion';
import { ServiceCard } from '../components/cards/ServiceCard';
import { Icon } from '../components/ui/Icon';

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);

  if (!service || !service.enabled || !service.ownerConfirmed) {
    return (
      <section className="section">
        <div className="container container--narrow">
          <div className="empty-state">
            <h1>Service not available</h1>
            <p>
              This service is not currently listed, or is still under owner review. Browse the
              services catalogue or contact us directly.
            </p>
            <div style={{ marginTop: 'var(--space-5)', display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button to="/services" variant="primary">
                All services
              </Button>
              <Button to="/contact" variant="secondary">
                Contact
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const related = getRelatedServices(service.relatedSlugs).filter(
    (s) => s.slug !== service.slug && s.ownerConfirmed
  );

  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumbs" style={{ color: 'var(--text-muted-on-dark)' }}>
              <li>
                <Link to="/" style={{ color: 'var(--color-sky)' }}>
                  Home
                </Link>
              </li>
              <li className="breadcrumbs__sep">/</li>
              <li>
                <Link to="/services" style={{ color: 'var(--color-sky)' }}>
                  Services
                </Link>
              </li>
              <li className="breadcrumbs__sep">/</li>
              <li aria-current="page">{service.title}</li>
            </ol>
          </nav>
          <SectionHeading as="h1" title={service.title} description={service.shortDescription} />
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
            <Button to="/request-estimate" variant="primary">
              Request an estimate
            </Button>
            <a href={business.phoneHref} className="btn btn--on-dark">
              <Icon name="phone" size={16} />
              Call
            </a>
            <a
              href={business.whatsappHref}
              className="btn btn--on-dark"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" size={16} />
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gap: 'var(--space-10)',
              gridTemplateColumns: '1fr',
            }}
          >
            <div>
              <h2>Overview</h2>
              <p>{service.fullDescription}</p>
              <p className="badge-draft">Owner-review content</p>

              {service.includes.length > 0 && (
                <>
                  <h2 style={{ marginTop: 'var(--space-8)' }}>What this may include</h2>
                  <ul>
                    {service.includes.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {service.considerations.length > 0 && (
                <>
                  <h2 style={{ marginTop: 'var(--space-8)' }}>Typical considerations</h2>
                  <ul>
                    {service.considerations.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </>
              )}

              {service.processSteps.length > 0 && (
                <>
                  <h2 style={{ marginTop: 'var(--space-8)' }}>How we approach it</h2>
                  <ol>
                    {service.processSteps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </>
              )}
            </div>

            <img
              className="site-photo"
              src={business.images.service}
              alt={`${service.title} carpentry work`}
              loading="lazy"
            />
          </div>

          {service.faqs.length > 0 && (
            <div style={{ marginTop: 'var(--space-12)', maxWidth: '42rem' }}>
              <h2>FAQs</h2>
              <Accordion
                items={service.faqs.map((f, i) => ({
                  id: `${service.slug}-faq-${i}`,
                  question: f.question,
                  answer: f.answer,
                }))}
              />
            </div>
          )}

          {related.length > 0 && (
            <div style={{ marginTop: 'var(--space-12)' }}>
              <h2 style={{ marginBottom: 'var(--space-6)' }}>Related services</h2>
              <div className="grid-services">
                {related.slice(0, 3).map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
            </div>
          )}

          <div
            className="glass--card"
            style={{
              marginTop: 'var(--space-12)',
              padding: 'var(--space-8)',
              textAlign: 'center',
              borderRadius: 'var(--radius-xl)',
            }}
          >
            <h2 style={{ marginBottom: 'var(--space-3)' }}>Discuss this service</h2>
            <p style={{ color: 'var(--text-muted-on-light)', marginBottom: 'var(--space-6)' }}>
              Request an estimate or contact us directly.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', justifyContent: 'center' }}>
              <Button to="/request-estimate" variant="primary">
                Request estimate
              </Button>
              <a href={business.phoneHref} className="btn btn--outline">
                {business.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
