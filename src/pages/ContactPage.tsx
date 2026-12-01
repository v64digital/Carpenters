import { business } from '../config/business';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

export function ContactPage() {
  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Contact"
            title="Get in touch"
            description="Reach Excellent Carpenters by phone or WhatsApp, or start an estimate request online."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gap: 'var(--space-8)',
              gridTemplateColumns: '1fr',
            }}
            className="contact-grid"
          >
            <div className="glass--card" style={{ padding: 'var(--space-8)', borderRadius: 'var(--radius-xl)' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-6)' }}>
                Direct contact
              </h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
                <li>
                  <a
                    href={business.phoneHref}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit' }}
                  >
                    <span className="service-card__icon" style={{ margin: 0 }}>
                      <Icon name="phone" size={20} />
                    </span>
                    <span>
                      <strong style={{ display: 'block' }}>Phone</strong>
                      <span style={{ color: 'var(--color-blue)' }}>{business.phoneDisplay}</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={business.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit' }}
                  >
                    <span className="service-card__icon" style={{ margin: 0 }}>
                      <Icon name="whatsapp" size={20} />
                    </span>
                    <span>
                      <strong style={{ display: 'block' }}>WhatsApp</strong>
                      <span style={{ color: 'var(--color-blue)' }}>Chat on WhatsApp</span>
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${business.email}`}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit' }}
                  >
                    <span className="service-card__icon" style={{ margin: 0 }}>
                      <Icon name="mail" size={20} />
                    </span>
                    <span>
                      <strong style={{ display: 'block' }}>Email</strong>
                      <span style={{ color: 'var(--color-blue)' }}>{business.email}</span>
                    </span>
                  </a>
                </li>
              </ul>
              {!business.address && (
                <p style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--text-muted-on-light)' }}>
                  Physical address and map will appear when confirmed by the owner.
                </p>
              )}
            </div>

            <div className="glass--card" style={{ padding: 'var(--space-8)', borderRadius: 'var(--radius-xl)' }}>
              <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-3)' }}>
                Request an estimate
              </h2>
              <p style={{ color: 'var(--text-muted-on-light)', marginBottom: 'var(--space-6)' }}>
                Use the guided estimate form to describe your project. You can review everything
                before choosing how to send it (WhatsApp or copy summary).
              </p>
              <Button to="/request-estimate" variant="primary" size="lg">
                Start estimate request
              </Button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (min-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </>
  );
}
