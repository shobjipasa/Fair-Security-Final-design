import { Link } from 'react-router-dom';
import { PageHeader, Reveal } from '../components/Bits';
import { pageImages, services } from '../data/content';
import { useTitle } from '../lib/motion';

export default function Services() {
  useTitle('Services');
  return (
    <>
      <PageHeader
        title="Guards, officers and escorts"
        lead="Every service runs 24 hours a day, anywhere in Bangladesh, down to upazila level."
        image={pageImages.services}
        imageAlt="A line of Fair Security guards at a client site"
      />
      <section className="section" aria-label="All services">
        <div className="container">
          <ul className="svc-cards">
            {services.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 2) * 0.06}>
                <Link to={`/services/${s.slug}`} className="svc-card">
                  <span className="svc-card-photo">
                    <img src={s.image} alt="" width={900} height={675} loading={i < 2 ? 'eager' : 'lazy'} />
                  </span>
                  <span className="svc-card-text">
                    <span className="svc-card-name">{s.name}</span>
                    <span className="svc-card-line">{s.line}</span>
                    <span className="svc-card-more">View details</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
