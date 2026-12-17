import { useCallback, useState } from 'react';
import { Avatar, PageHeader, Reveal } from '../components/Bits';
import { Drawer } from '../components/Dialogs';
import { PhoneIcon } from '../components/Icons';
import { pageImages, people, type Person } from '../data/content';
import { useTitle } from '../lib/motion';

const telOf = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '').replace(/^0/, '+880')}`;

export default function Management() {
  useTitle('Management');
  // The last person stays rendered after closing, so the drawer slides out with its content.
  const [open, setOpen] = useState<Person | null>(null);
  const [shown, setShown] = useState(false);
  const close = useCallback(() => setShown(false), []);
  const leaders = people.filter((p) => p.message);
  const team = people.filter((p) => !p.message);

  return (
    <>
      <PageHeader
        title="Led by people who have served"
        lead="Founded by a retired armoured corps major, with a retired army sergeant among the operations managers."
        image={pageImages.management}
        imageAlt="Fair Security management team"
      />

      <section className="section" aria-labelledby="leaders-title">
        <div className="container">
          <h2 id="leaders-title" className="visually-hidden">
            Chairman and director
          </h2>
          <div className="leaders">
            {leaders.map((p, i) => (
              <Reveal key={p.name} className="leader" delay={i * 0.08}>
                <Avatar photo={p.photo} initials={p.initials} name={p.name} size="lg" />
                <div className="leader-copy">
                  <h3 className="title">{p.name}</h3>
                  <p className="role">{p.role}</p>
                  <p className="leader-excerpt">{p.message![0]}</p>
                  <button type="button" className="btn btn-outline" onClick={() => {
                      setOpen(p);
                      setShown(true);
                    }}
                  >
                    Read the full {i === 0 ? 'profile' : 'message'}
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section well" aria-labelledby="team-title">
        <div className="container">
          <h2 id="team-title" className="section-title">
            Directors, counsel and operations
          </h2>
          <ul className="team">
            {team.map((p) => (
              <li key={p.name} className="member">
                <Avatar photo={p.photo} initials={p.initials} name={p.name} />
                <h3>{p.name}</h3>
                <p className="role">{p.role}</p>
                <a href={telOf(p.phone)} className="member-phone num">
                  <PhoneIcon width={16} height={16} /> {p.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Drawer open={shown} onClose={close} label={open ? `${open.name}, ${open.role}` : 'Profile'}>
        {open && (
          <>
            <Avatar photo={open.photo} initials={open.initials} name={open.name} />
            <h2 className="title drawer-title">{open.name}</h2>
            <p className="role">{open.role}</p>
            <a href={telOf(open.phone)} className="member-phone num">
              <PhoneIcon width={16} height={16} /> {open.phone}
            </a>
            <div className="drawer-text">
              {open.message?.map((m) =>
                m.startsWith('“') && m.endsWith('”') ? (
                  <p key={m}>
                    <span className="hang">“</span>
                    {m.slice(1, -1)}
                    <span className="close-quote">”</span>
                  </p>
                ) : (
                  <p key={m}>{m}</p>
                ),
              )}
            </div>
          </>
        )}
      </Drawer>
    </>
  );
}
