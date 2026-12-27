import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useReducedMotion, useScroll, useMotionValueEvent, useSpring } from 'motion/react';

/** Rises into place the first time it is scrolled into view. */
export function Reveal({ as = 'div', y = 40, delay = 0.1, duration = 2, amount = 0, className, children, ...rest }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0.001, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ type: 'spring', bounce: 0, duration, delay }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Rises into place as soon as the page opens. */
export function Appear({ as = 'div', y = 40, delay = 0.5, duration = 2, className, children }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0.001, y }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', bounce: 0, duration, delay }}
    >
      {children}
    </Tag>
  );
}

export const Num = ({ children }) => (
  <span className="num" aria-hidden="true">
    [<span>{children}</span>]
  </span>
);

export const Chip = ({ children, tone = '' }) => <span className={`chip ${tone}`}>{children}</span>;

/** Section title with its bracketed number, optional description and button. */
export function SectionHead({ title, num, text, children }) {
  return (
    <div className="head">
      <Reveal className="head-title">
        <h2>{title}</h2>
        <Num>{num}</Num>
      </Reveal>
      {text && (
        <div className="head-side">
          <Reveal as="p" className="muted balance" delay={0.5}>
            {text}
          </Reveal>
          {children && <Reveal delay={0.6}>{children}</Reveal>}
        </div>
      )}
    </div>
  );
}

export function Button({ to, tone = 'dark', className = '', children, ...rest }) {
  const inner = (
    <>
      <span>{children}</span>
      <i className="ring" />
    </>
  );
  const cls = `btn btn-${tone} ${className}`;
  return to ? (
    <Link to={to} className={cls} {...rest}>
      {inner}
    </Link>
  ) : (
    <button className={cls} {...rest}>
      {inner}
    </button>
  );
}

export const LineLink = ({ to, children, className = '', ...rest }) => (
  <Link to={to} className={`line-link ${className}`} {...rest}>
    <span>{children}</span>
    <i className="ring" />
  </Link>
);

export const Arrow = ({ left = false, className = '' }) => (
  <svg viewBox="0 0 24 24" className={`arrow ${className}`} aria-hidden="true">
    <g transform={left ? 'matrix(-1 0 0 1 24 0)' : undefined}>
      <path d="M13.75 6.75 19.25 12l-5.5 5.25M19 12H4.75" />
    </g>
  </svg>
);

/** Photo that drifts slowly behind its frame while its section passes. */
export function Parallax({ src, alt = '', className = '', eager = false }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const target = useMotionValue(-48);
  const y = useSpring(target, { damping: 30, mass: 5, stiffness: 40 });

  const measure = () => {
    const section = ref.current?.closest('section');
    if (!section) return -48;
    const r = section.getBoundingClientRect();
    const half = window.innerHeight / 2;
    const top = r.top + window.scrollY;
    const start = Math.max(0, top - half);
    const end = top + r.height - half;
    const p = Math.min(1, Math.max(0, (window.scrollY - start) / Math.max(1, end - start)));
    return -48 + 95 * p;
  };

  useLayoutEffect(() => {
    y.jump(measure());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [src]);
  useMotionValueEvent(scrollY, 'change', () => target.set(measure()));

  return (
    <div ref={ref} className={`frame ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        style={reduced ? undefined : { y, scale: 1.2 }}
      />
    </div>
  );
}

export function Meta({ title, description }) {
  return (
    <>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
    </>
  );
}

/** Top block shared by the inner pages. */
export function PageHero({ chip, chipTone = 'grey', title, text, children, small = false }) {
  return (
    <div className="page-top">
      <div className="page-top-text">
        <div className={`page-title ${small ? 'narrow' : ''}`}>
          <Appear>
            <Chip tone={chipTone}>{chip}</Chip>
          </Appear>
          <Appear as="h1">{title}</Appear>
        </div>
        <Appear as="p" className="page-intro">
          {text}
        </Appear>
      </div>
      {children}
    </div>
  );
}

export function Cta({ num }) {
  return (
    <section className="cta">
      <h2 className="sr-only">Let’s create something timeless</h2>
      <div className="cta-row">
        <Reveal className="cta-word">LET'S CREATE</Reveal>
        <Num>{num}</Num>
      </div>
      <div className="cta-row mid">
        <Reveal className="cta-word">SOMETHING</Reveal>
      </div>
      <div className="cta-row end">
        <Reveal className="cta-word">TIMELESS!</Reveal>
        <Reveal className="cta-btn" delay={0.3}>
          <Button to="/contact">Book A Consultation</Button>
        </Reveal>
      </div>
    </section>
  );
}

