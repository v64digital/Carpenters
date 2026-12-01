import { SectionHeading } from '../components/ui/SectionHeading';

export function TermsPage() {
  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Legal"
            title="Terms of use"
            description="Template for owner and legal review. Not a substitute for professional legal advice."
          />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <p className="badge-draft">Owner / legal review required</p>

          <h2>Website use</h2>
          <p>
            This website provides general information about Excellent Carpenters and a way to
            prepare an enquiry. Content is for information only and does not constitute a binding
            offer, warranty, or professional advice.
          </p>

          <h2>Estimates and enquiries</h2>
          <p>
            Submitting or preparing an estimate request does not create a contract. Any agreement
            for work is formed separately under terms confirmed between the parties.
          </p>

          <h2>Accuracy</h2>
          <p>
            We aim to keep information accurate, but service availability, processes, and contact
            details may change. Unconfirmed business details are clearly marked on the site.
          </p>

          <h2>Governing details</h2>
          <p>
            Jurisdiction, limitation of liability, and formal terms of trade will be added once the
            owner provides legal entity and contractual details.
          </p>
        </div>
      </section>
    </>
  );
}
