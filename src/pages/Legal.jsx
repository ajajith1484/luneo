import { Cta, Meta, PageHero } from '../components/ui.jsx';
import { RichText } from '../components/RichText.jsx';
import legal from '../data/legal.json';

const meta = {
  'privacy-policy': [
    'Privacy Policy — Luneo Interior Design',
    'Learn how Luneo collects, uses, and protects your personal information when you visit our site or work with our studio.',
  ],
  'terms-conditions': [
    'Terms & Conditions — Luneo Interior Design',
    'Read the terms governing use of the Luneo website and our interior design services.',
  ],
};

export default function Legal({ page }) {
  const { tag, title, intro, body } = legal[page];
  return (
    <main key={page}>
      <Meta title={meta[page][0]} description={meta[page][1]} />
      <section className="legal">
        <PageHero chip={tag} title={title} text={intro}>
          <hr />
        </PageHero>
        <RichText body={body} />
      </section>
      <Cta num="01" />
    </main>
  );
}
