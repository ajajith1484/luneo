import { useParams } from 'react-router-dom';
import { Cta, Meta, Num, PageHero, Parallax, Reveal, SectionHead } from '../components/ui.jsx';
import { Facts, Faq, StepList } from '../components/sections.jsx';
import services from '../data/services.json';
import NotFound from './NotFound.jsx';

export default function ServiceDetail() {
  const { slug } = useParams();
  const s = services.find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  return (
    <main key={slug}>
      <Meta title={`${s.title} — Luneo Interior Design Studio`} description={s.intro} />
      <section className="page-hero has-facts">
        <PageHero chip={s.stage} title={s.title} text={s.intro}>
          <div className="fact-wrap">
            <hr />
            <Facts
              className="four"
              items={[
                ['Service Type', s.type],
                ['Service Scope', s.scope],
                ['Timeline', s.timeline],
                ['Availability', s.availability],
              ]}
            />
          </div>
        </PageHero>
        <Parallax className="hero-img" src={s.cover} alt={`${s.title} at Luneo Studio`} eager />
      </section>
      <section className="sec overview">
        <div className="story">
          <Reveal className="head-title">
            <h2>Service Overview</h2>
            <Num>01</Num>
          </Reveal>
          <div className="story-body">
            <Reveal as="p" className="h5">
              {s.overview}
            </Reveal>
          </div>
        </div>
        <Reveal y={80} duration={3}>
          <Parallax className="hero-img" src={s.overviewImage[0]} alt={s.overviewImage[1].trim()} />
        </Reveal>
      </section>
      <section className="sec">
        <SectionHead title="What's Included" num="02" text={s.includedIntro} />
        <div className="included">
          {s.included.map((i) => (
            <Reveal key={i.title} y={80} duration={3}>
              <Parallax src={i.image} alt={i.title} />
              <p className="small muted">{i.label}</p>
              <h3 className="h6">{i.title}</h3>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="sec">
        <SectionHead title="How It's Works" num="03" text={s.stepsIntro} />
        <div className="split wide-gap">
          <StepList rows={s.steps.map((x) => [x.when, x.label, x.text])} />
          <Reveal y={80} duration={3} className="split-img">
            <Parallax src={s.stepsImage[0]} alt={s.stepsImage[1].trim()} />
          </Reveal>
        </div>
      </section>
      <section className="sec">
        <SectionHead title="What You’ll Get" num="04" text={s.resultIntro} />
        <div className="result">
          <Reveal y={80} duration={3}>
            <Parallax className="hero-img" src={s.resultImage[0]} alt={s.resultImage[1].trim()} />
          </Reveal>
          <div className="result-grid">
            {s.results.map(([title, text], i) => (
              <Reveal key={title} y={80} duration={3}>
                <Num>{String(i + 1).padStart(2, '0')}</Num>
                <h3 className="h5">{title}</h3>
                <p className="muted">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Faq num="05" />
      <Cta num="07" />
    </main>
  );
}
