import TextDecode from './TextDecode';
import { Arrow } from './Arrow';

export default function HeroContent() {
  return (
    <div className="hero-copy">
      <h1 className="eyebrow">
        <span className="beacon" />
        Creative & digital agency in Karnataka
      </h1>
      <TextDecode as="p" hero className="hero-heading" text={'Brands, apps\n& campaigns.'} />
      <p className="hero-summary">
        Vebgenix designs brand identities, builds websites and apps, and helps customers find you through SEO.{' '}
        <span>We also produce films, 3D visuals, event graphics and PR campaigns.</span>
      </p>
      <div className="hero-actions">
        <a className="action-solid" href="#contact">
          Start a project <Arrow />
        </a>
        <a className="action-line" href="#work">
          Explore work <Arrow down />
        </a>
      </div>
      <ul className="hero-services">
        <li>
          Design<span>Brand &amp; 3D</span>
        </li>
        <li>
          Develop<span>Web &amp; apps</span>
        </li>
        <li>
          Promote<span>SEO &amp; PR</span>
        </li>
      </ul>
    </div>
  );
}
