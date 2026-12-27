import { useState } from 'react';
import { Button, Cta, Meta, Num, PageHero, Parallax, Reveal } from '../components/ui.jsx';
import { Faq } from '../components/sections.jsx';
import { contact } from '../data/site.js';

const Field = ({ label, children }) => (
  <label className="field">
    <span>{label}</span>
    {children}
  </label>
);

const Select = ({ name, options }) => (
  <span className="select">
    <select name={name} defaultValue={options[0]}>
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
    <svg viewBox="0 0 16 16" aria-hidden="true">
      <path d="m4 6 4 4 4-4" />
    </svg>
  </span>
);

export default function Contact() {
  const [note, setNote] = useState('');
  const submit = (e) => {
    e.preventDefault();
    setNote('This form is not connected yet, so nothing was sent.');
  };
  return (
    <main>
      <Meta
        title="Contact — Luneo Interior Design Studio"
        description="Start your project with Luneo. Get in touch to discuss your space, your style, and where to begin."
      />
      <section className="page-hero">
        <PageHero
          chip="Get in Touch"
          chipTone=""
          title="Let’s Talk About Your Space"
          text="Have a project in mind? Tell us a little about your space, your vision, and what you’d like to create. We’ll take it from there."
        >
          <hr />
        </PageHero>
        <Parallax className="hero-img short" src="/images/contact-hero.webp" alt="Luneo Studio meeting space" eager />
      </section>
      <section className="sec contact">
        <div className="contact-info">
          <Reveal className="head-title">
            <h2>Contact Us</h2>
            <Num>01</Num>
          </Reveal>
          <Reveal as="dl" className="info-grid">
            {contact.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </Reveal>
        </div>
        <Reveal as="form" y={80} duration={3} className="form" onSubmit={submit}>
          <Field label="Full Name">
            <input name="name" required placeholder="John Smith" autoComplete="name" />
          </Field>
          <Field label="Email address">
            <input name="email" type="email" required placeholder="hello@playbackstudio.com" autoComplete="email" />
          </Field>
          <Field label="Location">
            <input name="location" required placeholder="Where is your project located?" />
          </Field>
          <Field label="Project type">
            <Select name="type" options={['Residential', 'Commercial', 'Hospitality', 'Renovation', 'Other']} />
          </Field>
          <Field label="Timeline">
            <Select name="timeline" options={['Flexible', 'Within 3 Month', '3–6 months', '6–12 months', '12+ months']} />
          </Field>
          <Field label="Your budget">
            <Select
              name="budget"
              options={['Under $10,000', '$10,000 – $25,000', '$25,000 – $50,000', '$50,000+', "Let's Discuss"]}
            />
          </Field>
          <label className="field full">
            <span>Message</span>
            <textarea name="message" required placeholder="Tell us about your project" />
          </label>
          <Button type="submit" className="full">
            Submit
          </Button>
          <p className="form-note full" role="status">
            {note}
          </p>
        </Reveal>
      </section>
      <Faq num="02" />
      <Cta num="03" />
    </main>
  );
}
