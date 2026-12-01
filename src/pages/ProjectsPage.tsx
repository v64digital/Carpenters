import { getPublishedProjects } from '../data/projects';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export function ProjectsPage() {
  const projects = getPublishedProjects();

  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Projects"
            title="Project portfolio"
            description="Real project photography and case details will be published here once approved by the owner."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {projects.length === 0 ? (
            <div className="empty-state">
              <h3>Portfolio coming soon</h3>
              <p>
                We do not publish sample or fictional projects. When the owner supplies approved
                photos and descriptions, they will appear in a filterable gallery here.
              </p>
              <div style={{ marginTop: 'var(--space-5)' }}>
                <Button to="/request-estimate" variant="primary">
                  Request an estimate
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid-services">
              
            </div>
          )}
        </div>
      </section>
    </>
  );
}
