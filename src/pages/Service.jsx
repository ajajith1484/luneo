import { Button, Chip, Cta, Meta, PageHero, Parallax, Reveal, SectionHead } from '../components/ui.jsx';
import { Faq, Process } from '../components/sections.jsx';
import services from '../data/services.json';

export default function Service() {
  return (
    <main className="service-page">
      <Meta
        title="Services — Luneo Renovation, Design & Furniture Sourcing"
        description="From full renovations to furniture sourcing, Luneo offers end-to-end interior design services rooted in craftsmanship and warm, editorial style."
      />
      <section className="page-hero">
        <PageHero
          chip="What We Do"
          title="From Vision To Every Detail"
          text="A thoughtful design process bringing together architecture, materials, lighting, and interiors to create spaces that feel complete."
        >
          <hr />
        </PageHero>
        <div className="hero-pair">
          <Parallax src="/images/services/hero-left.webp" alt="Interior in progress at Luneo Studio" eager />
          <Parallax src="/images/services/hero-right.webp" alt="Material and finish samples" eager />
        </div>
      </section>
      <section className="sec">
        <SectionHead
          title="Our Service"
          num="01"
          text="From concept to completion, we carefully shape each element to create interiors that feel cohesive, functional, and distinctly your own."
        />
        <div className="sdetails">
          {services.map((s) => (
            <article key={s.slug} className="sdetail">
              <Reveal y={80} duration={3} className="sdetail-in">
                <div className="sdetail-top">
                  <div className="sdetail-text">
                    <p className="small muted">{s.stage}</p>
                    <h3>{s.title}</h3>
                    <p className="muted">{s.intro}</p>
                  </div>
                  <div className="sdetail-side">
                    <div className="chips">
                      <Chip>{s.type}</Chip>
                      <Chip>{s.timeline}</Chip>
                      <Chip>{s.scope}</Chip>
                      <Chip>{s.availability}</Chip>
                    </div>
                    <Button to={`/service/${s.slug}`} aria-label={`View more about ${s.title}`}>
                      View More
                    </Button>
                  </div>
                </div>
                <hr />
                <div className="sdetail-grid">
                  {s.included.map((i) => (
                    <div key={i.title}>
                      <img src={i.image} alt="" loading="lazy" />
                      <p className="small muted">{i.label}</p>
                      <p className="large">{i.title}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <Process num="05" />
      <Faq num="03" />
      <Cta num="04" />
    </main>
  );
}
