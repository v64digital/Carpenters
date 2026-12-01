import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';

const steps = [
  {
    title: 'Initial enquiry',
    desc: 'You reach out by phone, WhatsApp, or the estimate form. Share a short description of the work and any photos if available.',
  },
  {
    title: 'Project discussion',
    desc: 'We talk through goals, constraints, access, materials preferences, and timing so the scope is understood.',
  },
  {
    title: 'Scope definition',
    desc: 'The work is outlined in clear terms—what is included, what is excluded, and any assumptions that affect cost or schedule.',
  },
  {
    title: 'Estimate and planning',
    desc: 'An estimate discussion based on the agreed scope. Details such as deposits or payment stages are confirmed by the owner case by case.',
  },
  {
    title: 'Scheduling and preparation',
    desc: 'Once moving forward, a practical schedule is agreed. You may be asked to prepare access or make decisions on finishes.',
  },
  {
    title: 'Work phase',
    desc: 'Work proceeds with communication at key points. Questions and changes are handled through the agreed contact method.',
  },
  {
    title: 'Review and handover',
    desc: 'A final walk-through of the completed scope, with any agreed adjustments, before the project is closed.',
  },
];

export function ProcessPage() {
  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Process"
            title="How we work together"
            description="A proposed workflow for owner confirmation. Response times, deposits, and guarantees are discussed individually and are not promised here."
          />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="process-steps">
            {steps.map((step) => (
              <div key={step.title} className="process-step">
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'var(--space-12)' }} className="glass--card">
            <div style={{ padding: 'var(--space-8)' }}>
              <h2>What helps produce a useful estimate</h2>
              <ul>
                <li>Photos of the existing space</li>
                <li>Approximate dimensions or a rough sketch</li>
                <li>Preferred materials or finish direction</li>
                <li>Timing goals (flexible, soon, or specific window)</li>
                <li>Any constraints (access, occupied space, noise sensitivity)</li>
              </ul>
              <p className="badge-draft">Owner may refine this checklist</p>
              <div style={{ marginTop: 'var(--space-6)' }}>
                <Button to="/request-estimate" variant="primary">
                  Start an estimate request
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
