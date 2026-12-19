import { useEffect, useRef, useState } from 'react';
import { Check, X } from 'lucide-react';
import { allApps, categories } from '../appTypes';
import { Arrow } from './Arrow';
import TextDecode from './TextDecode';
import ErpLink from './ErpLink';
import './AppCatalogue.css';

function AppDetails({ app, onBrief, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const el = dialog.current;
    el.showModal();
    return () => el.close();
  }, []);

  const dismiss = () => {
    dialog.current.close();
    onClose();
  };

  return (
    <dialog
      className="app-details"
      ref={dialog}
      aria-labelledby="app-name"
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dismiss();
      }}
    >
      <div className="app-spec">
        <button className="close-spec" aria-label="Close app details" onClick={dismiss}>
          <X />
        </button>
        <span className="app-symbol">
          <app.Icon aria-hidden="true" />
        </span>
        <span className="app-meta">
          {app.category} · {app.platform}
        </span>
        <h3 id="app-name">{app.name}</h3>
        {app.name === 'Educational ERP' && <ErpLink />}
        <ul>
          {app.features.map((feature) => (
            <li key={feature}>
              <Check size={18} aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
        <h4>Suggested tech stack</h4>
        <div className="app-tools">
          {app.stack.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <a
          className="action-solid"
          href="#contact"
          onClick={() => {
            onBrief(
              app.type,
              'Project idea — ' +
                app.name +
                '\n\nWe would like to discuss these features.\n' +
                app.features.map((feature) => '• ' + feature).join('\n'),
            );
            dismiss();
          }}
        >
          Start a brief <Arrow diagonal />
        </a>
        {app.name === 'Educational ERP' && (
          <a className="text-link" href="#work" onClick={dismiss}>
            Watch the demo <Arrow diagonal />
          </a>
        )}
      </div>
    </dialog>
  );
}

export default function AppCatalogue({ onBrief }) {
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const visible = category === 'All' ? allApps : allApps.filter((app) => app.category === category);
  return (
    <section className="section-container app-catalogue" id="apps">
      <div className="catalogue-intro">
        <div>
          <span className="label-text">Application development</span>
          <TextDecode
            className="section-heading app-heading"
            text={'We build\nall kinds\nof apps.'}
          />
        </div>
        <p className="section-subheading">
          Pick an app to explore features, compare technologies and start a project brief.
        </p>
      </div>
      <div className="catalogue-filters" role="group" aria-label="Filter apps by industry">
        {[{ name: 'All', apps: allApps }, ...categories].map(({ name, apps }) => (
          <button
            key={name}
            type="button"
            aria-pressed={category === name}
            onClick={() => setCategory(name)}
          >
            {name} <span>{apps.length}</span>
          </button>
        ))}
      </div>
      <div role="status" className="catalogue-count">
        Showing {visible.length} of {allApps.length}
        {category !== 'All' && ' · ' + category}
      </div>
      <ul className="app-grid reveal">
        {visible.map((app, i) => (
          <li key={category + app.name} style={{ '--index': i }}>
            <button aria-haspopup="dialog" onClick={() => setSelected(app)}>
              <span className="app-symbol">
                <app.Icon aria-hidden="true" />
              </span>
              <span>
                <strong>{app.name}</strong>
                <span className="app-meta">
                  {app.category}
                  <span> · {app.platform}</span>
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <div className="catalogue-foot">
        <a className="text-link" href="#build">
          Plan a different app <Arrow down />
        </a>
        <a className="text-link" href="#stack">
          Explore our tech stack <Arrow down />
        </a>
      </div>
      {selected && (
        <AppDetails app={selected} onBrief={onBrief} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
