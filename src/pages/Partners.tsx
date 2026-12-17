import { Link } from 'react-router-dom';
import { PageHeader, Reveal } from '../components/Bits';
import { partners } from '../data/content';
import { useTitle } from '../lib/motion';

export default function Partners() {
  useTitle('Partners');
  const years = [...new Set(partners.map((p) => p.year))].sort((a, b) => a - b);
  return (
    <>
      <PageHeader
        title="Clients since 2016"
        lead={`${partners.length} banks and companies keep our guards on their premises. Here they are in the order they joined.`}
      />
      <section className="section" aria-label="Clients by year they joined">
        <div className="container">
          <ol className="timeline">
            {years.map((y) => (
              <Reveal as="li" key={y} className="timeline-year">
                <h2 className="timeline-num num">{y}</h2>
                <ul className="timeline-logos">
                  {partners
                    .filter((p) => p.year === y)
                    .sort((a, b) => a.month - b.month)
                    .map((p) => (
                      <li key={p.name} className="partner">
                        <span className="partner-logo">
                          <img src={p.logo} alt="" width={240} height={120} loading="lazy" />
                        </span>
                        <span className="partner-name">{p.name}</span>
                        <span className="partner-since">Since {p.since}</span>
                      </li>
                    ))}
                </ul>
              </Reveal>
            ))}
          </ol>
          <Link to="/certifications" className="text-link">
            Read their service certificates
          </Link>
        </div>
      </section>
    </>
  );
}
