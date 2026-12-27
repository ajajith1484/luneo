import { useParams } from 'react-router-dom';
import { Cta, Meta, Num, PageHero, Reveal } from '../components/ui.jsx';
import { Facts, ProjectCard } from '../components/sections.jsx';
import projects from '../data/projects.json';
import NotFound from './NotFound.jsx';

const Chapter = ({ title, num, text }) => (
  <div className="chapter">
    <Reveal className="head-title">
      <h2>{title}</h2>
      <Num>{num}</Num>
    </Reveal>
    <Reveal as="p" delay={0.5}>
      {text}
    </Reveal>
  </div>
);

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) return <NotFound />;
  const p = projects[index];
  const next = (index + 1) % projects.length;
  const Pic = ({ n, className = '' }) => (
    <Reveal y={80} duration={3} className={`pic ${className}`}>
      <img src={p.gallery[n]} alt={`${p.title}, view ${n + 1}`} loading="lazy" />
    </Reveal>
  );
  return (
    <main key={slug}>
      <Meta
        title={`${p.title} — Luneo`}
        description={`${p.title} — a ${p.category} interior by Luneo. Explore the design, materials, and craftsmanship behind this project.`}
      />
      <section className="page-hero">
        <PageHero chip={p.category} title={p.title} text={p.intro} small>
          <hr />
        </PageHero>
        <img className="hero-img tall" src={p.cover} alt={`${p.title} cover image`} />
      </section>
      <div className="project">
        <div className="fact-wrap">
          <hr />
          <Facts items={Object.entries(p.facts)} className="six" />
        </div>
        <Pic n={0} />
        <Chapter title="The Brief" num="01" text={p.sections['The Brief']} />
        <Pic n={1} className="sixty right" />
        <Chapter title="The Challenge" num="02" text={p.sections['The Challenge']} />
        <div className="trio">
          <Pic n={2} />
          <Pic n={3} />
          <Pic n={4} />
        </div>
        <Chapter title="The Approach" num="03" text={p.sections['The Approach']} />
        <Pic n={5} className="sixty" />
        <Chapter title="The Result" num="04" text={p.sections['The Result']} />
        <div className="trio">
          <Pic n={6} />
          <Pic n={7} />
          <Pic n={8} />
        </div>
        <div className="next">
          <Reveal className="head-title">
            <h2>Next Project</h2>
            <Num>05</Num>
          </Reveal>
          <ProjectCard project={projects[next]} number={next + 1} />
        </div>
      </div>
      <Cta num="06" />
    </main>
  );
}
