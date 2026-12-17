import { PageHeader } from '../components/Bits';
import { pageImages, partners } from '../data/content';
import { useTitle } from '../lib/motion';

export default function Certifications() {
  useTitle('Certifications');
  const list = [...partners].sort((a, b) => a.year - b.year || a.month - b.month);
  return (
    <>
      <PageHeader
        title="Certified by the banks we guard"
        lead="Each client below has issued a letter confirming our well-trained, professional personnel at their premises."
        image={pageImages.certificates}
        imageAlt="Fair Security service certificates"
      />
      <section className="section">
        <div className="container cert">
          <div className="cert-note">
            <h2 className="title">Service certificates</h2>
            <p>Every letter confirms the date our guards started at that client’s office.</p>
            <p className="fill" data-fill="certificate-scans">
              Scans of each certificate to be added
            </p>
          </div>
          <div className="table-wrap">
            <table className="cert-table">
              <caption className="visually-hidden">Service certificates by client</caption>
              <thead>
                <tr>
                  <th scope="col">Client</th>
                  <th scope="col">Service since</th>
                </tr>
              </thead>
              <tbody>
                {list.map((p) => (
                  <tr key={p.name}>
                    <th scope="row">
                      <span className="cert-client">
                        <img src={p.logo} alt="" width={96} height={48} loading="lazy" />
                        {p.name}
                      </span>
                    </th>
                    <td>{p.since}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
