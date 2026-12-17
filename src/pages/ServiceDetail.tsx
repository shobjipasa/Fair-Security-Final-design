import { Link, useParams } from 'react-router-dom';
import { company, services } from '../data/content';
import { useTitle } from '../lib/motion';
import NotFound from './NotFound';
import { ArrowIcon, PhoneIcon } from '../components/Icons';

export default function ServiceDetail() {
  const { slug } = useParams();
  const index = services.findIndex((s) => s.slug === slug);
  const s = services[index];
  useTitle(s ? s.name : 'Service not found');
  if (!s) return <NotFound />;
  const next = services[(index + 1) % services.length];

  return (
    <>
      <header className="page-header night page-header--photo">
        <figure className="page-header-photo">
          <img src={s.image} alt={`${s.name} from Fair Security`} width={1600} height={1000} fetchPriority="high" />
        </figure>
        <div className="container page-header-copy">
          <Link to="/services" className="back-link">
            All services
          </Link>
          <h1 className="display-s page-title">{s.name}</h1>
          <p className="lead">{s.line}</p>
          <div className="actions">
            <Link to={`/contact?service=${s.slug}`} className="btn btn-primary btn-arrow">
              Request {s.name.toLowerCase()} <ArrowIcon />
            </Link>
            <a href={company.phoneHref} className="btn btn-ghost">
              <PhoneIcon /> {company.phoneDisplay}
            </a>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="container detail">
          <article className="detail-body">
            {s.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
            {s.diagram && (
              <figure className="detail-figure">
                <img src={s.diagram} alt="The Fair Security guard uniform, item by item: cap, badges, shirt, belt, trousers and shoes" width={437} height={479} loading="lazy" />
                <figcaption>The standard uniform, labelled in Bangla.</figcaption>
              </figure>
            )}
          </article>
          <aside className="detail-aside" aria-label="Other services">
            <h2 className="aside-title">Other services</h2>
            <ul>
              {services
                .filter((o) => o.slug !== s.slug)
                .map((o) => (
                  <li key={o.slug}>
                    <Link to={`/services/${o.slug}`}>{o.name}</Link>
                  </li>
                ))}
            </ul>
          </aside>
        </div>
        <div className="container">
          <Link to={`/services/${next.slug}`} className="next-service">
            <span className="next-label">Next service</span>
            <span className="next-name">{next.name}</span>
          </Link>
        </div>
      </section>
    </>
  );
}
