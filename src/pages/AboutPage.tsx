import { business } from '../config/business';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

export function AboutPage() {
  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="About"
            title="Excellent Carpenters"
            description="A carpentry and construction team focused on careful work, clear communication, and practical results."
          />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <h2>Our story</h2>
          <p>
            The full company story, founding details, and background will be published once
            confirmed by the owner. Until then, this page outlines the principles that guide how
            we work with clients.
          </p>
          <p className="badge-draft" style={{ marginBottom: 'var(--space-6)' }}>
            Owner review required
          </p>

          <h2>Mission</h2>
          <p>
            Deliver carpentry and construction work that is well planned, clearly communicated, and
            carefully executed—so clients can make confident decisions throughout the project.
          </p>

          <h2>Values</h2>
          <ul>
            <li>
              <strong>Workmanship</strong> — Detail and durability matter at every stage.
            </li>
            <li>
              <strong>Communication</strong> — Clients should never be left guessing about progress
              or next steps.
            </li>
            <li>
              <strong>Planning</strong> — Good outcomes start with clear scope and realistic
              sequencing.
            </li>
            <li>
              <strong>Respect</strong> — For the property, the people in it, and the time they give
              to the project.
            </li>
          </ul>

          <h2>Approach to craftsmanship</h2>
          <p>
            We treat each project as a sequence of decisions—materials, methods, timing, and
            finishes—made with the client’s priorities in mind. Draft process details are available
            on the Process page and will be refined with owner confirmation.
          </p>

          <h2>Team</h2>
          <div className="empty-state" style={{ marginTop: 'var(--space-4)' }}>
            <h3>Team profiles pending</h3>
            <p>
              Names, roles, and photographs will appear here when the owner supplies approved
              content.
            </p>
          </div>

          <div
            style={{
              marginTop: 'var(--space-10)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: 'var(--space-3)',
            }}
          >
            <Button to="/services" variant="primary">
              Explore services
            </Button>
            <Button to="/request-estimate" variant="secondary">
              Request an estimate
            </Button>
            <a href={business.phoneHref} className="btn btn--outline">
              <Icon name="phone" size={16} />
              {business.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
