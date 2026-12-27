import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Chip, Cta, LineLink, Meta, PageHero, SectionHead } from '../components/ui.jsx';
import { ProjectGrid } from '../components/sections.jsx';
import projects from '../data/projects.json';

const slides = projects.slice(0, 3);
const tabs = ['All', 'Modern Traditional', 'Organic Modern', 'Minimalist', 'Japandi'];

function Carousel() {
  const [i, setI] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), 3000);
    return () => clearInterval(t);
  }, [reduced]);
  const p = slides[i];
  return (
    <div className="carousel">
      <AnimatePresence initial={false}>
        <motion.img
          key={p.slug}
          src={p.cover}
          alt={`${p.title} project cover image`}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ opacity: 0.999 }}
          transition={{ scale: { duration: 3, ease: [0, 0.39, 0.63, 0.99] }, opacity: { duration: 0.3 } }}
        />
      </AnimatePresence>
      <div className="carousel-text">
        <div>
          <Chip tone="pale">{p.category}</Chip>
          <motion.h2
            key={p.slug}
            className="h3"
            initial={{ y: 40, opacity: 0.001 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', bounce: 0, duration: 2 }}
          >
            {p.title}
          </motion.h2>
        </div>
        <LineLink to={`/projects/${p.slug}`}>View Project</LineLink>
      </div>
    </div>
  );
}

export default function Projects() {
  const [tab, setTab] = useState('All');
  const items = tab === 'All' ? projects : projects.filter((p) => p.category === tab);
  return (
    <main>
      <Meta
        title="Projects — Luneo Interior Design Portfolio"
        description="Explore Luneo's portfolio — Warm Contemporary, Japandi, Minimalist, and Modern Traditional interiors, each designed with intention."
      />
      <section className="page-hero">
        <PageHero
          chip="Studio Projects"
          title="Spaces Made To Be Lived In."
          text="A collection of interiors shaped by natural materials, thoughtful details, and a quiet sense of warmth."
        >
          <hr />
        </PageHero>
        <Carousel />
      </section>
      <section className="sec work-sec">
        <SectionHead
          title="Studio Work"
          num="01"
          text="A collection of considered interiors shaped by natural materials, thoughtful details, and a balance between beauty, comfort, and everyday function."
        />
        <div className="work">
          <div className="tabs">
            <hr />
            <div className="tab-row" role="group" aria-label="Filter projects by style">
              {tabs.map((t) => (
                <button key={t} className="tab" aria-pressed={t === tab} onClick={() => setTab(t)}>
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ProjectGrid key={tab} items={items} />
        </div>
      </section>
      <Cta num="02" />
    </main>
  );
}
