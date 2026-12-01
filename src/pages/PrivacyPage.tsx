import { SectionHeading } from '../components/ui/SectionHeading';

export function PrivacyPage() {
  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Legal"
            title="Privacy policy"
            description="Template for owner and legal review. This is not legal advice and does not claim compliance."
          />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <p className="badge-draft">Owner / legal review required before relying on this content</p>

          <h2>Overview</h2>
          <p>
            Excellent Carpenters operates this website as a frontend information and enquiry
            resource. This template describes general principles only. Registered entity details,
            data controller identity, retention periods, and processor lists must be completed by
            the owner with legal advice.
          </p>

          <h2>Information you may share</h2>
          <p>
            If you use the estimate request flow, the details you enter stay in your browser until
            you choose to send them (for example via WhatsApp). This site does not currently submit
            form data to a server or store personal information in analytics systems configured by
            the owner.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions, contact the business using the phone or WhatsApp number published
            on this site. A dedicated privacy email will be listed once confirmed.
          </p>

          <h2>Updates</h2>
          <p>
            This page will be updated when the owner finalises legal entity information, any
            analytics tools, or form backend integrations.
          </p>
        </div>
      </section>
    </>
  );
}
