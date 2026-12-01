import { getArticleBySlug } from '../data/articles';
import { Link } from '../hooks/RouterContext';
import { Button } from '../components/ui/Button';

export function BlogArticlePage({ slug }: { slug: string }) {
  const article = getArticleBySlug(slug);

  if (!article) {
    return (
      <section className="section">
        <div className="container container--narrow">
          <div className="empty-state">
            <h1>Article not found</h1>
            <p>This article is not published or does not exist.</p>
            <div style={{ marginTop: 'var(--space-5)' }}>
              <Button to="/blog" variant="primary">
                Back to blog
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container container--narrow">
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumbs">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li className="breadcrumbs__sep">/</li>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
            <li className="breadcrumbs__sep">/</li>
            <li aria-current="page">{article.title}</li>
          </ol>
        </nav>
        <h1>{article.title}</h1>
        <div dangerouslySetInnerHTML={{ __html: article.body }} />
      </div>
    </section>
  );
}
