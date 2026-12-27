import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, Reveal } from './ui.jsx';

const columns = [
  ['Navigation', [['Home', '/'], ['Studio', '/studio'], ['Projects', '/projects'], ['Service', '/service'], ['News', '/news'], ['Contact', '/contact']]],
  ['Quick links', [['404', '/404'], ['Privacy Policy', '/privacy-policy'], ['Term & Condition', '/terms-conditions']]],
  ['Social', [['Framer', 'https://www.framer.com/@arbi-khan/'], ['Pinterest', 'https://pin.it/3ot1ynqVu'], ['X', 'https://x.com/ArbiDesign03']]],
];

const FootLink = ({ to, children }) =>
  to.startsWith('http') ? (
    <a href={to} className="text-link" target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link to={to} className="text-link">
      {children}
    </Link>
  );

export default function Footer() {
  const [note, setNote] = useState('');
  const submit = (e) => {
    e.preventDefault();
    setNote('This sign-up is not connected yet, so nothing was sent.');
  };
  return (
    <footer className="footer">
      <img className="footer-bg" src="/images/footer.webp" alt="" fetchPriority="low" />
      <div className="footer-card">
        <div className="footer-top">
          <div className="footer-lead">
            <Link to="/" className="logo">
              Luneo Studio
            </Link>
            <Reveal as="h3">Ready to begin your next space?</Reveal>
            <Reveal as="form" className="signup" onSubmit={submit}>
              <input type="email" name="email" required placeholder="hello@luneostudio.com" aria-label="Email address" />
              <button aria-label="Sign up" className="arrow-slide">
                <Arrow />
                <Arrow />
              </button>
            </Reveal>
            <p className="form-note" role="status">
              {note}
            </p>
          </div>
          <div className="footer-cols">
            {columns.map(([title, items]) => (
              <div key={title}>
                <p className="small muted">{title}</p>
                <Reveal as="ul">
                  {items.map(([label, to]) => (
                    <li key={label}>
                      <FootLink to={to}>{label}</FootLink>
                    </li>
                  ))}
                </Reveal>
              </div>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 Luneo Studio Crafted with intention, designed to last.</p>
          <p className="credit">
            Designed in Framer By <FootLink to="https://www.framer.com/@arbi-khan/">Arbi Khan</FootLink>
          </p>
        </div>
      </div>
    </footer>
  );
}
