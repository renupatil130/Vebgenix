import { Arrow } from './Arrow';
import TextDecode from './TextDecode';
import { ChevronDown } from 'lucide-react';
import { track } from '../analytics';
import { services } from '../services';

function ServiceArt({ index }) {
  return (
    <svg className="service-art" viewBox="0 0 360 240" fill="none" aria-hidden="true" key={index}>
      <g>
        {Array.from({ length: 32 }, (_, i) => {
          const angle = (i - 16) * (3.6 + index);
          return (
            <rect
              key={i}
              x={115 - i * 1.75}
              y={50 + i * 0.5}
              width={130 + i * 1.6}
              height={132 - i * 1.35}
              rx={index % 2 ? 58 : 11}
              transform={'rotate(' + angle + ' 180 120)'}
              stroke="currentColor"
              opacity={0.25 + i * 0.023}
              style={{ animationDelay: i * 22 + 'ms' }}
            />
          );
        })}
      </g>
    </svg>
  );
}

export default function Services({ onChoose, selected, setSelected, animate }) {
  return (
    <section id="services" className="section-container services">
      <div className="service-intro">
        <span className="label-text">Services</span>
        <TextDecode text={'What we\ndo.'} />
        <p className="section-subheading">
          Launch a brand, build a website or reach more customers. Choose a service to see what
          we can deliver or <a href="/services/">compare all six services</a>.
        </p>
        <ServiceArt index={Math.max(0, services.findIndex(({ type }) => type === selected))} />
      </div>
      <div className="service-list" data-animate={animate}>
        {services.map(({ title, description, type, icon: Icon, deliverables, action, page }, i) => {
          const open = selected === type;
          return (
            <article className="service reveal" data-open={open} key={type} style={{ '--order': i }}>
              <h3>
                <button
                  id={'service-' + type}
                  type="button"
                  onClick={() => {
                    if (!open) track('select_service', { service: page.split('/')[2] });
                    setSelected(open ? null : type);
                  }}
                  aria-expanded={open}
                  aria-controls={'info-' + type}
                >
                  <Icon className="service-symbol" size={23} strokeWidth={1.6} aria-hidden="true" />
                  <TextDecode as="span" text={title} className="service-title" />
                  <ChevronDown className="disclosure-icon" aria-hidden="true" />
                </button>
              </h3>
              <div className="expand" id={'info-' + type} inert={!open}>
                <div>
                  <p>{description}</p>
                  <ul className="service-outputs">
                    {deliverables.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <a href="#contact" onClick={() => onChoose(type)} className="service-link">
                    {action} <Arrow diagonal />
                  </a>
                  <a href={page} className="service-link service-page-link">
                    More about {title} <Arrow diagonal />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
