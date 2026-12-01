import { Button } from '../components/ui/Button';

export function NotFoundPage() {
  return (
    <section className="section">
      <div className="container container--narrow">
        <div className="empty-state">
          <h1>Page not found</h1>
          <p>The page you requested does not exist or has moved.</p>
          <div style={{ marginTop: 'var(--space-5)', display: 'flex', gap: 'var(--space-3)', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button to="/" variant="primary">
              Go home
            </Button>
            <Button to="/services" variant="secondary">
              Services
            </Button>
            <Button to="/contact" variant="outline">
              Contact
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
