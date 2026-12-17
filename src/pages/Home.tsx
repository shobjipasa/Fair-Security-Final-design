import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import BdMap from '../components/BdMap';
import { LogoBelt, Reveal } from '../components/Bits';
import { ArrowIcon, PhoneIcon } from '../components/Icons';
import { company, deployment, gallery, mapsLink, offices, partners, services, totals } from '../data/content';
import { EASE_IN, EASE_OUT, fmt, useTitle } from '../lib/motion';
import { prefersReducedMotion } from '../lib/smooth';

const WORDS = ['banks.', 'factories.', 'embassies.', 'every district.'];

/** Runs through the clients once, then rests on the promise. */
function WordCycle() {
  const [i, setI] = useState(() => (prefersReducedMotion() ? WORDS.length - 1 : 0));
  useEffect(() => {
    if (i >= WORDS.length - 1) return;
    const t = window.setTimeout(() => setI((n) => n + 1), i === 0 ? 1500 : 1050);
    return () => window.clearTimeout(t);
  }, [i]);
  return (
    <span className="cycle">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={WORDS[i]}
          className="cycle-word"
          initial={{ y: '60%', opacity: 0, filter: 'blur(6px)' }}
          animate={{ y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 0.5, ease: EASE_OUT } }}
          exit={{ y: '-55%', opacity: 0, filter: 'blur(6px)', transition: { duration: 0.22, ease: EASE_IN } }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Hero() {
  return (
    <section className="hero night" aria-labelledby="hero-title">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 id="hero-title" className="display hero-title" aria-label="Trained guards for every district.">
            <span className="line" aria-hidden="true">
              <span className="line-in">Trained guards</span>
            </span>
            <span className="line" aria-hidden="true">
              <span className="line-in" style={{ animationDelay: '90ms' }}>
                for <WordCycle />
              </span>
            </span>
          </h1>
          <p className="lead hero-lead rise" style={{ animationDelay: '220ms' }}>
            {fmt.format(totals.all)} guards and support staff on duty across all {company.districts} districts of Bangladesh.
          </p>
          <div className="actions rise" style={{ animationDelay: '320ms' }}>
            <Link to="/contact" className="btn btn-primary btn-arrow">
              Request guards <ArrowIcon />
            </Link>
            <a href={company.phoneHref} className="btn btn-ghost">
              <PhoneIcon /> {company.phoneDisplay}
            </a>
          </div>
          <p className="hero-status rise" style={{ animationDelay: '420ms' }}>
            <span className="status-dot" aria-hidden="true" />
            Duty line answered 24 hours a day
          </p>
        </div>
        <div className="hero-map">
          <BdMap />
        </div>
      </div>
    </section>
  );
}

function ServicesIndex() {
  const [active, setActive] = useState(0);
  return (
    <section className="section" aria-labelledby="svc-title">
      <div className="container">
        <Reveal className="section-head">
          <h2 id="svc-title" className="section-title">
            Seven kinds of duty
          </h2>
          <p className="section-lead">From one guard at an ATM booth to a full team for your annual general meeting.</p>
        </Reveal>
        <div className="svc-split">
          <ul className="svc-list">
            {services.map((s, i) => (
              <li key={s.slug}>
                <Link
                  to={`/services/${s.slug}`}
                  className="svc-row"
                  data-active={i === active}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <img className="svc-thumb" src={s.image} alt="" width={160} height={120} loading="lazy" />
                  <span className="svc-text">
                    <span className="svc-name">{s.name}</span>
                    <span className="svc-line">{s.line}</span>
                  </span>
                  <ArrowIcon className="svc-arrow" />
                </Link>
              </li>
            ))}
          </ul>
          <div className="svc-photo" aria-hidden="true">
            {/* Photo, scrim and caption fade as one frame; the outgoing frame stays opaque underneath */}
            <AnimatePresence initial={false}>
              <motion.div
                key={services[active].slug}
                className="svc-photo-frame"
                initial={{ opacity: 0, zIndex: 1 }}
                animate={{ opacity: 1, zIndex: 1, transition: { duration: 0.55, ease: EASE_OUT } }}
                exit={{ opacity: 1, zIndex: 0, transition: { duration: 0.55 } }}
              >
                <motion.img
                  src={services[active].image}
                  alt=""
                  width={900}
                  height={1100}
                  initial={{ scale: 1.04 }}
                  animate={{ scale: 1, transition: { duration: 0.55, ease: EASE_OUT } }}
                />
                <p className="svc-photo-cap">
                  <span>{services[active].name}</span>
                  {services[active].line}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <Link to="/services" className="text-link">
          Compare all seven services
        </Link>
      </div>
    </section>
  );
}

function Deployment() {
  const rows = [...deployment].sort((a, b) => b.guards + b.support - (a.guards + a.support));
  const max = rows[0].guards + rows[0].support;
  return (
    <section className="section well" aria-labelledby="deploy-title">
      <div className="container deploy">
        <Reveal className="deploy-head">
          <h2 id="deploy-title" className="section-title">
            Where the {fmt.format(totals.all)} stand
          </h2>
          <p className="section-lead">Guards and support staff on our roster, by division.</p>
        </Reveal>
        <div className="table-wrap">
          <table className="deploy-table">
            <caption className="visually-hidden">Security personnel deployed by division</caption>
            <thead>
              <tr>
                <th scope="col">Division</th>
                <th scope="col" className="num">Guards</th>
                <th scope="col" className="num">Support</th>
                <th scope="col" className="num">Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((d, i) => {
                const t = d.guards + d.support;
                return (
                  <tr key={d.name}>
                    <th scope="row">
                      <span className="deploy-name">{d.name}</span>
                      <motion.span
                        className="deploy-bar"
                        aria-hidden="true"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: t / max }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.08 * i }}
                      />
                    </th>
                    <td className="num">{fmt.format(d.guards)}</td>
                    <td className="num">{fmt.format(d.support)}</td>
                    <td className="num deploy-total">{fmt.format(t)}</td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">All divisions</th>
                <td className="num">{fmt.format(totals.guards)}</td>
                <td className="num">{fmt.format(totals.support)}</td>
                <td className="num deploy-total">{fmt.format(totals.all)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </section>
  );
}

function Founder() {
  return (
    <section className="section night founder" aria-labelledby="founder-title">
      <div className="container founder-grid">
        <Reveal className="founder-quote">
          <figure>
            <blockquote>
              <p>
                <span className="hang">“</span>Our aim is to create more job opportunities for the thousands of unemployed youth…<span className="close-quote">”</span>
              </p>
            </blockquote>
            <figcaption>
              <span className="avatar avatar--md avatar--mono avatar--night" aria-hidden="true">
                FI
              </span>
              <span>
                <strong>Major Md. Fariqul Islam (Retd)</strong>
                <span>Founding Chairman &amp; CEO</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>
        <Reveal className="founder-record" delay={0.08}>
          <h2 id="founder-title" className="title-night">
            26 years in uniform before this
          </h2>
          <dl className="record">
            <div>
              <dt>Armoured Corps</dt>
              <dd>Troop Leader and Squadron Commander</dd>
            </div>
            <div>
              <dt>United Nations</dt>
              <dd>Operations Staff Officer, Iraq-Kuwait Observer Mission</dd>
            </div>
            <div>
              <dt>Army Security Unit</dt>
              <dd>Four years</dd>
            </div>
            <div>
              <dt>DGFI</dt>
              <dd>Two years in forces intelligence</dd>
            </div>
          </dl>
          <Link to="/management" className="text-link text-link--night">
            Meet the management team
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Clients() {
  return (
    <section className="section clients" aria-labelledby="clients-title">
      <div className="container clients-head">
        <Reveal>
          <h2 id="clients-title" className="section-title">
            Banks that keep us on post
          </h2>
          <p className="section-lead">{partners.length} clients, the longest with us since May 2016.</p>
        </Reveal>
        <Link to="/partners" className="text-link">
          See every client and start date
        </Link>
      </div>
      <LogoBelt items={partners} />
    </section>
  );
}

function OnPost() {
  const picks = [gallery[1], gallery[0], gallery[2], gallery[5], gallery[7]];
  return (
    <section className="section section--tight" aria-labelledby="onpost-title">
      <div className="container">
        <div className="strip-head">
          <h2 id="onpost-title" className="section-title">
            On post, in uniform
          </h2>
          <Link to="/gallery" className="text-link">
            Open the gallery
          </Link>
        </div>
        <div className="strip">
          {picks.map((src, i) => (
            <Link key={src} to="/gallery" className={`strip-cell strip-cell--${i}`} aria-label={`Gallery photo ${i + 1}`}>
              <img src={src} alt="" width={800} height={600} loading="lazy" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function DutyLine() {
  return (
    <section className="section night duty" aria-labelledby="duty-title">
      <div className="container duty-grid">
        <div>
          <h2 id="duty-title" className="title-night">
            Need guards on a site?
          </h2>
          <p className="lead">Call the duty line, day or night.</p>
          <a href={company.phoneHref} className="phone-big phone-big--gold num">
            {company.phoneDisplay}
          </a>
          <Link to="/contact" className="btn btn-primary btn-arrow">
            Send site details <ArrowIcon />
          </Link>
        </div>
        <ul className="offices">
          {offices.map((o) => (
            <li key={o.name}>
              <h3>{o.name}</h3>
              <p>{o.short}</p>
              <a href={mapsLink(o.query)} target="_blank" rel="noreferrer" className="text-link text-link--night" aria-label={`${o.name} on Google Maps`}>
                Show on map
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default function Home() {
  useTitle('home');
  return (
    <>
      <Hero />
      <ServicesIndex />
      <Deployment />
      <Founder />
      <Clients />
      <OnPost />
      <DutyLine />
    </>
  );
}

