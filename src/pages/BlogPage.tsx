import { getPublishedArticles } from '../data/articles';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

export function BlogPage() {
  const articles = getPublishedArticles();

  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Insights"
            title="Blog"
            description="Articles and practical notes will appear here once content is approved by the owner. No draft posts are published as live content."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          {articles.length === 0 ? (
            <div className="empty-state">
              <h3>No published articles yet</h3>
              <p>
                Editorial content is prepared offline and only published after owner review. Check
                back later, or contact us with a project question.
              </p>
              <div style={{ marginTop: 'var(--space-5)' }}>
                <Button to="/contact" variant="primary">
                  Contact
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}
