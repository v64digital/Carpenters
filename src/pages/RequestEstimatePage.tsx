import { useMemo, useState } from 'react';
import { business } from '../config/business';
import { getPublicServices } from '../config/services';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Button } from '../components/ui/Button';
import { Icon } from '../components/ui/Icon';

type Timing = 'asap' | '1-3' | '3-6' | 'flexible';
type ContactMethod = 'phone' | 'whatsapp' | 'either';

interface FormState {
  serviceSlug: string;
  otherService: string;
  description: string;
  timing: Timing | '';
  name: string;
  phone: string;
  email: string;
  location: string;
  preferredContact: ContactMethod | '';
  consent: boolean;
}

const initial: FormState = {
  serviceSlug: '',
  otherService: '',
  description: '',
  timing: '',
  name: '',
  phone: '',
  email: '',
  location: '',
  preferredContact: '',
  consent: false,
};

const steps = ['Project type', 'Details', 'Timing', 'Contact', 'Review'];

export function RequestEstimatePage() {
  const services = getPublicServices();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const serviceLabel = useMemo(() => {
    if (form.serviceSlug === 'other') return form.otherService || 'Other';
    return services.find((s) => s.slug === form.serviceSlug)?.title ?? form.serviceSlug;
  }, [form.serviceSlug, form.otherService, services]);

  const timingLabel: Record<Timing, string> = {
    asap: 'As soon as possible',
    '1-3': 'Within 1–3 months',
    '3-6': 'Within 3–6 months',
    flexible: 'Flexible / exploring',
  };

  const validateStep = (): boolean => {
    const e: Record<string, string> = {};
    if (step === 0) {
      if (!form.serviceSlug) e.serviceSlug = 'Select a project type';
      if (form.serviceSlug === 'other' && !form.otherService.trim()) {
        e.otherService = 'Please describe the service';
      }
    }
    if (step === 1) {
      if (!form.description.trim() || form.description.trim().length < 10) {
        e.description = 'Please add a short project description (at least a few sentences)';
      }
    }
    if (step === 2) {
      if (!form.timing) e.timing = 'Select a timing preference';
    }
    if (step === 3) {
      if (!form.name.trim()) e.name = 'Name is required';
      if (!form.phone.trim()) e.phone = 'Phone is required';
      if (!form.preferredContact) e.preferredContact = 'Select a preferred contact method';
      if (!form.consent) e.consent = 'Please confirm we may contact you about this enquiry';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (validateStep()) setStep((s) => Math.min(s + 1, steps.length - 1));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const summaryText = useMemo(() => {
    return [
      `Estimate request — ${business.name}`,
      ``,
      `Service: ${serviceLabel}`,
      `Timing: ${form.timing ? timingLabel[form.timing as Timing] : '—'}`,
      ``,
      `Description:`,
      form.description,
      ``,
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      form.email ? `Email: ${form.email}` : null,
      form.location ? `Location: ${form.location}` : null,
      `Preferred contact: ${form.preferredContact || '—'}`,
    ]
      .filter(Boolean)
      .join('\n');
  }, [form, serviceLabel]);

  const whatsappUrl = useMemo(() => {
    return `${business.whatsappHref}?text=${encodeURIComponent(summaryText)}`;
  }, [summaryText]);

  const handleFinish = () => {
    setSubmitted(true);
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      alert('Summary copied to clipboard.');
    } catch {
      alert('Could not copy automatically. Please select and copy the summary text.');
    }
  };

  if (submitted) {
    return (
      <section className="section">
        <div className="container container--narrow">
          <div className="empty-state">
            <h1>Ready to send</h1>
            <p>
              This site does not submit forms to a server. Choose how you would like to send your
              enquiry. Opening WhatsApp will transfer you to the app—you must press Send yourself.
            </p>
            <div
              style={{
                marginTop: 'var(--space-6)',
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-3)',
                alignItems: 'center',
              }}
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--lg"
              >
                <Icon name="whatsapp" size={18} />
                Open WhatsApp with message
              </a>
              <Button type="button" variant="secondary" onClick={copySummary}>
                Copy summary
              </Button>
              <a href={business.phoneHref} className="btn btn--outline">
                <Icon name="phone" size={16} />
                Call {business.phoneDisplay}
              </a>
            </div>
            <pre
              style={{
                marginTop: 'var(--space-8)',
                textAlign: 'left',
                fontSize: 'var(--text-sm)',
                background: 'var(--surface-light)',
                padding: 'var(--space-4)',
                borderRadius: 'var(--radius-md)',
                whiteSpace: 'pre-wrap',
                maxHeight: '16rem',
                overflow: 'auto',
              }}
            >
              {summaryText}
            </pre>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="section section--dark" style={{ paddingTop: 'clamp(3rem, 7vw, 4.5rem)' }}>
        <div className="container">
          <SectionHeading
            as="h1"
            eyebrow="Estimate"
            title="Request an estimate"
            description="A short multi-step form. Nothing is sent to a server—you choose how to hand off the details at the end."
          />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          
          <div
            role="status"
            aria-live="polite"
            style={{
              marginBottom: 'var(--space-8)',
              fontSize: 'var(--text-sm)',
              color: 'var(--text-muted-on-light)',
            }}
          >
            Step {step + 1} of {steps.length}: <strong>{steps[step]}</strong>
          </div>

          <div className="glass--card" style={{ padding: 'var(--space-8)', borderRadius: 'var(--radius-xl)' }}>
            {step === 0 && (
              <>
                <div className="form-field">
                  <label htmlFor="service">Project / service type</label>
                  <select
                    id="service"
                    value={form.serviceSlug}
                    onChange={(e) => update('serviceSlug', e.target.value)}
                  >
                    <option value="">Select…</option>
                    {services.map((s) => (
                      <option key={s.slug} value={s.slug}>
                        {s.title}
                      </option>
                    ))}
                    <option value="other">Other / not listed</option>
                  </select>
                  {errors.serviceSlug && <span className="form-field__error">{errors.serviceSlug}</span>}
                </div>
                {form.serviceSlug === 'other' && (
                  <div className="form-field">
                    <label htmlFor="otherService">Describe the service</label>
                    <input
                      id="otherService"
                      value={form.otherService}
                      onChange={(e) => update('otherService', e.target.value)}
                    />
                    {errors.otherService && (
                      <span className="form-field__error">{errors.otherService}</span>
                    )}
                  </div>
                )}
              </>
            )}

            {step === 1 && (
              <div className="form-field">
                <label htmlFor="description">Project description</label>
                <textarea
                  id="description"
                  rows={6}
                  value={form.description}
                  onChange={(e) => update('description', e.target.value)}
                  placeholder="What work are you considering? Any dimensions, materials, or constraints?"
                />
                {errors.description && <span className="form-field__error">{errors.description}</span>}
              </div>
            )}

            {step === 2 && (
              <div className="form-field">
                <label>Preferred timing</label>
                {(Object.keys(timingLabel) as Timing[]).map((t) => (
                  <label key={t} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 400 }}>
                    <input
                      type="radio"
                      name="timing"
                      checked={form.timing === t}
                      onChange={() => update('timing', t)}
                    />
                    {timingLabel[t]}
                  </label>
                ))}
                {errors.timing && <span className="form-field__error">{errors.timing}</span>}
              </div>
            )}

            {step === 3 && (
              <>
                <div className="form-field">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    autoComplete="name"
                  />
                  {errors.name && <span className="form-field__error">{errors.name}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="phone">Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update('phone', e.target.value)}
                    autoComplete="tel"
                  />
                  {errors.phone && <span className="form-field__error">{errors.phone}</span>}
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email (optional)</label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    autoComplete="email"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="location">Project location (optional)</label>
                  <input
                    id="location"
                    value={form.location}
                    onChange={(e) => update('location', e.target.value)}
                  />
                  <span className="form-field__hint">Not stored; only included in the summary you send.</span>
                </div>
                <div className="form-field">
                  <label>Preferred contact method</label>
                  {(
                    [
                      ['phone', 'Phone'],
                      ['whatsapp', 'WhatsApp'],
                      ['either', 'Either'],
                    ] as [ContactMethod, string][]
                  ).map(([val, label]) => (
                    <label key={val} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 400 }}>
                      <input
                        type="radio"
                        name="preferredContact"
                        checked={form.preferredContact === val}
                        onChange={() => update('preferredContact', val)}
                      />
                      {label}
                    </label>
                  ))}
                  {errors.preferredContact && (
                    <span className="form-field__error">{errors.preferredContact}</span>
                  )}
                </div>
                <div className="form-field">
                  <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontWeight: 400 }}>
                    <input
                      type="checkbox"
                      checked={form.consent}
                      onChange={(e) => update('consent', e.target.checked)}
                      style={{ marginTop: '0.2rem' }}
                    />
                    <span>I agree to be contacted about this enquiry using the details I provided.</span>
                  </label>
                  {errors.consent && <span className="form-field__error">{errors.consent}</span>}
                </div>
              </>
            )}

            {step === 4 && (
              <div>
                <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: 'var(--space-4)' }}>Review</h2>
                <dl style={{ display: 'grid', gap: 'var(--space-3)', fontSize: 'var(--text-sm)' }}>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Service</dt>
                    <dd style={{ margin: 0 }}>{serviceLabel}</dd>
                  </div>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Timing</dt>
                    <dd style={{ margin: 0 }}>
                      {form.timing ? timingLabel[form.timing as Timing] : '—'}
                    </dd>
                  </div>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Description</dt>
                    <dd style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{form.description}</dd>
                  </div>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Name</dt>
                    <dd style={{ margin: 0 }}>{form.name}</dd>
                  </div>
                  <div>
                    <dt style={{ fontWeight: 600 }}>Phone</dt>
                    <dd style={{ margin: 0 }}>{form.phone}</dd>
                  </div>
                  {form.email && (
                    <div>
                      <dt style={{ fontWeight: 600 }}>Email</dt>
                      <dd style={{ margin: 0 }}>{form.email}</dd>
                    </div>
                  )}
                  {form.location && (
                    <div>
                      <dt style={{ fontWeight: 600 }}>Location</dt>
                      <dd style={{ margin: 0 }}>{form.location}</dd>
                    </div>
                  )}
                  <div>
                    <dt style={{ fontWeight: 600 }}>Preferred contact</dt>
                    <dd style={{ margin: 0 }}>{form.preferredContact}</dd>
                  </div>
                </dl>
                <p style={{ marginTop: 'var(--space-6)', fontSize: 'var(--text-sm)', color: 'var(--text-muted-on-light)' }}>
                  No data is uploaded. On the next screen you can open WhatsApp with this summary
                  prefilled, or copy it to send another way.
                </p>
              </div>
            )}

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: 'var(--space-3)',
                marginTop: 'var(--space-8)',
                flexWrap: 'wrap',
              }}
            >
              <Button type="button" variant="ghost" onClick={back} disabled={step === 0}>
                Back
              </Button>
              {step < steps.length - 1 ? (
                <Button type="button" variant="primary" onClick={next}>
                  Continue
                </Button>
              ) : (
                <Button type="button" variant="primary" onClick={handleFinish}>
                  Finish & choose send method
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
