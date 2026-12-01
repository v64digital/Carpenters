import { getProjectBySlug } from '../data/projects';
import { Link } from '../hooks/RouterContext';
import { Button } from '../components/ui/Button';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = getProjectBySlug(slug);

  if (!project) {
    return (
      <section className="section">
        <div className="container container--narrow">
          <div className="empty-state">
            <h1>Project not found</h1>
            <p>This project is not published or does not exist.</p>
            <div style={{ marginTop: 'var(--space-5)' }}>
              <Button to="/projects" variant="primary">
                Back to projects
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumbs">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li className="breadcrumbs__sep">/</li>
            <li>
              <Link to="/projects">Projects</Link>
            </li>
            <li className="breadcrumbs__sep">/</li>
            <li aria-current="page">{project.title}</li>
          </ol>
        </nav>
        <h1>{project.title}</h1>
        <p>{project.summary}</p>
      </div>
    </section>
  );
}
