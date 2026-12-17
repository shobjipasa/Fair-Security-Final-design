import { useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { PageHeader } from '../components/Bits';
import { MailIcon, PhoneIcon, PinIcon } from '../components/Icons';
import { company, districtsByDivision, mapsLink, offices, pageImages, services } from '../data/content';
import { EASE_OUT, useTitle } from '../lib/motion';

type Errors = Partial<Record<'name' | 'phone' | 'district' | 'service' | 'email' | 'count', string>>;

/** The request form. No endpoint exists yet, so it validates and says plainly that nothing was sent. */
function RequestForm() {
  const [params] = useSearchParams();
  const preset = services.some((s) => s.slug === params.get('service')) ? params.get('service')! : '';
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'busy' | 'offline'>('idle');
  const formRef = useRef<HTMLFormElement>(null);

  const validate = (f: FormData): Errors => {
    const e: Errors = {};
    if (!String(f.get('name') ?? '').trim()) e.name = 'Enter your name so the duty officer knows who to ask for.';
    const phone = String(f.get('phone') ?? '').replace(/[\s-]/g, '');
    if (!phone) e.phone = 'Enter a phone number. We confirm every request by phone.';
    else if (!/^(\+?880)?0?1\d{9}$/.test(phone)) e.phone = 'Use a Bangladeshi mobile number, for example 01711-657247.';
    const email = String(f.get('email') ?? '').trim();
    if (email && !/^\S+@\S+\.\S+$/.test(email)) e.email = 'Check the email address, or leave it empty.';
    if (!f.get('district')) e.district = 'Choose the district where the site is.';
    if (!f.get('service')) e.service = 'Choose a service, or pick “Not sure yet”.';
    const count = String(f.get('count') ?? '').trim();
    if (count && !/^[1-9]\d*$/.test(count)) e.count = 'Enter a whole number of people, 1 or more, or leave it empty.';
    return e;
  };

  const onSubmit = (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const e = validate(new FormData(form));
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      setStatus('idle');
      return;
    }
    // data-endpoint is empty until the backend exists; nothing is sent.
    setStatus('busy');
    window.setTimeout(() => setStatus('offline'), 600);
  };

  const field = (name: keyof Errors) => ({
    name,
    id: `f-${name}`,
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
  });

  const err = (name: keyof Errors) => (
    <p className="field-error" id={`e-${name}`} aria-live="polite">
      {errors[name] ?? ''}
    </p>
  );

  return (
    <form ref={formRef} className="request" noValidate onSubmit={onSubmit} data-endpoint="">
      <h2 className="title">Security guard request</h2>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-name">Your name</label>
          <input {...field('name')} type="text" autoComplete="name" placeholder="Rahim Uddin…" />
          {err('name')}
        </div>
        <div className="field">
          <label htmlFor="f-org">Organisation</label>
          <input id="f-org" name="organisation" type="text" autoComplete="organization" placeholder="Company or office name…" />
          <p className="field-error" />
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-phone">Phone</label>
          <input {...field('phone')} type="tel" inputMode="tel" autoComplete="tel" placeholder="01XXX-XXXXXX…" />
          {err('phone')}
        </div>
        <div className="field">
          <label htmlFor="f-email">
            Email <span className="optional">(optional)</span>
          </label>
          <input {...field('email')} type="email" inputMode="email" autoComplete="email" spellCheck={false} placeholder="you@company.com…" />
          {err('email')}
        </div>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-district">District of the site</label>
          <select {...field('district')} defaultValue="">
            <option value="" disabled>
              Choose a district
            </option>
            {Object.entries(districtsByDivision).map(([div, list]) => (
              <optgroup key={div} label={`${div} division`}>
                {list.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </optgroup>
            ))}
          </select>
          {err('district')}
        </div>
        <div className="field">
          <label htmlFor="f-service">Service</label>
          <select {...field('service')} defaultValue={preset}>
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.slug}>
                {s.name}
              </option>
            ))}
            <option value="not-sure">Not sure yet</option>
          </select>
          {err('service')}
        </div>
      </div>
      <div className="field field--narrow">
        <label htmlFor="f-count">Number of people needed</label>
        <input {...field('count')} type="number" inputMode="numeric" min={1} step={1} autoComplete="off" placeholder="4…" />
        {err('count')}
      </div>
      <div className="field">
        <label htmlFor="f-msg">About the site</label>
        <textarea id="f-msg" name="message" rows={4} autoComplete="off" placeholder="Shifts, start date, anything the team should know…" />
      </div>
      <div className="request-foot">
        <button type="submit" className="btn btn-primary" aria-busy={status === 'busy'} disabled={status === 'busy'}>
          {status === 'busy' ? 'Checking…' : 'Send request'}
        </button>
        <AnimatePresence>
          {status === 'offline' && (
            <motion.p
              role="status"
              className="request-status"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE_OUT } }}
              exit={{ opacity: 0 }}
            >
              Your details look right, but this form isn’t connected to our inbox yet, so nothing was sent. Please call{' '}
              <a href={company.phoneHref}>{company.phoneDisplay}</a>.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

export default function Contact() {
  useTitle('Contact');
  return (
    <>
      <PageHeader
        title="Request guards for your site"
        lead="Tell us where and how many. The duty line is answered 24 hours a day."
        image={pageImages.contact}
        imageAlt="Fair Security guards on duty"
        aside={
          <a href={company.phoneHref} className="phone-big phone-big--night num">
            {company.phoneDisplay}
          </a>
        }
      />
      <section className="section section--tight">
        <div className="container contact-grid">
          <RequestForm />
          <aside className="contact-aside" aria-label="Contact details">
            <ul className="contact-lines">
              <li>
                <PhoneIcon />
                <a href={company.phoneHref}>{company.phoneDisplay}</a>
              </li>
              <li>
                <MailIcon />
                <a href={`mailto:${company.email}`} translate="no">
                  {company.email}
                </a>
              </li>
            </ul>
            <ul className="offices offices--stack">
              {offices.map((o) => (
                <li key={o.name}>
                  <h3>
                    <PinIcon /> {o.name}
                  </h3>
                  <p>{o.detail}</p>
                  <a href={mapsLink(o.query)} target="_blank" rel="noreferrer" className="text-link" aria-label={`${o.name} on Google Maps`}>
                    Show on map
                  </a>
                </li>
              ))}
            </ul>
            <iframe
              className="map-embed"
              title="Map of the head office in Uttara, Dhaka"
              src="https://www.google.com/maps?q=Priyanka+City+Sector+12+Uttara+Dhaka&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </aside>
        </div>
      </section>
    </>
  );
}
