import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Appear, Button, Chip, Cta, Meta, Num, Reveal, SectionHead } from '../components/ui.jsx';
import { NewsCard, Process, ProjectGrid, Testimonials } from '../components/sections.jsx';
import projects from '../data/projects.json';
import services from '../data/services.json';
import news from '../data/news.json';

const featuredNews = [
  'staying-informed-while-the-market-moves',
  'the-forecast-that-never-matches-reality',
  'what-rising-interest-rates-mean-for-mid-market-growth',
].map((s) => news.find((n) => n.slug === s));

function InsideVideo() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (reduced) return v.pause();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);
  return <video ref={ref} src="/videos/inside-luneo.mp4" muted loop playsInline preload="auto" aria-hidden="true" />;
}

export default function Home() {
  return (
    <>
      <Meta
        title="Luneo — Interior Design Studio"
        description="Luneo designs contemporary interiors where architecture, materials, and craftsmanship come together to create spaces that feel timeless."
      />
      <div className="hero">
        <motion.div
          className="hero-bg"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: [0, 0.39, 0.63, 0.99] }}
        >
          <img src="/images/home/hero.webp" alt="Arched living space with warm plaster walls and a built-in library" fetchPriority="high" />
        </motion.div>
        <div className="hero-text">
          <div className="hero-title">
            <Appear delay={0.8}>
              <Chip tone="pale">Crafted with intention</Chip>
            </Appear>
            <h1>
              <Appear as="span">TIMELESS</Appear> <Appear as="span">BY DESIGN</Appear>
            </h1>
          </div>
          <div className="hero-side">
            <motion.p
              initial={{ opacity: 0.001 }}
              animate={{ opacity: 1 }}
              transition={{ type: 'spring', bounce: 0, delay: 0.8, duration: 1.5 }}
            >
              We design contemporary interiors where architecture, materials, and craftsmanship come together to create spaces that
              feel timeless, functional, and deeply personal.
            </motion.p>
            <Button to="/projects" tone="light" className="hero-btn">
              Start A Project
            </Button>
          </div>
        </div>
      </div>
      <div className="hero-space" />

      <main className="over">
        <section className="sec about">
          <Reveal className="head-title">
            <h2>Our Studio</h2>
            <Num>01</Num>
          </Reveal>
          <div className="about-row">
            <Reveal className="about-since">
              <span>Since 2000</span>
              <i />
              <span>Interior Design Studio</span>
            </Reveal>
            <Reveal as="p" className="h5 about-text">
              At Luneo, we believe the best spaces are shaped by intention, balance, and a deep understanding of how people live. Our
              approach brings together thoughtful planning, natural materials, and refined details to create interiors that feel warm,
              considered, and quietly distinctive. From the overall atmosphere to the smallest material choice, every element is
              designed to work together and feel naturally at home.
            </Reveal>
          </div>
        </section>

        <section className="sec">
          <SectionHead
            title="Featured Projects"
            num="02"
            text="A collection of considered interiors shaped by natural materials, thoughtful details, and a balance between beauty, comfort, and everyday function."
          >
            <Button to="/projects">See What We've Created</Button>
          </SectionHead>
          <ProjectGrid items={projects.slice(0, 8)} home />
        </section>

        <section className="sec">
          <SectionHead
            title="Our Service"
            num="03"
            text="From concept to completion, we carefully shape each element to create interiors that feel cohesive, functional, and distinctly your own."
          >
            <Button to="/service">Explore What We Offer</Button>
          </SectionHead>
          <Reveal y={80} duration={3} className="srows">
            {services.map((s) => (
              <article key={s.slug} className="srow">
                <div className="frame">
                  <img src={s.cover} alt={`${s.title} service image`} loading="lazy" />
                </div>
                <div className="srow-body">
                  <div className="srow-text">
                    <p className="small muted">{s.stage}</p>
                    <h3 className="h4">{s.title}</h3>
                    <p className="muted balance">{s.intro}</p>
                  </div>
                  <div className="srow-side">
                    <div className="chips">
                      {s.included.map((i) => (
                        <Chip key={i.title}>{i.title}</Chip>
                      ))}
                    </div>
                    <Button to={`/service/${s.slug}`} aria-label={`View more about ${s.title}`}>
                      View More
                    </Button>
                  </div>
                </div>
              </article>
            ))}
          </Reveal>
        </section>

        <section className="inside">
          <InsideVideo />
          <Reveal className="head-title">
            <h2>Inside Luneo</h2>
            <Num>04</Num>
          </Reveal>
          <div className="inside-foot">
            <Reveal as="p" delay={0.5} className="balance">
              Step inside our world of interiors, where natural light, refined materials, and thoughtful details come together to shape
              the way a space feels.
            </Reveal>
            <Reveal delay={0.6}>
              <Button to="/studio" tone="light">
                Get To Know Us
              </Button>
            </Reveal>
          </div>
        </section>

        <Process num="05" />
        <Testimonials num="06" />

        <section className="sec home-news">
          <SectionHead
            title="Studio News"
            num="07"
            text="Our perspective on interiors, materials, architecture, and the details that make a space feel complete."
          />
          <div className="nrow home">
            {featuredNews.map((p) => (
              <NewsCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
        <Cta num="08" />
      </main>
    </>
  );
}
