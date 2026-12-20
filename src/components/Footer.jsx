import { useRef } from 'react';
import { Pause, Play } from 'lucide-react';
import useRingMotion from '../hooks/useRingMotion';
import RingModel from './RingModel';
import TextDecode from './TextDecode';
import ErpLink from './ErpLink';
import { services } from '../services';
import { projectChat } from '../whatsapp';
import { policies } from '../policies';

function FooterRings({ paused, togglePause }) {
  const art = useRef(null);
  const scene = useRingMotion(art, paused);
  const { active, reduced } = scene;
  const Icon = paused ? Play : Pause;

  return (
    <>
      <div className="footer-rings" ref={art} data-animating={active} aria-hidden="true" inert>
        <RingModel decorative {...scene} />
      </div>
      {!reduced && (
        <button
          className="footer-motion"
          type="button"
          onClick={togglePause}
          aria-label={paused ? 'Play site animations' : 'Pause site animations'}
        >
          <Icon size={15} fill="currentColor" aria-hidden="true" />
        </button>
      )}
    </>
  );
}

const Footer = ({ paused, togglePause }) => (
  <footer className="section-container site-footer">
    <div className="footer-cta" id="project">
      <div className="footer-cta-copy">
        <TextDecode className="footer-cta-title" text={'Have a project\nin mind?'} />
        <p>Tell us what you’re building and where you’d like to take it.</p>
        <div className="footer-actions">
          <a className="footer-primary-link" href="#contact">
            Tell us about your project <span aria-hidden="true">↗</span>
          </a>
          <a
            className="footer-whatsapp-link"
            href={projectChat()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span aria-hidden="true">◉</span> 24/7 WhatsApp support
          </a>
        </div>
        <div className="footer-contact-links">
          <a href="mailto:contact@vebgenix.com">contact@vebgenix.com</a>
          <a href="tel:+918217315239">+91 821 731 5239</a>
        </div>
      </div>
      <FooterRings paused={paused} togglePause={togglePause} />
    </div>

    <div className="footer-links-grid">
      <div className="footer-brand-section">
        <a className="footer-brand" href="#home">
          <img src="/logo-96.png" alt="" width="36" height="36" />
          <span>Vebgenix</span>
        </a>
        <p>Brand identities, websites, software and campaigns, from the first sketch to launch day and beyond.</p>
        <a
          className="footer-domain"
          href="https://www.vebgenix.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          vebgenix.com <span aria-hidden="true">↗</span>
        </a>
      </div>

      <nav className="footer-nav" aria-label="Services">
        <h3>Services</h3>
        {services.map(({ title, type, page }) => (
          <a key={type} href={page}>
            {title}
          </a>
        ))}
      </nav>

      <nav className="footer-nav" aria-label="Company">
        <h3>Company</h3>
        <a href="#about">About</a>
        <a href="#process">Process</a>
        <ErpLink>ERP portal</ErpLink>
        <a href="#work">ERP demo</a>
        <a href="#apps">App catalogue</a>
        <a href="#stack">Tech stack</a>
        <a href="#concepts">Design concepts</a>
        <a href="#build">Project planner</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>

    <div className="footer-bottom">
      <span>© {new Date().getFullYear()} Vebgenix · Davangere, Karnataka, India</span>
      <nav aria-label="Legal and support">
        {policies.map(({ href, title }) => <a key={href} href={href}>{title}</a>)}
        <button type="button" data-cookie-settings="" aria-controls="cookie-choice">Cookie settings</button>
      </nav>
    </div>
  </footer>
);

export default Footer;
