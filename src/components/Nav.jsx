import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { LineLink } from './ui.jsx';
import { pauseScroll, resumeScroll } from './SmoothScroll.jsx';
import { contact } from '../data/site.js';

const links = [
  ['Studio', '/studio'],
  ['Projects', '/projects'],
  ['Service', '/service'],
  ['News', '/news'],
];

export default function Nav() {
  const { pathname } = useLocation();
  const [past, setPast] = useState(false);
  const [open, setOpen] = useState(false);
  const light = open || (pathname === '/' && !past);

  // Over the home photo the bar is transparent; it turns solid once the page reaches it.
  useEffect(() => {
    const check = () => setPast(window.scrollY >= window.innerHeight);
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check);
    return () => {
      window.removeEventListener('scroll', check);
      window.removeEventListener('resize', check);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    pauseScroll();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 1200px)');
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      resumeScroll();
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  return (
    <motion.header
      className={`nav ${light ? 'light' : ''} ${open ? 'open' : ''}`}
      initial={{ opacity: 0.001 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8, duration: 1, ease: 'linear' }}
    >
      <div className="nav-bar">
        <Link to="/" className="logo" onClick={() => setOpen(false)}>
          Luneo Studio
        </Link>
        <nav className="nav-links" aria-label="Main">
          {links.map(([label, to]) => (
            <Link key={to} to={to} className="text-link">
              {label}
            </Link>
          ))}
        </nav>
        <LineLink to="/contact" className="nav-cta">
          Start A Project
        </LineLink>
        <button className="nav-toggle" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            className="menu"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <nav className="menu-links" aria-label="Menu">
              {[['Home', '/'], ...links, ['Contact', '/contact']].map(([label, to]) => (
                <Link key={to} to={to} onClick={() => setOpen(false)}>
                  {label}
                </Link>
              ))}
            </nav>
            <dl className="menu-info">
              {contact.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
