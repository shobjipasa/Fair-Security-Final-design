import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { EASE_OUT } from '../lib/motion';
import { PauseIcon, PlayIcon } from './Icons';
import type { Partner } from '../data/content';

/** The page's one reveal: a short rise and fade as a block enters the viewport. */
export function Reveal({ children, className, delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'li' | 'section' }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.6, ease: EASE_OUT, delay }}
    >
      {children}
    </M>
  );
}

/** Night band that opens every inner page. */
export function PageHeader({ title, lead, image, imageAlt, aside }: { title: string; lead: string; image?: string; imageAlt?: string; aside?: ReactNode }) {
  return (
    <header className={`page-header night${image ? ' page-header--photo' : ''}`}>
      {image && (
        <figure className="page-header-photo">
          <img src={image} alt={imageAlt ?? ''} width={1600} height={1000} fetchPriority="high" />
        </figure>
      )}
      <div className="container page-header-copy">
        <h1 className="display-s page-title">{title}</h1>
        <p className="lead">{lead}</p>
        {aside}
      </div>
    </header>
  );
}

export function Avatar({ photo, initials, name, size = 'md' }: { photo: string | null; initials: string; name: string; size?: 'md' | 'lg' }) {
  const [failed, setFailed] = useState(false);
  if (photo && !failed) {
    return (
      <span className={`avatar avatar--${size}`}>
        <img src={photo} alt={name} width={400} height={400} loading="lazy" onError={() => setFailed(true)} />
      </span>
    );
  }
  return (
    <span className={`avatar avatar--${size} avatar--mono`} role="img" aria-label={`${name}, photo to be added`}>
      {initials}
    </span>
  );
}

/** Partner logos on a slow belt. Pauses on hover, on focus and with its own button. */
export function LogoBelt({ items }: { items: Partner[] }) {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Stop the belt when it is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('is-offscreen', !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const row = (hidden: boolean) => (
    <ul className="belt-row" aria-hidden={hidden || undefined}>
      {items.map((p) => (
        <li key={p.name} className="belt-item">
          <img src={p.logo} alt={hidden ? '' : p.name} width={180} height={90} loading="lazy" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="belt" data-paused={paused} ref={ref}>
      <div className="belt-track">
        {row(false)}
        {row(true)}
      </div>
      <button type="button" className="belt-toggle" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
        {paused ? <PlayIcon /> : <PauseIcon />}
        <span>{paused ? 'Play logos' : 'Pause logos'}</span>
      </button>
    </div>
  );
}
