import { business } from '../config/business';
import { getPublicServices } from '../config/services';
import { generalFaqs } from '../data/faqs';
import { ServiceCard } from '../components/cards/ServiceCard';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Accordion } from '../components/ui/Accordion';
import { Icon } from '../components/ui/Icon';

const processPreview = [
  { title: 'Enquiry', desc: 'Share your project goals by phone, WhatsApp, or the estimate form.' },
  { title: 'Discussion', desc: 'We talk through scope, constraints, and what success looks like.' },
  { title: 'Scope & estimate', desc: 'A clear outline of the work and a practical estimate discussion.' },
  { title: 'Scheduling', desc: 'Agree timing based on scope, materials, and availability.' },
  { title: 'Work & handover', desc: 'Careful execution with communication through to completion.' },
];

const values = [
  { title: 'Workmanship', desc: 'Attention to detail at every stage of the build.' },
  { title: 'Communication', desc: 'Clear updates so you always know where things stand.' },
  { title: 'Planning', desc: 'Thoughtful sequencing that respects your space and time.' },
  { title: 'Care', desc: 'Respect for the property and the people living or working in it.' },
];

export function HomePage() {
  const services = getPublicServices().slice(0, 6);
  const faqPreview = generalFaqs.slice(0, 4);

  return (
    <>
      
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 8vw, 5.5rem)' }}>
        <div className="container container--wide">
          <div
            style={{
              display: 'grid',
              gap: 'var(--space-10)',
              alignItems: 'center',
              gridTemplateColumns: '1fr',
            }}
            className="hero-grid"
          >
            <div>
              <p
                style={{
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--color-sky)',
                  marginBottom: 'var(--space-4)',
                }}
              >
                Carpentry & construction
              </p>
              <h1 style={{ color: 'var(--text-on-dark)', marginBottom: 'var(--space-5)' }}>
                Craftsmanship you can plan around
              </h1>
              <p
                style={{
                  fontSize: 'var(--text-lg)',
                  color: 'var(--text-muted-on-dark)',
                  maxWidth: '38ch',
                  marginBottom: 'var(--space-8)',
                }}
              >
                Excellent Carpenters delivers careful carpentry and construction work with clear
                communication from first conversation to handover.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
                <Button to="/request-estimate" variant="primary" size="lg">
                  Request an Estimate
                </Button>
                <Button to="/services" variant="on-dark" size="lg">
                  Explore Services
                </Button>
              </div>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 'var(--space-5)',
                  marginTop: 'var(--space-8)',
                }}
              >
                <a
                  href={business.phoneHref}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--color-ice)',
                    textDecoration: 'none',
                    fontWeight: 500,
                  }}
                >
                  <Icon name="phone" size={18} />
                  {business.phoneDisplay}
                </a>
                <a
                  href={business.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: 'var(--color-ice)',
                    textDecoration: 'none',
                    fontWeight: 500,
                  }}
                >
                  <Icon name="whatsapp" size={18} />
                  WhatsApp
                </a>
              </div>
            </div>
            <img
              className="site-photo site-photo--wide"
              src={business.images.hero}
              alt="Carpentry project in progress"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Services"
            title="What we can help with"
            description="A selection of carpentry and construction services. The full catalogue is confirmed with the owner before publication of final offerings."
          />
          {services.length === 0 ? (
            <div className="empty-state">
              <h3>Services catalogue in review</h3>
              <p>
                We are confirming the exact services offered. Call or message us to discuss your
                project in the meantime.
              </p>
              <div style={{ marginTop: 'var(--space-5)' }}>
                <Button to="/contact" variant="primary">
                  Contact us
                </Button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid-services">
                {services.map((s) => (
                  <ServiceCard key={s.slug} service={s} />
                ))}
              </div>
              <div style={{ marginTop: 'var(--space-8)', textAlign: 'center' }}>
                <Button to="/services" variant="outline">
                  View all services
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      
      <section className="section section--ice">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gap: 'var(--space-10)',
              alignItems: 'center',
              gridTemplateColumns: '1fr',
            }}
          >
            <div>
              <SectionHeading
                eyebrow="About"
                title="Built on careful work and clear communication"
                description="Excellent Carpenters is a carpentry and construction team focused on practical results and respectful project delivery. Our full company story will be published once confirmed by the owner."
              />
              <Button to="/about" variant="secondary">
                About Excellent Carpenters
              </Button>
            </div>
            <img
              className="site-photo"
              src={business.images.team}
              alt="Carpenters working in a workshop"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Approach"
            title="Why work with us"
            description="These values guide how we plan and deliver projects. Final wording is subject to owner review."
          />
          <div className="grid-values">
            {values.map((v) => (
              <div key={v.title} className="glass--card" style={{ padding: 'var(--space-6)', borderRadius: 'var(--radius-xl)' }}>
                <h3 style={{ fontSize: 'var(--text-lg)', marginBottom: 'var(--space-2)' }}>{v.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted-on-light)', fontSize: 'var(--text-sm)' }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="Process"
            title="How a project typically moves forward"
            description="A proposed workflow for owner confirmation. Timelines and deposit details are discussed case by case."
          />
          <div className="process-steps">
            {processPreview.map((step) => (
              <div key={step.title} className="process-step">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 'var(--space-8)' }}>
            <Button to="/process" variant="on-dark">
              See the full process
            </Button>
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Projects"
            title="Selected work"
            description="Project photography and case details will appear here once the owner supplies approved images and descriptions."
          />
          <div className="empty-state">
            <h3>Portfolio coming soon</h3>
            <p>
              We are preparing real project photos and summaries. In the meantime, reach out to
              discuss similar work.
            </p>
            <div style={{ marginTop: 'var(--space-5)' }}>
              <Button to="/projects" variant="outline">
                View projects page
              </Button>
            </div>
          </div>
        </div>
      </section>

      
      <section className="section section--ice">
        <div className="container container--narrow">
          <SectionHeading
            eyebrow="FAQs"
            title="Common questions"
            description="Straightforward answers to help you prepare. Policy-specific answers are marked for owner confirmation."
          />
          <Accordion items={faqPreview} />
          <div style={{ marginTop: 'var(--space-6)', textAlign: 'center' }}>
            <Button to="/faqs" variant="secondary">
              All FAQs
            </Button>
          </div>
        </div>
      </section>

      
      <section className="section section--dark">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ color: 'var(--text-on-dark)', marginBottom: 'var(--space-4)' }}>
            Ready to talk about your project?
          </h2>
          <p
            style={{
              color: 'var(--text-muted-on-dark)',
              maxWidth: '36ch',
              marginInline: 'auto',
              marginBottom: 'var(--space-8)',
            }}
          >
            Request an estimate online or reach us directly by phone or WhatsApp.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-3)', justifyContent: 'center' }}>
            <Button to="/request-estimate" variant="primary" size="lg">
              Request an Estimate
            </Button>
            <a href={business.phoneHref} className="btn btn--on-dark btn--lg">
              <Icon name="phone" size={18} />
              Call now
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @media (min-width: 900px) {
          .hero-grid {
            grid-template-columns: 1.1fr 0.9fr !important;
          }
        }
      `}</style>
    </>
  );
}
