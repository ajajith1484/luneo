import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Cta, Meta, Num, PageHero, Parallax, Reveal, SectionHead } from '../components/ui.jsx';
import { Process, StepList, Testimonials } from '../components/sections.jsx';
import { approach, awards, stats, team } from '../data/site.js';

function Strip({ spacer }) {
  const { scrollY } = useScroll();
  const target = useMotionValue(0);
  const x = useSpring(target, { duration: 2.4 * 1000, bounce: 0.2 });
  const update = () => {
    const r = spacer.current.getBoundingClientRect();
    const travel = window.innerWidth >= 1200 ? 696 : window.innerWidth >= 810 ? 1365 : 1043;
    const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / r.height));
    target.set(-travel * p);
  };
  useMotionValueEvent(scrollY, 'change', update);
  return (
    <motion.div className="strip" style={{ x }}>
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <img key={n} src={`/images/studio/strip-${n}.webp`} alt="Interior by Luneo Studio" />
      ))}
    </motion.div>
  );
}

function Stat({ value, suffix, label }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return undefined;
    if (reduced) {
      setN(value);
      return undefined;
    }
    const run = animate(0, value, { duration: 0.9, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) });
    return () => run.stop();
  }, [seen, reduced, value]);
  return (
    <div className="stat" ref={ref}>
      <p className="stat-n">
        <span className="stat-size" aria-hidden="true">
          {value}
          {suffix}
        </span>
        <span aria-hidden="true">
          {n}
          {suffix}
        </span>
        <span className="sr-only">
          {value}
          {suffix}
        </span>
      </p>
      <p className="label muted">{label}</p>
    </div>
  );
}

export default function Studio() {
  const spacer = useRef(null);
  return (
    <main>
      <Meta
        title="Studio — Luneo Interior Design"
        description="Meet the team behind Luneo — designers dedicated to thoughtful, material-driven interiors built around how you actually live."
      />
      <div className="studio-hero">
        <div className="studio-pin">
          <PageHero
            chip="Studio Luneo"
            title="The Studio Behind The Spaces"
            text="We approach every space with intention, balancing function, atmosphere, and timeless character."
          >
            <hr />
          </PageHero>
          <Strip spacer={spacer} />
        </div>
        <div className="studio-space" ref={spacer} />
      </div>

      <section className="sec story">
        <Reveal className="head-title">
          <h2>Our Story</h2>
          <Num>01</Num>
        </Reveal>
        <div className="story-body">
          <Reveal as="p" className="h5">
            Luneo began with a simple belief: a well-designed space should feel as good as it looks. What started as a desire to create
            more thoughtful, personal interiors grew into a studio built around material, light, proportion, and the everyday rituals
            that make a space feel like home. Today, we work across residential interiors with the same curiosity and care—creating
            spaces that are considered without feeling precious, refined without losing warmth, and designed to become part of the lives
            lived within them.
          </Reveal>
          <div className="stats">
            {stats.map(([value, suffix, label]) => (
              <Stat key={label} value={value} suffix={suffix} label={label} />
            ))}
          </div>
        </div>
      </section>

      <section className="sec">
        <SectionHead
          title="Our Approach"
          num="05"
          text="A collaborative approach that turns your ideas, needs, and way of living into thoughtful interiors."
        />
        <div className="split">
          <StepList rows={approach} />
          <Reveal y={80} duration={3} className="split-img">
            <Parallax src="/images/studio/approach.webp" alt="Quiet corner of a Luneo interior" />
          </Reveal>
        </div>
      </section>

      <Process num="03" />

      <section className="sec">
        <SectionHead
          title="Our Team"
          num="04"
          text="Meet the designers and makers behind Luneo, bringing together different perspectives, disciplines, and a shared belief in thoughtful design."
        />
        <div className="team">
          {team.map(([name, role, img]) => (
            <Reveal key={name} y={80} duration={3}>
              <img src={`/images/people/${img}.webp`} alt={`Portrait of ${name}`} loading="lazy" />
              <h3>{name}</h3>
              <p className="small muted">{role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="sec">
        <SectionHead
          title="Recognition"
          num="05"
          text="Awards and media recognition aren’t the goal, but they remind us that thoughtful design leaves a lasting impact."
        />
        <Reveal y={80} duration={3} className="awards">
          <div className="awards-head muted">
            <span>Award</span>
            <span>Category</span>
            <span>Year</span>
          </div>
          {awards.map(([name, by, year]) => (
            <div key={name} className="award">
              <h3 className="h6">{name}</h3>
              <span className="muted">{by}</span>
              <span className="muted">{year}</span>
            </div>
          ))}
        </Reveal>
      </section>

      <Testimonials num="06" />
      <Cta num="07" />
    </main>
  );
}
