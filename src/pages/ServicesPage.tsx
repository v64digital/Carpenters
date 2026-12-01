import { getPublicServices, categoryLabels, type ServiceCategory } from '../config/services';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ServiceCard } from '../components/cards/ServiceCard';
import { Button } from '../components/ui/Button';

export function ServicesPage() {
  const services = getPublicServices();
  const categories = Array.from(new Set(services.map((s) => s.category))) as ServiceCategory[];

  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Services"
            title="Carpentry and construction services"
            description="Browse the catalogue of proposed services. Final offerings are confirmed with the owner; contact us to discuss your specific project."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {services.length === 0 ? (
            <div className="empty-state">
              <h3>Service catalogue being confirmed</h3>
              <p>
                We are finalising which services are actively offered. Please call or message on
                WhatsApp to discuss your project.
              </p>
              <div style={{ marginTop: 'var(--space-5)' }}>
                <Button to="/contact" variant="primary">
                  Contact us
                </Button>
              </div>
            </div>
          ) : (
            categories.map((cat) => {
              const items = services.filter((s) => s.category === cat);
              return (
                <div key={cat} style={{ marginBottom: 'var(--space-12)' }}>
                  <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-6)' }}>
                    {categoryLabels[cat]}
                  </h2>
                  <div className="grid-services">
                    {items.map((s) => (
                      <ServiceCard key={s.slug} service={s} />
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </>
  );
}
