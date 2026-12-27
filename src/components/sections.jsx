import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Arrow, Chip, Num, Parallax, Reveal, SectionHead } from './ui.jsx';
import { faqs, processSteps, testimonials } from '../data/site.js';
import projects from '../data/projects.json';

const two = (n) => String(n).padStart(2, '0');

/* Project cards ---------------------------------------------------------- */
export function ProjectCard({ project, number, wide = false }) {
  return (
    <Reveal y={80} duration={3} className={`pcard ${wide ? 'wide' : ''}`}>
      <Link to={`/projects/${project.slug}`}>
        <span className="frame zoom">
          <img src={project.cover} alt={`${project.title} project cover image`} loading="lazy" />
        </span>
        <span className="pcard-name">
          <span>{number}</span> {project.title}
        </span>
      </Link>
    </Reveal>
  );
}

const pattern = [
  [2, 'left'],
  [1, 'right', true],
  [3, 'right'],
  [1, 'left', true],
  [2, 'right'],
  [2, 'left'],
];
const homePattern = [pattern[0], pattern[1], pattern[2], pattern[4]];

export function ProjectGrid({ items, home = false }) {
  const rows = [];
  let i = 0;
  for (const [count, side, wide] of home ? homePattern : pattern) {
    if (i >= items.length) break;
    rows.push({ side, wide, start: i, items: items.slice(i, i + count) });
    i += count;
  }
  return (
    <div className="pgrid">
      {rows.map((row) => (
        <div key={row.items[0].slug} className={`prow ${row.side}`}>
          {row.items.map((p, k) => (
            <ProjectCard key={p.slug} project={p} wide={row.wide} number={projects.indexOf(p) + 1 || row.start + k + 1} />
          ))}
        </div>
      ))}
    </div>
  );
}

/* Process ---------------------------------------------------------------- */
export function Process({ num }) {
  return (
    <section className="sec">
      <SectionHead
        title="Our Process"
        num={num}
        text="From the first conversation to the final detail, our process brings structure, creativity, and close collaboration to every stage of your project."
      />
      <div className="process">
        {processSteps.map(([src, title, text], i) => (
          <Reveal key={title} y={80} duration={3}>
            <Parallax src={src} alt={`${title} at Luneo Studio`} />
            <h3 className="h5">
              <span>{two(i + 1)}</span> {title}
            </h3>
            <p className="muted balance">{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* Testimonials ----------------------------------------------------------- */
export function Testimonials({ num }) {
  const [at, setAt] = useState(0);
  const last = testimonials.length - 1;
  const track = useRef(null);
  const [step, setStep] = useState(516);
  useEffect(() => {
    const measure = () => {
      const [a, b] = track.current.children;
      setStep(b.offsetLeft - a.offsetLeft);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);
  return (
    <section className="sec">
      <SectionHead
        title="Testimonial"
        num={num}
        text="Hear from the people who trusted us with their spaces, from the first ideas to the final details that made them feel truly their own."
      />
      <Reveal y={80} duration={3} className="testi">
        <Parallax src="/images/testimonial.webp" alt="Living room designed by Luneo Studio" />
        <div className="testi-side">
          <div className="testi-window">
            <motion.div
              ref={track}
              className="testi-track"
              animate={{ x: -at * step }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
            >
              {testimonials.map(([name, service, img, quote], i) => (
                <figure key={name} aria-hidden={i !== at}>
                  <blockquote className="h5">{quote}</blockquote>
                  <figcaption>
                    <img src={`/images/people/${img}.webp`} alt="" loading="lazy" />
                    <span>
                      <b>{name}</b>
                      <span className="muted">Homeowner · {service}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </motion.div>
          </div>
          <div className="testi-nav">
            <button disabled={at === 0} onClick={() => setAt((v) => v - 1)}>
              <Arrow left /> Previous
            </button>
            <button disabled={at === last} onClick={() => setAt((v) => v + 1)}>
              Next <Arrow />
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* News ------------------------------------------------------------------- */
export function NewsCard({ post, large = false, delay = 0.1 }) {
  const Title = large ? 'h2' : 'h3';
  return (
    <Reveal y={large ? 0 : 80} duration={3} delay={delay} className={`ncard ${large ? 'large' : ''}`}>
      <Link to={`/news/${post.slug}`}>
        <Parallax src={post.image} alt={post.alt} eager={large} />
        <span className="shade" />
        <span className="ncard-top">
          <Chip>{post.category}</Chip>
          <time>{post.date}</time>
        </span>
        <Title className={large ? 'h3' : 'h5'}>{post.title}</Title>
      </Link>
    </Reveal>
  );
}

/* FAQ -------------------------------------------------------------------- */
export function Faq({ num }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="sec faq">
      <Reveal className="head-title">
        <h2>FAQ</h2>
        <Num>{num}</Num>
      </Reveal>
      <Reveal y={80} duration={3} className="faq-list">
        {faqs.map(([q, a], i) => {
          const isOpen = open === i;
          return (
            <div key={q} className={`faq-row ${isOpen ? 'open' : ''}`}>
              <button aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="h6">{two(i + 1)}</span>
                <span className="faq-q h6">
                  <span>{q}</span>
                  <i className="faq-dot">
                    <i className="ring" />
                  </i>
                </span>
              </button>
              <motion.div
                id={`faq-${i}`}
                className="faq-a"
                initial={false}
                inert={!isOpen}
                animate={{ height: isOpen ? 'auto' : 1, opacity: isOpen ? 1 : 0 }}
                transition={{ type: 'spring', stiffness: 500, damping: 60, mass: 1 }}
              >
                <p className="muted">{a}</p>
              </motion.div>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}

/* Label / text rows ------------------------------------------------------ */
export function StepList({ rows }) {
  return (
    <div className="steps">
      {rows.map(([label, title, text]) => (
        <Reveal key={label + title} y={80} duration={3} className="step">
          <p className="muted">{label}</p>
          <div>
            <p className="muted">{title}</p>
            <h3 className="h6">{text}</h3>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export const Facts = ({ items, className = '' }) => (
  <dl className={`facts ${className}`}>
    {items.map(([k, v]) => (
      <div key={k}>
        <dt>{k}</dt>
        <dd>{v}</dd>
      </div>
    ))}
  </dl>
);
