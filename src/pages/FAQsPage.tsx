import { generalFaqs } from '../data/faqs';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';

export function FAQsPage() {
  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="FAQs"
            title="Frequently asked questions"
            description="Practical answers to help you prepare. Answers that depend on business policy remain marked for owner review."
          />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <Accordion items={generalFaqs} />
          <div
            style={{
              marginTop: 'var(--space-10)',
              textAlign: 'center',
            }}
          >
            <p style={{ color: 'var(--text-muted-on-light)', marginBottom: 'var(--space-4)' }}>
              Still have a question?
            </p>
            <Button to="/contact" variant="primary">
              Contact us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
