import { Appear, Cta, LineLink, Meta, Num } from '../components/ui.jsx';

export default function NotFound() {
  return (
    <main>
      <Meta title="Page not found — Luneo" />
      <section className="lost">
        <Appear y={80} className="lost-mark">
          <svg viewBox="0 0 1136 674" aria-hidden="true">
            <text x="568" y="572" textAnchor="middle" textLength="1136" lengthAdjust="spacingAndGlyphs">
              404
            </text>
          </svg>
        </Appear>
        <div className="lost-text">
          <Appear className="lost-title">
            <h1 className="h2">This Space Doesn’t Exist.</h1>
            <Num>01</Num>
          </Appear>
          <Appear as="p" className="large muted">
            The page you’re looking for may have moved, been removed, or never existed.
          </Appear>
          <Appear>
            <LineLink to="/">Back To Home</LineLink>
          </Appear>
        </div>
      </section>
      <Cta num="02" />
    </main>
  );
}
