import { Link } from 'react-router-dom';
import { PageHeader, Reveal } from '../components/Bits';
import { company, pageImages, values } from '../data/content';
import { useTitle } from '../lib/motion';

const chapters = [
  {
    title: 'Built one client at a time',
    image: pageImages.journey,
    body: [
      'We started with a clear aim: to become a trusted name in security and logistics through professionalism and reliability. From a modest start we put our effort into strong client relationships and dependable service.',
      'Today we serve corporate organisations, industrial sites, events and private clients with trained people, modern equipment and close management.',
    ],
  },
  {
    title: 'Protect what matters most',
    image: pageImages.mission,
    body: [
      'Our mission is to provide reliable, innovative and affordable security that protects businesses, homes and communities with professionalism and integrity.',
      'We keep support running 24 hours a day with rapid response, and shape every deployment to the client’s needs.',
    ],
  },
  {
    title: 'Set the standard for the region',
    image: pageImages.vision,
    body: ['Our vision is to become a trusted global security partner by setting new standards in safety, technology and customer satisfaction.'],
  },
];

export default function About() {
  useTitle('About');
  return (
    <>
      <PageHeader
        title="Ten years on post"
        lead={`A private security company with ${company.employees} people working for multinationals, aid agencies, banks and corporate houses.`}
        image={pageImages.aboutTeam}
        imageAlt="Fair Security guards in uniform outside a client site"
      />

      <section className="section" aria-labelledby="history-title">
        <div className="container history">
          <Reveal className="history-copy">
            <h2 id="history-title" className="section-title">
              Steady growth, on reputation
            </h2>
            <p>
              Fair Security &amp; Logistics Services has completed ten years in the private security industry. Professionalism, hard work and high
              ethical standards have earned us steady growth and a place among the leading private security companies in the country.
            </p>
            <p>
              We can give you a nationwide security solution built around your needs. Our operations team comes from the former defence forces,
              police and paramilitary, alongside trained civilians. Our clients are our best brand ambassadors.
            </p>
          </Reveal>
          <dl className="facts">
            <div>
              <dt>People employed</dt>
              <dd className="num">{company.employees}</dd>
            </div>
            <div>
              <dt>Districts covered</dt>
              <dd className="num">{company.districts}</dd>
            </div>
            <div>
              <dt>Regional offices</dt>
              <dd className="num">{company.regionalOffices}</dd>
            </div>
            <div>
              <dt>Years in service</dt>
              <dd className="num">{company.years}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section well" aria-label="Journey, mission and vision">
        <div className="container chapters">
          {chapters.map((c, i) => (
            <Reveal key={c.title} className={`chapter${i % 2 ? ' chapter--flip' : ''}`}>
              <figure className="chapter-photo">
                <img src={c.image} alt="" width={1000} height={750} loading="lazy" />
              </figure>
              <div className="chapter-copy">
                <h2 className="title">{c.title}</h2>
                {c.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <Reveal className="section-head">
            <h2 id="values-title" className="section-title">
              Six values every guard carries
            </h2>
          </Reveal>
          <dl className="values">
            {values.map((v) => (
              <div key={v.name}>
                <dt>{v.name}</dt>
                <dd>{v.text}</dd>
              </div>
            ))}
          </dl>
          <Link to="/management" className="text-link">
            Meet the people who run the company
          </Link>
        </div>
      </section>
    </>
  );
}
