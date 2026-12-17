import { Link } from 'react-router-dom';
import { company, nav, services } from '../data/content';
import { Wordmark } from './Nav';
import { FacebookIcon, MailIcon, PhoneIcon, PinIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="footer night">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" aria-label="Fair Security & Logistics Services, home">
            <Wordmark onNight />
          </Link>
          <p>Security guards, protection officers and front desk staff across Bangladesh, for ten years.</p>
          <a className="footer-fb" href={company.facebook} target="_blank" rel="noreferrer">
            <FacebookIcon /> Facebook
          </a>
        </div>
        <nav className="footer-col" aria-label="Pages">
          <h2>Pages</h2>
          <ul>
            {nav.map((n) => (
              <li key={n.to}>
                <Link to={n.to}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="footer-col" aria-label="Services">
          <h2>Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`}>{s.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="footer-col">
          <h2>Contact</h2>
          <ul className="footer-contact">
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
            <li>
              <PinIcon />
              <span>{company.address}</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-mast" aria-hidden="true">
        <span translate="no">Fair Security</span>
      </div>
      <div className="container footer-base">
        <p>© 2026 {company.name}</p>
        <p>Uttara · Gulshan · Agrabad</p>
        <Link to="/privacy">Privacy and terms</Link>
      </div>
    </footer>
  );
}
