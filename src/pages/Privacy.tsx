import { PageHeader } from '../components/Bits';
import { company } from '../data/content';
import { useTitle } from '../lib/motion';

/** Only the facts the site itself shows are written here; the company's policy text goes in the marked gaps. */
export default function Privacy() {
  useTitle('Privacy and terms');
  return (
    <>
      <PageHeader title="Privacy and terms" lead="What this website asks you for, and the terms that apply when you use it." />
      <section className="section section--tight">
        <div className="container legal">
          <section aria-labelledby="p-form">
            <h2 id="p-form">What the request form asks for</h2>
            <p>The guard request form on the contact page asks for:</p>
            <ul>
              <li>your name and, if you give it, your organisation</li>
              <li>a phone number, which we use to confirm the request</li>
              <li>an email address, only if you choose to give one</li>
              <li>the district of the site, the service and how many people you need</li>
              <li>anything else you write about the site</li>
            </ul>
          </section>
          <section aria-labelledby="p-use">
            <h2 id="p-use">How we use and keep it</h2>
            <p className="fill">Fair Security to supply: who reads requests, how long they are kept, and whether anything is shared outside the company.</p>
          </section>
          <section aria-labelledby="p-rights">
            <h2 id="p-rights">Asking us to change or delete it</h2>
            <p>
              Call <a href={company.phoneHref}>{company.phoneDisplay}</a> or email{' '}
              <a href={`mailto:${company.email}`} translate="no">
                {company.email}
              </a>
              .
            </p>
            <p className="fill">Fair Security to supply: how quickly requests to change or delete details are handled.</p>
          </section>
          <section aria-labelledby="p-terms">
            <h2 id="p-terms">Terms of use</h2>
            <p className="fill">Fair Security to supply: the terms that govern use of this website and the guard request service.</p>
          </section>
        </div>
      </section>
    </>
  );
}
