import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { company, nav } from '../data/content';
import { CloseIcon, MenuIcon, PhoneIcon } from './Icons';
import { lockScroll } from '../lib/smooth';
import { EASE_IN, EASE_OUT } from '../lib/motion';

export function Wordmark({ onNight = false }: { onNight?: boolean }) {
  return (
    <span className={`wordmark${onNight ? ' wordmark--night' : ''}`}>
      <img src={company.logo} alt="" width={30} height={33} />
      <span className="wordmark-text" translate="no">
        <span className="wordmark-name">Fair Security</span>
        <span className="wordmark-sub">&amp; Logistics Services</span>
      </span>
    </span>
  );
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [raised, setRaised] = useState(false);
  const location = useLocation();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  // Hide while reading downward, return on the first upward scroll.
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        setRaised(y > 16);
        if (Math.abs(y - last) > 6) {
          setHidden(y > last && y > 240);
          last = y;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setHidden(false);
  }, [location.pathname]);

  useEffect(() => {
    lockScroll(open);
    // The page behind the open menu can't take focus or clicks.
    document.querySelector('.page')?.toggleAttribute('inert', open);
    if (!open) return;
    const first = sheetRef.current?.querySelector<HTMLElement>('a');
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="nav" data-hidden={hidden && !open} data-raised={raised}>
      <div className="nav-pill">
        <Link to="/" className="nav-home" aria-label="Fair Security & Logistics Services, home">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="nav-links">
          <ul>
            {nav.slice(1).map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="nav-link">
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/contact" className="btn btn-outline nav-cta">
          Request guards
        </Link>
        <button
          ref={toggleRef}
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span>{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            ref={sheetRef}
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'inset(0 0 100% 0 round 0 0 28px 28px)' }}
            animate={{ clipPath: 'inset(0 0 0% 0 round 0 0 0px 0px)', transition: { duration: 0.5, ease: EASE_OUT } }}
            exit={{ clipPath: 'inset(0 0 100% 0 round 0 0 28px 28px)', transition: { duration: 0.28, ease: EASE_IN } }}
          >
            <nav aria-label="Mobile">
              <ul className="sheet-links">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.12 + i * 0.04, duration: 0.4, ease: EASE_OUT } }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  >
                    <NavLink to={item.to} end={item.to === '/'} className="sheet-link">
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="sheet-foot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.45, duration: 0.3 } }}
            >
              <a href={company.phoneHref} className="sheet-phone">
                <PhoneIcon /> {company.phoneDisplay}
              </a>
              <Link to="/contact" className="btn btn-primary">
                Request guards
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
